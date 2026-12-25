import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import './Privacy.css';

const content = {
  'zh-TW': {
    title: '隱私與本機資料',
    effectiveDate: '生效日期：2026-10-08',
    back: '返回收藏',
    summary: 'ACG Collector 是 local-first 的 PWA。收藏與願望清單保存在目前裝置與瀏覽器，不會由 App 程式上傳至專案擁有者的伺服器。',
    sections: [
      {
        title: '儲存的資料',
        body: '收藏與願望清單的內容（作品與角色名稱、商品類型、備註、照片，以及願望清單的商店、連結、價格與下單截止日等）會儲存在目前網站網域的 IndexedDB；介面語言與上次使用的幣別存放在 localStorage。App 不包含帳號、雲端同步或分析追蹤程式。託管供應商仍可能處理 IP 位址、瀏覽器資訊及請求時間等標準網站紀錄。'
      },
      {
        title: '照片與備份',
        body: '支援的瀏覽器會在裝置端嘗試壓縮照片。匯出的 JSON 備份未加密，可能包含收藏與願望清單、備註、連結、價格及照片；請將備份視為私人資料妥善保管。匯入會在確認後取代目前的收藏與願望清單；兩者任一不是空的時，App 會先下載安全備份。'
      },
      {
        title: '資料遺失風險',
        body: '清除網站資料、瀏覽器或作業系統回收空間、更換裝置、瀏覽器或網站網域，都可能使原本資料無法存取。請定期匯出備份；沒有備份時，專案擁有者無法復原本機資料。'
      },
      {
        title: '願望清單連結',
        body: '願望清單中的連結（例如商店頁面）只會在你點選時於新分頁開啟，且不會傳送來源網址（referrer）。App 不會自行連線到這些網站。開啟後，該網站會依其自身的隱私政策處理 IP 位址等請求資訊。'
      },
      {
        title: '問題回報表單',
        body: '首頁的「問題回報」會開啟 Tally 外部表單。只有你主動送出時，Tally 才會收到回報內容、選填 Email、選填圖片及標準請求資訊；App 不會自動傳送收藏或 JSON 備份。請勿填入敏感資料。回報會保留在專案的 Tally 工作區，直到專案擁有者刪除。'
      },
      {
        title: '刪除資料',
        body: '你可以在 App 中刪除個別項目，或透過瀏覽器的網站資料設定刪除全部資料。完整政策與安全回報方式請參閱 repository 的 PRIVACY.md 與 SECURITY.md。'
      }
    ]
  },
  en: {
    title: 'Privacy and local data',
    effectiveDate: 'Effective date: 2026-10-08',
    back: 'Back to collection',
    summary: 'ACG Collector is a local-first PWA. Collection and wishlist content stays in the current device and browser and is not uploaded by the application code to a server operated by the project owner.',
    sections: [
      {
        title: 'Data stored',
        body: 'Collection and wishlist content (series and character names, merchandise types, notes, photos, and wishlist details such as shops, links, prices, and order deadlines) is stored in IndexedDB for the current website origin; the interface language and the last currency used are kept in localStorage. The app has no accounts, cloud sync, or analytics tracking. The hosting provider may still process standard website logs such as IP address, browser information, and request time.'
      },
      {
        title: 'Photos and backups',
        body: 'Supported browsers attempt to compress photos on the device. Exported JSON backups are not encrypted and may include collection and wishlist data, notes, links, prices, and photos; store them as private data. Import replaces the current collection and wishlist after confirmation; the app first downloads a safety backup when either is not empty.'
      },
      {
        title: 'Risk of data loss',
        body: 'Clearing site data, browser or operating-system storage eviction, or changing device, browser, or website domain can make existing data inaccessible. Export backups regularly. The project owner cannot recover local data without a backup.'
      },
      {
        title: 'Wishlist links',
        body: 'Links in the wishlist, such as shop pages, open in a new tab only when you select them, and no referrer is sent. The app never contacts these sites on its own. Once opened, a site processes request information such as your IP address under its own privacy policy.'
      },
      {
        title: 'Feedback form',
        body: 'Send feedback opens an external Tally form. Tally receives report content, an optional email, an optional image, and standard request information only when you submit the form; the app does not automatically transfer collection data or JSON backups. Do not submit sensitive data. Reports remain in the project Tally workspace until the project owner deletes them.'
      },
      {
        title: 'Deleting data',
        body: 'Delete individual entries in the app or remove all data through the browser site-data settings. See PRIVACY.md and SECURITY.md in the repository for the complete policy and security reporting process.'
      }
    ]
  },
  ja: {
    title: 'プライバシーと端末内のデータ',
    effectiveDate: '発効日：2026-10-08',
    back: 'コレクションに戻る',
    summary: 'ACG Collector はローカルファーストの PWA です。コレクションとほしい物リストは今お使いの端末とブラウザに保存され、アプリがプロジェクト所有者のサーバーにアップロードすることはありません。',
    sections: [
      {
        title: '保存されるデータ',
        body: 'コレクションとほしい物リストの内容（作品名、キャラクター名、グッズの種類、メモ、写真のほか、ほしい物リストのショップ、リンク、価格、注文締切日など）は、このサイトのドメインの IndexedDB に保存されます。表示言語と最後に使った通貨は localStorage に保存されます。アプリにはアカウント、クラウド同期、アクセス解析はありません。ただし、ホスティング事業者が、IPアドレス、ブラウザの情報、リクエスト時刻など、一般的なウェブサイトのログを処理することがあります。'
      },
      {
        title: '写真とバックアップ',
        body: '対応しているブラウザでは、端末内で写真の圧縮を試みます。書き出したバックアップは暗号化されておらず、コレクションとほしい物リスト、メモ、リンク、価格、写真が含まれることがあります。個人的なデータとして大切に保管してください。読み込むと、確認のあとで今のコレクションとほしい物リストが置き換えられます。どちらかにデータがある場合は、アプリが先に今のデータのバックアップを保存します。'
      },
      {
        title: 'データが失われるリスク',
        body: 'サイトデータの消去、ブラウザやOSによる空き容量確保のための削除、端末・ブラウザ・サイトのドメインの変更によって、保存したデータを使えなくなることがあります。定期的にバックアップを書き出してください。バックアップがない場合、プロジェクト所有者が端末内のデータを復元することはできません。'
      },
      {
        title: 'ほしい物リストのリンク',
        body: 'ほしい物リストのリンク（ショップのページなど）は、選んだときだけ新しいタブで開き、参照元（リファラー）は送信されません。アプリが自動でこれらのサイトに接続することはありません。開いたあとは、そのサイトのプライバシーポリシーに従って、IPアドレスなどのリクエスト情報が処理されます。'
      },
      {
        title: 'フィードバックフォーム',
        body: 'トップページの「フィードバック」を選ぶと、外部サービス Tally のフォームが開きます。フォームを送信したときだけ、報告の内容、任意のメールアドレス、任意の画像、一般的なリクエスト情報が Tally に送られます。アプリがコレクションやバックアップを自動で送信することはありません。機密情報は入力しないでください。報告は、プロジェクト所有者が削除するまで、プロジェクトの Tally ワークスペースに保存されます。'
      },
      {
        title: 'データの削除',
        body: 'アプリで1件ずつ削除するか、ブラウザのサイトデータの設定からすべてのデータを削除できます。ポリシーの全文とセキュリティの報告方法は、リポジトリの PRIVACY.md と SECURITY.md をご覧ください。'
      }
    ]
  },
};

export default function Privacy() {
  const { lang } = useLanguage();
  const copy = content[lang] || content.en;

  return (
    <div className="privacy-page">
      <header className="page-header">
        <Link className="back-btn privacy-back" to="/" aria-label={copy.back}>
          <ArrowLeft size={24} />
        </Link>
        <ShieldCheck size={28} color="var(--accent-primary)" aria-hidden="true" />
      </header>

      <main className="privacy-content glass-panel">
        <h1>{copy.title}</h1>
        <p className="privacy-date">{copy.effectiveDate}</p>
        <p className="privacy-summary">{copy.summary}</p>

        {copy.sections.map(section => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        <Link className="btn btn-secondary privacy-home-link" to="/">
          {copy.back}
        </Link>
      </main>
    </div>
  );
}
