window.__ModuleLoader__.load({
  id: 'dsh-abyssal-whale-theme',
  factory(require) {
    'use strict';

    // --- i18n.js ---
    const I18N_DICTS = {
      'zh-CN': {
        nav: '大肥鱼主题',
        brandTitle: '大肥鱼 · 星穹晶曜',
        brandSub: '仿哈基米 2.0 架构定制的 DSH 磨砂玻璃 UI 主题（无桌宠版）',
        enabledLabel: '启用主题',
        enabledDesc: '关闭后立即恢复 DSH 原生外观，随时可重新开启。',
        langLabel: '界面语言',
        langAuto: '自动跟随系统',
        presetTitle: '玻璃材质预设',
        presetSub: '四套基于蓝鲸女仆配色定制的磨砂光学质感。',
        presets: {
          crystal: { name: '晶曜', desc: '深海蓝宝石 · 碎镜清透高光' },
          velvet: { name: '丝绒', desc: '午夜靛青 · 柔金暖雾厚磨砂' },
          aurora: { name: '极光', desc: '星海冰蓝 · 虹彩青紫流光' },
          daylight: { name: '星昼浅瓷', desc: '晴海瓷白 · 冰晶高可读浅色' },
        },
        wallpaperTitle: '双层壁纸库',
        wallpaperSub: '内置深浅两套 16:9 定制宽屏插画，也支持导入本地图片或 MP4 / WebM 动态壁纸。',
        wpModes: {
          auto: '自动跟随材质',
          'starlit-abyss': '碎镜星海水晶殿',
          'azure-veranda': '晴海晨光晶廊',
          custom: '自定义壁纸',
          off: '纯色无壁纸',
        },
        renderLabel: '渲染模式',
        renderModes: { live: '动态 Live (60fps)', static: '静态原图' },
        liveBadge: 'LIVE 60fps',
        videoBadge: 'LIVE MP4',
        parallaxLabel: '2.5D 光标视差（轻微镜头景深跟随）',
        uploadBtn: '导入图片 / 视频',
        uploading: '导入中...',
        clearCustom: '移除自定义',
        dropHint: '支持点击或拖拽 PNG / WebP / JPG / MP4 / WebM（最大 64 MiB）',
        customVideoTag: '动态视频',
        customImageTag: '静态图片',
        opticsTitle: '光学与氛围调节',
        blurLabel: '背景模糊',
        blurs: { 0: '清晰', 6: '微雾', 14: '柔和', 24: '深模糊' },
        dimLabel: '背景亮度',
        dims: { '0.38': '极暗', '0.55': '偏暗', '0.72': '适中', '0.88': '较亮' },
        glassLabel: '玻璃浓度',
        ambientMotion: '星尘海波微动效（背景粒子与焦散微光）',
        cursorSpecular: '光标微光追踪（卡片与输入框跟随反光）',
        sidebarArt: '侧边栏 60fps 抽象星海晶簇几何装置',
        fontTitle: '字体',
        cloudFont: '云朵圆体（晴空之室同款 · 云伴补字）',
        cloudFontDesc: 'Codex 主题「晴空之室」同款圆体，搭配云伴补字包覆盖 GB 2312 全部汉字；界面、正文与设置统一使用，代码保持等宽。关闭后恢复 DSH 原生字体。',
        orbTitle: '快捷光环球',
        orbVisible: '显示悬浮快捷光环球（替代桌宠快捷入口）',
        orbCornerLabel: '光环球位置',
        orbCorners: { composer: '输入框右上角', 'bottom-right': '窗口右下角' },
        orbTipPreset: '切换材质',
        orbTipBlur: '切换模糊',
        orbTipDim: '切换亮度',
        orbTipSplash: '预览开屏动画',
        orbTipMenu: '打开大肥鱼主题快捷面板',
        splashTitle: '晶簇启动开屏动画',
        splashModes: { full: '完整 (4.4s)', fast: '极速 (2.3s)', off: '关闭' },
        splashPreview: '立即预览开屏',
        splashSkip: '点击任意处或按 Esc 跳过',
        splashNoAuto: '不再自动播放',
        resetAll: '恢复默认设置',
        saved: '已保存并即时生效',
        uploadedOk: '壁纸已导入并实时切换',
        resetOk: '已恢复默认设置',
        restartWarn: '当前 DSH 后台进程尚未加载新插件接口（HTTP {status}），请完全退出（Cmd+Q）并重新打开 DeepSeek Harness 一次。',
        quickPanelTitle: '星穹晶曜 · 快捷调控',
        toastPreset: '已切换材质：{val}',
        toastBlur: '背景模糊：{val}',
        toastDim: '背景亮度：{val}',
        toastSplashOff: '已关闭自动开屏动画',
        restoreOriginal: '恢复原版界面',
        restoreOriginalHint: '立即关闭主题效果并恢复原生界面，随时可重新开启',
        toastRestoreOriginal: '已恢复原版界面，点击左下角主题按钮可重新启用',
        summaryOff: '已关闭',
        wpActiveTag: '使用中',
      },
      'zh-TW': {
        nav: '大肥魚主題',
        brandTitle: '大肥魚 · 星穹晶曜',
        brandSub: '仿哈基米 2.0 架構訂製的 DSH 磨砂玻璃 UI 主題（無桌寵版）',
        enabledLabel: '啟用主題',
        enabledDesc: '關閉後立即還原 DSH 原生外觀，隨時可重新開啟。',
        langLabel: '介面語言',
        langAuto: '自動跟隨系統',
        presetTitle: '玻璃材質預設',
        presetSub: '四套基於藍鯨女僕配色訂製的磨砂光學質感。',
        presets: {
          crystal: { name: '晶曜', desc: '深海藍寶石 · 碎鏡清透高光' },
          velvet: { name: '絲絨', desc: '午夜靛青 · 柔金暖霧厚磨砂' },
          aurora: { name: '極光', desc: '星海冰藍 · 虹彩青紫流光' },
          daylight: { name: '星晝淺瓷', desc: '晴海瓷白 · 冰晶高可讀淺色' },
        },
        wallpaperTitle: '雙層桌布庫',
        wallpaperSub: '內建深淺兩套 16:9 訂製寬螢幕插畫，亦支援匯入本機圖片或 MP4 / WebM 動態桌布。',
        wpModes: {
          auto: '自動跟隨材質',
          'starlit-abyss': '碎鏡星海水晶殿',
          'azure-veranda': '晴海晨光晶廊',
          custom: '自訂桌布',
          off: '純色無桌布',
        },
        renderLabel: '算繪模式',
        renderModes: { live: '動態 Live (60fps)', static: '靜態原圖' },
        liveBadge: 'LIVE 60fps',
        videoBadge: 'LIVE MP4',
        parallaxLabel: '2.5D 游標視差（輕微鏡頭景深跟隨）',
        uploadBtn: '匯入圖片 / 影片',
        uploading: '匯入中...',
        clearCustom: '移除自訂',
        dropHint: '支援點擊或拖曳 PNG / WebP / JPG / MP4 / WebM（上限 64 MiB）',
        customVideoTag: '動態影片',
        customImageTag: '靜態圖片',
        opticsTitle: '光學與氛圍調節',
        blurLabel: '背景模糊',
        blurs: { 0: '清晰', 6: '微霧', 14: '柔和', 24: '深模糊' },
        dimLabel: '背景亮度',
        dims: { '0.38': '極暗', '0.55': '偏暗', '0.72': '適中', '0.88': '較亮' },
        glassLabel: '玻璃濃度',
        ambientMotion: '星塵海波微動效（背景粒子與焦散微光）',
        cursorSpecular: '游標微光追蹤（卡片與輸入框跟隨反光）',
        sidebarArt: '側邊欄 60fps 抽象星海晶簇幾何裝置',
        fontTitle: '字型',
        cloudFont: '雲朵圓體（晴空之室同款 · 雲伴補字）',
        cloudFontDesc: 'Codex 主題「晴空之室」同款圓體，搭配雲伴補字包覆蓋 GB 2312 全部漢字；介面、正文與設定統一使用，程式碼維持等寬。關閉後恢復 DSH 原生字型。',
        orbTitle: '快捷光環球',
        orbVisible: '顯示懸浮快捷光環球（替代桌寵快捷入口）',
        orbCornerLabel: '光環球位置',
        orbCorners: { composer: '輸入框右上角', 'bottom-right': '視窗右下角' },
        orbTipPreset: '切換材質',
        orbTipBlur: '切換模糊',
        orbTipDim: '切換亮度',
        orbTipSplash: '預覽開屏動畫',
        orbTipMenu: '開啟大肥魚主題快捷面板',
        splashTitle: '晶簇啟動開屏動畫',
        splashModes: { full: '完整 (4.4s)', fast: '極速 (2.3s)', off: '關閉' },
        splashPreview: '立即預覽開屏',
        splashSkip: '點擊任意處或按 Esc 略過',
        splashNoAuto: '不再自動播放',
        resetAll: '恢復預設設定',
        saved: '已儲存並即時生效',
        uploadedOk: '桌布已匯入並即時切換',
        resetOk: '已恢復預設設定',
        restartWarn: '目前 DSH 後台尚未載入新外掛介面（HTTP {status}），請完全結束（Cmd+Q）並重新開啟 DeepSeek Harness。',
        quickPanelTitle: '星穹晶曜 · 快捷調控',
        toastPreset: '已切換材質：{val}',
        toastBlur: '背景模糊：{val}',
        toastDim: '背景亮度：{val}',
        toastSplashOff: '已關閉自動開屏動畫',
        restoreOriginal: '恢復原版介面',
        restoreOriginalHint: '立即關閉主題效果並恢復原生介面，隨時可重新開啟',
        toastRestoreOriginal: '已恢復原版介面，點擊左下角主題按鈕可重新啟用',
        summaryOff: '已關閉',
        wpActiveTag: '使用中',
      },
      en: {
        nav: 'Big Fat Fish',
        brandTitle: 'Big Fat Fish · Starlight Crystal',
        brandSub: 'Hakimi 2.0-inspired glassmorphic UI theme for DSH (no desktop pet)',
        enabledLabel: 'Enable Theme',
        enabledDesc: 'Turn off anytime to instantly restore native DSH appearance.',
        langLabel: 'Language',
        langAuto: 'Follow System',
        presetTitle: 'Glass Material Presets',
        presetSub: 'Four optical frosted-glass finishes matched to the whale-maid palette.',
        presets: {
          crystal: { name: 'Crystal', desc: 'Deep sapphire · crisp prism sheen' },
          velvet: { name: 'Velvet', desc: 'Midnight indigo · warm gold velvet' },
          aurora: { name: 'Aurora', desc: 'Starlit ice · iridescent cyan-violet' },
          daylight: { name: 'Daylight', desc: 'Azure porcelain · airy light glass' },
        },
        wallpaperTitle: 'Dual Wallpaper Gallery',
        wallpaperSub: 'Includes dark & light widescreen illustrations plus local image or MP4/WebM video upload.',
        wpModes: {
          auto: 'Auto (Follow Material)',
          'starlit-abyss': 'Starlit Crystal Hall',
          'azure-veranda': 'Azure Morning Veranda',
          custom: 'Custom Media',
          off: 'No Wallpaper',
        },
        renderLabel: 'Render Mode',
        renderModes: { live: 'Live (60fps)', static: 'Static' },
        liveBadge: 'LIVE 60fps',
        videoBadge: 'LIVE MP4',
        parallaxLabel: '2.5D cursor parallax depth shift',
        uploadBtn: 'Import Image / Video',
        uploading: 'Importing...',
        clearCustom: 'Remove Custom',
        dropHint: 'Click or drop PNG / WebP / JPG / MP4 / WebM (max 64 MiB)',
        customVideoTag: 'Live Video',
        customImageTag: 'Static Image',
        opticsTitle: 'Optics & Atmosphere',
        blurLabel: 'Backdrop Blur',
        blurs: { 0: 'Sharp', 6: 'Mist', 14: 'Soft', 24: 'Deep' },
        dimLabel: 'Brightness',
        dims: { '0.38': 'Dark', '0.55': 'Dim', '0.72': 'Balanced', '0.88': 'Bright' },
        glassLabel: 'Glass Density',
        ambientMotion: 'Ambient starlight dust & caustic shimmer',
        cursorSpecular: 'Cursor specular glow across cards & composer',
        sidebarArt: '60fps sidebar abstract crystal monolith geometry',
        fontTitle: 'Typography',
        cloudFont: 'Cloud Round (from Sunroom, with Cloud Companion)',
        cloudFontDesc: 'The rounded typeface from the Codex theme “Sunroom”, paired with Cloud Companion to cover all GB 2312 Han characters. Applies to the interface, prose and settings; code stays monospaced. Switch off to restore DSH native fonts.',
        orbTitle: 'Quick Control Orb',
        orbVisible: 'Show floating sapphire quick-orb (hover satellites)',
        orbCornerLabel: 'Orb Anchor',
        orbCorners: { composer: 'Composer Top-Right', 'bottom-right': 'Window Bottom-Right' },
        orbTipPreset: 'Cycle Material',
        orbTipBlur: 'Cycle Blur',
        orbTipDim: 'Cycle Brightness',
        orbTipSplash: 'Preview Splash',
        orbTipMenu: 'Open Big Fat Fish Quick Panel',
        splashTitle: 'Crystal Boot Splash',
        splashModes: { full: 'Full (4.4s)', fast: 'Fast (2.3s)', off: 'Off' },
        splashPreview: 'Preview Splash',
        splashSkip: 'Click or press Esc to skip',
        splashNoAuto: "Don't auto-play",
        resetAll: 'Reset Defaults',
        saved: 'Saved & applied live',
        uploadedOk: 'Wallpaper imported & active',
        resetOk: 'Defaults restored',
        restartWarn: 'DSH host has not loaded the new plugin routes yet (HTTP {status}). Quit (Cmd+Q) and reopen DeepSeek Harness once.',
        quickPanelTitle: 'Starlight Quick Panel',
        toastPreset: 'Material: {val}',
        toastBlur: 'Blur: {val}',
        toastDim: 'Brightness: {val}',
        toastSplashOff: 'Auto splash disabled',
        restoreOriginal: 'Restore Original UI',
        restoreOriginalHint: 'Turn off theme effects and return to the native interface. You can re-enable it anytime.',
        toastRestoreOriginal: 'Original UI restored. Click the theme button at the bottom-left to re-enable.',
        summaryOff: 'Off',
        wpActiveTag: 'Active',
      },
      ja: {
        nav: '大肥魚テーマ',
        brandTitle: '大肥魚 · 星穹晶曜',
        brandSub: 'Hakimi 2.0 風 DSH 磨りガラス UI テーマ（ペットなし）',
        enabledLabel: 'テーマを有効化',
        enabledDesc: 'オフにすると即座に DSH 標準外観へ戻ります。',
        langLabel: '言語',
        langAuto: 'システムに従う',
        presetTitle: 'ガラス質感プリセット',
        presetSub: '鯨メイドの配色に合わせた4種の光学フロスト質感。',
        presets: {
          crystal: { name: '晶曜', desc: '深海サファイア · 澄んだプリズム光' },
          velvet: { name: 'ベルベット', desc: 'ミッドナイト · 柔金の厚め磨りガラス' },
          aurora: { name: 'オーロラ', desc: '氷青星海 · シアン紫の虹彩光' },
          daylight: { name: '星昼白磁', desc: '晴海ポーセリン · 高視認ライト' },
        },
        wallpaperTitle: 'デュアル壁紙ギャラリー',
        wallpaperSub: '明暗2種のワイドイラストに加え、ローカル画像や MP4 / WebM 動画も設定可能です。',
        wpModes: {
          auto: '質感に連動',
          'starlit-abyss': '砕鏡星海の水晶殿',
          'azure-veranda': '晴海朝光の晶廊',
          custom: 'カスタム壁紙',
          off: '壁紙なし',
        },
        renderLabel: '描画モード',
        renderModes: { live: 'ライブ (60fps)', static: '静止画' },
        liveBadge: 'LIVE 60fps',
        videoBadge: 'LIVE MP4',
        parallaxLabel: '2.5D カーソル視差（奥行き追従）',
        uploadBtn: '画像 / 動画を追加',
        uploading: '読み込み中...',
        clearCustom: 'カスタム削除',
        dropHint: 'PNG / WebP / JPG / MP4 / WebM（最大 64 MiB）',
        customVideoTag: 'ライブ動画',
        customImageTag: '静止画',
        opticsTitle: '光学・アンビエント調整',
        blurLabel: '背景ぼかし',
        blurs: { 0: '鮮明', 6: '薄霧', 14: '柔らか', 24: '強ぼかし' },
        dimLabel: '背景の明るさ',
        dims: { '0.38': '極暗', '0.55': '暗め', '0.72': '標準', '0.88': '明るめ' },
        glassLabel: 'ガラス濃度',
        ambientMotion: '星屑と水面の微細パーティクル',
        cursorSpecular: 'カーソル追従スペキュラー光',
        sidebarArt: 'サイドバー 60fps 結晶モノリス演出',
        fontTitle: 'フォント',
        cloudFont: 'クラウド丸ゴシック（「晴空之室」と同書体・補完付き）',
        cloudFontDesc: 'Codex テーマ「晴空之室」の丸ゴシック体と、GB 2312 の全漢字を収録する補完フォント。UI・本文・設定に適用され、コードは等幅のままです。オフにすると DSH 標準フォントに戻ります。',
        orbTitle: 'クイックオーブ',
        orbVisible: 'フロート式クイックオーブを表示',
        orbCornerLabel: '配置位置',
        orbCorners: { composer: '入力欄の右上', 'bottom-right': 'ウィンドウ右下' },
        orbTipPreset: '質感切替',
        orbTipBlur: 'ぼかし切替',
        orbTipDim: '明るさ切替',
        orbTipSplash: 'スプラッシュ試写',
        orbTipMenu: 'クイックパネルを開く',
        splashTitle: '結晶起動画面',
        splashModes: { full: 'フル (4.4s)', fast: '高速 (2.3s)', off: 'オフ' },
        splashPreview: '今すぐ試写',
        splashSkip: 'クリックまたは Esc でスキップ',
        splashNoAuto: '次回から自動再生しない',
        resetAll: '初期設定に戻す',
        saved: '保存して反映しました',
        uploadedOk: '壁紙を読み込みました',
        resetOk: '初期設定に戻しました',
        restartWarn: 'DSH ホストが新しいルートを未読み込みです（HTTP {status}）。Cmd+Q で再起動してください。',
        quickPanelTitle: '星穹クイック設定',
        toastPreset: '質感：{val}',
        toastBlur: 'ぼかし：{val}',
        toastDim: '明るさ：{val}',
        toastSplashOff: '自動スプラッシュをオフにしました',
        restoreOriginal: '元のUIに戻す',
        restoreOriginalHint: 'テーマ効果をオフにして標準UIへ戻します。いつでも再度有効にできます。',
        toastRestoreOriginal: '元のUIに戻しました。左下のテーマボタンから再度有効にできます。',
        summaryOff: 'オフ',
        wpActiveTag: '使用中',
      },
      ko: {
        nav: '다페이위 테마',
        brandTitle: '다페이위 · 성궁 정요',
        brandSub: 'Hakimi 2.0 스타일 DSH 프로스트 글래스 UI 테마 (펫 제외)',
        enabledLabel: '테마 활성화',
        enabledDesc: '끄면 즉시 DSH 기본 화면으로 복원됩니다.',
        langLabel: '언어',
        langAuto: '시스템 설정 따름',
        presetTitle: '글래스 재질 프리셋',
        presetSub: '고래 메이드 팔레트에 맞춘 4가지 광학 프로스트 질감.',
        presets: {
          crystal: { name: '크리스탈', desc: '심해 사파이어 · 선명한 프리즘 광택' },
          velvet: { name: '벨벳', desc: '미드나잇 · 부드러운 골드 매트 글래스' },
          aurora: { name: '오로라', desc: '빙청 성해 · 시안-바이올렛 광채' },
          daylight: { name: '데이라이트', desc: '청해 백자 · 선명한 라이트 글래스' },
        },
        wallpaperTitle: '듀얼 배경화면 갤러리',
        wallpaperSub: '다크/라이트 와이드 일러스트와 로컬 이미지 및 MP4/WebM 동영상을 지원합니다.',
        wpModes: {
          auto: '재질에 자동 맞춤',
          'starlit-abyss': '쇄경 성해 수정전',
          'azure-veranda': '청해 아침 정랑',
          custom: '사용자 지정',
          off: '배경 없음',
        },
        renderLabel: '렌더 모드',
        renderModes: { live: '라이브 (60fps)', static: '정적' },
        liveBadge: 'LIVE 60fps',
        videoBadge: 'LIVE MP4',
        parallaxLabel: '2.5D 커서 시차 효과',
        uploadBtn: '이미지 / 동영상 가져오기',
        uploading: '가져오는 중...',
        clearCustom: '사용자 지정 삭제',
        dropHint: 'PNG / WebP / JPG / MP4 / WebM (최대 64 MiB)',
        customVideoTag: '라이브 영상',
        customImageTag: '정적 이미지',
        opticsTitle: '광학 및 분위기',
        blurLabel: '배경 흐림',
        blurs: { 0: '선명', 6: '옅음', 14: '부드러움', 24: '강함' },
        dimLabel: '배경 밝기',
        dims: { '0.38': '매우 어두움', '0.55': '어두움', '0.72': '보통', '0.88': '밝음' },
        glassLabel: '유리 농도',
        ambientMotion: '별빛 먼지 및 수면 윤슬 효과',
        cursorSpecular: '커서 추적 스페큘러 광택',
        sidebarArt: '사이드바 60fps 크리스탈 기하 연출',
        fontTitle: '글꼴',
        cloudFont: '클라우드 라운드 (Sunroom 테마 동일 · 보완 글꼴 포함)',
        cloudFontDesc: 'Codex 테마 “Sunroom”의 둥근 글꼴과 GB 2312 한자를 모두 덮는 보완 글꼴입니다. UI, 본문, 설정에 적용되며 코드는 고정폭을 유지합니다. 끄면 DSH 기본 글꼴로 돌아갑니다.',
        orbTitle: '퀵 컨트롤 오브',
        orbVisible: '플로팅 사파이어 퀵 오브 표시',
        orbCornerLabel: '오브 위치',
        orbCorners: { composer: '입력창 우상단', 'bottom-right': '창 우하단' },
        orbTipPreset: '재질 전환',
        orbTipBlur: '흐림 전환',
        orbTipDim: '밝기 전환',
        orbTipSplash: '스플래시 미리보기',
        orbTipMenu: '테마 퀵 패널 열기',
        splashTitle: '크리스탈 시작 스플래시',
        splashModes: { full: '전체 (4.4s)', fast: '빠름 (2.3s)', off: '끔' },
        splashPreview: '미리보기',
        splashSkip: '클릭 또는 Esc로 건너뛰기',
        splashNoAuto: '자동 재생 끄기',
        resetAll: '기본값 복원',
        saved: '저장 및 즉시 적용됨',
        uploadedOk: '배경화면이 적용되었습니다',
        resetOk: '기본값으로 복원됨',
        restartWarn: 'DSH 호스트가 새 플러그인 경로를 아직 불러오지 않았습니다 (HTTP {status}). Cmd+Q 후 다시 실행하세요.',
        quickPanelTitle: '성궁 퀵 패널',
        toastPreset: '재질: {val}',
        toastBlur: '흐림: {val}',
        toastDim: '밝기: {val}',
        toastSplashOff: '자동 스플래시가 꺼졌습니다',
        restoreOriginal: '원래 UI로 복원',
        restoreOriginalHint: '테마 효과를 끄고 기본 UI로 되돌립니다. 언제든 다시 켤 수 있습니다.',
        toastRestoreOriginal: '원래 UI로 복원했습니다. 왼쪽 아래의 테마 버튼을 눌러 다시 켤 수 있습니다.',
        summaryOff: '꺼짐',
        wpActiveTag: '사용 중',
      },
    };

    function resolveLangCode(pref) {
      if (pref && pref !== 'auto' && I18N_DICTS[pref]) return pref;
      try {
        const raw = String(document.documentElement.lang || navigator.language || 'zh-CN').toLowerCase();
        if (raw.startsWith('zh-tw') || raw.startsWith('zh-hk') || raw.startsWith('zh-hant')) return 'zh-TW';
        if (raw.startsWith('zh')) return 'zh-CN';
        if (raw.startsWith('ja')) return 'ja';
        if (raw.startsWith('ko')) return 'ko';
        return 'en';
      } catch {
        return 'zh-CN';
      }
    }

    function getCopy(pref) {
      return I18N_DICTS[resolveLangCode(pref)] || I18N_DICTS['zh-CN'];
    }

    // --- theme-css.js ---
    const GRAIN_SVG =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.055'/%3E%3C/svg%3E";

    function buildThemeCss() {
      return `
    /* --- Bundled webfonts: Cloud Round from Sunroom ("晴空之室") + Cloud Companion CN --- */
    @font-face {
      font-family: "AWT CloudRound";
      src: url("/dsh-abyssal-whale-theme/assets/fonts/sunroom-cloud-round.ttf") format("truetype");
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: "AWT CloudCompanion";
      src: url("/dsh-abyssal-whale-theme/assets/fonts/sunroom-cloud-supplement.woff2") format("woff2");
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
    /* Text & UI only — code, terminal, icons and the Latin brand font keep their own families.
       body needs !important because DSH's ThemePresenter writes user font families inline on body. */
    html[data-awt-enabled="1"][data-awt-font="1"] body {
      --dsh-font-family-text: "AWT CloudRound", "AWT CloudCompanion", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif !important;
      --dsw-font-family: "AWT CloudRound", "AWT CloudCompanion", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif !important;
    }

    /* ============================================================================
       dsh-abyssal-whale-theme — Four-Material Crystal Glassmorphic Stylesheet
       Strictly scoped under html[data-awt-enabled="1"] for instant zero-residue restore.
       ============================================================================ */

    /* --- Preset 1: Crystal (晶曜 · Deep Sapphire Starlit Prism) --- */
    html[data-awt-enabled="1"],
    html[data-awt-enabled="1"][data-awt-preset="crystal"] {
      color-scheme: dark;
      --awt-grain-img: url("${GRAIN_SVG}");
      --awt-grain-size: 120px 120px;
      --awt-blur-panel: 28px;
      --awt-sat-panel: 178%;
      --awt-blur-card: 22px;
      --awt-sat-card: 162%;
      --awt-spec-core: rgba(196, 232, 255, 0.16);
      --awt-spec-mid: rgba(108, 174, 255, 0.06);
      --awt-rim-cool: rgba(132, 206, 255, 0.62);
      --awt-rim-gold: rgba(242, 212, 152, 0.50);
      --awt-rim-warm: rgba(146, 176, 255, 0.52);
      --awt-bevel: rgba(196, 224, 255, 0.24);
      --awt-bg-fallback: #060d24;
      --awt-scrim-a: rgba(6, 14, 38, 0.56);
      --awt-scrim-b: rgba(10, 20, 52, 0.44);
      --awt-scrim-c: rgba(5, 11, 30, 0.62);
      --awt-glass-a: rgba(10, 22, 56, 0.66);
      --awt-glass-b: rgba(16, 30, 72, 0.58);
      --awt-glass-c: rgba(9, 18, 46, 0.66);
      --awt-sidebar-a: rgba(8, 18, 48, 0.72);
      --awt-sidebar-b: rgba(13, 25, 62, 0.64);
      --awt-sidebar-c: rgba(7, 15, 40, 0.74);
      --awt-bubble-a: rgba(22, 46, 102, 0.70);
      --awt-bubble-b: rgba(16, 34, 80, 0.66);
      --awt-composer-a: rgba(10, 22, 56, 0.78);
      --awt-composer-b: rgba(18, 34, 78, 0.72);
      --awt-code-bg: rgba(5, 12, 32, 0.78);
      --awt-modal-solid: rgba(10, 19, 46, 0.95);
      --awt-modal-card: rgba(18, 32, 70, 0.88);
      --awt-menu-solid: rgba(11, 21, 50, 0.94);
      --awt-accent: #7ec8ff;
      --awt-accent-gold: #f0d090;
      --awt-accent-soft: rgba(126, 200, 255, 0.16);
      --awt-accent-active: rgba(126, 200, 255, 0.24);
      --awt-ink-1: #eef5ff;
      --awt-ink-2: #c5d6f4;
      --awt-ink-3: #95add8;
      --awt-ink-4: #6f89b8;
      --awt-orb-bg: linear-gradient(145deg, rgba(24, 52, 118, 0.9), rgba(10, 22, 54, 0.94));
    }

    /* --- Preset 2: Velvet (丝绒 · Midnight Indigo & Warm Champagne Gold) --- */
    html[data-awt-enabled="1"][data-awt-preset="velvet"] {
      color-scheme: dark;
      --awt-grain-img: url("${GRAIN_SVG}");
      --awt-grain-size: 96px 96px;
      --awt-blur-panel: 34px;
      --awt-sat-panel: 146%;
      --awt-blur-card: 26px;
      --awt-sat-card: 140%;
      --awt-spec-core: rgba(250, 226, 178, 0.13);
      --awt-spec-mid: rgba(164, 184, 240, 0.05);
      --awt-rim-cool: rgba(158, 182, 238, 0.48);
      --awt-rim-gold: rgba(242, 210, 146, 0.64);
      --awt-rim-warm: rgba(212, 176, 198, 0.45);
      --awt-bevel: rgba(232, 212, 174, 0.24);
      --awt-bg-fallback: #080c1f;
      --awt-scrim-a: rgba(8, 11, 28, 0.66);
      --awt-scrim-b: rgba(12, 16, 38, 0.56);
      --awt-scrim-c: rgba(7, 9, 24, 0.72);
      --awt-glass-a: rgba(12, 18, 42, 0.76);
      --awt-glass-b: rgba(18, 22, 50, 0.72);
      --awt-glass-c: rgba(11, 15, 36, 0.78);
      --awt-sidebar-a: rgba(10, 15, 36, 0.80);
      --awt-sidebar-b: rgba(15, 20, 44, 0.76);
      --awt-sidebar-c: rgba(9, 13, 32, 0.82);
      --awt-bubble-a: rgba(26, 34, 68, 0.78);
      --awt-bubble-b: rgba(19, 25, 54, 0.75);
      --awt-composer-a: rgba(12, 18, 40, 0.84);
      --awt-composer-b: rgba(20, 26, 54, 0.80);
      --awt-code-bg: rgba(6, 9, 22, 0.85);
      --awt-modal-solid: rgba(12, 16, 36, 0.96);
      --awt-modal-card: rgba(22, 28, 56, 0.90);
      --awt-menu-solid: rgba(13, 17, 38, 0.95);
      --awt-accent: #e9c98a;
      --awt-accent-gold: #f6dfb0;
      --awt-accent-soft: rgba(233, 201, 138, 0.14);
      --awt-accent-active: rgba(233, 201, 138, 0.22);
      --awt-ink-1: #f5efe2;
      --awt-ink-2: #d2d8ea;
      --awt-ink-3: #a2acc8;
      --awt-ink-4: #7986a8;
      --awt-orb-bg: linear-gradient(145deg, rgba(36, 42, 82, 0.92), rgba(14, 18, 42, 0.96));
    }

    /* --- Preset 3: Aurora (极光 · Starlit Ice-Cyan & Periwinkle) --- */
    html[data-awt-enabled="1"][data-awt-preset="aurora"] {
      color-scheme: dark;
      --awt-grain-img: url("${GRAIN_SVG}");
      --awt-grain-size: 128px 128px;
      --awt-blur-panel: 26px;
      --awt-sat-panel: 196%;
      --awt-blur-card: 20px;
      --awt-sat-card: 178%;
      --awt-spec-core: rgba(164, 240, 255, 0.18);
      --awt-spec-mid: rgba(182, 152, 255, 0.08);
      --awt-rim-cool: rgba(114, 230, 255, 0.68);
      --awt-rim-gold: rgba(196, 176, 255, 0.56);
      --awt-rim-warm: rgba(238, 172, 232, 0.48);
      --awt-bevel: rgba(176, 228, 255, 0.28);
      --awt-bg-fallback: #060e28;
      --awt-scrim-a: rgba(6, 16, 44, 0.50);
      --awt-scrim-b: rgba(18, 18, 56, 0.40);
      --awt-scrim-c: rgba(8, 18, 48, 0.58);
      --awt-glass-a: rgba(10, 28, 66, 0.62);
      --awt-glass-b: rgba(24, 24, 72, 0.56);
      --awt-glass-c: rgba(14, 30, 68, 0.62);
      --awt-sidebar-a: rgba(8, 22, 54, 0.68);
      --awt-sidebar-b: rgba(22, 22, 64, 0.62);
      --awt-sidebar-c: rgba(10, 24, 56, 0.70);
      --awt-bubble-a: rgba(16, 52, 102, 0.66);
      --awt-bubble-b: rgba(34, 32, 92, 0.62);
      --awt-composer-a: rgba(10, 26, 62, 0.74);
      --awt-composer-b: rgba(28, 26, 78, 0.68);
      --awt-code-bg: rgba(5, 14, 36, 0.76);
      --awt-modal-solid: rgba(10, 20, 50, 0.94);
      --awt-modal-card: rgba(20, 32, 74, 0.86);
      --awt-menu-solid: rgba(12, 22, 54, 0.94);
      --awt-accent: #7ce8ff;
      --awt-accent-gold: #c7b8ff;
      --awt-accent-soft: rgba(124, 232, 255, 0.16);
      --awt-accent-active: rgba(154, 184, 255, 0.25);
      --awt-ink-1: #eef9ff;
      --awt-ink-2: #c6defa;
      --awt-ink-3: #96b4e2;
      --awt-ink-4: #7090c4;
      --awt-orb-bg: linear-gradient(145deg, rgba(16, 68, 128, 0.9), rgba(32, 24, 88, 0.94));
    }

    /* --- Preset 4: Daylight (星昼浅瓷 · Airy Porcelain Glacier Glass) --- */
    html[data-awt-enabled="1"][data-awt-preset="daylight"] {
      color-scheme: light;
      --awt-grain-img: linear-gradient(125deg, rgba(255, 255, 255, 0.38) 0%, rgba(255, 255, 255, 0) 45%, rgba(164, 214, 255, 0.10) 75%, rgba(255, 255, 255, 0.28) 100%);
      --awt-grain-size: 100% 100%;
      --awt-blur-panel: 26px;
      --awt-sat-panel: 176%;
      --awt-blur-card: 20px;
      --awt-sat-card: 164%;
      --awt-spec-core: rgba(255, 255, 255, 0.80);
      --awt-spec-mid: rgba(132, 194, 255, 0.18);
      --awt-rim-cool: rgba(66, 146, 244, 0.56);
      --awt-rim-gold: rgba(226, 178, 86, 0.44);
      --awt-rim-warm: rgba(140, 148, 238, 0.46);
      --awt-bevel: rgba(92, 134, 210, 0.26);
      --awt-bg-fallback: #e7f1fc;
      --awt-scrim-a: rgba(242, 248, 255, 0.46);
      --awt-scrim-b: rgba(236, 245, 255, 0.36);
      --awt-scrim-c: rgba(228, 240, 252, 0.48);
      --awt-glass-a: rgba(248, 252, 255, 0.74);
      --awt-glass-b: rgba(242, 248, 255, 0.68);
      --awt-glass-c: rgba(246, 250, 255, 0.74);
      --awt-sidebar-a: rgba(242, 248, 255, 0.78);
      --awt-sidebar-b: rgba(236, 244, 255, 0.72);
      --awt-sidebar-c: rgba(244, 248, 255, 0.78);
      --awt-bubble-a: rgba(226, 241, 255, 0.82);
      --awt-bubble-b: rgba(240, 246, 255, 0.78);
      --awt-composer-a: rgba(250, 253, 255, 0.84);
      --awt-composer-b: rgba(242, 248, 255, 0.78);
      --awt-code-bg: rgba(234, 242, 252, 0.86);
      --awt-modal-solid: rgba(248, 252, 255, 0.96);
      --awt-modal-card: rgba(238, 245, 254, 0.90);
      --awt-menu-solid: rgba(250, 253, 255, 0.96);
      --awt-accent: #2563eb;
      --awt-accent-gold: #c9963e;
      --awt-accent-soft: rgba(59, 130, 246, 0.12);
      --awt-accent-active: rgba(59, 130, 246, 0.18);
      --awt-ink-1: #13203d;
      --awt-ink-2: #2d426c;
      --awt-ink-3: #526a96;
      --awt-ink-4: #768cb4;
      --awt-orb-bg: linear-gradient(145deg, rgba(238, 247, 255, 0.94), rgba(212, 232, 255, 0.92));
    }

    /* --- Map theme palette to DSH native CSS design tokens (overrides both light/dark DSH body attr) --- */
    html[data-awt-enabled="1"],
    html[data-awt-enabled="1"] body,
    html[data-awt-enabled="1"] body[data-ds-dark-theme],
    html[data-awt-enabled="1"][data-awt-preset="daylight"] body,
    html[data-awt-enabled="1"][data-awt-preset="daylight"] body[data-ds-dark-theme] {
      --dsw-alias-bg-base: transparent;
      --dsw-alias-bg-layer-1: var(--awt-glass-a);
      --dsw-alias-bg-layer-2: var(--awt-glass-b);
      --dsw-alias-bg-layer-3: var(--awt-modal-card);
      --dsw-alias-bg-overlay: var(--awt-modal-solid);
      --dsw-alias-border-l1: var(--awt-bevel);
      --dsw-alias-border-l2: var(--awt-bevel);
      --dsw-alias-border-l2-darkmode-thin: var(--awt-bevel);
      --dsw-alias-border-l3: var(--awt-rim-gold);
      --dsw-alias-label-primary: var(--awt-ink-1);
      --dsw-alias-label-primary-bluish: var(--awt-ink-1);
      --dsw-alias-label-secondary: var(--awt-ink-2);
      --dsw-alias-label-tertiary: var(--awt-ink-3);
      --dsw-alias-label-caption: var(--awt-ink-4);
      --dsw-alias-brand-primary: var(--awt-accent);
      --dsw-alias-brand-primary-soft: var(--awt-accent-soft);
      --dsw-alias-brand-text: var(--awt-ink-1);
      --dsw-alias-state-business-primary: var(--awt-accent);
      --dsw-alias-state-business-tertiary: var(--awt-accent-soft);
      --dsw-alias-button-primary-fill: var(--awt-accent);
      --dsw-alias-button-primary-hover: var(--awt-accent-gold);
      --dsw-alias-button-elevated-fill: var(--awt-glass-a);
      --dsw-alias-button-floating-fill: var(--awt-modal-card);
      --dsw-alias-button-floating-hover: var(--awt-accent-active);
      --dsw-alias-interactive-bg-hover: var(--awt-accent-soft);
      --dsw-alias-interactive-bg-active: var(--awt-accent-active);
      --dsw-focus-ring-color: var(--awt-accent);
      --dsw-alias-markdown-code-block: var(--awt-code-bg);
      --dsw-alias-markdown-inline-code: var(--awt-accent-soft);
      --dsw-alias-markdown-tag: var(--awt-accent-active);
      --dsw-specific-sidebar-fill: transparent;
      --dsw-specific-sidebar-nav-item-hover: var(--awt-accent-soft);
      --dsw-specific-sidebar-nav-item-active: var(--awt-accent-active);
      --dsw-specific-input-major: var(--awt-composer-a);
      --dsw-specific-bubble: var(--awt-bubble-a);
      --dsw-specific-bubble-highlight: var(--awt-accent-active);
      --dsw-specific-selector: var(--awt-modal-card);
      --dsw-specific-menu: var(--awt-menu-solid);
      --dsw-menu-surface-fill: var(--awt-menu-solid);
      --dsw-alias-scrollbar-bg-l1: rgba(132, 184, 255, 0.22);
      --dsw-alias-scrollbar-bg-l2: rgba(132, 184, 255, 0.36);
      --dsw-alias-scrollbar-hover-l1: rgba(154, 206, 255, 0.42);
      --dsw-alias-scrollbar-hover-l2: rgba(154, 206, 255, 0.56);
      color: var(--awt-ink-1);
    }

    html[data-awt-enabled="1"][data-awt-preset="daylight"] body,
    html[data-awt-enabled="1"][data-awt-preset="daylight"] body[data-ds-dark-theme] {
      --dsw-alias-button-primary-fill: #2563eb;
      --dsw-alias-button-primary-hover: #1d4ed8;
      --dsw-alias-brand-text: #ffffff;
      --dsw-alias-scrollbar-bg-l1: rgba(56, 108, 194, 0.22);
      --dsw-alias-scrollbar-bg-l2: rgba(56, 108, 194, 0.36);
      --dsw-alias-scrollbar-hover-l1: rgba(37, 99, 235, 0.45);
      --dsw-alias-scrollbar-hover-l2: rgba(37, 99, 235, 0.58);
    }

    /* --- Stacking context & transparent structural shells (dsh-maid-overlay compatible) --- */
    html[data-awt-enabled="1"] body {
      isolation: isolate;
      background: transparent !important;
      background-color: var(--awt-bg-fallback) !important;
    }

    html[data-awt-enabled="1"] #root,
    html[data-awt-enabled="1"] [class*="_frame"],
    html[data-awt-enabled="1"] :is([data-pane="conversation"], [data-slot="conversation"], [data-dsh-surface="conversation"], [data-dsh-part="scrollport"], [data-conversation-scroll], [class*="centerCol"]) {
      background: transparent !important;
      background-color: transparent !important;
    }

    html[data-awt-enabled="1"] [data-maid-overlay-active="1"],
    html[data-awt-enabled="1"] [data-maid-overlay-active="1"] > [class*="_root"],
    html[data-awt-enabled="1"] [data-maid-overlay-active="1"] > [data-slot="main"] > [class*="_root"],
    html[data-awt-enabled="1"] [data-composer-seat] {
      background: transparent !important;
      background-color: transparent !important;
      background-image: none !important;
    }

    /* --- Background wallpaper layer (z-index: -2 sits behind dsh-maid-overlay stage at z-index: -1) --- */
    #dsh-awt-bg-layer {
      position: fixed;
      inset: 0;
      z-index: -2;
      pointer-events: none;
      overflow: hidden;
      background: var(--awt-bg-fallback, #060d24);
      user-select: none;
    }

    #dsh-awt-bg-layer .awt-bg-stage {
      position: absolute;
      top: 0;
      bottom: 0;
      left: calc(var(--awt-sidebar-w, 0px) * 0.22);
      right: 0;
      overflow: hidden;
      opacity: 0;
      transition: opacity 480ms cubic-bezier(0.22, 0.78, 0.2, 1);
      will-change: opacity;
    }

    #dsh-awt-bg-layer .awt-bg-stage.is-active {
      opacity: 1;
    }

    #dsh-awt-bg-layer .awt-bg-media {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: right center;
      transform: scale(var(--awt-bg-scale, 1));
      filter: blur(var(--awt-bg-blur, 0px)) brightness(var(--awt-bg-dim, 0.72));
      transition: filter 220ms ease, transform 280ms ease;
    }

    #dsh-awt-bg-layer .awt-live-gl {
      z-index: 0;
    }

    #dsh-awt-bg-layer .awt-live-fx {
      z-index: 1;
      pointer-events: none;
      filter: brightness(var(--awt-bg-dim, 0.72));
    }

    /* Fallback left fill when shifted right for sidebar framing */
    #dsh-awt-bg-layer .awt-bg-underfill {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center center;
      filter: blur(28px) brightness(calc(var(--awt-bg-dim, 0.72) * 0.72));
      transform: scale(1.08);
      opacity: 0.75;
    }

    #dsh-awt-bg-layer .awt-bg-scrim {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(ellipse 68% 64% at 18% 12%, var(--awt-spec-mid), transparent 68%),
        linear-gradient(108deg, var(--awt-scrim-a) 0%, var(--awt-scrim-b) 48%, rgba(0, 0, 0, 0.08) 82%, var(--awt-scrim-c) 100%);
    }

    html[data-awt-enabled="1"][data-awt-preset="daylight"] #dsh-awt-bg-layer .awt-bg-scrim {
      background:
        radial-gradient(ellipse 64% 58% at 18% 14%, rgba(255, 255, 255, 0.42), transparent 68%),
        linear-gradient(108deg, var(--awt-scrim-a) 0%, var(--awt-scrim-b) 50%, rgba(255, 255, 255, 0.06) 84%, var(--awt-scrim-c) 100%);
    }

    #dsh-awt-ambient-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      opacity: 0.85;
    }

    /* --- Left Sidebar: Crystal Glass Panel + Abstract Art Host --- */
    html[data-awt-enabled="1"] :is([data-pane="sidebar"], [class*="sidebarCol"]) {
      position: relative;
      border-right: 1px solid var(--awt-bevel) !important;
      background: transparent !important;
      box-shadow: 6px 0 32px rgba(4, 10, 32, 0.28), inset -1px 0 0 var(--awt-rim-cool);
    }

    html[data-awt-enabled="1"][data-awt-preset="daylight"] :is([data-pane="sidebar"], [class*="sidebarCol"]) {
      box-shadow: 6px 0 28px rgba(34, 72, 138, 0.10), inset -1px 0 0 rgba(255, 255, 255, 0.85);
    }

    html[data-awt-enabled="1"] :is([data-pane="sidebar"], [class*="sidebarCol"]) > div {
      position: relative;
      isolation: isolate;
      overflow: hidden;
      background-color: transparent !important;
      background-image:
        var(--awt-grain-img),
        linear-gradient(180deg, var(--awt-sidebar-a) 0%, var(--awt-sidebar-b) 52%, var(--awt-sidebar-c) 100%) !important;
      background-size: var(--awt-grain-size), 100% 100% !important;
      background-repeat: repeat, no-repeat !important;
      -webkit-backdrop-filter: blur(var(--awt-blur-panel)) saturate(var(--awt-sat-panel));
      backdrop-filter: blur(var(--awt-blur-panel)) saturate(var(--awt-sat-panel));
    }

    html[data-awt-enabled="1"] :is([data-pane="sidebar"], [class*="sidebarCol"]) > div > :not([data-awt-sidebar-art]):not([role="tooltip"]) {
      position: relative;
      z-index: 2;
    }

    html[data-awt-enabled="1"] :is([data-pane="sidebar"], [class*="sidebarCol"]) [class*="fade"] {
      background: none !important;
    }

    html[data-awt-enabled="1"] :is([data-pane="sidebar"], [class*="sidebarCol"]) [data-active="true"] {
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 2px 0 0 var(--awt-accent), 0 4px 12px rgba(4, 10, 32, 0.22);
    }

    [data-awt-sidebar-art] {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      z-index: 0 !important;
      pointer-events: none !important;
      opacity: 0.72;
    }

    /* --- Right Details Pane --- */
    html[data-awt-enabled="1"] :is([data-pane="details"], [class*="detailsCol"]) {
      background-color: transparent !important;
      background-image:
        var(--awt-grain-img),
        linear-gradient(180deg, var(--awt-sidebar-a) 0%, var(--awt-sidebar-b) 55%, var(--awt-sidebar-c) 100%) !important;
      border-left: 1px solid var(--awt-bevel) !important;
      -webkit-backdrop-filter: blur(var(--awt-blur-panel)) saturate(var(--awt-sat-panel));
      backdrop-filter: blur(var(--awt-blur-panel)) saturate(var(--awt-sat-panel));
    }

    /* --- Top Header & Tabs --- */
    html[data-awt-enabled="1"] :is([data-pane="conversation"], [class*="centerCol"]) header[class*="header"] {
      background: linear-gradient(180deg, var(--awt-glass-a) 0%, rgba(0, 0, 0, 0) 100%) !important;
      border-bottom: 1px solid var(--awt-bevel);
      -webkit-backdrop-filter: blur(16px) saturate(145%);
      backdrop-filter: blur(16px) saturate(145%);
    }

    html[data-awt-enabled="1"] :is([data-pane="conversation"], [class*="centerCol"]) button[class*="tabActive"] {
      color: var(--awt-ink-1) !important;
      border-bottom-color: var(--awt-accent) !important;
      text-shadow: 0 0 12px var(--awt-spec-core);
    }

    /* --- Composer Card: Signature Crystal Bevel + Cursor Specular Sheen --- */
    html[data-awt-enabled="1"] [data-composer-card] {
      background-color: transparent !important;
      background-image:
        radial-gradient(280px circle at var(--awt-mx, -999px) var(--awt-my, -999px), var(--awt-spec-core), var(--awt-spec-mid) 46%, transparent 74%),
        var(--awt-grain-img),
        linear-gradient(90deg, transparent 8%, var(--awt-rim-cool) 34%, var(--awt-rim-gold) 50%, var(--awt-rim-warm) 68%, transparent 92%),
        linear-gradient(155deg, var(--awt-composer-a) 0%, var(--awt-composer-b) 100%) !important;
      background-size: 100% 100%, var(--awt-grain-size), 100% 1px, 100% 100% !important;
      background-repeat: no-repeat, repeat, no-repeat, no-repeat !important;
      background-position: 0 0, 0 0, top center, 0 0 !important;
      border: 1px solid var(--awt-bevel) !important;
      -webkit-backdrop-filter: blur(var(--awt-blur-card)) saturate(var(--awt-sat-card));
      backdrop-filter: blur(var(--awt-blur-card)) saturate(var(--awt-sat-card));
      box-shadow:
        0 8px 30px rgba(4, 10, 32, 0.34),
        inset 0 1px 0 rgba(255, 255, 255, 0.22),
        inset 0 -1px 0 rgba(126, 200, 255, 0.14) !important;
      transition: border-color 180ms ease, box-shadow 200ms ease;
    }

    html[data-awt-enabled="1"][data-awt-preset="daylight"] [data-composer-card] {
      box-shadow:
        0 10px 30px rgba(32, 72, 138, 0.14),
        inset 0 1px 0 rgba(255, 255, 255, 0.92),
        inset 0 -1px 0 rgba(88, 148, 240, 0.16) !important;
    }

    html[data-awt-enabled="1"] [data-composer-card]:focus-within {
      border-color: var(--awt-rim-cool) !important;
      box-shadow:
        0 10px 34px rgba(4, 10, 32, 0.42),
        0 0 0 1px var(--awt-accent-soft),
        0 0 22px var(--awt-accent-soft),
        inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
    }

    /* --- User Message Bubbles --- */
    html[data-awt-enabled="1"] [class*="userRow"] [class*="bubble"] {
      background-color: transparent !important;
      background-image:
        radial-gradient(220px circle at var(--awt-mx, -999px) var(--awt-my, -999px), var(--awt-spec-core), transparent 72%),
        linear-gradient(145deg, var(--awt-bubble-a) 0%, var(--awt-bubble-b) 100%) !important;
      border: 1px solid var(--awt-bevel) !important;
      -webkit-backdrop-filter: blur(var(--awt-blur-card)) saturate(var(--awt-sat-card));
      backdrop-filter: blur(var(--awt-blur-card)) saturate(var(--awt-sat-card));
      box-shadow: 0 6px 20px rgba(4, 10, 32, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.22);
    }

    html[data-awt-enabled="1"][data-awt-preset="daylight"] [class*="userRow"] [class*="bubble"] {
      box-shadow: 0 6px 18px rgba(32, 72, 138, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.90);
    }

    /* --- Markdown Readability Halo & Code Blocks --- */
    html[data-awt-enabled="1"] [class*="markdown"] pre {
      background: var(--awt-code-bg) !important;
      border: 1px solid var(--awt-bevel) !important;
      border-radius: 10px;
      -webkit-backdrop-filter: blur(14px) saturate(135%);
      backdrop-filter: blur(14px) saturate(135%);
    }

    html[data-awt-enabled="1"] [class*="markdown"] :not(pre) > code {
      background: var(--awt-accent-soft) !important;
      border: 1px solid var(--awt-bevel);
      border-radius: 5px;
    }

    html[data-awt-enabled="1"][data-awt-cursor="0"] [data-composer-card],
    html[data-awt-enabled="1"][data-awt-cursor="0"] [class*="userRow"] [class*="bubble"] {
      --awt-mx: -9999px !important;
      --awt-my: -9999px !important;
    }

    /* --- High-opacity Frosted Dialogs, Menus, Popovers & Cordis Panel (ZERO bleed-through) --- */
    html[data-awt-enabled="1"] :is([role="dialog"], [role="alertdialog"], [data-cordis-panel]) {
      --dsw-alias-bg-base: var(--awt-modal-solid);
      --dsw-alias-bg-layer-1: var(--awt-modal-card);
      --dsw-alias-bg-layer-2: var(--awt-modal-solid);
      --dsw-alias-bg-overlay: var(--awt-modal-solid);
      --dsw-specific-input-major: var(--awt-modal-card);
      background-color: var(--awt-modal-solid) !important;
      background-image:
        var(--awt-grain-img),
        linear-gradient(90deg, transparent 10%, var(--awt-rim-cool) 38%, var(--awt-rim-gold) 52%, var(--awt-rim-warm) 68%, transparent 90%),
        linear-gradient(160deg, var(--awt-modal-solid) 0%, var(--awt-modal-card) 100%) !important;
      background-size: var(--awt-grain-size), 100% 1px, 100% 100% !important;
      background-repeat: repeat, no-repeat, no-repeat !important;
      background-position: 0 0, top center, 0 0 !important;
      border: 1px solid var(--awt-bevel) !important;
      -webkit-backdrop-filter: blur(40px) saturate(165%) !important;
      backdrop-filter: blur(40px) saturate(165%) !important;
      box-shadow: 0 22px 64px rgba(3, 8, 28, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
    }

    html[data-awt-enabled="1"] :is([role="menu"], [role="listbox"], [data-radix-popper-content-wrapper] > div) {
      --dsw-alias-bg-base: var(--awt-menu-solid);
      --dsw-specific-menu: var(--awt-menu-solid);
      --dsw-specific-input-major: var(--awt-modal-card);
      background-color: var(--awt-menu-solid) !important;
      border: 1px solid var(--awt-bevel) !important;
      -webkit-backdrop-filter: blur(30px) saturate(160%) !important;
      backdrop-filter: blur(30px) saturate(160%) !important;
      box-shadow: 0 14px 40px rgba(3, 8, 28, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.20) !important;
    }

    html[data-awt-enabled="1"][data-awt-preset="daylight"] :is([role="dialog"], [role="alertdialog"], [data-cordis-panel], [role="menu"], [role="listbox"]) {
      box-shadow: 0 20px 52px rgba(24, 58, 118, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
    }

    /* Subtle glass scrollbars */
    html[data-awt-enabled="1"] ::-webkit-scrollbar {
      width: 7px;
      height: 7px;
    }
    html[data-awt-enabled="1"] ::-webkit-scrollbar-track {
      background: transparent;
    }
    html[data-awt-enabled="1"] ::-webkit-scrollbar-thumb {
      background: var(--dsw-alias-scrollbar-bg-l1);
      border-radius: 999px;
    }
    html[data-awt-enabled="1"] ::-webkit-scrollbar-thumb:hover {
      background: var(--dsw-alias-scrollbar-hover-l2);
    }

    /* --- Quick Orb & Satellite Arc --- */
    #dsh-awt-orb-root {
      position: fixed;
      z-index: 9400;
      pointer-events: none;
      font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", sans-serif);
    }
    #dsh-awt-orb-root[hidden] {
      display: none !important;
    }
    .awt-orb-cluster {
      position: relative;
      width: 40px;
      height: 40px;
      pointer-events: auto;
    }
    .awt-orb-main {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--awt-rim-cool, rgba(132, 206, 255, 0.65));
      background: var(--awt-orb-bg, linear-gradient(145deg, rgba(24, 52, 118, 0.9), rgba(10, 22, 54, 0.94)));
      color: var(--awt-ink-1, #eef5ff);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      box-shadow:
        0 6px 20px rgba(4, 10, 32, 0.42),
        0 0 18px var(--awt-accent-soft, rgba(126, 200, 255, 0.2)),
        inset 0 1px 0 rgba(255, 255, 255, 0.34);
      -webkit-backdrop-filter: blur(18px) saturate(165%);
      backdrop-filter: blur(18px) saturate(165%);
      transition: transform 200ms cubic-bezier(0.22, 1.25, 0.36, 1), box-shadow 180ms ease;
    }
    .awt-orb-main:hover {
      transform: scale(1.08);
      box-shadow:
        0 8px 24px rgba(4, 10, 32, 0.5),
        0 0 24px var(--awt-rim-cool, rgba(132, 206, 255, 0.4)),
        inset 0 1px 0 rgba(255, 255, 255, 0.48);
    }
    .awt-orb-main:focus-visible {
      outline: 2px solid var(--awt-accent, #7ec8ff);
      outline-offset: 2px;
    }
    .awt-orb-sat {
      position: absolute;
      left: 5px;
      top: 5px;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 1px solid var(--awt-bevel, rgba(196, 224, 255, 0.3));
      background: var(--awt-modal-solid, rgba(10, 19, 46, 0.94));
      color: var(--awt-ink-1, #eef5ff);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      opacity: 0;
      transform: translate(0px, 0px) scale(0.45);
      pointer-events: none;
      box-shadow: 0 6px 16px rgba(4, 10, 32, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.25);
      -webkit-backdrop-filter: blur(16px) saturate(160%);
      backdrop-filter: blur(16px) saturate(160%);
      transition: transform 240ms cubic-bezier(0.22, 1.25, 0.36, 1), opacity 180ms ease, border-color 150ms ease;
    }
    .awt-orb-cluster.is-open .awt-orb-sat,
    .awt-orb-cluster:hover .awt-orb-sat,
    .awt-orb-cluster:focus-within .awt-orb-sat {
      opacity: 1;
      pointer-events: auto;
      transform: translate(var(--sx, 0px), var(--sy, 0px)) scale(1);
    }
    .awt-orb-sat:hover {
      border-color: var(--awt-rim-cool, #7ec8ff);
      transform: translate(var(--sx, 0px), var(--sy, 0px)) scale(1.14) !important;
    }
    #dsh-awt-orb-root[hidden] + .awt-orb-popover { display: none !important; }
    .awt-orb-popover .awt-qp-actions {
      flex-wrap: wrap;
    }
    .awt-orb-popover .awt-qp-actions .awt-qp-btn {
      min-width: 76px;
    }
    .awt-qp-btn.is-original {
      border-color: var(--awt-rim-cool, rgba(132, 206, 255, 0.65));
    }
    .awt-qp-btn.is-original { display: inline-flex; align-items: center; justify-content: center; gap: 5px; }
    .awt-sidebar-restore[hidden] { display: none !important; }
    .awt-sidebar-restore:hover {
      background: var(--awt-accent-soft, rgba(126, 200, 255, 0.14)) !important;
      color: var(--awt-accent, #7ec8ff) !important;
      opacity: 1 !important;
    }
    .awt-sidebar-restore:focus-visible {
      outline: 2px solid var(--awt-accent, #7ec8ff);
      outline-offset: 1px;
    }
    .awt-orb-popover {
      position: fixed;
      z-index: 9410;
      width: 288px;
      padding: 12px 14px;
      border-radius: 14px;
      border: 1px solid var(--awt-bevel, rgba(196, 224, 255, 0.28));
      background: var(--awt-modal-solid, rgba(10, 19, 46, 0.95));
      color: var(--awt-ink-1, #eef5ff);
      box-shadow: 0 18px 48px rgba(3, 8, 28, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.22);
      -webkit-backdrop-filter: blur(32px) saturate(170%);
      backdrop-filter: blur(32px) saturate(170%);
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 12px;
      pointer-events: auto;
    }
    .awt-orb-popover[hidden] {
      display: none !important;
    }
    .awt-qp-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-weight: 600;
      font-size: 12.5px;
      color: var(--awt-ink-1, #eef5ff);
    }
    .awt-qp-row {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .awt-qp-label {
      font-size: 11px;
      color: var(--awt-ink-3, #95add8);
    }
    .awt-qp-seg {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 5px;
    }
    .awt-qp-chip {
      height: 26px;
      border-radius: 7px;
      border: 1px solid var(--awt-bevel, rgba(196, 224, 255, 0.22));
      background: transparent;
      color: var(--awt-ink-2, #c5d6f4);
      font-size: 11px;
      cursor: pointer;
      padding: 0 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: all 140ms ease;
    }
    .awt-qp-chip:hover {
      border-color: var(--awt-rim-cool, #7ec8ff);
      background: var(--awt-accent-soft, rgba(126, 200, 255, 0.14));
    }
    .awt-qp-chip.is-active {
      border-color: var(--awt-accent, #7ec8ff);
      background: var(--awt-accent-active, rgba(126, 200, 255, 0.24));
      color: var(--awt-ink-1, #eef5ff);
      font-weight: 600;
    }
    .awt-qp-actions {
      display: flex;
      gap: 6px;
      padding-top: 2px;
    }
    .awt-qp-btn {
      flex: 1;
      height: 28px;
      border-radius: 8px;
      border: 1px solid var(--awt-bevel, rgba(196, 224, 255, 0.25));
      background: var(--awt-accent-soft, rgba(126, 200, 255, 0.14));
      color: var(--awt-ink-1, #eef5ff);
      font-size: 11.5px;
      font-weight: 500;
      cursor: pointer;
    }
    .awt-qp-btn:hover {
      border-color: var(--awt-accent, #7ec8ff);
      background: var(--awt-accent-active, rgba(126, 200, 255, 0.24));
    }
    .awt-toast {
      position: fixed;
      z-index: 9420;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%) translateY(8px);
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid var(--awt-rim-cool, rgba(132, 206, 255, 0.45));
      background: var(--awt-modal-solid, rgba(10, 19, 46, 0.94));
      color: var(--awt-ink-1, #eef5ff);
      font-size: 12px;
      box-shadow: 0 10px 28px rgba(3, 8, 28, 0.42);
      opacity: 0;
      pointer-events: none;
      transition: opacity 180ms ease, transform 180ms ease;
    }
    .awt-toast.is-show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    /* --- Crystal Splash Overlay --- */
    #dsh-awt-splash {
      position: fixed;
      inset: 0;
      z-index: 2147483600;
      background: #060b1d;
      overflow: hidden;
      transition: opacity 420ms ease, transform 520ms cubic-bezier(0.22, 0.78, 0.2, 1);
      user-select: none;
      cursor: pointer;
    }
    #dsh-awt-splash[data-tone="light"] {
      background: #edf5ff;
    }
    #dsh-awt-splash.is-leaving {
      opacity: 0;
      transform: translateY(-18px) scale(1.02);
      pointer-events: none;
    }
    #dsh-awt-splash canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .awt-splash-controls {
      position: absolute;
      right: 24px;
      bottom: 22px;
      display: flex;
      align-items: center;
      gap: 10px;
      z-index: 2;
      font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif);
    }
    .awt-splash-hint {
      font-size: 12px;
      color: rgba(214, 232, 255, 0.76);
      letter-spacing: 0.02em;
    }
    #dsh-awt-splash[data-tone="light"] .awt-splash-hint {
      color: rgba(28, 48, 92, 0.76);
    }
    .awt-splash-btn {
      height: 28px;
      padding: 0 12px;
      border-radius: 999px;
      border: 1px solid rgba(152, 206, 255, 0.42);
      background: rgba(12, 24, 58, 0.68);
      color: #e8f3ff;
      font-size: 11.5px;
      cursor: pointer;
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
    }
    #dsh-awt-splash[data-tone="light"] .awt-splash-btn {
      border-color: rgba(48, 108, 212, 0.35);
      background: rgba(246, 251, 255, 0.82);
      color: #162952;
    }
    .awt-splash-btn:hover {
      border-color: rgba(242, 212, 152, 0.75);
    }
    `;
    }

    // --- live-wallpaper.js ---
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

    // --- wallpaper.js ---
    function createWallpaperController() {
      let layerEl = null;
      let ambientCanvas = null;
      let activeStage = null;
      let activeLive = null;
      let activeKey = '';
      let currentUrl = '';
      let currentKind = '';
      let sidebarObs = null;
      let observedSidebar = null;
      let animRaf = 0;
      let motionEnabled = true;
      let parallaxEnabled = true;
      let presetTone = 'dark';
      let particles = [];
      let hiddenHandler = null;

      function ensureLayer() {
        if (layerEl && layerEl.isConnected) return layerEl;
        layerEl = document.getElementById('dsh-awt-bg-layer');
        if (!layerEl) {
          layerEl = document.createElement('div');
          layerEl.id = 'dsh-awt-bg-layer';
          layerEl.setAttribute('aria-hidden', 'true');
          const scrim = document.createElement('div');
          scrim.className = 'awt-bg-scrim';
          ambientCanvas = document.createElement('canvas');
          ambientCanvas.id = 'dsh-awt-ambient-canvas';
          layerEl.append(scrim, ambientCanvas);
          document.body.prepend(layerEl);
        } else {
          ambientCanvas = layerEl.querySelector('#dsh-awt-ambient-canvas');
        }
        if (!hiddenHandler) {
          hiddenHandler = () => {
            syncPlayback();
            if (document.hidden) stopAmbient();
            else if (motionEnabled && !activeLive && currentKind !== 'video' && layerEl && !layerEl.hidden) startAmbient();
          };
          document.addEventListener('visibilitychange', hiddenHandler);
        }
        return layerEl;
      }

      function syncSidebarWidth() {
        const sb = document.querySelector(':is([data-pane="sidebar"], [class*="sidebarCol"])');
        if (sb && layerEl) {
          const rect = sb.getBoundingClientRect();
          const w = Math.max(0, Math.min(420, Math.round(rect.width)));
          layerEl.style.setProperty('--awt-sidebar-w', `${w}px`);
          if (observedSidebar !== sb && typeof ResizeObserver === 'function') {
            if (!sidebarObs) sidebarObs = new ResizeObserver(syncSidebarWidth);
            if (observedSidebar) sidebarObs.unobserve(observedSidebar);
            observedSidebar = sb;
            sidebarObs.observe(sb);
          }
        } else if (layerEl) {
          layerEl.style.setProperty('--awt-sidebar-w', '0px');
        }
      }

      function syncPlayback() {
        if (activeLive) {
          activeLive.setPaused(Boolean(document.hidden || !layerEl || layerEl.hidden));
        }
        if (!layerEl) return;
        const vids = layerEl.querySelectorAll('video');
        for (const v of vids) {
          try {
            if (document.hidden || layerEl.hidden) v.pause();
            else {
              const p = v.play();
              if (p && typeof p.catch === 'function') p.catch(() => {});
            }
          } catch {}
        }
      }

      function initParticles(w, h) {
        const count = Math.min(46, Math.max(18, Math.round((w * h) / 42000)));
        particles = [];
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 0.7 + Math.random() * 2.1,
            vx: -0.06 + Math.random() * 0.14,
            vy: -0.18 - Math.random() * 0.24,
            phase: Math.random() * Math.PI * 2,
            speed: 0.01 + Math.random() * 0.022,
            gold: Math.random() < 0.26,
          });
        }
      }

      function stopAmbient() {
        if (animRaf) {
          cancelAnimationFrame(animRaf);
          animRaf = 0;
        }
        if (ambientCanvas && typeof ambientCanvas.getContext === 'function') {
          const c = ambientCanvas.getContext('2d');
          if (c) c.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
        }
      }

      function reducedMotion() {
        try {
          return typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        } catch {
          return false;
        }
      }

      function startAmbient() {
        // Rich video & Live WebGL2 stages already include cinematic motion; avoid redundant dots
        if (activeLive || currentKind === 'video') {
          stopAmbient();
          return;
        }
        if (!ambientCanvas || typeof ambientCanvas.getContext !== 'function') return;
        if (animRaf || !motionEnabled || document.hidden || reducedMotion()) return;
        const ctx = ambientCanvas.getContext('2d');
        if (!ctx) return;

        const tick = () => {
          if (activeLive || !motionEnabled || !layerEl || layerEl.hidden || document.hidden) {
            animRaf = 0;
            return;
          }
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          const w = Math.max(320, window.innerWidth || 1280);
          const h = Math.max(240, window.innerHeight || 720);
          const pw = Math.round(w * dpr);
          const ph = Math.round(h * dpr);
          if (ambientCanvas.width !== pw || ambientCanvas.height !== ph) {
            ambientCanvas.width = pw;
            ambientCanvas.height = ph;
            initParticles(w, h);
          } else if (!particles.length) {
            initParticles(w, h);
          }

          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, w, h);

          for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;
            p.phase += p.speed;
            if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
            if (p.x < -10) p.x = w + 10;
            if (p.x > w + 10) p.x = -10;
            const alpha = (0.28 + 0.42 * (0.5 + 0.5 * Math.sin(p.phase))) * (presetTone === 'light' ? 0.55 : 0.85);
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            if (presetTone === 'light') {
              ctx.fillStyle = p.gold
                ? `rgba(228, 186, 98, ${alpha * 0.65})`
                : `rgba(110, 178, 255, ${alpha * 0.7})`;
            } else {
              ctx.fillStyle = p.gold
                ? `rgba(248, 222, 158, ${alpha})`
                : `rgba(148, 214, 255, ${alpha})`;
            }
            ctx.fill();
          }
          animRaf = requestAnimationFrame(tick);
        };
        animRaf = requestAnimationFrame(tick);
      }

      function applyOptics(state) {
        const blur = Math.max(0, Math.min(24, Number(state.bgBlur) || 0));
        const scale = blur <= 0 ? 1 : blur <= 6 ? 1.03 : blur <= 14 ? 1.06 : 1.09;
        const dim = Math.max(0.25, Math.min(1, Number(state.bgDim) || 0.72));
        const root = document.documentElement;
        root.style.setProperty('--awt-bg-blur', `${blur}px`);
        root.style.setProperty('--awt-bg-scale', String(scale));
        root.style.setProperty('--awt-bg-dim', String(dim));
        root.style.setProperty('--awt-glass-density', String(state.glassOpacity ?? 1));
      }

      function buildStaticOrVideoStage(kind, url, fallbackUrl) {
        const stage = document.createElement('div');
        stage.className = 'awt-bg-stage';
        if (kind === 'video') {
          const under = document.createElement('img');
          under.className = 'awt-bg-underfill';
          under.alt = '';
          under.src = fallbackUrl;
          const vid = document.createElement('video');
          vid.className = 'awt-bg-media';
          vid.src = url;
          if (fallbackUrl) vid.poster = fallbackUrl;
          vid.autoplay = true;
          vid.loop = true;
          vid.muted = true;
          vid.playsInline = true;
          vid.preload = 'auto';
          vid.addEventListener('canplay', () => {
            if (stage.isConnected && !document.hidden) {
              const p = vid.play();
              if (p && typeof p.catch === 'function') p.catch(() => {});
            }
          });
          vid.addEventListener('error', () => {
            if (stage.isConnected && fallbackUrl) {
              const img = document.createElement('img');
              img.className = 'awt-bg-media';
              img.alt = '';
              img.src = fallbackUrl;
              vid.replaceWith(img);
            }
          });
          stage.append(under, vid);
        } else {
          const under = document.createElement('img');
          under.className = 'awt-bg-underfill';
          under.alt = '';
          under.src = url;
          const img = document.createElement('img');
          img.className = 'awt-bg-media';
          img.alt = '';
          img.decoding = 'async';
          img.src = url;
          stage.append(under, img);
        }
        return stage;
      }

      function disposeLive(liveObj) {
        if (!liveObj) return;
        try { liveObj.dispose(); } catch {}
      }

      function update(snapshot, fallbackStaticUrl) {
        const st = snapshot.state;
        presetTone = st.preset === 'daylight' ? 'light' : 'dark';
        motionEnabled = Boolean(st.enabled && st.ambientMotion);
        parallaxEnabled = st.parallax !== false;
        applyOptics(st);

        if (!st.enabled) {
          if (layerEl) layerEl.hidden = true;
          stopAmbient();
          syncPlayback();
          return;
        }

        const layer = ensureLayer();
        layer.hidden = false;
        syncSidebarWidth();

        const wp = snapshot.wallpaper || { kind: 'off', url: '', live: null };
        const nextKind = wp.kind || 'off';
        const nextUrl = wp.url || '';
        const wantsLive = Boolean(
          nextKind === 'image' &&
          st.wallpaperRender !== 'static' &&
          wp.live &&
          wp.live.rigUrl &&
          wp.live.blinkUrl &&
          Array.isArray(wp.live.blinkRect) &&
          typeof createLiveWallpaperStage === 'function' &&
          !reducedMotion()
        );
        const modeTag = wantsLive ? 'live' : nextKind;
        const key = `${modeTag}|${nextUrl}`;

        if (key !== activeKey) {
          activeKey = key;
          currentKind = modeTag;
          currentUrl = nextUrl;

          const prevStage = activeStage;
          const prevLive = activeLive;
          activeLive = null;

          if (nextKind === 'off' || !nextUrl) {
            activeStage = null;
            if (prevStage) {
              prevStage.classList.remove('is-active');
              setTimeout(() => {
                if (prevLive) disposeLive(prevLive);
                else prevStage.remove();
              }, 500);
            }
          } else {
            const scrim = layer.querySelector('.awt-bg-scrim');
            let nextStage = null;
            if (wantsLive) {
              const liveObj = createLiveWallpaperStage({
                baseUrl: nextUrl,
                rigUrl: wp.live.rigUrl,
                blinkUrl: wp.live.blinkUrl,
                blinkRect: wp.live.blinkRect,
                tone: wp.live.tone || (wp.id === 'azure-veranda' ? 'light' : 'dark'),
                getParallaxEnabled: () => parallaxEnabled,
                getMotionEnabled: () => motionEnabled,
                onFallback: () => {
                  if (activeLive !== liveObj) return;
                  // Graceful fallback to static image on WebGL context loss or unsupported GPU
                  const staticStage = buildStaticOrVideoStage('image', nextUrl, fallbackStaticUrl);
                  staticStage.classList.add('is-active');
                  layer.insertBefore(staticStage, scrim);
                  activeStage = staticStage;
                  activeLive = null;
                  disposeLive(liveObj);
                  if (motionEnabled) startAmbient();
                },
              });
              activeLive = liveObj;
              nextStage = liveObj.element;
            } else {
              nextStage = buildStaticOrVideoStage(nextKind, nextUrl, wp.posterUrl || fallbackStaticUrl);
            }

            layer.insertBefore(nextStage, scrim);
            activeStage = nextStage;
            requestAnimationFrame(() => {
              requestAnimationFrame(() => nextStage.classList.add('is-active'));
            });
            if (prevStage) {
              prevStage.classList.remove('is-active');
              setTimeout(() => {
                if (prevStage !== activeStage) {
                  if (prevLive) disposeLive(prevLive);
                  else prevStage.remove();
                }
              }, 520);
            }
            syncPlayback();
          }
        }

        if (motionEnabled && !activeLive && currentKind !== 'video') startAmbient();
        else stopAmbient();
      }

      function dispose() {
        stopAmbient();
        if (activeLive) {
          disposeLive(activeLive);
          activeLive = null;
        }
        if (sidebarObs) {
          sidebarObs.disconnect();
          sidebarObs = null;
        }
        observedSidebar = null;
        if (hiddenHandler) {
          document.removeEventListener('visibilitychange', hiddenHandler);
          hiddenHandler = null;
        }
        if (layerEl) {
          layerEl.remove();
          layerEl = null;
        }
        ambientCanvas = null;
        activeStage = null;
        activeKey = '';
      }

      return { update, syncSidebarWidth, dispose, getCurrentMedia: () => ({ kind: currentKind, url: currentUrl }) };
    }

    // --- sidebar-art.js ---
    function createSidebarArtController() {
      let canvas = null;
      let hostEl = null;
      let rafId = 0;
      let enabled = false;
      let preset = 'crystal';
      let mouseX = 0.5;
      let mouseY = 0.45;
      let targetX = 0.5;
      let targetY = 0.45;
      let moveHandler = null;
      let leaveHandler = null;
      let hiddenHandler = null;

      const PALETTES = {
        crystal: {
          lit: [122, 198, 255],
          mid: [62, 118, 224],
          dark: [16, 34, 82],
          gold: [242, 212, 152],
          line: [176, 222, 255],
          alpha: 0.24,
        },
        velvet: {
          lit: [166, 186, 238],
          mid: [72, 92, 168],
          dark: [18, 24, 58],
          gold: [244, 210, 146],
          line: [236, 214, 174],
          alpha: 0.22,
        },
        aurora: {
          lit: [112, 232, 255],
          mid: [142, 134, 246],
          dark: [18, 30, 82],
          gold: [236, 176, 234],
          line: [158, 232, 255],
          alpha: 0.28,
        },
        daylight: {
          lit: [72, 152, 248],
          mid: [124, 168, 242],
          dark: [212, 230, 252],
          gold: [222, 176, 86],
          line: [58, 122, 216],
          alpha: 0.22,
        },
      };

      function rgba(rgb, a) {
        return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a.toFixed(3)})`;
      }

      // Precomputed abstract deep-sea crystal monolith shards (normalized coordinates)
      const SHARDS = [
        { pts: [[0.18, 0.14], [0.56, 0.28], [0.42, 0.56], [0.06, 0.42]], z: 0.7, tone: 'lit' },
        { pts: [[0.56, 0.28], [0.92, 0.18], [0.84, 0.62], [0.42, 0.56]], z: 0.45, tone: 'mid' },
        { pts: [[0.06, 0.42], [0.42, 0.56], [0.28, 0.86], [-0.04, 0.74]], z: 0.55, tone: 'dark' },
        { pts: [[0.42, 0.56], [0.84, 0.62], [0.76, 0.94], [0.28, 0.86]], z: 0.9, tone: 'lit' },
        { pts: [[0.66, 0.04], [0.98, 0.10], [0.88, 0.34], [0.58, 0.24]], z: 0.35, tone: 'gold' },
        { pts: [[0.10, 0.68], [0.52, 0.72], [0.36, 0.98], [0.02, 0.92]], z: 0.8, tone: 'mid' },
      ];

      const STARS = Array.from({ length: 14 }, (_, i) => ({
        x: ((i * 73) % 94 + 3) / 100,
        y: ((i * 41 + 17) % 90 + 5) / 100,
        r: 1.0 + (i % 3) * 0.6,
        p: i * 0.9,
      }));

      function stopLoop() {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }

      function detachHostListeners() {
        if (hostEl && moveHandler) hostEl.removeEventListener('pointermove', moveHandler);
        if (hostEl && leaveHandler) hostEl.removeEventListener('pointerleave', leaveHandler);
        moveHandler = null;
        leaveHandler = null;
      }

      function reducedMotion() {
        try {
          return typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        } catch {
          return false;
        }
      }

      function drawFrame(now) {
        if (!canvas || !canvas.isConnected || !enabled || document.hidden) {
          rafId = 0;
          return;
        }
        const rect = canvas.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        if (w < 60 || h < 80) {
          rafId = requestAnimationFrame(drawFrame);
          return;
        }
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const pw = Math.round(w * dpr);
        const ph = Math.round(h * dpr);
        if (canvas.width !== pw || canvas.height !== ph) {
          canvas.width = pw;
          canvas.height = ph;
        }

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        mouseX += (targetX - mouseX) * 0.08;
        mouseY += (targetY - mouseY) * 0.08;
        const t = (now || performance.now()) * 0.00055;
        const pal = PALETTES[preset] || PALETTES.crystal;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Subtle whale-constellation oblique fault rails
        ctx.save();
        ctx.strokeStyle = rgba(pal.line, preset === 'daylight' ? 0.14 : 0.12);
        ctx.lineWidth = 1;
        const shiftX = (mouseX - 0.5) * 14;
        const shiftY = (mouseY - 0.5) * 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.08 + shiftX * 0.4, h * 0.0);
        ctx.lineTo(w * 0.88 - shiftX * 0.2, h * 1.0);
        ctx.moveTo(w * 0.82 + shiftX * 0.3, h * 0.0);
        ctx.lineTo(w * 0.14 - shiftX * 0.3, h * 1.0);
        ctx.stroke();

        // Draw crystal monolith shards with slow harmonic drift & mouse parallax
        for (let i = 0; i < SHARDS.length; i++) {
          const sh = SHARDS[i];
          const bob = Math.sin(t * (1.1 + i * 0.18) + i * 1.3) * 6 * sh.z;
          const px = shiftX * sh.z;
          const py = shiftY * sh.z + bob;
          const rgb = pal[sh.tone] || pal.mid;

          const pts = sh.pts.map(([nx, ny]) => [nx * w + px, ny * h + py]);
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
          ctx.closePath();

          const grad = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[2][0], pts[2][1]);
          grad.addColorStop(0, rgba(rgb, pal.alpha * (0.85 + 0.2 * Math.sin(t + i))));
          grad.addColorStop(1, rgba(pal.dark, pal.alpha * 0.25));
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.strokeStyle = rgba(sh.tone === 'gold' ? pal.gold : pal.line, 0.24);
          ctx.lineWidth = 0.85;
          ctx.stroke();

          // Internal facet crease
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          ctx.lineTo(pts[2][0], pts[2][1]);
          ctx.strokeStyle = rgba(pal.line, 0.11);
          ctx.stroke();
        }

        // Constellation points & delicate connecting arcs
        ctx.beginPath();
        for (let i = 0; i < STARS.length; i++) {
          const s = STARS[i];
          const sx = s.x * w + shiftX * 0.55;
          const sy = s.y * h + Math.sin(t * 1.4 + s.p) * 3 + shiftY * 0.55;
          if (i > 0 && i % 4 !== 0) {
            const prev = STARS[i - 1];
            ctx.moveTo(prev.x * w + shiftX * 0.55, prev.y * h + Math.sin(t * 1.4 + prev.p) * 3 + shiftY * 0.55);
            ctx.lineTo(sx, sy);
          }
        }
        ctx.strokeStyle = rgba(pal.line, 0.10);
        ctx.lineWidth = 0.7;
        ctx.stroke();

        for (const s of STARS) {
          const sx = s.x * w + shiftX * 0.55;
          const sy = s.y * h + Math.sin(t * 1.4 + s.p) * 3 + shiftY * 0.55;
          const glow = 0.26 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.1 + s.p));
          ctx.beginPath();
          ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
          ctx.fillStyle = rgba(s.p % 2 > 1 ? pal.gold : pal.line, glow * 0.75);
          ctx.fill();
        }
        ctx.restore();

        if (!reducedMotion()) {
          rafId = requestAnimationFrame(drawFrame);
        } else {
          rafId = 0;
        }
      }

      function mountIfNeeded() {
        if (!enabled) {
          stopLoop();
          detachHostListeners();
          if (canvas) { canvas.remove(); canvas = null; }
          hostEl = null;
          return;
        }

        const sidebarEl = document.querySelector(':is([data-pane="sidebar"], [class*="sidebarCol"])') || document.querySelector('[data-awt-sidebar]');
        if (sidebarEl) sidebarEl.setAttribute('data-awt-sidebar', '1');
        const childNodes = sidebarEl && Array.isArray(sidebarEl.children) ? sidebarEl.children : [];
        const host = sidebarEl ? (typeof sidebarEl.querySelector === 'function' ? (sidebarEl.querySelector(':scope > div') || childNodes.find((el) => el.tagName === 'DIV')) : childNodes.find((el) => el.tagName === 'DIV')) : null;
        if (!host) return;
        if (hostEl !== host || !canvas || !canvas.isConnected) {
          detachHostListeners();
          if (canvas) canvas.remove();
          hostEl = host;
          canvas = document.createElement('canvas');
          canvas.setAttribute('data-awt-sidebar-art', '1');
          canvas.setAttribute('aria-hidden', 'true');
          host.prepend(canvas);

          moveHandler = (e) => {
            const r = host.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) {
              targetX = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
              targetY = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
            }
          };
          leaveHandler = () => {
            targetX = 0.5;
            targetY = 0.45;
          };
          host.addEventListener('pointermove', moveHandler, { passive: true });
          host.addEventListener('pointerleave', leaveHandler, { passive: true });
        }
        if (!hiddenHandler) {
          hiddenHandler = () => {
            if (document.hidden) stopLoop();
            else if (enabled && !rafId) rafId = requestAnimationFrame(drawFrame);
          };
          document.addEventListener('visibilitychange', hiddenHandler);
        }
        if (!rafId && !document.hidden) {
          rafId = requestAnimationFrame(drawFrame);
        }
      }

      function update(state) {
        preset = state.preset || 'crystal';
        enabled = Boolean(state.enabled && state.sidebarArt);
        mountIfNeeded();
      }

      function dispose() {
        enabled = false;
        stopLoop();
        detachHostListeners();
        if (hiddenHandler) {
          document.removeEventListener('visibilitychange', hiddenHandler);
          hiddenHandler = null;
        }
        if (canvas) {
          canvas.remove();
          canvas = null;
        }
        hostEl = null;
      }

      return { update, ensureMounted: mountIfNeeded, dispose };
    }

    // --- splash.js ---
    function createSplashController({ getCopy, onDisableAuto }) {
      let overlay = null;
      let rafId = 0;
      let hardTimer = 0;
      let leaveTimer = 0;
      let escHandler = null;
      const SESSION_KEY = 'dsh-awt:splash-played-v1';

      // Official DeepSeek whale icon (24x24, evenodd fill rule preserves belly cutout and smiling eye)
      const WHALE_PATH_D =
        'M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z';
      const WHALE_CX = 11.9;
      const WHALE_CY = 11.75;
      const whalePath = typeof Path2D === 'function' ? new Path2D(WHALE_PATH_D) : null;

      const CODE_SNIPPETS = [
        'const tools = ctx.tools;',
        'await runtime.start();',
        'ctx.effect(() => {});',
        'useSession({ cwd });',
        'agent.run(prompt);',
        'return next(event);',
        'turn/end // resolved',
        'yield tool.invoke();',
        'is a plugin bundle',
        'stream.delta(chunk);',
        "ctx.inject(['slots']);",
        'workspace = cwd;',
        'const loop = async () =>',
        'emit("splash:ignite");',
        'whale.crystalize(1.0);',
        'for (const s of shards)',
      ];

      const TONES = {
        crystal: {
          bg0: '#050a1d', bg1: '#0c1b44', bg2: '#132d68',
          lit: [132, 206, 255], mid: [58, 128, 240], deep: [18, 42, 108],
          gold: [242, 212, 152], code: [152, 214, 255], ink: '#eef6ff', light: false,
        },
        velvet: {
          bg0: '#060916', bg1: '#0f1636', bg2: '#1c2654',
          lit: [184, 202, 248], mid: [88, 114, 198], deep: [24, 34, 82],
          gold: [246, 214, 152], code: [198, 212, 248], ink: '#f6efe2', light: false,
        },
        aurora: {
          bg0: '#050b22', bg1: '#0e1d4a', bg2: '#22216a',
          lit: [118, 234, 255], mid: [96, 150, 255], deep: [46, 36, 122],
          gold: [214, 184, 255], code: [132, 236, 255], ink: '#effaff', light: false,
        },
        daylight: {
          bg0: '#f4f9ff', bg1: '#e6f1fe', bg2: '#d4e8ff',
          lit: [37, 99, 235], mid: [96, 165, 250], deep: [29, 78, 216],
          gold: [204, 146, 48], code: [37, 99, 235], ink: '#142447', light: true,
        },
      };

      function rgba(rgb, a) {
        return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
      }

      function hash(n) {
        const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
        return x - Math.floor(x);
      }

      function reducedMotion() {
        try {
          return typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        } catch {
          return false;
        }
      }

      function cleanup(immediate = false) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        if (hardTimer) { clearTimeout(hardTimer); hardTimer = 0; }
        if (escHandler) { window.removeEventListener('keydown', escHandler); escHandler = null; }
        if (!overlay) return;
        const node = overlay;
        overlay = null;
        if (immediate) {
          if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = 0; }
          node.remove();
          return;
        }
        node.classList.add('is-leaving');
        leaveTimer = setTimeout(() => {
          node.remove();
          leaveTimer = 0;
        }, 460);
      }

      function drawStarGlint(ctx, x, y, r, color, alpha) {
        if (alpha <= 0.01) return;
        ctx.save();
        ctx.translate(x, y);
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.quadraticCurveTo(0, 0, r, 0);
        ctx.quadraticCurveTo(0, 0, 0, r);
        ctx.quadraticCurveTo(0, 0, -r, 0);
        ctx.quadraticCurveTo(0, 0, 0, -r);
        ctx.closePath();
        ctx.fillStyle = rgba(color, alpha);
        ctx.fill();
        ctx.restore();
      }

      function buildCodeWhaleLayers(w, h, dpr, tone) {
        if (!whalePath) return null;
        const boxW = Math.round(Math.min(w * 0.78, h * 0.94));
        const boxH = Math.round(boxW * 0.76);
        const scale = Math.min((boxW * 0.86) / 24, (boxH * 0.86) / 18.2);
        const pw = Math.max(64, Math.round(boxW * dpr));
        const ph = Math.max(48, Math.round(boxH * dpr));

        const makeCanvas = () => {
          const c = document.createElement('canvas');
          c.width = pw;
          c.height = ph;
          return c;
        };

        const baseCanvas = makeCanvas();
        const glowCanvas = makeCanvas();
        const bctx = baseCanvas.getContext('2d');
        const gctx = glowCanvas.getContext('2d');
        if (!bctx || !gctx) return null;

        const fontSize = Math.max(9, Math.round(boxW / 64));
        const lineH = Math.round(fontSize * 1.48);

        for (const [cctx, isGlow] of [[bctx, false], [gctx, true]]) {
          cctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          // Subtle atmospheric silhouette tint inside the giant whale
          cctx.save();
          cctx.translate(boxW * 0.5, boxH * 0.5);
          cctx.scale(scale, scale);
          cctx.translate(-WHALE_CX, -WHALE_CY);
          cctx.clip(whalePath, 'evenodd');
          cctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          if (!isGlow) {
            const tint = cctx.createRadialGradient(
              boxW * 0.48, boxH * 0.46, boxW * 0.04,
              boxW * 0.5, boxH * 0.5, boxW * 0.54,
            );
            tint.addColorStop(0, rgba(tone.lit, tone.light ? 0.075 : 0.09));
            tint.addColorStop(0.65, rgba(tone.mid, tone.light ? 0.04 : 0.055));
            tint.addColorStop(1, rgba(tone.deep, tone.light ? 0.02 : 0.03));
            cctx.fillStyle = tint;
            cctx.fillRect(0, 0, boxW, boxH);
          }

          cctx.font = `${isGlow ? '600' : '500'} ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
          cctx.textBaseline = 'top';

          let row = 0;
          for (let y = 0; y < boxH; y += lineH) {
            let x = -((row * 47) % 120);
            let col = 0;
            while (x < boxW) {
              const phrase = CODE_SNIPPETS[(row * 5 + col * 3) % CODE_SNIPPETS.length];
              const seed = hash(row * 31.7 + col * 13.3);
              if (isGlow) {
                if (seed > 0.68) {
                  cctx.fillStyle = seed > 0.9 ? rgba(tone.gold, tone.light ? 0.68 : 0.9) : rgba(tone.lit, tone.light ? 0.62 : 0.88);
                  cctx.fillText(phrase, x, y);
                }
              } else {
                const alpha = tone.light
                  ? (0.1 + seed * 0.12)
                  : (0.13 + seed * 0.16);
                cctx.fillStyle = rgba(seed > 0.86 ? tone.gold : tone.code, alpha);
                cctx.fillText(phrase, x, y);
              }
              x += Math.round(phrase.length * fontSize * 0.62) + 12;
              col++;
            }
            row++;
          }
          cctx.restore();

          // Delicate ghostly rim outlining the giant ethereal whale
          cctx.save();
          cctx.translate(boxW * 0.5, boxH * 0.5);
          cctx.scale(scale, scale);
          cctx.translate(-WHALE_CX, -WHALE_CY);
          cctx.strokeStyle = isGlow
            ? rgba(tone.lit, tone.light ? 0.28 : 0.36)
            : rgba(tone.lit, tone.light ? 0.09 : 0.12);
          cctx.lineWidth = isGlow ? 0.065 : 0.038;
          cctx.stroke(whalePath);
          cctx.restore();
        }

        return { baseCanvas, glowCanvas, boxW, boxH, w, h, dpr };
      }

      function drawHeroWhale(ctx, cx, cy, scale, p, elapsed, tone) {
        if (!whalePath) return;

        const reveal = Math.max(0, Math.min(1, (p - 0.12) / 0.3));
        const ease = 1 - Math.pow(1 - reveal, 3);
        const wireIn = Math.max(0, Math.min(1, (p - 0.03) / 0.32));
        const lift = (1 - ease) * 18 - Math.max(0, (p - 0.78) / 0.22) * 14;
        const drawScale = scale * (0.86 + 0.14 * ease);

        ctx.save();
        ctx.translate(cx, cy + lift);
        ctx.scale(drawScale, drawScale);
        ctx.translate(-WHALE_CX, -WHALE_CY);

        // Act I: Blueprint wireframe scan reveal
        if (wireIn > 0 && p < 0.55) {
          const scanCut = 2.5 + Math.min(1, wireIn * 1.15) * 19.5;
          const wireAlpha = (p < 0.36 ? 0.72 : Math.max(0, 0.72 * (1 - (p - 0.36) / 0.19))) * wireIn;
          ctx.save();
          ctx.beginPath();
          ctx.rect(-1, 0, 26, scanCut);
          ctx.clip();
          ctx.strokeStyle = rgba(tone.light ? tone.deep : tone.lit, wireAlpha);
          ctx.lineWidth = 0.13;
          ctx.setLineDash([0.55, 0.35]);
          ctx.stroke(whalePath);
          ctx.setLineDash([]);
          ctx.restore();
        }

        // Act II–III: Solid faceted crystal DSH whale
        if (reveal > 0) {
          ctx.save();
          ctx.globalAlpha = ease;

          // Soft outer luminescence
          ctx.save();
          ctx.shadowColor = rgba(tone.light ? tone.mid : tone.lit, tone.light ? 0.38 : 0.72);
          ctx.shadowBlur = tone.light ? 22 : 34;
          const baseGrad = ctx.createLinearGradient(0, 3, 24, 21);
          if (tone.light) {
            baseGrad.addColorStop(0, rgba([224, 240, 255], 0.96));
            baseGrad.addColorStop(0.45, rgba([96, 165, 250], 0.94));
            baseGrad.addColorStop(1, rgba([30, 64, 175], 0.96));
          } else {
            baseGrad.addColorStop(0, rgba([232, 246, 255], 0.97));
            baseGrad.addColorStop(0.38, rgba(tone.lit, 0.94));
            baseGrad.addColorStop(0.76, rgba(tone.mid, 0.94));
            baseGrad.addColorStop(1, rgba(tone.deep, 0.98));
          }
          ctx.fillStyle = baseGrad;
          ctx.fill(whalePath, 'evenodd');
          ctx.restore();

          // Clipped interior crystal prism facets + subtle code glimmer + specular sweep
          ctx.save();
          ctx.clip(whalePath, 'evenodd');

          // Upper crown crystal plane
          ctx.beginPath();
          ctx.moveTo(0, 4); ctx.lineTo(14.5, 4); ctx.lineTo(9.8, 12.2); ctx.lineTo(0, 14.5); ctx.closePath();
          ctx.fillStyle = rgba([255, 255, 255], tone.light ? 0.34 : 0.28);
          ctx.fill();

          // Tail fluke champagne-gold prismatic highlight
          ctx.beginPath();
          ctx.moveTo(14.5, 4); ctx.lineTo(24.5, 3); ctx.lineTo(22.5, 13.5); ctx.lineTo(14.2, 11.4); ctx.closePath();
          ctx.fillStyle = rgba(tone.gold, tone.light ? 0.26 : 0.28);
          ctx.fill();

          // Lower deep sapphire refraction facet
          ctx.beginPath();
          ctx.moveTo(0, 14.5); ctx.lineTo(9.8, 12.2); ctx.lineTo(14.2, 11.4); ctx.lineTo(22.5, 21.5); ctx.lineTo(0, 21.5); ctx.closePath();
          ctx.fillStyle = rgba(tone.deep, tone.light ? 0.28 : 0.42);
          ctx.fill();

          // Fine internal crystal ridge lines
          ctx.beginPath();
          ctx.moveTo(3.2, 7.6); ctx.lineTo(9.8, 12.2); ctx.lineTo(17.8, 7.4);
          ctx.moveTo(9.8, 12.2); ctx.lineTo(14.2, 11.4); ctx.lineTo(19.6, 17.6);
          ctx.moveTo(9.8, 12.2); ctx.lineTo(11.6, 20.6);
          ctx.strokeStyle = rgba([255, 255, 255], tone.light ? 0.42 : 0.32);
          ctx.lineWidth = 0.085;
          ctx.stroke();

          // Tiny inner code shimmer (echoes the giant code-whale backdrop)
          ctx.save();
          ctx.font = '600 0.72px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
          ctx.fillStyle = rgba([255, 255, 255], tone.light ? 0.22 : 0.16);
          ctx.fillText('ctx.run()', 2.2, 8.2);
          ctx.fillText('dsh.whale', 1.4, 15.8);
          ctx.fillText('emit(★)', 14.6, 14.8);
          ctx.fillText('async', 16.5, 9.2);
          ctx.restore();

          // Diagonal sweeping specular sheen
          const sweep = ((p - 0.3) / 0.52);
          if (sweep > -0.2 && sweep < 1.2) {
            const sx = -4 + sweep * 32;
            const sg = ctx.createLinearGradient(sx - 3.6, 2, sx + 3.6, 21);
            sg.addColorStop(0, 'rgba(255,255,255,0)');
            sg.addColorStop(0.5, rgba([255, 255, 255], tone.light ? 0.55 : 0.48));
            sg.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = sg;
            ctx.fillRect(-1, 0, 26, 24);
          }

          ctx.restore();

          // Crisp crystal bevel outline
          ctx.strokeStyle = rgba(tone.light ? [255, 255, 255] : [238, 248, 255], 0.9 * ease);
          ctx.lineWidth = 0.16;
          ctx.stroke(whalePath);

          // Subtle gold accent edge glint near top tail & dorsal fin
          const glintAlpha = (0.45 + 0.45 * Math.sin(elapsed * 0.006)) * ease;
          drawStarGlint(ctx, 21.8, 5.2, 1.55, tone.gold, glintAlpha);
          drawStarGlint(ctx, 13.0, 11.4, 0.95, [255, 255, 255], glintAlpha * 0.92);
          ctx.restore();
        }

        ctx.restore();
      }

      function play(state, options = {}) {
        const manual = Boolean(options.manual);
        const hasFixed = typeof options.fixedProgress === 'number' && Number.isFinite(options.fixedProgress);
        const mode = options.mode || state.splashMode || 'full';
        if (!state.enabled && !manual && !hasFixed) return;
        if (mode === 'off' && !manual && !hasFixed) return;
        if (!manual && !hasFixed) {
          try {
            if (sessionStorage.getItem(SESSION_KEY) === '1') return;
            sessionStorage.setItem(SESSION_KEY, '1');
          } catch {}
        }

        cleanup(true);

        const tone = TONES[state.preset] || TONES.crystal;
        const copy = getCopy(state.lang);
        const duration = reducedMotion() ? 650 : (mode === 'fast' ? 2300 : 4400);

        overlay = document.createElement('div');
        overlay.id = 'dsh-awt-splash';
        overlay.setAttribute('data-tone', tone.light ? 'light' : 'dark');
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-label', copy.brandTitle);

        const canvas = document.createElement('canvas');
        const controls = document.createElement('div');
        controls.className = 'awt-splash-controls';
        const hint = document.createElement('span');
        hint.className = 'awt-splash-hint';
        hint.textContent = copy.splashSkip;
        const btnNoAuto = document.createElement('button');
        btnNoAuto.type = 'button';
        btnNoAuto.className = 'awt-splash-btn';
        btnNoAuto.textContent = copy.splashNoAuto;
        btnNoAuto.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof onDisableAuto === 'function') onDisableAuto();
          cleanup(false);
        });

        controls.append(hint, btnNoAuto);
        overlay.append(canvas, controls);
        overlay.addEventListener('click', () => cleanup(false));
        document.body.appendChild(overlay);

        escHandler = (e) => {
          if (e.key === 'Escape') cleanup(false);
        };
        window.addEventListener('keydown', escHandler);

        if (!hasFixed) {
          hardTimer = setTimeout(() => cleanup(false), Math.min(6500, duration + 900));
        }

        const stars = Array.from({ length: 72 }, (_, i) => ({
          x: hash(i * 1.37 + 0.1),
          y: hash(i * 2.91 + 0.7),
          r: 0.7 + (i % 4) * 0.48,
          s: 0.25 + (i % 5) * 0.14,
          p: hash(i * 4.13) * Math.PI * 2,
        }));
        const sparks = Array.from({ length: 28 }, (_, i) => {
          const ang = (Math.PI * 2 * i) / 28 + (hash(i * 7.3) - 0.5) * 0.14;
          return { ang, dist: 64 + hash(i * 3.1 + 1.4) * 155, len: 12 + hash(i * 5.7) * 26 };
        });
        const shards = Array.from({ length: 24 }, (_, i) => {
          const ang = (Math.PI * 2 * i) / 24 + (hash(i * 9.1) - 0.5) * 0.18;
          return {
            ang,
            dist: 170 + hash(i * 2.3 + 5.1) * 165,
            size: 4 + hash(i * 6.7) * 7,
            rot: hash(i * 8.9) * Math.PI * 2,
            gold: i % 4 === 0,
          };
        });

        const CIPHER = 'ABCDEF0123456789✦◇';
        const titleText = 'BIG FAT FISH';
        const subText = 'STARLIGHT CRYSTAL · DEEPSEEK HARNESS';
        let codeLayers = null;
        const startAt = performance.now();

        const drawFrame = (p, elapsed) => {
          if (!overlay) return;
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          const w = Math.max(320, window.innerWidth || 1280);
          const h = Math.max(240, window.innerHeight || 720);
          if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
          }
          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          if (!codeLayers || codeLayers.w !== w || codeLayers.h !== h || codeLayers.dpr !== dpr) {
            codeLayers = buildCodeWhaleLayers(w, h, dpr, tone);
          }

          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          // Background atmospheric gradient
          const bg = ctx.createRadialGradient(w * 0.5, h * 0.43, 18, w * 0.5, h * 0.5, Math.max(w, h) * 0.74);
          bg.addColorStop(0, tone.bg2);
          bg.addColorStop(0.55, tone.bg1);
          bg.addColorStop(1, tone.bg0);
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          // Parallax deep starfield
          for (const st of stars) {
            const sx = st.x * w;
            const sy = (((st.y - p * 0.08 * st.s) % 1) + 1) % 1 * h;
            const tw = 0.28 + 0.62 * (0.5 + 0.5 * Math.sin(elapsed * 0.004 + st.p));
            ctx.beginPath();
            ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
            ctx.fillStyle = rgba(st.p > 4.1 ? tone.gold : tone.lit, tw * (tone.light ? 0.36 : 0.72));
            ctx.fill();
          }

          const cx = w * 0.5;
          const cy = h * 0.40;

          // Grand ethereal code-mosaic DSH whale backdrop (inspired by DSH click-logo easter egg)
          if (codeLayers) {
            const bw = codeLayers.boxW;
            const bh = codeLayers.boxH;
            const bx = Math.round(cx - bw * 0.5);
            const floatY = Math.sin(elapsed * 0.0012) * 5 - Math.max(0, (p - 0.78) / 0.22) * 18;
            const by = Math.round(cy - bh * 0.5 + floatY);
            const scanReveal = Math.min(1, p / 0.4);
            const fadeOut = p < 0.8 ? 1 : Math.max(0, 1 - (p - 0.8) / 0.2);
            const baseAlpha = (0.85 * Math.min(1, p / 0.14)) * fadeOut;

            if (baseAlpha > 0.01) {
              ctx.save();
              ctx.beginPath();
              ctx.rect(bx, by, bw, bh * scanReveal);
              ctx.clip();
              ctx.globalAlpha = baseAlpha;
              ctx.drawImage(codeLayers.baseCanvas, bx, by, bw, bh);

              // Ignition flare illuminates code tokens inside the giant whale silhouette
              const flare = p > 0.33 && p < 0.74
                ? Math.sin(((p - 0.33) / 0.41) * Math.PI)
                : 0;
              if (flare > 0.02) {
                ctx.globalAlpha = baseAlpha * flare * (tone.light ? 0.55 : 0.78);
                ctx.drawImage(codeLayers.glowCanvas, bx, by, bw, bh);
              }
              ctx.restore();
            }
          }

          // Act I: Focus-lock brackets & horizontal laser scan line
          const lockIn = Math.min(1, p / 0.28);
          const easeLock = 1 - Math.pow(1 - lockIn, 3);
          const lockW = 196 - easeLock * 48;
          const lockH = 148 - easeLock * 36;
          const lockAlpha = p < 0.74 ? easeLock * 0.68 : Math.max(0, (1 - (p - 0.74) / 0.2) * 0.68);
          if (lockAlpha > 0.01) {
            ctx.strokeStyle = rgba(tone.lit, lockAlpha);
            ctx.lineWidth = 1.4;
            const arm = 18;
            for (const sx of [-1, 1]) {
              for (const sy of [-1, 1]) {
                ctx.beginPath();
                ctx.moveTo(cx + sx * lockW, cy + sy * (lockH - arm));
                ctx.lineTo(cx + sx * lockW, cy + sy * lockH);
                ctx.lineTo(cx + sx * (lockW - arm), cy + sy * lockH);
                ctx.stroke();
              }
            }
          }

          if (p < 0.44) {
            const sp = p / 0.44;
            const scanY = cy - 165 + sp * 330;
            const scanG = ctx.createLinearGradient(cx - 280, scanY, cx + 280, scanY);
            scanG.addColorStop(0, rgba(tone.lit, 0));
            scanG.addColorStop(0.5, rgba(tone.lit, 0.72 * (1 - Math.max(0, sp - 0.75) * 4)));
            scanG.addColorStop(1, rgba(tone.lit, 0));
            ctx.fillStyle = scanG;
            ctx.fillRect(cx - 280, scanY, 560, 1.8);
          }

          // Act II: Tilted equatorial starlight orbit ring
          const haloP = Math.max(0, Math.min(1, (p - 0.14) / 0.34));
          if (haloP > 0) {
            const hEase = 1 - Math.pow(1 - haloP, 3);
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(-0.26 + p * 0.1);
            ctx.beginPath();
            ctx.ellipse(0, 0, 134 * hEase, 40 * hEase, 0, 0, Math.PI * 2);
            ctx.strokeStyle = rgba(tone.lit, 0.46 * hEase);
            ctx.lineWidth = 1.4;
            ctx.setLineDash([8, 6]);
            ctx.stroke();
            ctx.setLineDash([]);

            for (let k = 0; k < 2; k++) {
              const ang = elapsed * 0.0022 * (k === 0 ? 1 : -1) + k * Math.PI;
              const ox = Math.cos(ang) * 134 * hEase;
              const oy = Math.sin(ang) * 40 * hEase;
              ctx.save();
              ctx.translate(ox, oy);
              ctx.rotate(Math.PI / 4);
              ctx.fillStyle = rgba(k === 0 ? tone.gold : tone.lit, 0.94 * hEase);
              ctx.fillRect(-4, -4, 8, 8);
              ctx.restore();
            }
            ctx.restore();
          }

          // 24 converging prismatic crystal shards snapping into the whale emblem
          const shardP = (p - 0.06) / 0.32;
          if (shardP > 0 && shardP < 1) {
            const sEase = Math.pow(shardP, 2.2);
            const rem = 1 - sEase;
            const alpha = Math.min(1, shardP * 3) * (1 - Math.pow(shardP, 4));
            for (const sh of shards) {
              const dist = sh.dist * rem;
              const x = cx + Math.cos(sh.ang) * dist;
              const y = cy + Math.sin(sh.ang) * dist * 0.78;
              ctx.save();
              ctx.translate(x, y);
              ctx.rotate(sh.rot + shardP * 2.2);
              ctx.beginPath();
              ctx.moveTo(0, -sh.size);
              ctx.lineTo(sh.size * 0.58, 0);
              ctx.lineTo(0, sh.size * 1.15);
              ctx.lineTo(-sh.size * 0.58, 0);
              ctx.closePath();
              ctx.fillStyle = rgba(sh.gold ? tone.gold : tone.lit, alpha * 0.85);
              ctx.fill();
              ctx.restore();
            }
          }

          // Foreground Hero: Faceted Crystal DSH 大肥鱼
          const heroScale = Math.max(6.2, Math.min(9.6, Math.min(w, h) / 76));
          drawHeroWhale(ctx, cx, cy, heroScale, p, elapsed, tone);

          // Lock-ignition prismatic shockwave ring & 28-streak spark burst
          const burstP = (p - 0.38) / 0.32;
          if (burstP > 0 && burstP < 1) {
            const bEase = 1 - Math.pow(1 - burstP, 3);
            const fade = 1 - burstP;
            ctx.beginPath();
            ctx.arc(cx, cy, 56 + bEase * 210, 0, Math.PI * 2);
            ctx.strokeStyle = rgba(tone.lit, fade * 0.68);
            ctx.lineWidth = 2.4 * fade;
            ctx.stroke();

            ctx.lineWidth = 1.5;
            for (const sp of sparks) {
              const r0 = 32 + bEase * sp.dist;
              const r1 = r0 + sp.len * fade;
              ctx.beginPath();
              ctx.moveTo(cx + Math.cos(sp.ang) * r0, cy + Math.sin(sp.ang) * r0);
              ctx.lineTo(cx + Math.cos(sp.ang) * r1, cy + Math.sin(sp.ang) * r1);
              ctx.strokeStyle = rgba(sp.dist > 140 ? tone.gold : tone.lit, fade * 0.88);
              ctx.stroke();
            }
          }

          // Act III: Cipher-decode wordmark & telemetry spectrum
          const textP = Math.max(0, Math.min(1, (p - 0.34) / 0.3));
          if (textP > 0) {
            let rendered = '';
            for (let i = 0; i < titleText.length; i++) {
              const ch = titleText[i];
              if (ch === ' ') { rendered += ' '; continue; }
              const threshold = (i + 1) / titleText.length;
              rendered += textP >= threshold ? ch : CIPHER[(Math.floor(elapsed / 42) + i * 3) % CIPHER.length];
            }
            ctx.save();
            ctx.globalAlpha = Math.min(1, textP * 1.4);

            // Soft seamless ambient halo (matches bg RGB at alpha 0 to avoid dark interpolation fringe)
            ctx.save();
            ctx.translate(cx, cy + 166);
            ctx.scale(2.1, 0.72);
            const haloRgb = tone.light ? [238, 246, 255] : [10, 22, 56];
            const textHalo = ctx.createRadialGradient(0, 0, 12, 0, 0, 118);
            textHalo.addColorStop(0, rgba(haloRgb, tone.light ? 0.88 : 0.78));
            textHalo.addColorStop(0.55, rgba(haloRgb, tone.light ? 0.42 : 0.36));
            textHalo.addColorStop(1, rgba(haloRgb, 0));
            ctx.fillStyle = textHalo;
            ctx.beginPath();
            ctx.arc(0, 0, 118, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            ctx.font = '600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = tone.ink;
            ctx.shadowColor = tone.light ? 'rgba(255,255,255,0.85)' : 'rgba(5,12,34,0.9)';
            ctx.shadowBlur = 12;
            ctx.fillText(rendered, cx, cy + 150);

            ctx.font = '500 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
            ctx.fillStyle = rgba(tone.lit, 0.92);
            const subLen = Math.round(subText.length * Math.min(1, Math.max(0, (p - 0.45) / 0.28)));
            ctx.fillText(subText.slice(0, subLen), cx, cy + 176);

            ctx.shadowBlur = 0;
            // 7-bar spectrum micro-HUD
            const hudY = cy + 196;
            for (let b = 0; b < 7; b++) {
              const bh = 4 + Math.abs(Math.sin(elapsed * 0.008 + b * 0.7)) * 10 * textP;
              ctx.fillStyle = rgba(b === 3 ? tone.gold : tone.lit, 0.8);
              ctx.fillRect(cx - 26 + b * 8, hudY - bh * 0.5, 4, bh);
            }
            ctx.restore();
          }
        };

        if (hasFixed) {
          const p = Math.max(0, Math.min(1, options.fixedProgress));
          drawFrame(p, p * duration);
          return;
        }

        const frame = (now) => {
          if (!overlay) return;
          const elapsed = now - startAt;
          const p = Math.min(1, elapsed / duration);
          drawFrame(p, elapsed);
          if (p >= 1) {
            cleanup(false);
            return;
          }
          rafId = requestAnimationFrame(frame);
        };
        rafId = requestAnimationFrame(frame);
      }

      function dispose() {
        cleanup(true);
      }

      return { play, dispose };
    }

    // --- quick-orb.js ---
    function createQuickOrbController({ getCopy, onPatch, onPreviewSplash, onRestoreOriginal, onToggleTheme }) {
      const PRESETS = ['crystal', 'velvet', 'aurora', 'daylight'];
      const BLURS = [0, 6, 14, 24];
      const DIMS = [0.38, 0.55, 0.72, 0.88];

      let root = null;
      let cluster = null;
      let popover = null;
      let toastEl = null;
      let toastTimer = 0;
      let popoverOpen = false;
      let cardObs = null;
      let observedCard = null;
      let currentSnapshot = null;
      let outsideHandler = null;
      let escHandler = null;
      let resizeHandler = null;
      let sidebarHost = null;
      let sidebarButton = null;
      let sidebarRow = null;
      let sidebarRowObserver = null;
      let observedSidebarRow = null;

      const ORB_ICON_SVG =
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<path d="M12 2.5L19 9.5L12 21.5L5 9.5L12 2.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" fill="currentColor" fill-opacity="0.16"/>' +
        '<path d="M12 19C11.2 15.8 10.6 13.8 10.8 12.6C9.2 11.4 7.3 11.3 6.2 12.2C7.4 9.7 10.1 9.6 12 11.2C13.9 9.6 16.6 9.7 17.8 12.2C16.7 11.3 14.8 11.4 13.2 12.6C13.4 13.8 12.8 15.8 12 19Z" fill="currentColor"/>' +
        '<circle cx="12" cy="6.6" r="1.4" fill="#f3d89c"/></svg>';

      const RESTORE_ORIGINAL_ICON =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M9 4h9.5A2.5 2.5 0 0 1 21 6.5V16"/><path d="M21 20H5.5A2.5 2.5 0 0 1 3 17.5v-11c0-.6.2-1.1.6-1.5"/><path d="M16.5 16.5L13.5 13.5 6 20"/><line x1="3" y1="3" x2="21" y2="21"/></svg>';

      const RESTORE_ORIGINAL_ACTIVE_ICON =
        '<svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" stroke="none"/><path d="M21 16l-5.2-5.2L6 20"/></svg>';

      // The theme shortcut lives in the stable settings footer row (between the
      // account launcher and the settings gear). The old implementation looked
      // for an "Abyssal Whale" title in the sidebar, which DSH does not render.
      function findSidebarActionRow() {
        const sidebars = document.querySelectorAll('[data-awt-sidebar]');
        const sidebar = sidebars && sidebars.length ? sidebars[0] : document.querySelector(':is([data-pane="sidebar"], [class*="sidebarCol"])');
        if (!sidebar) return null;
        const launcher = sidebar.querySelector('[data-slot="settings.launcher"]');
        let row = launcher && launcher.parentElement;
        if (!row) row = sidebar.querySelector('[class*="triggerRow"]');
        if (!row || row === sidebar) return null;
        return { sidebar, row };
      }

      function syncSidebarVisibility() {
        if (!sidebarButton || !sidebarRow || !sidebarRow.isConnected) return;
        const width = sidebarRow.getBoundingClientRect ? sidebarRow.getBoundingClientRect().width : 0;
        const hidden = width < 80; // The collapsed rail is 36px wide; the wide footer is ~200px+.
        if (sidebarButton.hidden !== hidden) sidebarButton.hidden = hidden;
      }

      function observeSidebarRow(row) {
        if (observedSidebarRow === row || typeof ResizeObserver !== 'function') return;
        if (!sidebarRowObserver) sidebarRowObserver = new ResizeObserver(syncSidebarVisibility);
        if (observedSidebarRow) sidebarRowObserver.unobserve(observedSidebarRow);
        observedSidebarRow = row;
        sidebarRowObserver.observe(row);
      }

      function ensureSidebarButton() {
        const actionRow = findSidebarActionRow();
        if (!actionRow) {
          if (sidebarButton) sidebarButton.hidden = true;
          sidebarHost = null;
          sidebarRow = null;
          return;
        }
        sidebarHost = actionRow.sidebar;
        sidebarRow = actionRow.row;
        observeSidebarRow(sidebarRow);
        if (!sidebarButton) {
          sidebarButton = document.createElement('button');
          sidebarButton.type = 'button';
          sidebarButton.className = 'awt-sidebar-restore awt-sidebar-theme-toggle';
          sidebarButton.dataset.awtAction = 'sidebar-toggle-theme';
          sidebarButton.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleTheme();
          });
        }
        if (sidebarButton.parentElement !== sidebarRow) {
          // Insert immediately before the native settings gear, after the account
          // launcher. Both are direct flex children of the footer row.
          const directButtons = Array.from(sidebarRow.children).filter((el) => el !== sidebarButton && el.tagName === 'BUTTON');
          const before = directButtons.length ? directButtons[directButtons.length - 1] : null;
          sidebarRow.insertBefore(sidebarButton, before);
        }
        sidebarButton.style.display = 'inline-flex';
        sidebarButton.style.margin = '0';
        sidebarButton.style.width = '28px';
        sidebarButton.style.height = '28px';
        sidebarButton.style.flex = 'none';
        sidebarButton.style.alignItems = 'center';
        sidebarButton.style.justifyContent = 'center';
        sidebarButton.style.borderRadius = '8px';
        sidebarButton.style.border = 'none';
        sidebarButton.style.background = 'transparent';
        sidebarButton.style.color = 'inherit';
        sidebarButton.style.cursor = 'pointer';
        sidebarButton.style.padding = '0';
        sidebarButton.style.opacity = '0.74';
        sidebarButton.style.transition = 'background-color 160ms ease, color 160ms ease, opacity 160ms ease';
        syncSidebarVisibility();
        const st = currentSnapshot?.state;
        const copy = getCopy(st?.lang || 'auto');
        const enabled = Boolean(st?.enabled);
        const stateKey = enabled ? 'enabled' : 'disabled';
        if (sidebarButton.dataset.awtState !== stateKey) {
          sidebarButton.dataset.awtState = stateKey;
          sidebarButton.innerHTML = enabled ? RESTORE_ORIGINAL_ACTIVE_ICON : ORB_ICON_SVG;
        }
        const label = enabled ? copy.restoreOriginal : copy.enabledLabel;
        sidebarButton.title = label;
        sidebarButton.setAttribute('aria-label', label);
        sidebarButton.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      }

      function restoreOriginal() {
        if (onRestoreOriginal) onRestoreOriginal();
        else onPatch({ enabled: false });
      }

      function toggleTheme() {
        if (onToggleTheme) onToggleTheme();
        else onPatch({ enabled: !currentSnapshot?.state?.enabled });
      }

      const SAT_DEFS = [
        {
          key: 'preset',
          sx: '-54px',
          sy: '-8px',
          svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 9 12 22 3 9 12 2"/><line x1="3" y1="9" x2="21" y2="9"/></svg>',
        },
        {
          key: 'blur',
          sx: '-44px',
          sy: '-40px',
          svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
        },
        {
          key: 'dim',
          sx: '-14px',
          sy: '-56px',
          svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
        },
        {
          key: 'splash',
          sx: '20px',
          sy: '-48px',
          svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.2L20 12l-5.8 2.8L12 21l-2.2-6.2L4 12l5.8-2.8L12 3z"/></svg>',
        },
      ];

      function showToast(text) {
        if (!toastEl) {
          toastEl = document.createElement('div');
          toastEl.className = 'awt-toast';
          toastEl.setAttribute('role', 'status');
          document.body.appendChild(toastEl);
        }
        toastEl.textContent = text;
        toastEl.classList.add('is-show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          if (toastEl) toastEl.classList.remove('is-show');
          toastTimer = 0;
        }, 1800);
      }

      function nextInCycle(arr, cur) {
        const idx = arr.findIndex((v) => Math.abs(Number(v) - Number(cur)) < 0.03 || v === cur);
        return arr[(idx + 1) % arr.length];
      }

      function positionOrb() {
        if (!root || !currentSnapshot) return;
        const st = currentSnapshot.state;
        const vw = window.innerWidth || 1280;
        const vh = window.innerHeight || 720;
        let x = vw - 60;
        let y = vh - 60;

        if (st.quickOrbCorner === 'composer') {
          const card = document.querySelector('[data-composer-card]');
          if (card) {
            const rect = card.getBoundingClientRect();
            if (rect.width > 120 && rect.height > 20) {
              x = Math.max(16, Math.min(vw - 56, Math.round(rect.right - 22)));
              y = Math.max(66, Math.min(vh - 60, Math.round(rect.top - 22)));
            }
            if (observedCard !== card && typeof ResizeObserver === 'function') {
              if (!cardObs) cardObs = new ResizeObserver(positionOrb);
              if (observedCard) cardObs.unobserve(observedCard);
              observedCard = card;
              cardObs.observe(card);
            }
          }
        }

        root.style.left = `${x}px`;
        root.style.top = `${y}px`;

        if (popover && !popover.hidden) {
          const pw = 288;
          const ph = popover.offsetHeight || 240;
          const left = Math.max(12, Math.min(vw - pw - 12, x - pw + 40));
          const top = Math.max(12, Math.min(vh - ph - 12, y - ph - 14));
          popover.style.left = `${left}px`;
          popover.style.top = `${top}px`;
        }
      }

      function renderPopover() {
        if (!popover || !currentSnapshot) return;
        popover.hidden = !popoverOpen;
        if (!popoverOpen) return;
        const st = currentSnapshot.state;
        const copy = getCopy(st.lang);

        popover.innerHTML = '';
        const head = document.createElement('div');
        head.className = 'awt-qp-head';
        head.textContent = copy.quickPanelTitle;
        popover.appendChild(head);

        const makeSegRow = (label, items, activeFn, onPick) => {
          const row = document.createElement('div');
          row.className = 'awt-qp-row';
          const lbl = document.createElement('span');
          lbl.className = 'awt-qp-label';
          lbl.textContent = label;
          const seg = document.createElement('div');
          seg.className = 'awt-qp-seg';
          for (const item of items) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `awt-qp-chip${activeFn(item.val) ? ' is-active' : ''}`;
            btn.textContent = item.label;
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              onPick(item.val);
            });
            seg.appendChild(btn);
          }
          row.append(lbl, seg);
          return row;
        };

        popover.appendChild(makeSegRow(
          copy.presetTitle,
          PRESETS.map((k) => ({ val: k, label: copy.presets[k]?.name || k })),
          (v) => st.preset === v,
          (v) => {
            onPatch({ preset: v });
            showToast(copy.toastPreset.replace('{val}', copy.presets[v]?.name || v));
          },
        ));

        popover.appendChild(makeSegRow(
          copy.blurLabel,
          BLURS.map((v) => ({ val: v, label: copy.blurs[v] || `${v}px` })),
          (v) => Number(st.bgBlur) === v,
          (v) => {
            onPatch({ bgBlur: v });
            showToast(copy.toastBlur.replace('{val}', copy.blurs[v] || `${v}px`));
          },
        ));

        popover.appendChild(makeSegRow(
          copy.dimLabel,
          DIMS.map((v) => ({ val: v, label: copy.dims[String(v)] || `${Math.round(v * 100)}%` })),
          (v) => Math.abs((Number(st.bgDim) || 0.72) - v) < 0.03,
          (v) => {
            onPatch({ bgDim: v });
            showToast(copy.toastDim.replace('{val}', copy.dims[String(v)] || `${Math.round(v * 100)}%`));
          },
        ));

        popover.appendChild(makeSegRow(
          copy.wallpaperTitle,
          [
            { val: 'auto', label: 'Auto' },
            { val: 'starlit-abyss', label: copy.wpModes['starlit-abyss'].slice(0, 4) },
            { val: 'azure-veranda', label: copy.wpModes['azure-veranda'].slice(0, 4) },
            { val: 'off', label: copy.splashModes.off },
          ],
          (v) => st.wallpaperMode === v,
          (v) => onPatch({ wallpaperMode: v }),
        ));

        const actions = document.createElement('div');
        actions.className = 'awt-qp-actions';
        const renderToggleBtn = document.createElement('button');
        renderToggleBtn.type = 'button';
        renderToggleBtn.className = 'awt-qp-btn';
        renderToggleBtn.textContent = st.wallpaperRender === 'static'
          ? copy.renderModes.live
          : copy.renderModes.static;
        renderToggleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const next = st.wallpaperRender === 'static' ? 'live' : 'static';
          onPatch({ wallpaperRender: next });
          showToast(copy.renderModes[next]);
        });
        const previewBtn = document.createElement('button');
        previewBtn.type = 'button';
        previewBtn.className = 'awt-qp-btn';
        previewBtn.textContent = copy.splashPreview;
        previewBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          popoverOpen = false;
          renderPopover();
          onPreviewSplash();
        });
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'awt-qp-btn';
        toggleBtn.textContent = st.enabled ? copy.splashModes.off : copy.enabledLabel;
        toggleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          popoverOpen = false;
          renderPopover();
          if (onToggleTheme) onToggleTheme();
          else onPatch({ enabled: !st.enabled });
        });
        const restoreBtn = document.createElement('button');
        restoreBtn.type = 'button';
        restoreBtn.className = 'awt-qp-btn is-original';
        restoreBtn.dataset.awtAction = 'restore-original';
        restoreBtn.title = copy.restoreOriginalHint;
        restoreBtn.setAttribute('aria-label', copy.restoreOriginalHint);
        restoreBtn.innerHTML = `${RESTORE_ORIGINAL_ICON}<span>${copy.restoreOriginal}</span>`;
        restoreBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          popoverOpen = false;
          renderPopover();
          if (onRestoreOriginal) onRestoreOriginal();
          else onPatch({ enabled: false });
        });
        actions.append(renderToggleBtn, previewBtn, toggleBtn, restoreBtn);
        popover.appendChild(actions);

        positionOrb();
      }

      function ensureMounted() {
        if (root && root.isConnected) return;
        root = document.createElement('div');
        root.id = 'dsh-awt-orb-root';

        cluster = document.createElement('div');
        cluster.className = 'awt-orb-cluster';

        for (const sat of SAT_DEFS) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'awt-orb-sat';
          b.setAttribute('data-awt-sat', sat.key);
          b.style.setProperty('--sx', sat.sx);
          b.style.setProperty('--sy', sat.sy);
          b.innerHTML = sat.svg;
          b.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!currentSnapshot) return;
            const st = currentSnapshot.state;
            const copy = getCopy(st.lang);
            if (sat.key === 'preset') {
              const next = nextInCycle(PRESETS, st.preset);
              onPatch({ preset: next });
              showToast(copy.toastPreset.replace('{val}', copy.presets[next]?.name || next));
            } else if (sat.key === 'blur') {
              const next = nextInCycle(BLURS, st.bgBlur);
              onPatch({ bgBlur: next });
              showToast(copy.toastBlur.replace('{val}', copy.blurs[next] || `${next}px`));
            } else if (sat.key === 'dim') {
              const next = nextInCycle(DIMS, st.bgDim);
              onPatch({ bgDim: next });
              showToast(copy.toastDim.replace('{val}', copy.dims[String(next)] || `${Math.round(next * 100)}%`));
            } else if (sat.key === 'splash') {
              popoverOpen = false;
              renderPopover();
              onPreviewSplash();
            }
          });
          cluster.appendChild(b);
        }

        const mainBtn = document.createElement('button');
        mainBtn.type = 'button';
        mainBtn.className = 'awt-orb-main';
        mainBtn.setAttribute('data-awt-orb-main', '1');
        mainBtn.innerHTML = ORB_ICON_SVG;
        mainBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          popoverOpen = !popoverOpen;
          cluster.classList.toggle('is-open', popoverOpen);
          renderPopover();
        });
        cluster.appendChild(mainBtn);
        root.appendChild(cluster);

        popover = document.createElement('div');
        popover.className = 'awt-orb-popover';
        popover.hidden = true;
        popover.addEventListener('click', (e) => e.stopPropagation());

        document.body.append(root, popover);

        outsideHandler = (e) => {
          if (!popoverOpen) return;
          if (root?.contains(e.target) || popover?.contains(e.target)) return;
          popoverOpen = false;
          cluster?.classList.remove('is-open');
          renderPopover();
        };
        escHandler = (e) => {
          if (e.key === 'Escape' && popoverOpen) {
            popoverOpen = false;
            cluster?.classList.remove('is-open');
            renderPopover();
          }
        };
        resizeHandler = () => {
          positionOrb();
          ensureSidebarButton();
        };
        document.addEventListener('click', outsideHandler);
        window.addEventListener('keydown', escHandler);
        window.addEventListener('resize', resizeHandler);
      }

      function update(snapshot) {
        currentSnapshot = snapshot;
        const st = snapshot.state;
        ensureMounted();
        ensureSidebarButton();
        root.hidden = !st.enabled || !st.quickOrb;
        if (root.hidden) {
          popoverOpen = false;
          cluster?.classList.remove('is-open');
          if (popover) popover.hidden = true;
          return;
        }
        const copy = getCopy(st.lang);
        const mainBtn = root.querySelector('[data-awt-orb-main]');
        if (mainBtn) {
          mainBtn.title = copy.orbTipMenu;
          mainBtn.setAttribute('aria-label', copy.orbTipMenu);
        }
        const tipMap = {
          preset: copy.orbTipPreset,
          blur: copy.orbTipBlur,
          dim: copy.orbTipDim,
          splash: copy.orbTipSplash,
        };
        for (const sat of root.querySelectorAll('[data-awt-sat]')) {
          const k = sat.getAttribute('data-awt-sat');
          sat.title = tipMap[k] || '';
          sat.setAttribute('aria-label', tipMap[k] || '');
        }
        positionOrb();
        if (popoverOpen) renderPopover();
      }

      function syncDom() {
        if (!currentSnapshot) return;
        ensureMounted();
        ensureSidebarButton();
        positionOrb();
      }

      function dispose() {
        if (toastTimer) { clearTimeout(toastTimer); toastTimer = 0; }
        if (cardObs) { cardObs.disconnect(); cardObs = null; }
        observedCard = null;
        if (outsideHandler) { document.removeEventListener('click', outsideHandler); outsideHandler = null; }
        if (escHandler) { window.removeEventListener('keydown', escHandler); escHandler = null; }
        if (resizeHandler) { window.removeEventListener('resize', resizeHandler); resizeHandler = null; }
        if (popover) { popover.remove(); popover = null; }
        if (root) { root.remove(); root = null; }
        if (toastEl) { toastEl.remove(); toastEl = null; }
        if (sidebarButton) { sidebarButton.remove(); sidebarButton = null; }
        if (sidebarRowObserver) { sidebarRowObserver.disconnect(); sidebarRowObserver = null; }
        sidebarHost = null; sidebarRow = null; observedSidebarRow = null;
        cluster = null;
        popoverOpen = false;
      }

      return { update, syncDom, reposition: positionOrb, showToast, dispose };
    }

    // --- settings.js ---
    const SETTINGS_STYLE_ID = 'dsh-awt-settings-style';
    const SETTINGS_CSS = `
    .dsh-awt-cfg{display:flex;flex-direction:column;gap:14px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
    .dsh-awt-cfg__card{display:flex;flex-direction:column;gap:10px;padding:13px 15px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-1)}
    .dsh-awt-cfg__head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
    .dsh-awt-cfg__brand{display:flex;align-items:center;gap:10px}
    .dsh-awt-cfg__logo{width:34px;height:34px;border-radius:8px;flex:none}
    .dsh-awt-cfg__title{font-size:13.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
    .dsh-awt-cfg__sub{font-size:12px;color:var(--dsw-alias-label-tertiary)}
    .dsh-awt-cfg__row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .dsh-awt-cfg__presets{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
    @media (max-width:720px){.dsh-awt-cfg__presets{grid-template-columns:repeat(2,minmax(0,1fr))}}
    .dsh-awt-cfg__preset{display:flex;flex-direction:column;gap:4px;padding:8px 10px;border-radius:10px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);cursor:pointer;text-align:left;transition:border-color .15s,transform .15s}
    .dsh-awt-cfg__preset:hover{border-color:var(--dsw-alias-state-business-primary);transform:translateY(-1px)}
    .dsh-awt-cfg__preset.is-active{border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 1px var(--dsw-alias-state-business-primary)}
    .dsh-awt-cfg__swatch{height:24px;border-radius:6px;width:100%;border:1px solid rgba(255,255,255,.16)}
    .dsh-awt-cfg__gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
    @media (max-width:640px){.dsh-awt-cfg__gallery{grid-template-columns:minmax(0,1fr)}}
    .dsh-awt-cfg__wpCard{position:relative;border-radius:10px;overflow:hidden;border:1.5px solid var(--dsw-alias-border-l2);background:#0c1736;cursor:pointer;transition:border-color .15s}
    .dsh-awt-cfg__wpCard.is-active{border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 1px var(--dsw-alias-state-business-primary)}
    .dsh-awt-cfg__wpThumb{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}
    .dsh-awt-cfg__wpFoot{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;font-size:12px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
    .dsh-awt-cfg__drop{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px;border-radius:10px;border:1px dashed var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);transition:border-color .15s}
    .dsh-awt-cfg__drop.is-drag{border-color:var(--dsw-alias-state-business-primary)}
    .dsh-awt-cfg__btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:12px;font-weight:500;cursor:pointer;white-space:nowrap}
    .dsh-awt-cfg__btn:hover:not(:disabled){border-color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-interactive-bg-hover)}
    .dsh-awt-cfg__btn.is-primary{border-color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-state-business-primary);color:#fff}
    .dsh-awt-cfg__btn.is-active{border-color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-interactive-bg-active);color:var(--dsw-alias-label-primary)}
    .dsh-awt-cfg__btn:disabled{opacity:.55;cursor:default}
    .dsh-awt-cfg__seg{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
    .dsh-awt-cfg__toggle{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;color:var(--dsw-alias-label-secondary);cursor:pointer;user-select:none}
    .dsh-awt-cfg__sliderRow{display:grid;grid-template-columns:110px minmax(0,1fr) 52px;align-items:center;gap:10px}
    .dsh-awt-cfg__badge{font-size:11px;padding:2px 7px;border-radius:999px;background:var(--dsw-alias-interactive-bg-active);color:var(--dsw-alias-label-primary)}
    .dsh-awt-cfg__select{height:30px;padding:0 8px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:12px}
    .dsh-awt-cfg__msg{font-size:12px;padding:8px 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2)}
    .dsh-awt-cfg__msg.is-ok{border-color:rgba(46,160,67,.45);color:#3fb950}
    .dsh-awt-cfg__msg.is-warn{border-color:rgba(210,153,34,.55);background:rgba(210,153,34,.1);color:#e3b341}
    .dsh-awt-cfg__msg.is-err{border-color:rgba(248,81,73,.45);color:#f85149}
    `;

    const PRESET_SWATCHES = {
      crystal: 'linear-gradient(135deg, #0b1c48 0%, #1d4ed8 52%, #7ec8ff 100%)',
      velvet: 'linear-gradient(135deg, #0d1228 0%, #273164 56%, #e9c98a 100%)',
      aurora: 'linear-gradient(135deg, #091d4a 0%, #5b6cf9 50%, #7ce8ff 100%)',
      daylight: 'linear-gradient(135deg, #f6faff 0%, #cfe5ff 55%, #60a5fa 100%)',
    };

    function mountSettingsSection(ctx, React, store) {
      if (!React || typeof React.createElement !== 'function') return () => {};
      const h = React.createElement;
      const { useState, useEffect } = React;

      if (!document.getElementById(SETTINGS_STYLE_ID)) {
        const styleEl = document.createElement('style');
        styleEl.id = SETTINGS_STYLE_ID;
        styleEl.textContent = SETTINGS_CSS;
        document.head.appendChild(styleEl);
      }

      function useThemeSnapshot() {
        const [snap, setSnap] = useState(store.getSnapshot());
        useEffect(() => store.subscribe(setSnap), []);
        return snap;
      }

      function WhaleThemeSettings() {
        const snap = useThemeSnapshot();
        const st = snap.state;
        const copy = getCopy(st.lang);
        const [busy, setBusy] = useState(false);
        const [drag, setDrag] = useState(false);
        const [feedback, setFeedback] = useState({ kind: '', text: '' });

        const runPatch = async (patch) => {
          try {
            setFeedback({ kind: '', text: '' });
            await store.patchState(patch);
            setFeedback({ kind: 'ok', text: copy.saved });
          } catch (err) {
            setFeedback({ kind: 'err', text: String(err?.message || err) });
          }
        };

        const runUpload = async (file) => {
          if (!file) return;
          setBusy(true);
          setFeedback({ kind: '', text: '' });
          try {
            await store.uploadWallpaper(file);
            setFeedback({ kind: 'ok', text: copy.uploadedOk });
          } catch (err) {
            setFeedback({ kind: 'err', text: String(err?.message || err) });
          } finally {
            setBusy(false);
          }
        };

        const runReset = async (scope) => {
          setBusy(true);
          setFeedback({ kind: '', text: '' });
          try {
            await store.resetState(scope);
            setFeedback({ kind: 'ok', text: scope === 'custom' ? copy.saved : copy.resetOk });
          } catch (err) {
            setFeedback({ kind: 'err', text: String(err?.message || err) });
          } finally {
            setBusy(false);
          }
        };

        const hostStatus = store.getHostStatus();

        return h('div', { className: 'dsh-awt-cfg' },
          hostStatus.kind === 'restart-needed' && h('div', { className: 'dsh-awt-cfg__msg is-warn' },
            copy.restartWarn.replace('{status}', String(hostStatus.status || '404')),
          ),

          // Brand & master controls
          h('div', { className: 'dsh-awt-cfg__card' },
            h('div', { className: 'dsh-awt-cfg__head' },
              h('div', { className: 'dsh-awt-cfg__brand' },
                h('img', {
                  src: store.resolveAsset(snap.logoUrl || '/dsh-abyssal-whale-theme/assets/logo.svg'),
                  alt: '',
                  className: 'dsh-awt-cfg__logo',
                }),
                h('div', null,
                  h('div', { className: 'dsh-awt-cfg__title' }, copy.brandTitle),
                  h('div', { className: 'dsh-awt-cfg__sub' }, copy.brandSub),
                ),
              ),
              h('div', { className: 'dsh-awt-cfg__row' },
                h('select', {
                  className: 'dsh-awt-cfg__select',
                  value: st.lang || 'auto',
                  'aria-label': copy.langLabel,
                  onChange: (e) => runPatch({ lang: e.target.value }),
                },
                  h('option', { value: 'auto' }, copy.langAuto),
                  h('option', { value: 'zh-CN' }, '简体中文'),
                  h('option', { value: 'zh-TW' }, '繁體中文'),
                  h('option', { value: 'en' }, 'English'),
                  h('option', { value: 'ja' }, '日本語'),
                  h('option', { value: 'ko' }, '한국어'),
                ),
                h('button', {
                  type: 'button',
                  className: 'dsh-awt-cfg__btn',
                  disabled: busy,
                  onClick: () => runReset('all'),
                }, copy.resetAll),
              ),
            ),
            h('label', { className: 'dsh-awt-cfg__toggle' },
              h('input', {
                type: 'checkbox',
                checked: st.enabled !== false,
                onChange: (e) => runPatch({ enabled: e.target.checked }),
              }),
              h('span', null, `${copy.enabledLabel} — ${copy.enabledDesc}`),
            ),
          ),

          // 4 Material presets
          h('div', { className: 'dsh-awt-cfg__card' },
            h('div', { className: 'dsh-awt-cfg__title' }, copy.presetTitle),
            h('div', { className: 'dsh-awt-cfg__sub' }, copy.presetSub),
            h('div', { className: 'dsh-awt-cfg__presets' },
              ['crystal', 'velvet', 'aurora', 'daylight'].map((k) =>
                h('button', {
                  key: k,
                  type: 'button',
                  className: `dsh-awt-cfg__preset${st.preset === k ? ' is-active' : ''}`,
                  onClick: () => runPatch({ preset: k }),
                },
                  h('span', { className: 'dsh-awt-cfg__swatch', style: { background: PRESET_SWATCHES[k] } }),
                  h('strong', { style: { fontSize: '12.5px' } }, copy.presets[k]?.name || k),
                  h('span', { className: 'dsh-awt-cfg__sub', style: { fontSize: '11px' } }, copy.presets[k]?.desc || ''),
                ),
              ),
            ),
          ),

          // Dual-layer wallpaper gallery + upload
          h('div', { className: 'dsh-awt-cfg__card' },
            h('div', { className: 'dsh-awt-cfg__head' },
              h('div', null,
                h('div', { className: 'dsh-awt-cfg__title' }, copy.wallpaperTitle),
                h('div', { className: 'dsh-awt-cfg__sub' }, copy.wallpaperSub),
              ),
              h('div', { className: 'dsh-awt-cfg__seg' },
                ['live', 'static'].map((rm) =>
                  h('button', {
                    key: rm,
                    type: 'button',
                    className: `dsh-awt-cfg__btn${(st.wallpaperRender || 'live') === rm ? ' is-active' : ''}`,
                    onClick: () => runPatch({ wallpaperRender: rm }),
                  }, copy.renderModes[rm] || rm),
                ),
              ),
            ),
            h('div', { className: 'dsh-awt-cfg__seg' },
              ['auto', 'starlit-abyss', 'azure-veranda', 'custom', 'off'].map((mode) =>
                h('button', {
                  key: mode,
                  type: 'button',
                  disabled: mode === 'custom' && !snap.hasCustom,
                  className: `dsh-awt-cfg__btn${st.wallpaperMode === mode ? ' is-active' : ''}`,
                  onClick: () => runPatch({ wallpaperMode: mode }),
                }, copy.wpModes[mode] || mode),
              ),
            ),
            h('div', { className: 'dsh-awt-cfg__gallery' },
              (snap.gallery || []).map((item) => {
                const active = st.wallpaperMode === item.id ||
                  (st.wallpaperMode === 'auto' && snap.wallpaper?.id === item.id);
                return h('div', {
                  key: item.id,
                  className: `dsh-awt-cfg__wpCard${active ? ' is-active' : ''}`,
                  onClick: () => runPatch({ wallpaperMode: item.id }),
                },
                  h('img', {
                    src: store.resolveAsset(item.previewUrl || item.url),
                    alt: copy.wpModes[item.id] || item.id,
                    className: 'dsh-awt-cfg__wpThumb',
                  }),
                  h('div', { className: 'dsh-awt-cfg__wpFoot' },
                    h('span', null, copy.wpModes[item.id] || item.id),
                    h('span', { style: { display: 'flex', gap: '5px', alignItems: 'center' } },
                      (item.videoUrl || item.live) && (st.wallpaperRender || 'live') === 'live' && h('span', {
                        className: 'dsh-awt-cfg__badge',
                        style: { background: 'rgba(68, 178, 255, 0.22)', color: '#7ce8ff' },
                      }, item.videoUrl ? (copy.videoBadge || 'LIVE MP4') : copy.liveBadge),
                      active && h('span', { className: 'dsh-awt-cfg__badge' }, copy.wpActiveTag),
                    ),
                  ),
                );
              }),
            ),
            h('div', {
              className: `dsh-awt-cfg__drop${drag ? ' is-drag' : ''}`,
              onDragOver: (e) => { e.preventDefault(); setDrag(true); },
              onDragLeave: () => setDrag(false),
              onDrop: (e) => {
                e.preventDefault();
                setDrag(false);
                const file = e.dataTransfer?.files?.[0];
                if (file) runUpload(file);
              },
            },
              h('div', null,
                h('div', { className: 'dsh-awt-cfg__sub' }, copy.dropHint),
                snap.hasCustom && h('div', { style: { marginTop: '4px', display: 'flex', gap: '6px', alignItems: 'center' } },
                  h('span', { className: 'dsh-awt-cfg__badge' },
                    st.customKind === 'video' ? copy.customVideoTag : copy.customImageTag,
                  ),
                  h('span', { className: 'dsh-awt-cfg__sub' }, st.customFile),
                ),
              ),
              h('div', { className: 'dsh-awt-cfg__row' },
                h('label', { className: 'dsh-awt-cfg__btn is-primary' },
                  busy ? copy.uploading : copy.uploadBtn,
                  h('input', {
                    type: 'file',
                    accept: 'image/png,image/webp,image/jpeg,video/mp4,video/webm',
                    disabled: busy,
                    style: { position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%' },
                    onChange: (e) => {
                      const file = e.target.files?.[0];
                      e.target.value = '';
                      if (file) runUpload(file);
                    },
                  }),
                ),
                snap.hasCustom && h('button', {
                  type: 'button',
                  className: 'dsh-awt-cfg__btn',
                  disabled: busy,
                  onClick: () => runReset('custom'),
                }, copy.clearCustom),
              ),
            ),
          ),

          // Optics & atmosphere
          h('div', { className: 'dsh-awt-cfg__card' },
            h('div', { className: 'dsh-awt-cfg__title' }, copy.opticsTitle),
            h('div', { className: 'dsh-awt-cfg__sliderRow' },
              h('span', { className: 'dsh-awt-cfg__sub' }, copy.blurLabel),
              h('div', { className: 'dsh-awt-cfg__seg' },
                [0, 6, 14, 24].map((v) =>
                  h('button', {
                    key: v,
                    type: 'button',
                    className: `dsh-awt-cfg__btn${Number(st.bgBlur) === v ? ' is-active' : ''}`,
                    onClick: () => runPatch({ bgBlur: v }),
                  }, copy.blurs[v] || `${v}px`),
                ),
              ),
              h('span', { className: 'dsh-awt-cfg__sub' }, `${st.bgBlur}px`),
            ),
            h('div', { className: 'dsh-awt-cfg__sliderRow' },
              h('span', { className: 'dsh-awt-cfg__sub' }, copy.dimLabel),
              h('div', { className: 'dsh-awt-cfg__seg' },
                [0.38, 0.55, 0.72, 0.88].map((v) =>
                  h('button', {
                    key: v,
                    type: 'button',
                    className: `dsh-awt-cfg__btn${Math.abs((Number(st.bgDim) || 0.72) - v) < 0.03 ? ' is-active' : ''}`,
                    onClick: () => runPatch({ bgDim: v }),
                  }, copy.dims[String(v)] || `${Math.round(v * 100)}%`),
                ),
              ),
              h('span', { className: 'dsh-awt-cfg__sub' }, `${Math.round((Number(st.bgDim) || 0.72) * 100)}%`),
            ),
            h('div', { className: 'dsh-awt-cfg__sliderRow' },
              h('span', { className: 'dsh-awt-cfg__sub' }, copy.glassLabel),
              h('input', {
                type: 'range',
                min: 65,
                max: 115,
                step: 5,
                value: Math.round((Number(st.glassOpacity) || 1) * 100),
                onChange: (e) => runPatch({ glassOpacity: Number(e.target.value) / 100 }),
              }),
              h('span', { className: 'dsh-awt-cfg__sub' }, `${Math.round((Number(st.glassOpacity) || 1) * 100)}%`),
            ),
            h('label', { className: 'dsh-awt-cfg__toggle' },
              h('input', {
                type: 'checkbox',
                checked: st.ambientMotion !== false,
                onChange: (e) => runPatch({ ambientMotion: e.target.checked }),
              }),
              copy.ambientMotion,
            ),
            h('label', { className: 'dsh-awt-cfg__toggle' },
              h('input', {
                type: 'checkbox',
                checked: st.parallax !== false,
                onChange: (e) => runPatch({ parallax: e.target.checked }),
              }),
              copy.parallaxLabel,
            ),
            h('label', { className: 'dsh-awt-cfg__toggle' },
              h('input', {
                type: 'checkbox',
                checked: st.cursorSpecular !== false,
                onChange: (e) => runPatch({ cursorSpecular: e.target.checked }),
              }),
              copy.cursorSpecular,
            ),
            h('label', { className: 'dsh-awt-cfg__toggle' },
              h('input', {
                type: 'checkbox',
                checked: st.sidebarArt !== false,
                onChange: (e) => runPatch({ sidebarArt: e.target.checked }),
              }),
              copy.sidebarArt,
            ),
          ),

          // Typography — Cloud Round from Sunroom ("晴空之室")
          h('div', { className: 'dsh-awt-cfg__card' },
            h('div', { className: 'dsh-awt-cfg__title' }, copy.fontTitle),
            h('label', { className: 'dsh-awt-cfg__toggle' },
              h('input', {
                type: 'checkbox',
                checked: st.cloudFont !== false,
                onChange: (e) => runPatch({ cloudFont: e.target.checked }),
              }),
              copy.cloudFont,
            ),
            h('div', { className: 'dsh-awt-cfg__sub' }, copy.cloudFontDesc),
          ),

          // Quick Orb & Splash
          h('div', { className: 'dsh-awt-cfg__card' },
            h('div', { className: 'dsh-awt-cfg__title' }, `${copy.orbTitle} · ${copy.splashTitle}`),
            h('label', { className: 'dsh-awt-cfg__toggle' },
              h('input', {
                type: 'checkbox',
                checked: st.quickOrb !== false,
                onChange: (e) => runPatch({ quickOrb: e.target.checked }),
              }),
              copy.orbVisible,
            ),
            h('div', { className: 'dsh-awt-cfg__sliderRow' },
              h('span', { className: 'dsh-awt-cfg__sub' }, copy.orbCornerLabel),
              h('div', { className: 'dsh-awt-cfg__seg' },
                ['composer', 'bottom-right'].map((corner) =>
                  h('button', {
                    key: corner,
                    type: 'button',
                    className: `dsh-awt-cfg__btn${st.quickOrbCorner === corner ? ' is-active' : ''}`,
                    onClick: () => runPatch({ quickOrbCorner: corner }),
                  }, copy.orbCorners[corner] || corner),
                ),
              ),
              h('span', null),
            ),
            h('div', { className: 'dsh-awt-cfg__sliderRow' },
              h('span', { className: 'dsh-awt-cfg__sub' }, copy.splashTitle),
              h('div', { className: 'dsh-awt-cfg__seg' },
                ['full', 'fast', 'off'].map((mode) =>
                  h('button', {
                    key: mode,
                    type: 'button',
                    className: `dsh-awt-cfg__btn${st.splashMode === mode ? ' is-active' : ''}`,
                    onClick: () => runPatch({ splashMode: mode }),
                  }, copy.splashModes[mode] || mode),
                ),
              ),
              h('button', {
                type: 'button',
                className: 'dsh-awt-cfg__btn',
                onClick: () => store.previewSplash(),
              }, copy.splashPreview),
            ),
          ),

          feedback.text && h('div', {
            className: `dsh-awt-cfg__msg ${feedback.kind === 'err' ? 'is-err' : 'is-ok'}`,
          }, feedback.text),
        );
      }

      const disposers = [];
      const registerSlots = (slotCtx) => {
        const slots = (typeof slotCtx?.get === 'function' ? slotCtx.get('slots') : null) || slotCtx?.slots;
        if (!slots || typeof slots.inject !== 'function' || typeof slots.register !== 'function') return;

        try {
          disposers.push(slots.inject('settings.section', () => slots.register({
            name: 'settings.section',
            id: 'abyssal-whale-theme',
            order: 11,
            label: () => getCopy(store.getSnapshot().state.lang).nav,
            inject: () => ({}),
          }, WhaleThemeSettings)));
        } catch {}

        try {
          disposers.push(slots.inject('settings.section.icon', () => slots.register({
            name: 'settings.section.icon',
            id: 'abyssal-whale-theme',
          }, ({ size = 16 }) => h('svg', {
            width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
            stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round',
            'aria-hidden': 'true', focusable: false,
          },
            h('polygon', { points: '12 2 20 9 12 22 4 9 12 2' }),
            h('line', { x1: 4, y1: 9, x2: 20, y2: 9 }),
          ))));
        } catch {}

        try {
          disposers.push(slots.inject('plugins.bundle.config', () => slots.register({
            name: 'plugins.bundle.config',
            key: 'dsh-abyssal-whale-theme',
          }, ({ view = 'page' } = {}) => {
            const snap = store.getSnapshot();
            const st = snap.state;
            const copy = getCopy(st.lang);
            if (view === 'summary') {
              if (!st.enabled) return h('span', null, copy.summaryOff);
              const pName = copy.presets[st.preset]?.name || st.preset;
              return h('span', null, `${pName} · ${copy.wpModes[st.wallpaperMode] || st.wallpaperMode}`);
            }
            return h(WhaleThemeSettings);
          })));
        } catch {}
      };

      if (typeof ctx?.inject === 'function') {
        ctx.inject(['slots'], (injectedCtx) => registerSlots(injectedCtx || ctx));
      } else {
        registerSlots(ctx);
      }

      return () => {
        for (const stop of disposers) {
          try { if (typeof stop === 'function') stop(); } catch {}
        }
        document.getElementById(SETTINGS_STYLE_ID)?.remove();
      };
    }

    // --- index.js ---
    const STYLE_ID = 'dsh-awt-theme-style';
    const CACHE_KEY = 'dsh-awt:snapshot-v1';

    const resolveAppPath = (rel) => {
      try {
        return new URL(String(rel).replace(/^\/+/, ''), document.baseURI || 'http://localhost/').pathname;
      } catch {
        return `/${String(rel).replace(/^\/+/, '')}`;
      }
    };

    const API_BASE = resolveAppPath('dsh-abyssal-whale-theme/api');

    const DEFAULT_SNAPSHOT = {
      ok: true,
      state: {
        enabled: true,
        preset: 'crystal',
        wallpaperMode: 'auto',
        wallpaperRender: 'live',
        customFile: '',
        customKind: '',
        bgBlur: 0,
        bgDim: 0.72,
        glassOpacity: 1,
        ambientMotion: true,
        parallax: true,
        cursorSpecular: true,
        sidebarArt: true,
        cloudFont: true,
        quickOrb: true,
        quickOrbCorner: 'composer',
        splashMode: 'full',
        lang: 'auto',
        rev: 1,
      },
      wallpaper: {
        id: 'starlit-abyss',
        kind: 'video',
        url: '/dsh-abyssal-whale-theme/assets/wallpaper-starlit-abyss.mp4',
        posterUrl: '/dsh-abyssal-whale-theme/assets/wallpaper-starlit-abyss.jpg',
        previewUrl: '/dsh-abyssal-whale-theme/assets/preview-starlit-abyss.jpg',
        isCustom: false,
        mime: 'video/mp4',
        live: null,
      },
      hasCustom: false,
      gallery: [
        {
          id: 'starlit-abyss',
          tone: 'dark',
          url: '/dsh-abyssal-whale-theme/assets/wallpaper-starlit-abyss.jpg',
          videoUrl: '/dsh-abyssal-whale-theme/assets/wallpaper-starlit-abyss.mp4',
          previewUrl: '/dsh-abyssal-whale-theme/assets/preview-starlit-abyss.jpg',
          live: {
            rigUrl: '/dsh-abyssal-whale-theme/assets/rig-starlit-abyss.png',
            blinkUrl: '/dsh-abyssal-whale-theme/assets/blink-starlit-abyss.png',
            blinkRect: [0.69345, 0.18783, 0.0744, 0.07275],
            tone: 'dark',
          },
        },
        {
          id: 'azure-veranda',
          tone: 'light',
          url: '/dsh-abyssal-whale-theme/assets/wallpaper-azure-veranda.jpg',
          videoUrl: '',
          previewUrl: '/dsh-abyssal-whale-theme/assets/preview-azure-veranda.jpg',
          live: {
            rigUrl: '/dsh-abyssal-whale-theme/assets/rig-azure-veranda.png',
            blinkUrl: '/dsh-abyssal-whale-theme/assets/blink-azure-veranda.png',
            blinkRect: [0.67188, 0.19709, 0.07738, 0.07143],
            tone: 'light',
          },
        },
      ],
      logoUrl: '/dsh-abyssal-whale-theme/assets/logo.svg',
    };

    function readCachedSnapshot() {
      try {
        const raw = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
        if (raw && raw.state && typeof raw.state === 'object') return raw;
      } catch {}
      return DEFAULT_SNAPSHOT;
    }

    function applyRootDatasets(state) {
      const html = document.documentElement;
      if (!html) return;
      if (!state.enabled) {
        html.removeAttribute('data-awt-enabled');
        html.removeAttribute('data-awt-preset');
        html.removeAttribute('data-awt-cursor');
        html.removeAttribute('data-awt-font');
        return;
      }
      html.setAttribute('data-awt-enabled', '1');
      html.setAttribute('data-awt-preset', state.preset || 'crystal');
      html.setAttribute('data-awt-cursor', state.cursorSpecular !== false ? '1' : '0');
      if (state.cloudFont !== false) html.setAttribute('data-awt-font', '1');
      else html.removeAttribute('data-awt-font');
    }

    function clearRootDatasets() {
      const html = document.documentElement;
      if (!html) return;
      html.removeAttribute('data-awt-enabled');
      html.removeAttribute('data-awt-preset');
      html.removeAttribute('data-awt-cursor');
      html.removeAttribute('data-awt-font');
      html.style.removeProperty('--awt-bg-blur');
      html.style.removeProperty('--awt-bg-scale');
      html.style.removeProperty('--awt-bg-dim');
      html.style.removeProperty('--awt-glass-density');
      html.style.removeProperty('--awt-mx');
      html.style.removeProperty('--awt-my');
    }

    return {
      inject: [],
      apply(ctx) {
        let styleEl = document.getElementById(STYLE_ID);
        if (!styleEl) {
          styleEl = document.createElement('style');
          styleEl.id = STYLE_ID;
          styleEl.textContent = buildThemeCss();
          document.head.appendChild(styleEl);
        }

        let currentSnapshot = readCachedSnapshot();
        let hostStatus = { kind: 'unknown', status: 0 };
        const listeners = new Set();

        let bc = null;
        try {
          if (typeof BroadcastChannel === 'function') {
            bc = new BroadcastChannel('dsh-abyssal-whale-theme');
          }
        } catch {
          bc = null;
        }

        const wallpaper = createWallpaperController();
        const sidebarArt = createSidebarArtController();

        const fallbackUrlFor = (st) => {
          const target = st.preset === 'daylight' ? 'azure-veranda' : 'starlit-abyss';
          const entry = (currentSnapshot.gallery || DEFAULT_SNAPSHOT.gallery).find((g) => g.id === target);
          return resolveAppPath(entry ? entry.url : DEFAULT_SNAPSHOT.gallery[0].url);
        };

        const normalizeSnapshotUrls = (snap) => {
          if (!snap || !snap.state) return snap;
          const wp = snap.wallpaper || {};
          const normLive = (lv) => (lv && lv.rigUrl && lv.blinkUrl ? {
            ...lv,
            rigUrl: resolveAppPath(lv.rigUrl),
            blinkUrl: resolveAppPath(lv.blinkUrl),
          } : null);
          return {
            ...snap,
            wallpaper: {
              ...wp,
              url: wp.url ? resolveAppPath(wp.url) : '',
              posterUrl: wp.posterUrl ? resolveAppPath(wp.posterUrl) : '',
              previewUrl: wp.previewUrl ? resolveAppPath(wp.previewUrl) : '',
              live: normLive(wp.live),
            },
            gallery: (snap.gallery || DEFAULT_SNAPSHOT.gallery).map((g) => ({
              ...g,
              url: resolveAppPath(g.url),
              videoUrl: g.videoUrl ? resolveAppPath(g.videoUrl) : '',
              previewUrl: resolveAppPath(g.previewUrl || g.url),
              live: normLive(g.live),
            })),
            logoUrl: resolveAppPath(snap.logoUrl || DEFAULT_SNAPSHOT.logoUrl),
          };
        };

        let quickOrb = null;
        let splash = null;

        const applySnapshot = (next, broadcast = false) => {
          currentSnapshot = normalizeSnapshotUrls(next);
          try { localStorage.setItem(CACHE_KEY, JSON.stringify(currentSnapshot)); } catch {}
          applyRootDatasets(currentSnapshot.state);
          wallpaper.update(currentSnapshot, fallbackUrlFor(currentSnapshot.state));
          sidebarArt.update(currentSnapshot.state);
          if (quickOrb) quickOrb.update(currentSnapshot);
          for (const fn of listeners) {
            try { fn(currentSnapshot); } catch {}
          }
          if (broadcast && bc) {
            try { bc.postMessage({ type: 'snapshot', snapshot: currentSnapshot }); } catch {}
          }
        };

        const apiPatch = async (patch) => {
          // Optimistic local preview update
          const optimisticState = { ...currentSnapshot.state, ...patch };
          const resolveOptimisticPreset = (entry) => {
            if (optimisticState.wallpaperRender !== 'static' && entry.videoUrl) {
              return {
                ...currentSnapshot.wallpaper,
                id: entry.id,
                kind: 'video',
                url: entry.videoUrl,
                posterUrl: entry.url,
                previewUrl: entry.previewUrl,
                live: null,
              };
            }
            return {
              ...currentSnapshot.wallpaper,
              id: entry.id,
              kind: 'image',
              url: entry.url,
              posterUrl: '',
              previewUrl: entry.previewUrl,
              live: entry.live || null,
            };
          };
          const optimisticWp = (() => {
            if (patch.wallpaperMode === 'off') return { ...currentSnapshot.wallpaper, id: 'off', kind: 'off', url: '', posterUrl: '', live: null };
            if (patch.wallpaperMode === 'starlit-abyss' || patch.wallpaperMode === 'azure-veranda') {
              const entry = currentSnapshot.gallery.find((g) => g.id === patch.wallpaperMode);
              if (entry) return resolveOptimisticPreset(entry);
            }
            if ((patch.wallpaperMode === 'auto' || patch.preset || patch.wallpaperRender) && optimisticState.wallpaperMode !== 'custom' && optimisticState.wallpaperMode !== 'off') {
              const id = optimisticState.wallpaperMode === 'auto'
                ? (optimisticState.preset === 'daylight' ? 'azure-veranda' : 'starlit-abyss')
                : optimisticState.wallpaperMode;
              const entry = currentSnapshot.gallery.find((g) => g.id === id);
              if (entry) return resolveOptimisticPreset(entry);
            }
            return currentSnapshot.wallpaper;
          })();
          applySnapshot({ ...currentSnapshot, state: optimisticState, wallpaper: optimisticWp }, false);

          const res = await fetch(`${API_BASE}/state`, {
            method: 'POST',
            cache: 'no-store',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ patch }),
          });
          const data = await res.json().catch(() => null);
          if (!res.ok || !data || data.ok !== true) {
            if (res.status === 404 || res.status === 405) {
              hostStatus = { kind: 'restart-needed', status: res.status };
              for (const fn of listeners) { try { fn({ ...currentSnapshot }); } catch {} }
            }
            throw new Error(data?.error || `HTTP ${res.status}`);
          }
          hostStatus = { kind: 'ready', status: 200 };
          applySnapshot(data, true);
          return data;
        };

        const apiUpload = async (file) => {
          const res = await fetch(`${API_BASE}/upload`, {
            method: 'POST',
            cache: 'no-store',
            headers: {
              'content-type': 'application/octet-stream',
              'x-awt-filename': encodeURIComponent(file.name || 'wallpaper'),
            },
            body: file,
          });
          const data = await res.json().catch(() => null);
          if (!res.ok || !data || data.ok !== true) {
            if (res.status === 404 || res.status === 405) {
              hostStatus = { kind: 'restart-needed', status: res.status };
            }
            throw new Error(data?.error || `HTTP ${res.status}`);
          }
          hostStatus = { kind: 'ready', status: 200 };
          applySnapshot(data, true);
          return data;
        };

        const apiReset = async (scope) => {
          const res = await fetch(`${API_BASE}/reset`, {
            method: 'POST',
            cache: 'no-store',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ scope }),
          });
          const data = await res.json().catch(() => null);
          if (!res.ok || !data || data.ok !== true) {
            throw new Error(data?.error || `HTTP ${res.status}`);
          }
          hostStatus = { kind: 'ready', status: 200 };
          applySnapshot(data, true);
          return data;
        };

        splash = createSplashController({
          getCopy,
          onDisableAuto: () => {
            const copy = getCopy(currentSnapshot.state.lang);
            if (quickOrb) quickOrb.showToast(copy.toastSplashOff);
            apiPatch({ splashMode: 'off' }).catch(() => {});
          },
        });

        const restoreOriginalUi = () => {
          const prev = currentSnapshot;
          const copy = getCopy(currentSnapshot.state.lang);
          applySnapshot({ ...currentSnapshot, state: { ...currentSnapshot.state, enabled: false } }, false);
          quickOrb?.showToast(copy.toastRestoreOriginal);
          apiPatch({ enabled: false }).catch(() => {
            applySnapshot(prev, false);
            quickOrb?.showToast(getCopy(currentSnapshot.state.lang).restoreFailed || 'Unable to restore original UI');
          });
        };
        const toggleThemeUi = () => {
          if (currentSnapshot.state.enabled) {
            restoreOriginalUi();
            return;
          }
          const prev = currentSnapshot;
          const copy = getCopy(currentSnapshot.state.lang);
          applySnapshot({ ...currentSnapshot, state: { ...currentSnapshot.state, enabled: true } }, false);
          apiPatch({ enabled: true }).catch(() => {
            applySnapshot(prev, false);
            quickOrb?.showToast(copy.restoreFailed || 'Unable to update theme');
          });
        };

        quickOrb = createQuickOrbController({
          getCopy,
          onPatch: (patch) => { apiPatch(patch).catch(() => {}); },
          onPreviewSplash: () => splash.play(currentSnapshot.state, { manual: true, mode: currentSnapshot.state.splashMode === 'off' ? 'fast' : currentSnapshot.state.splashMode }),
          onRestoreOriginal: restoreOriginalUi,
          onToggleTheme: toggleThemeUi,
        });

        const syncFromHost = async () => {
          try {
            const res = await fetch(`${API_BASE}/state`, { cache: 'no-store' });
            if (!res.ok) {
              if (res.status === 404 || res.status === 405) {
                hostStatus = { kind: 'restart-needed', status: res.status };
                for (const fn of listeners) { try { fn({ ...currentSnapshot }); } catch {} }
              }
              return;
            }
            const data = await res.json().catch(() => null);
            if (data && data.ok === true && data.state) {
              hostStatus = { kind: 'ready', status: 200 };
              applySnapshot(data, false);
            }
          } catch {}
        };

        // Specular cursor tracking (throttled via rAF)
        let specRaf = 0;
        let lastPx = -999;
        let lastPy = -999;
        const onPointerMove = (e) => {
          if (!currentSnapshot.state.enabled || currentSnapshot.state.cursorSpecular === false) return;
          lastPx = e.clientX;
          lastPy = e.clientY;
          if (specRaf) return;
          specRaf = requestAnimationFrame(() => {
            specRaf = 0;
            const targets = document.querySelectorAll('[data-composer-card], [class*="userRow"] [class*="bubble"]');
            for (const el of targets) {
              const r = el.getBoundingClientRect();
              if (lastPx >= r.left - 80 && lastPx <= r.right + 80 && lastPy >= r.top - 80 && lastPy <= r.bottom + 80) {
                el.style.setProperty('--awt-mx', `${Math.round(lastPx - r.left)}px`);
                el.style.setProperty('--awt-my', `${Math.round(lastPy - r.top)}px`);
              }
            }
          });
        };
        window.addEventListener('pointermove', onPointerMove, { passive: true });

        const onStorage = (e) => {
          if (e.key === CACHE_KEY) applySnapshot(readCachedSnapshot(), false);
        };
        const onBroadcast = (e) => {
          if (e.data?.type === 'snapshot' && e.data.snapshot) applySnapshot(e.data.snapshot, false);
        };
        window.addEventListener('storage', onStorage);
        if (bc) bc.addEventListener('message', onBroadcast);

        const onDomChange = () => {
          wallpaper.syncSidebarWidth();
          sidebarArt.ensureMounted();
          // Only reattach/reposition the UI. Do not call quickOrb.update() here:
          // an open popover is rebuilt on every update, and rebuilding it mutates
          // the DOM observed by this MutationObserver (an infinite feedback loop).
          if (quickOrb) quickOrb.syncDom();
        };
        const mo = new MutationObserver(onDomChange);
        mo.observe(document.body, { childList: true, subtree: true });

        // Initial mount & boot splash
        applySnapshot(currentSnapshot, false);
        syncFromHost().then(() => {
          if (currentSnapshot.state.enabled && currentSnapshot.state.splashMode !== 'off') {
            splash.play(currentSnapshot.state, { manual: false });
          }
        });

        let reactMod = null;
        try {
          reactMod = typeof require === 'function' ? require('react') : null;
        } catch {
          reactMod = null;
        }

        const store = {
          getSnapshot: () => currentSnapshot,
          getHostStatus: () => hostStatus,
          resolveAsset: resolveAppPath,
          subscribe: (fn) => {
            listeners.add(fn);
            fn(currentSnapshot);
            return () => listeners.delete(fn);
          },
          patchState: apiPatch,
          uploadWallpaper: apiUpload,
          resetState: apiReset,
          previewSplash: () => splash.play(currentSnapshot.state, {
            manual: true,
            mode: currentSnapshot.state.splashMode === 'off' ? 'fast' : currentSnapshot.state.splashMode,
          }),
        };

        const disposeSettings = mountSettingsSection(ctx, reactMod, store);

        const dispose = () => {
          if (specRaf) { cancelAnimationFrame(specRaf); specRaf = 0; }
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('storage', onStorage);
          if (bc) {
            bc.removeEventListener('message', onBroadcast);
            try { bc.close(); } catch {}
          }
          mo.disconnect();
          disposeSettings();
          if (quickOrb) quickOrb.dispose();
          if (splash) splash.dispose();
          sidebarArt.dispose();
          wallpaper.dispose();
          clearRootDatasets();
          if (styleEl && styleEl.parentNode) styleEl.remove();
        };

        if (ctx && typeof ctx.effect === 'function') {
          ctx.effect(() => dispose, 'dsh-abyssal-whale-theme: cleanup');
        }
      },
    };
  },
});
