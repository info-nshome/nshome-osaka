import type {Metadata} from "next";
import Navigation from "@/components/navigation";
import {Footer} from "@/components/site";
import "./globals.css";
import "./refinements.css";
export const metadata:Metadata={metadataBase:new URL("https://nshome-osaka.com"),title:{default:"株式会社 NSHOME｜大阪の内装工事・リフォーム",template:"%s｜株式会社 NSHOME"},description:"大阪市城東区を拠点に、住宅リフォーム・リノベーション、店舗・オフィスの内装、軽天工事、原状回復に対応する株式会社 NSHOME。工務店・建設会社の皆さまの施工パートナーとして、現場に合った対応をご提案します。",robots:{index:true,follow:true},openGraph:{type:"website",locale:"ja_JP",siteName:"株式会社 NSHOME",images:[{url:"/media/hero-living-20261224.png",width:1844,height:853,alt:"株式会社 NSHOMEの施工事例"}]},icons:{icon:"/media/logo.png"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ja"><body><Navigation/>{children}<Footer/></body></html>}
