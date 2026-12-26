import { ArrowLeft, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import './Guide.css';

const content = {
  'zh-TW': {
    title: '使用說明',
    back: '返回收藏',
    intro: '收藏與願望清單會保存在目前裝置的瀏覽器。一般 App 更新不需要重新匯出或匯入備份。',
    sections: [
      {
        title: '新增與管理收藏',
        items: [
          '點右下角「新增項目」，填寫作品系列或角色名稱，並選擇周邊類型；資料不齊也可以先儲存，項目會標成「待補資料」。',
          '每個項目最多可放 10 張照片，第一張是封面，按其他照片上的星號可改設封面；備註為選填。首頁可搜尋及依類型、系列或角色篩選。',
          '「匯入相簿」一次最多可匯入 100 張照片，也能按「加入照片」分好幾次、從不同相簿挑。每張先各自成為一個項目，點選同一個商品的照片再按「合併」，第一張會成為封面。按「全部加入」後，新項目會標成「待補資料」。',
          '首頁的「待補資料」列可只顯示還沒填完的項目；點開項目再按「補上資料」即可補齊。',
          '點收藏卡片可查看內容，再使用編輯按鈕修改或刪除。',
          '篩選下方的「管理分類」可以新增、改名、刪除類型、作品系列與角色，並拖曳或按「依名稱排列」調整順序；收藏與願望清單共用這些清單，篩選和表單會照這個順序列出。改成已有的名稱會合併兩者；刪除使用中的值，會一併從那些項目移除。',
          '在項目頁左右滑動，或按上方的 ‹ ›，可切換到上一個或下一個項目；順序和清單一樣，包含目前的篩選。',
        ],
      },
      {
        title: '願望清單',
        items: [
          '切換到「願望清單」分頁記錄想買的周邊；照片、名稱或連結擇一即可儲存，其他欄位都可之後補上。',
          '「匯入相簿」一次最多可匯入 100 張照片或截圖，也可以分次挑；同一個商品的照片可合併成一個項目，細節之後再補。',
          '可記錄商店連結、價格、下單截止日、發售時間與優先度；7 天內到期的截止日會特別標示，狀態改為「已下單」後就不再提醒。',
          '收到商品後，在項目頁按「移到收藏」：先拍實品照片或選新照片（略過則沿用願望清單的照片），補上資料後儲存，項目就會移到收藏。',
          '願望清單和收藏分開存放，兩者都會包含在備份檔中。',
        ],
      },
      {
        title: '瀏覽器儲存與 App 更新',
        items: [
          '收藏、願望清單與照片存放在目前網域的 IndexedDB，綁定目前裝置、瀏覽器及使用者設定檔。',
          '使用相同網域與瀏覽器時，一般程式、快取或 Service Worker 更新會保留收藏，不需要重新匯入備份。',
          '「保護本機資料」可降低瀏覽器自動清除資料的機率，但無法防止手動清除、裝置損壞或遺失。',
          '「瀏覽器儲存空間」可按 ✕ 隱藏，之後點頂端的儲存空間圖示即可再顯示；空間快滿時會自動顯示。',
        ],
      },
      {
        title: '備份與還原',
        items: [
          '備份是復原用的安全備份，不是每次更新 App 都必須執行的步驟。',
          '備份檔是 .zip 檔，照片以圖片檔存在裡面；舊版的 .json 備份也能匯入。',
          '照片多時，備份會分成幾個檔案，一個一個準備（電腦上約 200 MB，iPhone 與 iPad 上約 100 MB）；每個都按「儲存」，存到同一個資料夾。若分享選單接受不了某個檔案，App 會把它改成較小的檔案。第一個檔案會先說整份備份大約需要多少空間。備份中途停下來時（例如手機空間滿了），清出空間或重新打開 App 後，按「匯出備份」→「繼續」就能從下一個檔案接著存。大張的照片在備份中會縮小，App 裡的照片不變。',
          '還原分成幾個檔案的備份時，在選檔畫面右上角點「選取」，點選全部檔案後再點「打開」；少選了 App 會說缺哪幾個。',
          '在 iPhone 或 iPad 上，備份準備好後按「儲存」→「儲存到檔案」。存檔畫面上方會顯示要存到哪個資料夾，可點一下改成「我的 iPhone」或「iCloud 雲碟」。',
          '找不到備份檔時，打開「檔案」App，看「最近項目」或搜尋「acg-backup」。',
          '匯入時若選檔畫面停在「iCloud 雲碟」，點下方「瀏覽」就能換到「我的 iPhone」等其他位置；備份存在哪裡都能匯入。',
          '請定期匯出，並在清除網站資料、更換裝置／瀏覽器／網域或重大更新前另外保存。',
          '備份可能包含收藏、願望清單、備註及照片，請存放在瀏覽器以外的私人安全位置。',
          '匯入會取代目前的收藏與願望清單；兩者任一不是空的時，App 會先儲存一份安全備份。',
          '0.4.0 之前建立的備份只含收藏，匯入時會保留目前的願望清單。',
        ],
      },
      {
        title: '安裝、離線與回報',
        items: [
          'Android Chrome 可選「安裝應用程式」；iPhone／iPad Safari 可選「加入主畫面」。',
          '首次使用或更新後請先連線開啟一次，之後可離線開啟已快取的 App。',
          '遇到問題可使用首頁的「問題回報」，請勿上傳備份檔或敏感資料。',
        ],
      },
    ],
  },
  en: {
    title: 'User guide',
    back: 'Back to collection',
    intro: 'Your collection and wishlist stay in this device and browser. Normal app updates do not require exporting or importing a backup again.',
    sections: [
      {
        title: 'Add and manage items',
        items: [
          'Select Add Item in the lower-right corner, enter a series or character, and choose a merchandise type. You can also save without them; the item is then marked Needs details.',
          'An item can hold up to 10 photos. The first is the cover; tap the star on another photo to make it the cover. Notes are optional. Use the home page to search or filter by type, series, or character.',
          'Import album takes up to 100 photos, and Add photos lets you pick them in several rounds, also from different albums. Each photo starts as its own item; select the photos of one item and tap Merge, and the first becomes the cover. After Add all, the new items are marked Needs details.',
          'The Needs details bar on the home page can show only the unfinished items. Open one and select Fill in details to complete it.',
          'Open a collection card to view it, then use Edit Item to make changes or delete it.',
          'Manage lists, below the filters, adds, renames, and deletes types, series, and characters, and orders them by dragging or with Sort by name. The collection and the wishlist share these lists, and the filters and forms follow their order. Renaming to an existing name merges the two; deleting a value that items use removes it from them too.',
          "On an item's page, swipe left or right, or use ‹ › at the top, to go to the next or previous item, in the list's order with its current filters.",
        ],
      },
      {
        title: 'Wishlist',
        items: [
          'Open the Wishlist tab to track merchandise you want. A photo, a name, or a link is enough to save an entry; fill in the rest later.',
          'Import album takes up to 100 photos or screenshots, picked in one or more rounds, and merges the ones of the same item into one entry; fill in the details later.',
          'Record shop links, prices, order deadlines, release times, and priorities. Deadlines within 7 days are highlighted, and the reminder stops once the status is Ordered.',
          'When an item arrives, open it and select Move to collection. Take or choose new photos (or skip to keep the wishlist photos), fill in the details, and save; the entry moves to your collection.',
          'The wishlist is stored apart from your collection, and backups include both.',
        ],
      },
      {
        title: 'Browser storage and app updates',
        items: [
          'Your collection, wishlist, and photos are stored in IndexedDB for the current domain, device, browser, and browser profile.',
          'On the same domain and browser, normal code, cache, or service-worker updates keep collection data and do not require a backup import.',
          'Protect local data can reduce automatic browser eviction, but it cannot prevent manual deletion, device damage, or loss.',
          'Hide the Browser storage panel with ✕ and bring it back with the storage icon at the top. It shows again by itself when storage is nearly full.',
        ],
      },
      {
        title: 'Backup and restore',
        items: [
          'A backup is for recovery, not a required step for every app update.',
          'A backup is a .zip file with the photos inside as image files. Backups from earlier versions, which are .json files, can still be imported.',
          'With many photos, a backup comes in several files, prepared one at a time: about 200 MB each on a computer, 100 MB on iPhone and iPad. Tap Save for each and keep them in the same folder. If the share sheet cannot take a file, the app makes it again as smaller files. The first file says how much space the whole backup needs. If a backup stops part way, for example on a full phone, free up space or open the app again, then tap Export Backup and Continue to go on from the next file. Large photos are made smaller in the backup; the photos in the app stay as they are.',
          'To restore a backup saved in several files, tap Select at the top right of the file picker, tap all of its files, then tap Open. If one is missing, the app says which.',
          'On iPhone or iPad, tap Save when the backup is ready, then Save to Files. The top of that screen shows the folder it saves to; tap it to choose another, such as On My iPhone or iCloud Drive.',
          'If you cannot find a backup, open the Files app and look in Recents, or search for "acg-backup".',
          'When importing, if the file picker opens in iCloud Drive, tap Browse at the bottom to go to On My iPhone or another location. A backup can be imported from any of them.',
          'Export periodically and before clearing site data, changing device, browser, or domain, or installing a major update.',
          'A backup may contain your collection, wishlist, notes, and photos. Store it privately outside the browser.',
          'Import replaces the current collection and wishlist. If either is not empty, the app saves a safety backup first.',
          'A backup made before version 0.4.0 holds only the collection, so importing it keeps your current wishlist.',
        ],
      },
      {
        title: 'Install, offline use, and feedback',
        items: [
          'Use Install app in Android Chrome or Add to Home Screen in Safari on iPhone or iPad.',
          'Open the app online once after first use or an update; the cached app can then start offline.',
          'Use Send feedback on the home page for problems. Do not upload backup files or sensitive data.',
        ],
      },
    ],
  },
  ja: {
    title: '使い方',
    back: 'コレクションに戻る',
    intro: 'コレクションとほしい物リストは、この端末のブラウザに保存されます。通常のアプリの更新では、バックアップの書き出しや読み込みをやり直す必要はありません。',
    sections: [
      {
        title: 'コレクションの追加と管理',
        items: [
          '右下の「アイテムを追加」をタップし、作品またはキャラクターを入力して、グッズの種類を選びます。未入力のままでも保存でき、その場合は「未入力あり」と表示されます。',
          '1つのアイテムに写真を10枚まで追加できます。最初の写真がカバーになり、ほかの写真の星をタップするとカバーを変更できます。メモは任意です。トップページでは、検索のほか、種類・作品・キャラクターで絞り込めます。',
          '「アルバムから追加」では一度に写真を100枚まで追加でき、「写真を追加」で何回かに分けて、別のアルバムからも選べます。最初は写真1枚が1つのアイテムになります。同じアイテムの写真を選んで「まとめる」をタップすると1つになり、最初の写真がカバーになります。「すべて追加」をタップすると、新しいアイテムに「未入力あり」と表示されます。',
          'トップページの「未入力あり」の欄では、入力が終わっていないアイテムだけを表示できます。アイテムを開いて「詳細を入力」をタップすると、続きを入力できます。',
          'カードをタップすると内容を確認できます。変更や削除は「アイテムを編集」から行います。',
          '絞り込みの下にある「分類の管理」では、種類・作品・キャラクターの追加、名前の変更、削除ができ、ドラッグや「名前順に並べる」で順番を変えられます。このリストはコレクションとほしい物リストで共通で、絞り込みや入力フォームもこの順番になります。すでにある名前に変更すると2つが統合され、使用中のものを削除すると、使っているアイテムからも外れます。',
          'アイテムのページで左右にスワイプするか、上の ‹ › をタップすると、前後のアイテムに移動できます。順番は、今の絞り込みも含めて一覧と同じです。',
        ],
      },
      {
        title: 'ほしい物リスト',
        items: [
          '「ほしい物リスト」タブに、ほしいグッズを記録できます。写真・名前・リンクのどれか1つがあれば保存でき、残りはあとから入力できます。',
          '「アルバムから追加」では、写真やスクリーンショットを一度に100枚まで、何回かに分けて選べます。同じアイテムのものは1つにまとめられ、詳細はあとから入力できます。',
          'ショップのリンク、価格、注文締切日、発売時期、優先度を記録できます。締切まで7日以内になると目立つように表示され、ステータスを「注文済み」にすると、このお知らせは消えます。',
          '商品が届いたら、そのページで「コレクションに移す」をタップします。届いた商品の写真を撮るか新しい写真を選び（スキップすると、ほしい物リストの写真をそのまま使います）、詳細を入力して保存すると、コレクションに移ります。',
          'ほしい物リストはコレクションとは別に保存され、バックアップには両方が含まれます。',
        ],
      },
      {
        title: 'ブラウザのストレージとアプリの更新',
        items: [
          'コレクション、ほしい物リスト、写真は、このサイトのドメインの IndexedDB に保存されます。今お使いの端末・ブラウザ・ブラウザのプロファイルでだけ使えるデータです。',
          '同じドメインとブラウザを使っていれば、通常のプログラム・キャッシュ・Service Worker の更新でコレクションが消えることはなく、バックアップを読み込み直す必要もありません。',
          '「端末内のデータを保護」を使うと、ブラウザによる自動削除が起こりにくくなります。ただし、手動での削除や、端末の故障・紛失は防げません。',
          '「ブラウザのストレージ」の欄は ✕ で隠せます。上のストレージのアイコンをタップすると、また表示されます。空き容量が少なくなると自動で表示されます。',
        ],
      },
      {
        title: 'バックアップと復元',
        items: [
          'バックアップは万一のときに復元するためのもので、アプリを更新するたびに必要なものではありません。',
          'バックアップは .zip ファイルで、写真は画像ファイルとして入っています。以前のバージョンで作った .json のバックアップも読み込めます。',
          '写真が多いときは、バックアップが複数のファイルに分かれ、1つずつ準備されます（パソコンでは1つ約200 MB、iPhone と iPad では約100 MB）。それぞれ「保存」をタップし、同じフォルダに保存してください。共有シートがファイルを受け取れないときは、アプリが小さいファイルに作り直します。最初のファイルのときに、全体でどのくらいの容量が必要かが表示されます。空き容量不足などで途中で止まったときは、空き容量を増やすかアプリを開き直してから、「バックアップを書き出す」→「続ける」をタップすると、次のファイルから再開できます。大きな写真はバックアップの中では小さくなりますが、アプリの中の写真は変わりません。',
          '複数のファイルに分かれたバックアップを復元するときは、ファイルを選ぶ画面の右上の「選択」をタップし、すべてのファイルを選んでから「開く」をタップします。足りないファイルがあれば、アプリがお知らせします。',
          'iPhone や iPad では、バックアップの準備ができたら「保存」→「“ファイル”に保存」をタップします。保存画面の上に保存先のフォルダが表示され、タップすると「このiPhone内」や「iCloud Drive」などに変更できます。',
          'バックアップが見つからないときは、「ファイル」アプリの「最近使った項目」を見るか、「acg-backup」で検索してください。',
          '読み込むときにファイルを選ぶ画面が「iCloud Drive」になっている場合は、下の「ブラウズ」をタップすると「このiPhone内」などに移動できます。どこに保存したバックアップでも読み込めます。',
          'バックアップは定期的に書き出してください。サイトデータを消去する前、端末・ブラウザ・ドメインを変える前、大きな更新の前にも書き出しておきましょう。',
          'バックアップには、コレクション、ほしい物リスト、メモ、写真が含まれることがあります。ブラウザの外の、ほかの人に見られない安全な場所に保管してください。',
          '読み込むと、今のコレクションとほしい物リストは置き換えられます。どちらかにデータがある場合は、アプリが先に今のデータのバックアップを保存します。',
          'バージョン0.4.0より前に作ったバックアップにはコレクションだけが入っているため、読み込んでも今のほしい物リストは残ります。',
        ],
      },
      {
        title: 'インストール、オフライン、フィードバック',
        items: [
          'Android の Chrome では「アプリをインストール」、iPhone・iPad の Safari では「ホーム画面に追加」を選びます。',
          '初めて使うときと更新のあとは、一度オンラインで開いてください。そのあとは、保存済みのアプリをオフラインでも開けます。',
          '困ったときは、トップページの「フィードバック」からお知らせください。バックアップファイルや機密情報は送らないでください。',
        ],
      },
    ],
  },
};

export default function Guide() {
  const { lang } = useLanguage();
  const copy = content[lang] || content.en;

  return (
    <div className="guide-page">
      <header className="page-header">
        <Link className="back-btn guide-back" to="/" aria-label={copy.back}>
          <ArrowLeft size={24} aria-hidden="true" />
        </Link>
        <BookOpen size={28} color="var(--accent-primary)" aria-hidden="true" />
      </header>

      <main className="guide-content glass-panel">
        <h1>{copy.title}</h1>
        <p className="guide-intro">{copy.intro}</p>

        {copy.sections.map(section => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <ul>
              {section.items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}

        <Link className="btn btn-secondary guide-home-link" to="/">
          {copy.back}
        </Link>
      </main>
    </div>
  );
}
