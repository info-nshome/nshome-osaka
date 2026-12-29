// 【施工事例の追加】下のテンプレートをコピーし、workEntries の先頭に貼り付けて記入します。
// 写真は public/media/ に入れます。ファイル名・拡張子まで完全に一致させてください。
// 公開すると一覧・詳細ページが自動で作られ、トップには先頭4件が表示されます。
// published: false は非表示（ソースや画像の秘密保持には使えません）。
// 公開済みの slug はページのURLです。公開後は変更しないでください。
/* コピー用テンプレート（このコメントの外、workEntries = [ の直後へ貼り付け）
  {
    published: false, // 入力・写真の確認が終わったら true にする
    slug: "osaka-office-renovation", // URL用：半角英小文字・数字・ハイフン。ほかの案件と重複不可
    name: "大阪市 オフィス内装工事", // 案件名
    area: "大阪市", // 公開できる地域名
    category: "店舗・オフィス内装", // 工事種別（自由に入力）
    image: "office-after.jpg", // 完成写真。必須。一覧と詳細で共通使用
    before: null, // 施工前写真のファイル名。ない場合は null
    progress: null, // 施工中写真のファイル名。ない場合は null
    period: null, // 工期（例："5日間"）。掲載しない場合は null
    scope: "壁・床・天井の内装仕上げ", // 自社が担当した施工内容
    text: "工事の概要をご記入ください。", // 詳細ページの紹介文
  },
*/

export type WorkEntry = {
  published: boolean;
  slug: string;
  name: string;
  area: string;
  category: string;
  image: string;
  before: string | null;
  progress: string | null;
  period: string | null;
  scope: string;
  text: string;
};

// この [ の直後に新しい案件を追加すると、先頭に表示されます。
export const workEntries: WorkEntry[] = [
  {
    published: true, // 公開する：true ／ 下書き：false
    slug: "toilet-installation", // ページURL（公開後は変更しない）
    name: "倉庫内トイレ新設工事", // 案件名
    area: "兵庫県", // 施工地域
    category: "水回り・内装", // 工事種別
    image: "toilet-completed.jpg", // 完成写真（必須）
    before: "toilet-frame.jpg", // 施工前写真（なしは null）
    progress: "toilet-board-1.jpg", // 施工中写真（なしは null）
    period: "4日間", // 工期（非掲載は null）
    scope: "間仕切り・給排水配管・ボード・床下地・内装・便器設置", // 担当した施工内容
    text: "トイレのない倉庫に、新たにトイレを設置しました。軽量鉄骨で間仕切りを組み、給排水の配管、ボードと床下地、内装の仕上げまで進めた工事です。", // 紹介文
  },
  {
    published: true, // 公開する：true ／ 下書き：false
    slug: "wooddeck", // ページURL（公開後は変更しない）
    name: "事務所のウッドデッキ新設", // 案件名
    area: "大阪市", // 施工地域
    category: "外部空間", // 工事種別
    image: "deck-completed.jpg", // 完成写真（必須）
    before: "deck-base.jpg", // 施工前写真（なしは null）
    progress: "deck-progress.jpg", // 施工中写真（なしは null）
    period: null, // 工期（非掲載は null）
    scope: "事務所バルコニーのウッドデッキ新設", // 担当した施工内容
    text: "大阪市内の事務所バルコニーに、ウッドデッキを新設しました。外部のスペースを、使いやすい場所へ整える工事です。", // 紹介文
  },
  {
    published: true, // 公開する：true ／ 下書き：false
    slug: "crosswall", // ページURL（公開後は変更しない）
    name: "クロス張り替え工事", // 案件名
    area: "大阪市", // 施工地域
    category: "内装仕上げ", // 工事種別
    image: "cross-after.jpg", // 完成写真（必須）
    before: "cross-before.jpg", // 施工前写真（なしは null）
    progress: null, // 施工中写真（なしは null）
    period: "7日間", // 工期（非掲載は null）
    scope: "既存壁紙の撤去・下地確認・クロス施工", // 担当した施工内容
    text: "古くなった壁紙を撤去し、新しいクロスへ張り替えました。室内の印象を整える内装仕上げの工事です。", // 紹介文
  },
  {
    published: true, // 公開する：true ／ 下書き：false
    slug: "ceiling-board", // ページURL（公開後は変更しない）
    name: "事務所内トイレの天井改修", // 案件名
    area: "大阪市", // 施工地域
    category: "部分補修", // 工事種別
    image: "ceiling-after.jpg", // 完成写真（必須）
    before: "ceiling-before.jpg", // 施工前写真（なしは null）
    progress: "ceiling-progress.jpg", // 施工中写真（なしは null）
    period: "2日間", // 工期（非掲載は null）
    scope: "既存状態の確認・必要箇所の撤去・天井ボード張り替え", // 担当した施工内容
    text: "傷みや汚れが目立っていた事務所内トイレの天井ボードを張り替えました。既存の状態を確認し、必要な範囲を撤去して新しいボードを施工しました。", // 紹介文
  },
];

// 以下は表示用の自動処理です。案件番号は手動で入力しなくて大丈夫です。
export const works = workEntries
  .filter(work => work.published)
  .map((work, index) => ({...work, no: String(index + 1).padStart(2, "0")}));
