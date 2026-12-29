// 写真・イラストを差し替えるときは public/media/ に画像を置いてください。
// ファイル名と拡張子は完全一致させます。画像の中身はコメントアウトせず、ここで参照を変更します。
// 事業写真は lib/content.ts、施工実績写真は lib/works.ts にまとまっています。
export const siteImages = {
  // トップのメイン写真（左から1枚目、2枚目、3枚目）。alt は画像の内容を短く説明します。
  hero: [
    {image: "hero-living-20261224.png", alt: "木目のキッチンと大きな窓のある明るいリビング"},
    {image: "hero2.jpg", alt: "軽天工事の作業風景"},
    {image: "page-works.jpg", alt: "マンションの内装施工現場"},
  ],
  // 代表の写真：トップと会社情報の両方に反映されます。
  representative: "message-daihyo.jpg",
  // 各ページ右側のイラスト：public/media/heading-番号.png を参照します。
  headings: {
    SERVICE: "8010", // 事業紹介
    WORKS: "8011", // 施工実績
    "ABOUT US": "8012", // 会社情報
    CONTACT: "8013", // お問い合わせ
    PRIVACY: "8014", // プライバシーポリシー
  } as Record<string, string>,
};
