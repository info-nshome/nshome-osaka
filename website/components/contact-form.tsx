"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowRight,CheckCircle2} from "lucide-react";
import {company} from "@/lib/content";
const initial={company:"",name:"",email:"",phone:"",category:"",message:"",consent:false,honey:""};
export default function ContactForm(){
  const [data,setData]=useState(initial);
  const [phase,setPhase]=useState(0);
  const [sending,setSending]=useState(false);
  const [error,setError]=useState("");
  const inFlight=useRef(false);
  const title=useRef<HTMLHeadingElement>(null);
  const changed=useRef(false);
  useEffect(()=>{

    const reset=()=>{setSending(false);inFlight.current=false;};
    window.addEventListener("pageshow",reset);
    return()=>window.removeEventListener("pageshow",reset);
  },[]);
  useEffect(()=>{if(changed.current)title.current?.focus();else changed.current=true;},[phase]);
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(inFlight.current||!data.consent)return;
    inFlight.current=true;setSending(true);setError("");
    try{
      const body=new URLSearchParams({"form-name":"nshome-contact",name:data.name,email:data.email,company:data.company,phone:data.phone,category:data.category,message:data.message,consent:"同意済み","bot-field":data.honey,subject:"株式会社 NSHOME｜ホームページからのお問い合わせ"});
      const response=await fetch("/__forms.html",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:body.toString(),signal:AbortSignal.timeout(30000)});
      if(!response.ok)throw new Error("受付エラー");
      setPhase(2);setData(initial);
    }catch{
      setError("送信完了を確認できませんでした。入力内容は保持しています。しばらくしてから再度お試しいただくか、お電話・メールでお問い合わせください。");
    }finally{inFlight.current=false;setSending(false);}
  }
  const field=(key:Exclude<keyof typeof initial,"consent">)=>(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>setData({...data,[key]:e.target.value});
  const rows=[["会社名",data.company||"未入力"],["お名前",data.name],["メールアドレス",data.email],["電話番号",data.phone||"未入力"],["ご相談内容",data.category],["お問い合わせ詳細",data.message]];
  return <div>
    <ol className="form-step" aria-label="フォームの進行状況">{["01 入力","02 確認","03 完了"].map((label,i)=><li key={label} className={i===phase?"current":""} aria-current={i===phase?"step":undefined}>{label}</li>)}</ol>
    <h3 ref={title} tabIndex={-1} className="sr-only">{phase===0?"お問い合わせ内容を入力":phase===1?"入力内容の確認":"送信が完了しました"}</h3>
    {phase===2?<div className="form-complete" role="status"><CheckCircle2 size={40}/><h2>送信が完了しました</h2><p>お問い合わせいただき、ありがとうございます。<br/>2〜3営業日以内に返信します。</p><p>返信が届かない場合は、迷惑メールフォルダーをご確認いただくか、<br/>お電話（<a href="tel:07041751099">070-4175-1099</a>）でお問い合わせください。</p><a className="body-link" href="/">トップページへ戻る</a></div>:phase===0?<form onSubmit={e=>{e.preventDefault();setPhase(1);}}>
      <div className="form-field"><label htmlFor="company-name">会社名<span className="optional">任意</span></label><input id="company-name" autoComplete="organization" maxLength={200} value={data.company} onChange={field("company")} placeholder="例）株式会社〇〇建設"/></div>
      <div className="form-field"><label htmlFor="name">お名前<span className="required">必須</span></label><input id="name" required autoComplete="name" maxLength={100} pattern={".*\\S.*"} value={data.name} onChange={field("name")} placeholder="例）山田 太郎"/></div>
      <div className="form-field"><label htmlFor="email">メールアドレス<span className="required">必須</span></label><input id="email" type="email" required autoComplete="email" maxLength={254} value={data.email} onChange={field("email")} placeholder="例）sample@example.com"/></div>
      <div className="form-field"><label htmlFor="phone">電話番号<span className="optional">任意</span></label><input id="phone" type="tel" autoComplete="tel" maxLength={40} value={data.phone} onChange={field("phone")} placeholder="例）090-0000-0000"/></div>
      <div className="form-field"><label htmlFor="category">ご相談内容<span className="required">必須</span></label><select id="category" required value={data.category} onChange={field("category")}><option value="">選択してください</option>{["住宅リフォーム・リノベーション","店舗・オフィスの内装工事","軽天工事","原状回復工事","お取引・その他のご相談"].map(x=><option key={x}>{x}</option>)}</select></div>
      <div className="form-field"><label htmlFor="message">お問い合わせ詳細<span className="required">必須</span></label><textarea id="message" required maxLength={5000} value={data.message} onChange={field("message")} placeholder="現場の所在地、工事内容、ご希望の時期などをご記入ください。"/></div>
      <div style={{display:"none"}} aria-hidden="true"><label>この項目は入力しないでください<input name="_honey" tabIndex={-1} autoComplete="off" value={data.honey} onChange={field("honey")}/></label></div>
      <label className="consent"><input type="checkbox" required checked={data.consent} onChange={e=>setData({...data,consent:e.target.checked})}/><span><a href="/privacy" target="_blank" rel="noreferrer">プライバシーポリシー</a>を確認し、同意します。</span></label>
      <button className="submit-button" type="submit">入力内容を確認する<ArrowRight size={18}/></button>
    </form>:<div>
      <dl className="confirmation">{rows.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <form name="nshome-contact" method="POST" action="/__forms.html" onSubmit={submit}>
        <input type="hidden" name="form-name" value="nshome-contact"/>
        {error&&<p role="alert" className="neutral-note">{error}</p>}
        <div className="form-buttons"><button type="button" className="back-button" disabled={sending} onClick={()=>setPhase(0)}>入力内容を修正する</button><button type="submit" className="submit-button" disabled={sending}>{sending?"送信手続き中…":"この内容で送信する"}<ArrowRight size={18}/></button></div>
      </form>
      <p className="neutral-note">受付が完了すると、この画面に送信完了のご案内が表示されます。</p>
      <p className="neutral-note">送信できない場合は、お電話または<a className="body-link" href={`mailto:${company.email}`}>メール</a>でもご相談いただけます。</p>
    </div>}
    <noscript><p>フォームをご利用いただくにはJavaScriptを有効にしてください。お電話・メール・LINEでもお問い合わせいただけます。</p></noscript>
  </div>;
}
