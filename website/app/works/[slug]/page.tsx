import {notFound} from "next/navigation";
import {ArrowLink,ContactBand} from "@/components/site";
import {works} from "@/lib/content";
export function generateStaticParams(){return works.map(work=>({slug:work.slug}));}
export const dynamicParams=false;
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){const {slug}=await params;const work=works.find(w=>w.slug===slug);return {title:work?.name||"施工実績"};}
export default async function WorkDetail({params}:Props){const {slug}=await params;const work=works.find(w=>w.slug===slug);if(!work)notFound();return <main id="main"><div className="wrap page-heading work-detail-heading"><div className="breadcrumb"><a href="/">TOP</a><span>/</span><a href="/works">施工実績</a><span>/</span><span>{work.name}</span></div><p className="eyebrow">PROJECT {work.no} — {work.area}</p><h1>{work.name}</h1><span className="project-heading-number" aria-hidden="true">{work.no}</span></div><article className="wrap page-body"><div className="work-detail-cover"><img src={`/media/${work.image}`} alt={`${work.name}の完成写真`}/></div><div className="project-overview"><div><p className="eyebrow">PROJECT OVERVIEW</p><h2>現場に向き合い、<br/>仕上がりまで。</h2><p>{work.text}</p></div><dl className="info-table"><div><dt>施工地域</dt><dd>{work.area}</dd></div><div><dt>工事種別</dt><dd>{work.category}</dd></div>{work.period&&<div><dt>工期</dt><dd>{work.period}</dd></div>}<div><dt>施工内容</dt><dd>{work.scope}</dd></div></dl></div>{(work.before||work.progress)&&<><h2 className="gallery-title">施工の記録</h2><div className="project-gallery">{[
  work.before&&{image:work.before,label:"施工前・下地の状態"},
  work.progress&&{image:work.progress,label:"施工途中"},
  {image:work.image,label:"施工後"},
].filter((photo):photo is {image:string;label:string}=>Boolean(photo)).map((photo,index)=><figure key={photo.label}><img src={`/media/${photo.image}`} alt={`${work.name}・${photo.label}`} loading="lazy"/><figcaption>{String(index+1).padStart(2,"0")} / {photo.label}</figcaption></figure>)}</div></>}<ArrowLink href="/works">施工実績一覧へ戻る</ArrowLink></article><ContactBand/></main>}
