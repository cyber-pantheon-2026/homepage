export const PLUGIN_CATEGORIES = ['all', 'ide', 'browser', 'desktop'];
export const PLUGIN_PLATFORMS = ['all', 'Open VSX', 'VS Code', 'Chrome Web Store'];

export const PLUGINS = [
  {
    id: 'cyber-pantheon-office',
    version: 'v2.6.0',
    sealText: '2.6',
    category: 'ide',
    platformTags: ['Open VSX', 'VS Code'],
    openVsxId: 'cyber-pantheon-2026.cyber-pantheon-office',
    platform: 'Antigravity IDE · VS Code',
    preview: 'images/plugins/office-preview.webp',
    name: {
      'zh-TW': 'Cyber Pantheon Office',
      en: 'Cyber Pantheon Office',
      ja: 'Cyber Pantheon Office',
    },
    tagline: {
      'zh-TW': '跨平台 2D 像素風虛擬辦公室與即時 Subagent 監控看板',
      en: 'Cross-Platform 2D Pixel-Art Virtual Office & Live Subagent Telemetry',
      ja: 'クロスプラットフォーム2Dピクセル仮想オフィス＆リアルタイムSubagent監視',
    },
    summary: {
      'zh-TW':
        '專為 Antigravity IDE 與 VS Code 打造的跨平台 2D 像素風虛擬辦公室擴充套件。將你的多個 AI 對話與子代理化為可愛的像素星界角色，即時呈現工作狀態、Token 遙測與工作區切換，讓多代理協作一目了然。',
      en: 'A universal cross-platform 2D pixel-art virtual office for Antigravity IDE and VS Code. Watch your live conversations and subagents come alive at their desks with real-time status animations, 2-layer token telemetry, and instant chat navigation.',
      ja: 'Antigravity IDE・VS Code対応のクロスプラットフォーム2Dピクセル仮想オフィス拡張機能。複数のAI会話やサブエージェントの稼働状況をドット絵オフィスで可視化し、トークン計測やチャット即座移動を実現します。',
    },
    highlights: {
      'zh-TW': [
        '即時 Subagent 像素動畫與多房間平面圖模擬',
        '雙層 Token 遙測統計彈窗，零額外 Token 消耗',
        '一鍵直達 Jump-to-Chat 對話跳轉',
        '可自訂編輯房間副標與部門說明',
        '長按切換多工作區',
        '完整支援繁體中文、英文、日文三語介面',
      ],
      en: [
        'Live subagent pixel animations across multi-room floorplans',
        '2-layer token telemetry modals with zero extra token overhead',
        'Direct Jump-to-Chat navigation straight to active sessions',
        'Editable room subtitles and department descriptions',
        'Press-hold workspace switcher for multi-repo projects',
        'Full EN / Traditional Chinese / Japanese interface',
      ],
      ja: [
        '複数ルームでのライブSubagentドット絵アニメーション',
        '2層構造のトークンテレメトリ詳細モーダル',
        '対象チャットへ直接移動するJump-to-Chat機能',
        'ルームのサブタイトル・説明文のカスタム編集',
        '長押しで切り替えるワークスペーススイッチャー',
        'EN / 繁體中文 / 日本語の3言語フル対応',
      ],
    },
    links: {
      openVsx: 'https://open-vsx.org/extension/cyber-pantheon-2026/cyber-pantheon-office',
      release: 'https://github.com/cyber-pantheon-2026/cyber_patheon_plugin/releases/tag/office-v2.6.0',
      repo: 'https://github.com/cyber-pantheon-2026/cyber_patheon_plugin/tree/main/cyber_pantheon_office',
    },
  },
  {
    id: 'cyber-pantheon-pet',
    version: 'v1.4.0',
    sealText: '1.4',
    category: 'ide',
    platformTags: ['Open VSX', 'VS Code'],
    openVsxId: 'cyber-pantheon-2026.cyber-pantheon-pet',
    platform: 'Antigravity IDE · VS Code',
    preview: 'images/plugins/pet-preview.webp',
    name: {
      'zh-TW': 'Cyber Pantheon Pet',
      en: 'Cyber Pantheon Pet',
      ja: 'Cyber Pantheon Pet',
    },
    tagline: {
      'zh-TW': '互動式二次元 AI 桌面寵物與三語語音朗讀夥伴',
      en: 'Interactive Anime AI Desktop Pet & Multilingual Voice Reader',
      ja: 'インタラクティブ二次元AIデスクトップペット＆三言語音声リーダー',
    },
    summary: {
      'zh-TW':
        '讓哈基米、小克與白龍姊姊進駐你的 IDE 側邊欄！內建透明去背動漫立繪、星光粒子互動、摸摸頭與餵食小魚乾系統，並支援自動同步朗讀 AI 回覆語音。',
      en: 'Bring Hajimi (Gemini), Claude-chan, and Dragon-chan (ChatGPT) into your IDE sidebar as interactive anime desktop pets—complete with transparent anime sprites, particle effects, headpat interactions, and EN / Traditional Chinese / Japanese voice reading.',
      ja: 'ハキミ、クロード娘、白龍お姉さんがIDEサイドバーに常駐！透過アニメ立ち絵、パーティクル演出、なでなで交流、そして三言語音声読み上げに対応。',
    },
    highlights: {
      'zh-TW': [
        '收錄哈基米、小克、白龍姊姊三位互動夥伴',
        '高精細透明去背二次元立繪與星塵粒子特效',
        '摸摸頭、小魚乾、逗貓棒與即時好感度養成',
        '回覆語音朗讀器，支援英文、繁體中文、日文聲線',
      ],
      en: [
        'Features Hajimi (Gemini), Claude-chan, and Dragon-chan (ChatGPT)',
        'Crisp transparent anime sprites with subtle particle effects',
        'Interactive headpats, dried fish treats, mood & bond meters',
        'Built-in Prompt Reply Voice Reader supporting EN / ZH-TW / JA voices',
      ],
      ja: [
        'ハキミ・クロード娘・白龍お姉さんの3キャラを収録',
        '高精細な透過アニメ立ち絵＆星屑パーティクル演出',
        'なでなで・煮干し・猫じゃらしで絆を深める育成システム',
        'EN / 繁體中文 / 日本語ボイス対応の応答読み上げリーダー',
      ],
    },
    links: {
      openVsx: 'https://open-vsx.org/extension/cyber-pantheon-2026/cyber-pantheon-pet',
      repo: 'https://github.com/cyber-pantheon-2026/cyber_patheon_plugin/tree/main/cyber_pantheon_pet',
    },
  },
  {
    id: 'cyber-pantheon-remote',
    version: 'v1.0.0',
    sealText: '1.0',
    category: 'ide',
    platformTags: ['Open VSX', 'VS Code'],
    openVsxId: 'cyber-pantheon-2026.cyber-pantheon-remote',
    platform: 'Antigravity IDE · VS Code · Flutter',
    preview: 'images/games/cyber-pantheon-remote-thumb.webp',
    name: {
      'zh-TW': 'Cyber Pantheon Remote',
      en: 'Cyber Pantheon Remote',
      ja: 'Cyber Pantheon Remote',
    },
    tagline: {
      'zh-TW': '跨平台 Flutter 手機遠端遙控與 Antigravity IDE 代理指令擴充套件',
      en: 'Cross-Platform Flutter Mobile Remote & Antigravity IDE Agent Control Extension',
      ja: 'クロスプラットフォームFlutterモバイル遠隔操作＆Antigravity IDE拡張機能',
    },
    summary: {
      'zh-TW':
        '純由 Flutter 手機 App 與本機 Antigravity 擴充套件獨立運作的遠端控制工具。由用戶自訂家用路由器連接埠轉發與防火牆規則直連本機擴充套件（可自訂冷門預設埠號 48731），已上架 Open VSX 並於 GitHub Releases 提供 Android APK 與 .vsix 下載。',
      en: 'A pure standalone Flutter mobile app and Antigravity IDE extension for remote workspace control. Connect directly to your local extension through custom router port forwarding and firewall rules on customizable port 48731, available on Open VSX and GitHub Releases.',
      ja: '外部リレー不要でFlutterアプリとAntigravity拡張機能だけで独立動作する遠隔操作ツール。ルーターのポートフォワーディングとファイアウォール設定で既定ポート48731へ直接接続でき、Open VSXとGitHub Releasesで配布中です。',
    },
    highlights: {
      'zh-TW': [
        '純 App 與擴充套件獨立運作，由用戶自訂路由器連接埠轉發與防火牆直連（預設埠號 48731 可自訂）',
        '已正式上架 Open VSX 商店，支援 Antigravity IDE 與 VS Code 一鍵安裝更新',
        '於 GitHub Releases 同步提供 Android APK 與離線 .vsix 安裝檔',
      ],
      en: [
        'Pure standalone App + Extension direct connection via custom router port forwarding & firewall rules (default port 48731)',
        'Published on Open VSX for instant install and automatic updates',
        'Android APK and offline .vsix packages available directly on GitHub Releases',
      ],
      ja: [
        'ルーターのポートフォワーディングとファイアウォール設定による純アプリ＋拡張機能の直接接続（既定ポート48731は変更可能）',
        'Open VSXストア公開済み・ワンクリック導入と自動更新に対応',
        'GitHub ReleasesにてAndroid APKとオフライン.vsixパッケージを配布',
      ],
    },
    links: {
      openVsx: 'https://open-vsx.org/extension/cyber-pantheon-2026/cyber-pantheon-remote',
      release: 'https://github.com/cyber-pantheon-2026/cyber-pantheon-remote/releases/latest',
      repo: 'https://github.com/cyber-pantheon-2026/cyber-pantheon-remote',
    },
  },
  {
    id: 'cyber-pantheon-autoclicker',
    version: 'v1.0.1',
    sealText: '1.0',
    category: 'browser',
    platformTags: ['Chrome Web Store'],
    platform: 'Chrome Extension (Manifest V3)',
    preview: 'images/plugins/autoclicker-preview.webp',
    logo: 'images/plugins/autoclicker-logo.webp',
    name: {
      'zh-TW': 'Cyber Pantheon Auto Clicker',
      en: 'Cyber Pantheon Auto Clicker',
      ja: 'Cyber Pantheon Auto Clicker',
    },
    tagline: {
      'zh-TW': '單分頁嚴格隔離的瀏覽器自動連點與鍵鼠巨集錄製擴充套件',
      en: 'Tab-Isolated Browser Auto Clicker & Mouse-Keyboard Macro Recorder',
      ja: '単一タブ厳格隔離のブラウザ自動連打＆マウス・キーボードマクロ拡張機能',
    },
    summary: {
      'zh-TW':
        '專為瀏覽器打造的輕量級自動連點與巨集自動化擴充套件。採用單分頁嚴格隔離設計，背景執行連點絕不搶走焦點、不干擾其他分頁打字；內建滑鼠、鍵盤與等待步驟巨集清單、按住與放開時間戳錄製重播，並堅持百分之百本機執行零追蹤。',
      en: 'A lightweight Manifest V3 browser auto clicker and macro automation extension built with strict single-tab isolation so background clicking never steals focus or interrupts typing in other tabs. Chain mouse, keyboard, and wait steps, record press-and-release timelines with infinite loop playback, and run 100% locally with zero tracking.',
      ja: 'Manifest V3準拠の軽量ブラウザ自動連打＆マクロ自動化拡張機能。単一タブ厳格隔離設計により、バックグラウンド連打中でも他タブのフォーカスや文字入力を一切妨害しません。マウス・キーボード・待機ステップの連結や押下時間タイムスタンプ録画、完全ローカル動作・トラッキングゼロを実現します。',
    },
    highlights: {
      'zh-TW': [
        '單分頁嚴格隔離，背景連點絕不搶焦點、不干擾其他分頁輸入',
        '自由串接滑鼠點擊、鍵盤操作與空等待步驟的巨集清單',
        '支援滑鼠與鍵盤按住及放開時間戳錄製與無限循環重播',
        '自訂快捷鍵、最上層橘黃十字準星與翠綠波紋點擊特效',
        '失靈即時通知與百分之百本機執行零追蹤',
      ],
      en: [
        'Strict single-tab isolation that never steals focus or disrupts typing elsewhere',
        'Custom macro list builder chaining mouse clicks, keyboard actions, and dummy wait steps',
        'Mouse and keyboard hold-and-release timestamp recording with infinite loop playback',
        'Custom hotkeys, top-layer amber crosshair picker, and emerald click ripple effects',
        'Instant failure alerts and 100% local execution with zero tracking',
      ],
      ja: [
        '単一タブ厳格隔離により他タブのフォーカスや入力を一切妨害しない背景連打',
        'マウスクリック・キーボード操作・待機ステップを自在に組めるマクロリスト',
        'マウスとキーの押下・離上タイムスタンプ録画および無限ループ再生に対応',
        'カスタムショートカット、最前面オレンジ照準クロスヘア、エメラルド波紋演出',
        '異常時の即時通知と完全ローカル実行によるトラッキングゼロ設計',
      ],
    },
    links: {
      release: 'https://github.com/cyber-pantheon-2026/cyber_patheon_plugin/releases/tag/autoclicker-v1.0.1',
      repo: 'https://github.com/cyber-pantheon-2026/cyber_patheon_plugin/tree/main/cyber_pantheon_autoclicker',
      chromeWebStore: 'https://chromewebstore.google.com/detail/cyber-pantheon-auto-click/nbdlebpaklkhecpeomgpeimbcailaijb',
    },
  },
];
