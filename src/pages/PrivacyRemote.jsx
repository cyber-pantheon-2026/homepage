import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, ShieldCheck, Lock, Trash2, KeyRound } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const PRIVACY_CONTENT = {
  'zh-TW': {
    backLabel: '返回星界萬神殿遠端遙控介紹頁',
    eyebrow: '官方隱私權政策',
    title: '星界萬神殿遠端遙控 隱私權政策',
    updated: '最後更新日期：2026-12-26',
    packageLabel: '適用應用程式：Cyber Pantheon Remote（Android / iOS 行動端與配套擴充套件）',
    intro:
      '本隱私權政策說明「星界萬神殿遠端遙控」（以下簡稱本應用程式）如何處理使用者資訊與系統權限。本應用程式由星界萬神殿製作委員會開發，設計核心為完全去中心化、由使用者自主連線與掌控資料。',
    s1Title: '一、零伺服器收集與零第三方追蹤',
    s1Points: [
      '本應用程式僅連線至使用者自行設定的本機電腦、區域網路（LAN）或使用者自設路由器連接埠轉發（Router Port Forwarding）之 Antigravity 擴充套件端點。',
      '開發者不營運任何中繼伺服器、雲端資料庫或帳號系統，亦不存取使用者的網路傳輸內容。',
      '本應用程式完全不收集、不儲存、不分析、不分享亦不出售任何使用者對話紀錄、程式碼內容、附件檔案、連線憑證或個人身分識別資訊。',
      '本應用程式內不包含任何第三方廣告套件（Ad SDK）或行為追蹤分析工具（Analytics / Telemetry SDK）。',
    ],
    s2Title: '二、系統權限透明說明',
    s2Intro: '本應用程式僅在對應功能被使用者主動觸發時請求必要權限，絕不於背景靜默存取：',
    permissions: [
      {
        name: 'CAMERA（相機權限）',
        purpose:
          '僅用於掃描使用者本機 IDE 側邊欄產生的配對 QR Code，以自動帶入主機位址、連接埠與存取權杖設定。本應用程式絕不錄製影片、不將畫面存檔，亦不將任何影像上傳至任何伺服器。',
      },
      {
        name: 'Photos / Files（相簿與檔案存取權限）',
        purpose:
          '僅在使用者主動點擊附件上傳按鈕並自行挑選圖片或檔案時啟用，所選檔案會直接傳送至使用者自行設定的家裡電腦本機工作目錄。本應用程式絕不掃描或背景讀取相簿與裝置檔案。',
      },
      {
        name: 'Local Storage（SharedPreferences 本機儲存）',
        purpose:
          '僅用於在手機端安全保存使用者自行填寫的連線參數（Host、Port、Username 與 Access Token），避免每次開啟應用程式時重複輸入。該資料僅存於裝置本機，除直接向使用者自設主機驗證外，絕不外傳至任何第三方。',
      },
    ],
    s3Title: '三、資料保留、刪除與使用者控制權',
    s3Body:
      '由於所有設定資料皆僅保存於使用者自己的行動裝置本機，開發者端未持有任何使用者資料。您隨時可透過行動裝置系統設定執行「清除應用程式資料」或直接「解除安裝」本應用程式，即可立即且永久移除所有本機保存的連線設定，無需另行提出帳號刪除申請。',
    s4Title: '四、政策修訂與聯絡方式',
    s4Body:
      '若本應用程式未來新增功能而須修訂本隱私權政策，我們將於本頁面公布最新版本並更新「最後更新日期」。若您對本隱私權政策、權限使用或資料安全有任何疑問，歡迎透過下列開發者信箱與我們聯繫：',
    contactLabel: '聯絡信箱',
    repoLabel: '開源原始碼庫',
  },
  en: {
    backLabel: 'Back to Cyber Pantheon Remote',
    eyebrow: 'Official Privacy Policy',
    title: 'Cyber Pantheon Remote Privacy Policy',
    updated: 'Last Updated: 2026-12-26',
    packageLabel: 'Applies to: Cyber Pantheon Remote (Android / iOS mobile app & companion extension)',
    intro:
      'This Privacy Policy explains how Cyber Pantheon Remote ("the App"), developed by the Cyber Pantheon Production Committee, handles user information and device permissions. The App is built as a direct, user-controlled local client with zero developer-operated cloud backend.',
    s1Title: '1. Zero Server Collection & Zero Third-Party Tracking',
    s1Points: [
      'The App connects exclusively to the Antigravity IDE extension endpoint configured by the user on their own local computer, local area network (LAN), or self-configured router port forwarding.',
      'The developer operates no relay servers, no cloud databases, and no user account servers, and never inspects or intercepts user traffic.',
      'We do not collect, store, process, share, or sell any user conversations, source code, uploaded files, credentials, or personally identifiable information.',
      'The App contains zero third-party advertising SDKs and zero analytics or telemetry tracking SDKs.',
    ],
    s2Title: '2. Transparent Permission Disclosures',
    s2Intro:
      'The App requests only the minimum permissions required for explicit user-initiated actions and never accesses them in the background:',
    permissions: [
      {
        name: 'CAMERA',
        purpose:
          'Used strictly to scan the pairing QR code displayed in the user’s local IDE sidebar to populate connection details (Host, Port, Username, and Access Token). The App never records video, never saves camera images, and never uploads camera frames to any server.',
      },
      {
        name: 'Photos / Files',
        purpose:
          'Used strictly when the user explicitly taps the attachment button and selects a photo or file to send directly to their own local computer workspace directory. The App never scans or reads device media libraries in the background.',
      },
      {
        name: 'Local Storage (SharedPreferences)',
        purpose:
          'Used strictly on-device to store the user’s self-entered connection settings (Host, Port, Username, and Access Token) for convenience across sessions. This data stays solely on the device and is never transmitted to any third party.',
      },
    ],
    s3Title: '3. Data Retention, Deletion & User Control',
    s3Body:
      'Because all configuration data resides exclusively on your mobile device, the developer holds no user data to retain or delete. You can immediately and permanently remove all stored connection settings at any time by clearing the App’s storage in your device settings or uninstalling the App.',
    s4Title: '4. Policy Updates & Contact Information',
    s4Body:
      'If future updates require changes to this Privacy Policy, the revised version will be posted on this page with an updated "Last Updated" date. For any privacy or security inquiries, please contact the developer directly:',
    contactLabel: 'Contact Email',
    repoLabel: 'Open-Source Repository',
  },
  ja: {
    backLabel: '星界万神殿リモート紹介ページへ戻る',
    eyebrow: '公式プライバシーポリシー',
    title: '星界万神殿リモート プライバシーポリシー',
    updated: '最終更新日：2026-12-26',
    packageLabel: '対象アプリ：Cyber Pantheon Remote（Android / iOS アプリおよび連携拡張機能）',
    intro:
      '本プライバシーポリシーは、星界万神殿製作委員会が提供する「Cyber Pantheon Remote」（以下「本アプリ」）における利用者情報および端末権限の取り扱いを定めるものです。本アプリは利用者自身の環境へ直接接続する設計を採用しています。',
    s1Title: '1. サーバー収集ゼロ・第三者トラッキングゼロ',
    s1Points: [
      '本アプリは、利用者自身が設定したローカルPC・LAN・またはルーターのポート開放先で稼働する Antigravity 拡張機能のみに接続します。',
      '開発者は中継サーバーやクラウドデータベースを一切運営しておらず、利用者の通信内容を閲覧・中継することはありません。',
      '利用者の会話内容、コード、添付ファイル、認証情報、個人を特定できる情報を一切収集・保存・共有・販売いたしません。',
      '本アプリには第三者製の広告SDKや行動解析・トラッキングSDKは一切含まれていません。',
    ],
    s2Title: '2. 端末権限の利用目的',
    s2Intro: '本アプリは利用者が明示的に操作した機能に限って必要最小限の権限を使用し、バックグラウンドで取得することはありません。',
    permissions: [
      {
        name: 'CAMERA（カメラ権限）',
        purpose:
          'ローカルIDEサイドバーに表示される接続用QRコードを読み取り、接続設定を自動入力するためのみに使用します。動画の録画や画像の保存・外部送信は一切行いません。',
      },
      {
        name: 'Photos / Files（写真・ファイル権限）',
        purpose:
          '利用者が添付ボタンを明示的にタップして選択した画像やファイルを、利用者自身の自宅PCのローカル作業ディレクトリへ直接送信するためのみに使用します。バックグラウンドで端末内ファイルを読み取ることはありません。',
      },
      {
        name: 'Local Storage（SharedPreferences ローカル保存）',
        purpose:
          '利用者が入力した接続情報（Host・Port・Username・Access Token）を端末内のみに安全に保存し、次回起動時の再入力を省くために使用します。第三者へ送信されることはありません。',
      },
    ],
    s3Title: '3. データの削除と利用者の管理権',
    s3Body:
      'すべての接続設定は利用者の端末ローカルにのみ保存され、開発者側には一切のデータが存在しません。端末の設定画面から「アプリのデータを消去」するか、本アプリをアンインストールすることで、端末内のすべての設定データを即座かつ完全に削除できます。',
    s4Title: '4. ポリシーの改定およびお問い合わせ窓口',
    s4Body:
      '今後の機能追加等により本ポリシーを改定する場合は、本ページにて最新版を公開し最終更新日を更新します。プライバシーおよびセキュリティに関するお問い合わせは、以下の連絡先までご連絡ください。',
    contactLabel: 'お問い合わせメール',
    repoLabel: '公開ソースコード',
  },
};

export default function PrivacyRemote() {
  const { lang } = useLanguage();
  const c = PRIVACY_CONTENT[lang] || PRIVACY_CONTENT['zh-TW'];

  return (
    <div className="page-shell">
      <div className="container" style={{ maxWidth: '880px' }} data-testid="privacy-remote-page">
        <div style={{ marginBottom: '1.25rem' }}>
          <Link to="/games/cyber-pantheon-remote" className="btn-secondary">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{c.backLabel}</span>
          </Link>
        </div>

        <header className="ve-card" style={{ padding: 'var(--sp-6)', marginBottom: 'var(--sp-5)' }}>
          <p className="t-eyebrow">{c.eyebrow}</p>
          <h1 className="section-title" style={{ marginBottom: '0.6rem' }}>
            {c.title}
          </h1>
          <div className="plugin-badge-row" style={{ marginBottom: '0.85rem' }}>
            <span className="tag-pill brass">{c.updated}</span>
            <span className="tag-pill">{c.packageLabel}</span>
          </div>
          <p className="wiki-body-p" style={{ marginBottom: 0 }}>
            {c.intro}
          </p>
        </header>

        <article className="plugins-stack" style={{ gap: 'var(--sp-5)' }}>
          <section className="ve-card" style={{ padding: 'var(--sp-5)' }}>
            <h2 className="wiki-h2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={18} aria-hidden="true" />
              <span>{c.s1Title}</span>
            </h2>
            <ul className="plugin-features" style={{ marginTop: '0.6rem' }}>
              {c.s1Points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </section>

          <section className="ve-card" style={{ padding: 'var(--sp-5)' }}>
            <h2 className="wiki-h2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <KeyRound size={18} aria-hidden="true" />
              <span>{c.s2Title}</span>
            </h2>
            <p className="wiki-body-p">{c.s2Intro}</p>
            <div style={{ display: 'grid', gap: 'var(--sp-3)', marginTop: '0.75rem' }}>
              {c.permissions.map((perm) => (
                <div
                  key={perm.name}
                  style={{
                    padding: '0.9rem 1.1rem',
                    borderRadius: 'var(--radius-1)',
                    background: 'rgba(13, 12, 22, 0.55)',
                    boxShadow: 'inset 0 0 0 1px var(--rule)',
                  }}
                >
                  <p
                    style={{
                      margin: '0 0 0.35rem',
                      fontWeight: 600,
                      color: 'var(--brass-300)',
                      fontSize: 'var(--fs-sm)',
                    }}
                  >
                    {perm.name}
                  </p>
                  <p style={{ margin: 0, color: 'var(--text-2)', fontSize: 'var(--fs-sm)', lineHeight: 1.65 }}>
                    {perm.purpose}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="ve-card" style={{ padding: 'var(--sp-5)' }}>
            <h2 className="wiki-h2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Trash2 size={18} aria-hidden="true" />
              <span>{c.s3Title}</span>
            </h2>
            <p className="wiki-body-p" style={{ marginBottom: 0 }}>
              {c.s3Body}
            </p>
          </section>

          <section className="ve-card" style={{ padding: 'var(--sp-5)' }}>
            <h2 className="wiki-h2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Lock size={18} aria-hidden="true" />
              <span>{c.s4Title}</span>
            </h2>
            <p className="wiki-body-p">{c.s4Body}</p>
            <div className="hero-cta-row" style={{ marginTop: '0.85rem' }}>
              <a href="mailto:e87870823@gmail.com" className="btn-primary">
                <Mail size={14} aria-hidden="true" />
                <span>{c.contactLabel}: e87870823@gmail.com</span>
              </a>
              <a
                href="https://github.com/cyber-pantheon-2026/cyber-pantheon-remote"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>{c.repoLabel}</span>
              </a>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
