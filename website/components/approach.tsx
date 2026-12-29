import {ClipboardList,FileCheck2,HardHat,MessagesSquare} from "lucide-react";
import {flow} from "@/lib/content";

export function Workflow({dark=false}:{dark?:boolean}){const icons=[MessagesSquare,ClipboardList,FileCheck2,HardHat];return <div className={`workflow ${dark?"workflow-dark":""}`}><div className="workflow-heading"><h3>ご依頼からお引渡しまで</h3></div><ol className="workflow-track">{flow.map(([title,text],i)=>{const Icon=icons[i];return <li key={title}><div className="workflow-station"><span className="workflow-step">STEP <strong>0{i+1}</strong></span><div className="workflow-icon"><Icon size={34} strokeWidth={1.25}/></div></div><h4>{title}</h4><p>{text}</p></li>})}</ol></div>}

export function ServiceArea(){return <section className="service-area"><div className="area-copy"><p className="eyebrow">SERVICE AREA</p><h2>大阪から、関西へ。</h2><p>大阪市城東区を拠点に、関西一円の工事に対応。<br/>現場の所在地や工事内容をお聞かせください。</p><div className="area-tags">{["大阪","京都","兵庫","滋賀","奈良","和歌山"].map(area=><span key={area}>{area}</span>)}</div></div><figure className="area-map"><img src="/media/kansai-area.svg" alt="対応エリアの地図。大阪を拠点に、京都、兵庫、滋賀、奈良、和歌山の2府4県に対応。" loading="lazy"/><figcaption>大阪を拠点に、関西2府4県へ</figcaption></figure></section>}
