import {ArrowDown} from "lucide-react";
import {ArrowLink,ContactBand,PageHeading} from "@/components/site";
import {ServiceArea} from "@/components/approach";
import {services} from "@/lib/content";
export const metadata={title:"事業紹介"};
export default function Services(){return <main id="main"><PageHeading en="SERVICE" title="事業紹介" description="住宅から店舗・オフィスまで。現場ごとの条件に合わせて、必要な施工に対応します。"/><div className="wrap"><nav className="page-jump" aria-label="事業一覧">{services.map(s=><a key={s.id} href={`#${s.id}`}><span>{s.name}</span><ArrowDown size={14}/></a>)}</nav><div>{services.map(s=><section className="service-detail" id={s.id} key={s.id}><div className="detail-photo"><img src={`/media/${s.image}`} alt={s.alt} loading="lazy"/><span>{s.no}</span></div><div className="detail-copy"><p className="eyebrow">{s.en}</p><h2>{s.name}</h2><h3>{s.catch}</h3><p>{s.text}</p><ul className="item-list">{s.items.map(item=><li key={item}>{item}</li>)}</ul><ArrowLink href="/contact">この工事について相談する</ArrowLink></div></section>)}</div></div><div className="wrap"><ServiceArea/></div><ContactBand/></main>}
