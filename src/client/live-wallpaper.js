function createLiveWallpaperStage(config) {
  const {
    baseUrl,
    rigUrl,
    blinkUrl,
    blinkRect,
    tone = 'dark',
    getParallaxEnabled,
    getMotionEnabled,
    onFallback,
  } = config;

  const isLight = tone === 'light';
  const stage = document.createElement('div');
  stage.className = 'awt-bg-stage';
  stage.setAttribute('data-awt-live-stage', tone);

  const glCanvas = document.createElement('canvas');
  glCanvas.className = 'awt-bg-media awt-live-gl';
  glCanvas.setAttribute('aria-hidden', 'true');

  const fxCanvas = document.createElement('canvas');
  fxCanvas.className = 'awt-bg-media awt-live-fx';
  fxCanvas.setAttribute('aria-hidden', 'true');

  stage.append(glCanvas, fxCanvas);

  let disposed = false;
  let paused = false;
  let rafId = 0;
  let gl = null;
  let program = null;
  let texBase = null;
  let texRig = null;
  let texBlink = null;
  let bufPos = null;
  let uniforms = {};
  let readyCount = 0;
  let imgW = 1344;
  let imgH = 756;

  // Timeline state
  let startTime = performance.now();
  let manualTime = null;
  let manualBlink = null;
  let nextBlinkAt = performance.now() + 2600 + Math.random() * 2000;
  let blinkStartedAt = -1;
  let pendingDoubleBlink = false;
  let nextEarAt = performance.now() + 4800 + Math.random() * 4200;
  let earStartedAt = -1;

  // 2.5D cursor parallax spring state
  let pxTarget = 0;
  let pyTarget = 0;
  let pxCur = 0;
  let pyCur = 0;

  const VERT_SRC = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      // Top-down UV convention: (0,0) top-left, (1,1) bottom-right
      vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision highp float;
    varying vec2 vUv;

    uniform sampler2D uBaseTex;
    uniform sampler2D uRigTex;
    uniform sampler2D uBlinkTex;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform vec2 uImgSize;
    uniform float uBlink;
    uniform vec4 uBlinkRect;
    uniform float uEarTwitch;
    uniform vec2 uParallax;
    uniform float uTone;

    vec2 coverRightUv(vec2 uv, vec2 viewRes, vec2 imgRes) {
      float viewAspect = viewRes.x / max(1.0, viewRes.y);
      float imgAspect = imgRes.x / max(1.0, imgRes.y);
      vec2 scale = vec2(1.0);
      vec2 offset = vec2(0.0);
      if (viewAspect > imgAspect) {
        scale.y = imgAspect / viewAspect;
        offset.y = (1.0 - scale.y) * 0.5;
      } else {
        scale.x = viewAspect / imgAspect;
        // Anchor to right center so whale-maid remains fully visible
        offset.x = (1.0 - scale.x) * 0.96;
      }
      return uv * scale + offset;
    }

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float causticPattern(vec2 p, float t) {
      vec2 q = p;
      float v = 0.0;
      v += sin(q.x * 5.6 + t * 1.05 + cos(q.y * 4.8 - t * 0.78));
      v += sin(q.x * 8.4 - t * 0.85 + sin(q.y * 7.2 + t * 0.96));
      v += cos((q.x * 0.85 + q.y * 1.15) * 5.2 + t * 0.68);
      float net = 1.0 - abs(v) * 0.34;
      return pow(clamp(net, 0.0, 1.0), 3.6);
    }

    float seaSparkle(vec2 uv, float t) {
      // Horizontally stretched value noise creates organic twinkling sea glints (zero zigzag lines)
      vec2 p1 = vec2(uv.x * 38.0 + t * 0.55, uv.y * 145.0 - t * 0.25);
      vec2 p2 = vec2(uv.x * 64.0 - t * 0.42, uv.y * 210.0 + t * 0.18);
      float n1 = vnoise(p1);
      float n2 = vnoise(p2);
      float twinkle = 0.55 + 0.45 * sin(t * 2.8 + n1 * 18.0 + uv.x * 24.0);
      float glints = pow(clamp(n1 * n2 * 1.75, 0.0, 1.0), 4.2) * twinkle;
      // Concentrate sparkle softly along the sunlit ocean path
      float sunPath = exp(-pow((uv.x - 0.27) / 0.24, 2.0));
      return glints * (0.28 + 1.35 * sunPath);
    }

    void main() {
      // Slight overscan (1.028) keeps cursor parallax & waves cleanly inside texture bounds
      vec2 baseUv = coverRightUv(vUv, uResolution, uImgSize);
      vec2 uv = (baseUv - 0.5) / 1.028 + 0.5;
      uv += uParallax * vec2(-0.008, -0.006);
      uv = clamp(uv, vec2(0.001), vec2(0.999));

      // Opaque 2-row stacked RGB rig texture (seam guard bands avoid row bleed)
      vec3 rigTop = texture2D(uRigTex, vec2(uv.x, clamp(uv.y, 0.0, 1.0) * 0.494 + 0.002)).rgb;
      vec3 rigBot = texture2D(uRigTex, vec2(uv.x, 0.504 + clamp(uv.y, 0.0, 1.0) * 0.494)).rgb;
      float hairW = rigTop.r;
      float tailW = rigTop.g;
      float breathW = rigTop.b;
      float waterW = rigBot.r;
      float earW = rigBot.g;
      float breezeW = rigBot.b;

      // Multi-harmonic silky hair flow
      float hWaveX = (sin(uv.y * 18.0 - uTime * 2.1 + uv.x * 5.0) + 0.45 * sin(uv.y * 29.0 - uTime * 3.0)) * 0.0044 * hairW;
      float hWaveY = cos(uv.x * 14.0 - uTime * 1.6 + uv.y * 8.0) * 0.0015 * hairW;

      // Graceful S-curve whale-tail swimming sway (tuned to avoid pinching static background floor/railing)
      float tWaveX = sin(uTime * 1.55 - uv.y * 10.5) * 0.0085 * tailW;
      float tWaveY = cos(uTime * 1.55 - uv.y * 8.2) * 0.0024 * tailW;

      // Independent whale-fin ear tip flutter
      float earWaveX = uEarTwitch * sin(uTime * 22.0) * 0.0045 * earW;
      float earWaveY = uEarTwitch * cos(uTime * 22.0) * 0.0032 * earW;

      // Gentle 4.0s torso breathing rise
      float bLiftY = sin(uTime * 1.57) * 0.0032 * breathW;

      // Subtle sheer curtain & skirt lace ruffle breeze
      float curtX = sin(uTime * 1.25 + uv.y * 9.0) * 0.0042 * breezeW;

      vec2 dispUv = clamp(
        uv + vec2(hWaveX + tWaveX + earWaveX + curtX, hWaveY + tWaveY + earWaveY + bLiftY),
        vec2(0.001),
        vec2(0.999)
      );
      vec3 col = texture2D(uBaseTex, dispUv).rgb;

      // 0.25s zero-ghosting eyelid blink strictly inside uBlinkRect
      if (uBlink > 0.005) {
        vec2 localUv = (uv - uBlinkRect.xy) / max(vec2(0.0001), uBlinkRect.zw);
        if (localUv.x >= 0.0 && localUv.x <= 1.0 && localUv.y >= 0.0 && localUv.y <= 1.0) {
          vec4 blinkSample = texture2D(uBlinkTex, localUv);
          float curtain = smoothstep(localUv.y - 0.16, localUv.y + 0.10, uBlink * 1.18 - 0.06);
          float blend = blinkSample.a * max(curtain, smoothstep(0.55, 0.96, uBlink));
          col = mix(col, blinkSample.rgb, clamp(blend, 0.0, 1.0));
        }
      }

      // Procedural perspective water caustics (dark) & organic twinkling sea glints (light)
      if (waterW > 0.01) {
        if (uTone < 0.5) {
          float floorBlend = smoothstep(0.52, 0.66, uv.y);
          float fDepth = 1.0 / max(0.18, uv.y - 0.34);
          vec2 floorP = vec2((uv.x - 0.35) * fDepth * 1.25, fDepth * 1.2);
          vec2 winP = vec2(uv.x * 4.8, uv.y * 3.8);
          vec2 cp = mix(winP, floorP, floorBlend);
          float c1 = causticPattern(cp, uTime * 0.95);
          float c2 = causticPattern(cp * 1.38 + vec2(1.7, -0.8), uTime * -0.72);
          float caust = (c1 * 0.62 + c2 * 0.52) * waterW;
          vec3 glow = mix(vec3(0.36, 0.72, 1.0), vec3(0.95, 0.85, 0.58), c2 * 0.35);
          col += glow * caust * 0.15;

          float beam = sin((uv.x * 5.2 + uv.y * 2.1) - uTime * 0.36) * 0.5 + 0.5;
          col += vec3(0.30, 0.58, 0.98) * pow(beam, 5.0) * waterW * 0.065;
        } else {
          float sp = seaSparkle(uv, uTime) * waterW;
          col += vec3(1.0, 0.99, 0.95) * sp * 0.42;
          float sheen = vnoise(vec2(uv.x * 11.0 - uTime * 0.32, uv.y * 36.0));
          col += vec3(0.62, 0.90, 1.0) * sheen * waterW * 0.032;
        }
      }

      // Soft global atmospheric light breathing (subtle rainbow prism sheen on right edge)
      float breathGlow = 0.5 + 0.5 * sin(uTime * 0.85);
      if (uTone < 0.5) {
        float prismBand = exp(-pow((uv.x - 0.88) / 0.14, 2.0)) * (0.015 + 0.02 * breathGlow);
        col += vec3(0.45, 0.72, 1.0) * prismBand;
      } else {
        float sunBand = exp(-pow((uv.x - 0.84) / 0.22, 2.0)) * (0.018 + 0.022 * breathGlow);
        col += vec3(1.0, 0.96, 0.88) * sunBand;
      }

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const msg = gl.getShaderInfoLog(sh) || 'shader compile error';
      gl.deleteShader(sh);
      throw new Error(msg);
    }
    return sh;
  }

  function createTexture(img, wrapClamp = true) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const wrap = wrapClamp ? gl.CLAMP_TO_EDGE : gl.REPEAT;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    return tex;
  }

  function initWebGL() {
    gl = glCanvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power', preserveDrawingBuffer: true }) ||
         glCanvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power', preserveDrawingBuffer: true });
    if (!gl) return false;
    try {
      const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
      program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) || 'program link error');
      }
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.useProgram(program);

      bufPos = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, bufPos);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const locPos = gl.getAttribLocation(program, 'aPos');
      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

      for (const name of [
        'uBaseTex', 'uRigTex', 'uBlinkTex', 'uTime', 'uResolution',
        'uImgSize', 'uBlink', 'uBlinkRect', 'uEarTwitch', 'uParallax', 'uTone',
      ]) {
        uniforms[name] = gl.getUniformLocation(program, name);
      }
      gl.uniform1i(uniforms.uBaseTex, 0);
      gl.uniform1i(uniforms.uRigTex, 1);
      gl.uniform1i(uniforms.uBlinkTex, 2);
      gl.uniform4f(
        uniforms.uBlinkRect,
        blinkRect[0], blinkRect[1], blinkRect[2], blinkRect[3],
      );
      gl.uniform1f(uniforms.uTone, isLight ? 1.0 : 0.0);

      glCanvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        stop();
        if (!disposed && typeof onFallback === 'function') onFallback();
      });
      return true;
    } catch {
      return false;
    }
  }

  // --- Atmospheric 2D storytelling particles (shattered prisms, whales, bubbles, motes) ---
  const motes = Array.from({ length: isLight ? 24 : 38 }, (_, i) => ({
    x: Math.random() * 0.92,
    y: Math.random(),
    r: 0.9 + (i % 4) * 0.65,
    vx: 0.004 + Math.random() * 0.006,
    vy: -0.012 - Math.random() * 0.018,
    p: Math.random() * Math.PI * 2,
    gold: Math.random() < (isLight ? 0.35 : 0.32),
  }));

  // Subtle floating prism shards strictly in open window space (keep clear of floor/columns)
  const shards = isLight ? [] : Array.from({ length: 10 }, (_, i) => ({
    x: i < 5 ? (0.58 + i * 0.08) : (0.85 + (i - 5) * 0.03),
    y: i < 5 ? (0.09 + (i % 3) * 0.14) : (0.14 + (i - 5) * 0.12),
    size: 9 + (i % 3) * 6 + Math.random() * 5,
    rot: (Math.random() - 0.5) * 1.2,
    vrot: (i % 2 === 0 ? 1 : -1) * (0.14 + Math.random() * 0.18),
    phase: Math.random() * Math.PI * 2,
    depth: 0.45 + Math.random() * 0.55,
  }));

  const bubbles = !isLight ? [] : Array.from({ length: 10 }, (_, i) => ({
    x: 0.04 + (i / 10) * 0.56,
    y: 0.16 + ((i * 37) % 72) / 100,
    r: 8 + (i % 4) * 6,
    speed: 0.018 + (i % 3) * 0.008,
    sway: i * 1.1,
  }));

  const whales = [
    { x0: 0.12, y0: isLight ? 0.24 : 0.42, scale: isLight ? 0.82 : 0.95, speed: 0.014, phase: 0.0, alpha: isLight ? 0.22 : 0.16 },
    { x0: 0.52, y0: isLight ? 0.34 : 0.30, scale: isLight ? 0.52 : 0.58, speed: 0.009, phase: 3.1, alpha: isLight ? 0.16 : 0.12 },
  ];

  function drawSkyWhale(ctx, cx, cy, scale, t, alpha, light) {
    ctx.save();
    ctx.translate(cx, cy + Math.sin(t * 0.9) * 10 * scale);
    ctx.scale(scale, scale);
    ctx.rotate(Math.sin(t * 0.65) * 0.035);
    const tailWag = Math.sin(t * 1.9) * 7;
    ctx.beginPath();
    ctx.moveTo(64, -2);
    ctx.bezierCurveTo(44, -24, -4, -28, -42, -6);
    ctx.quadraticCurveTo(-68, -2, -88, -14 + tailWag);
    ctx.quadraticCurveTo(-78, 0, -90, 14 + tailWag);
    ctx.quadraticCurveTo(-64, 6, -38, 12);
    ctx.bezierCurveTo(2, 24, 42, 16, 64, -2);
    ctx.closePath();

    const grad = ctx.createLinearGradient(-86, 0, 64, 0);
    if (light) {
      grad.addColorStop(0, `rgba(255,255,255,${alpha * 0.15})`);
      grad.addColorStop(0.55, `rgba(255,255,255,${alpha * 0.9})`);
      grad.addColorStop(1, `rgba(218,242,255,${alpha})`);
    } else {
      grad.addColorStop(0, `rgba(110,178,255,${alpha * 0.12})`);
      grad.addColorStop(0.55, `rgba(136,208,255,${alpha * 0.8})`);
      grad.addColorStop(1, `rgba(216,242,255,${alpha})`);
    }
    ctx.fillStyle = grad;
    ctx.fill();

    // Pectoral fin gently rowing
    ctx.beginPath();
    ctx.moveTo(18, 6);
    ctx.quadraticCurveTo(2, 22 + Math.sin(t * 1.9) * 3, -18, 18);
    ctx.quadraticCurveTo(0, 12, 8, 4);
    ctx.closePath();
    ctx.fillStyle = light ? `rgba(255,255,255,${alpha * 0.72})` : `rgba(164,220,255,${alpha * 0.65})`;
    ctx.fill();
    ctx.restore();
  }

  function drawPrismShard(ctx, x, y, s, rot, phase, t, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const glint = 0.45 + 0.55 * Math.sin(t * 1.9 + phase);
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * 0.46, -s * 0.08);
    ctx.lineTo(0, s * 0.92);
    ctx.lineTo(-s * 0.44, s * 0.08);
    ctx.closePath();

    const g = ctx.createLinearGradient(-s * 0.4, -s, s * 0.4, s);
    g.addColorStop(0, `rgba(176, 228, 255, ${(0.18 + 0.24 * glint) * alpha})`);
    g.addColorStop(0.5, `rgba(255, 232, 188, ${(0.10 + 0.16 * glint) * alpha})`);
    g.addColorStop(1, `rgba(130, 188, 255, ${(0.14 + 0.20 * glint) * alpha})`);
    ctx.fillStyle = g;
    ctx.fill();

    ctx.strokeStyle = `rgba(232, 246, 255, ${(0.35 + 0.42 * glint) * alpha})`;
    ctx.lineWidth = 0.95;
    ctx.stroke();

    // Specular facet crease
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(0, s * 0.92);
    ctx.strokeStyle = `rgba(255, 255, 255, ${(0.22 + 0.35 * glint) * alpha})`;
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();
  }

  function drawFx(w, h, t) {
    const ctx = fxCanvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (fxCanvas.width !== pw || fxCanvas.height !== ph) {
      fxCanvas.width = pw;
      fxCanvas.height = ph;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const motionOn = typeof getMotionEnabled === 'function' ? getMotionEnabled() : true;
    if (!motionOn) return;

    // Gliding celestial / cloud whales across left-center background
    for (const wh of whales) {
      const wx = (((wh.x0 + t * wh.speed) % 1.18) - 0.14) * w * 0.78;
      const wy = wh.y0 * h + Math.sin(t * 0.45 + wh.phase) * 14;
      drawSkyWhale(ctx, wx, wy, wh.scale, t + wh.phase, wh.alpha, isLight);
    }

    if (!isLight) {
      // Drifting shattered-mirror starlight prisms
      for (const sh of shards) {
        const sx = sh.x * w + Math.sin(t * 0.52 + sh.phase) * 12 * sh.depth + pxCur * -18 * sh.depth;
        const sy = sh.y * h + Math.cos(t * 0.44 + sh.phase) * 14 * sh.depth + pyCur * -12 * sh.depth;
        drawPrismShard(ctx, sx, sy, sh.size, sh.rot + Math.sin(t * 0.38 + sh.phase) * 0.25, sh.phase, t, 0.86);
      }
    } else {
      // Rising iridescent pearl bubbles
      for (const b of bubbles) {
        const by = (((b.y - t * b.speed) % 1.12) + 1.12) % 1.12 * h - h * 0.06;
        const bx = b.x * w + Math.sin(t * 0.9 + b.sway) * 14;
        ctx.save();
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        const bg = ctx.createRadialGradient(bx - b.r * 0.3, by - b.r * 0.3, b.r * 0.1, bx, by, b.r);
        bg.addColorStop(0, 'rgba(255,255,255,0.42)');
        bg.addColorStop(0.7, 'rgba(182,226,255,0.14)');
        bg.addColorStop(1, 'rgba(232,198,255,0.38)');
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.55)';
        ctx.lineWidth = 0.85;
        ctx.stroke();
        // Tiny rainbow specular dot
        ctx.beginPath();
        ctx.arc(bx - b.r * 0.34, by - b.r * 0.34, Math.max(1.4, b.r * 0.16), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.82)';
        ctx.fill();
        ctx.restore();
      }
    }

    // Floating stardust / golden morning motes
    for (const m of motes) {
      const mx = (((m.x + t * m.vx) % 1.0) + 1.0) % 1.0 * w;
      const my = (((m.y + t * m.vy) % 1.0) + 1.0) % 1.0 * h;
      const tw = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.2 + m.p));
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      if (isLight) {
        ctx.fillStyle = m.gold ? `rgba(244,198,96,${tw * 0.62})` : `rgba(255,255,255,${tw * 0.72})`;
      } else {
        ctx.fillStyle = m.gold ? `rgba(248,224,158,${tw * 0.88})` : `rgba(154,218,255,${tw * 0.85})`;
      }
      ctx.fill();
    }
  }

  function computeBlink(now) {
    if (manualBlink !== null) return manualBlink;
    if (blinkStartedAt < 0 && now >= nextBlinkAt) {
      blinkStartedAt = now;
    }
    if (blinkStartedAt >= 0) {
      const el = now - blinkStartedAt;
      // 0.25s natural blink: 0..100ms close, 100..140ms hold, 140..250ms open
      if (el < 100) return Math.pow(el / 100, 1.3);
      if (el < 140) return 1.0;
      if (el < 250) return Math.pow(1.0 - (el - 140) / 110, 1.2);
      blinkStartedAt = -1;
      if (!pendingDoubleBlink && Math.random() < 0.20) {
        pendingDoubleBlink = true;
        nextBlinkAt = now + 150;
      } else {
        pendingDoubleBlink = false;
        nextBlinkAt = now + 3200 + Math.random() * 2600;
      }
    }
    return 0.0;
  }

  function computeEarTwitch(now) {
    if (earStartedAt < 0 && now >= nextEarAt) {
      earStartedAt = now;
    }
    if (earStartedAt >= 0) {
      const el = now - earStartedAt;
      if (el < 420) return Math.sin((el / 420) * Math.PI);
      earStartedAt = -1;
      nextEarAt = now + 6200 + Math.random() * 4800;
    }
    return 0.0;
  }

  function renderFrame(now, forceManual = false) {
    if (disposed || (!forceManual && paused) || !stage.isConnected) {
      rafId = 0;
      return;
    }
    if (!gl || readyCount < 3) {
      rafId = requestAnimationFrame(renderFrame);
      return;
    }

    const rect = stage.getBoundingClientRect();
    const w = Math.max(320, rect.width || window.innerWidth || 1344);
    const h = Math.max(240, rect.height || window.innerHeight || 756);
    const dpr = Math.min(1.75, window.devicePixelRatio || 1);
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (glCanvas.width !== pw || glCanvas.height !== ph) {
      glCanvas.width = pw;
      glCanvas.height = ph;
    }

    const pOn = typeof getParallaxEnabled === 'function' ? getParallaxEnabled() : true;
    const tx = pOn ? pxTarget : 0;
    const ty = pOn ? pyTarget : 0;
    pxCur += (tx - pxCur) * 0.08;
    pyCur += (ty - pyCur) * 0.08;

    const t = manualTime !== null ? manualTime : (now - startTime) * 0.001;
    const blinkAmt = computeBlink(now);
    const earAmt = computeEarTwitch(now);

    gl.viewport(0, 0, pw, ph);
    gl.useProgram(program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texBase);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texRig);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, texBlink);

    gl.uniform1f(uniforms.uTime, t);
    gl.uniform2f(uniforms.uResolution, pw, ph);
    gl.uniform2f(uniforms.uImgSize, imgW, imgH);
    gl.uniform1f(uniforms.uBlink, blinkAmt);
    gl.uniform1f(uniforms.uEarTwitch, earAmt);
    gl.uniform2f(uniforms.uParallax, pxCur, pyCur);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    drawFx(w, h, t);

    // Wait until drawArrays actually executes in the current paint pass
    if (manualTime === null) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      rafId = 0;
    }
  }

  function start() {
    if (disposed || paused || rafId) return;
    rafId = requestAnimationFrame(renderFrame);
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function setPaused(val) {
    paused = Boolean(val);
    if (paused) stop();
    else start();
  }

  const onPointerMove = (e) => {
    const w = Math.max(1, window.innerWidth || 1280);
    const h = Math.max(1, window.innerHeight || 720);
    pxTarget = ((e.clientX / w) - 0.5) * 2.0;
    pyTarget = ((e.clientY / h) - 0.5) * 2.0;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  function loadImage(url, onLoad) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      if (disposed) return;
      onLoad(img);
    };
    img.onerror = () => {
      if (disposed) return;
      stop();
      if (typeof onFallback === 'function') onFallback();
    };
    img.src = url;
  }

  if (initWebGL()) {
    loadImage(baseUrl, (img) => {
      imgW = img.naturalWidth || 1344;
      imgH = img.naturalHeight || 756;
      texBase = createTexture(img);
      readyCount += 1;
      if (readyCount === 3) start();
    });
    loadImage(rigUrl, (img) => {
      texRig = createTexture(img);
      readyCount += 1;
      if (readyCount === 3) start();
    });
    loadImage(blinkUrl, (img) => {
      texBlink = createTexture(img);
      readyCount += 1;
      if (readyCount === 3) start();
    });
  } else if (typeof onFallback === 'function') {
    setTimeout(() => onFallback(), 0);
  }

  function renderAt(sec, blinkAmt = 0) {
    manualTime = sec;
    manualBlink = blinkAmt;
    renderFrame(performance.now(), true);
  }

  function dispose() {
    disposed = true;
    stop();
    window.removeEventListener('pointermove', onPointerMove);
    if (gl) {
      if (texBase) gl.deleteTexture(texBase);
      if (texRig) gl.deleteTexture(texRig);
      if (texBlink) gl.deleteTexture(texBlink);
      if (bufPos) gl.deleteBuffer(bufPos);
      if (program) gl.deleteProgram(program);
      const lose = gl.getExtension('WEBGL_lose_context');
      if (lose) {
        try { lose.loseContext(); } catch {}
      }
      gl = null;
    }
    stage.remove();
  }

  return { element: stage, setPaused, renderAt, isReady: () => readyCount === 3, dispose };
}
