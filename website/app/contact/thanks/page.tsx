import {CheckCircle2} from "lucide-react";
import {PageHeading,ArrowLink} from "@/components/site";
export const metadata={title:"お問い合わせ受付",robots:{index:false,follow:false}};
export default function Thanks(){return <main id="main"><PageHeading en="CONTACT" title="お問い合わせ受付" description="お問い合わせいただき、ありがとうございます。"/><div className="wrap page-body"><div className="form-complete"><CheckCircle2 size={40}/><h2>お問い合わせを受け付けました</h2><p>内容を確認のうえ、担当者よりご連絡いたします。<br/>返信が届かない場合は迷惑メールフォルダーをご確認いただくか、<br/>お電話でお問い合わせください。</p><p><a href="tel:07041751099">070-4175-1099</a></p><ArrowLink href="/">トップページへ戻る</ArrowLink></div></div></main>}
