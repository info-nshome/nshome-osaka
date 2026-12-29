import {ContactBand,PageHeading,WorkCard} from "@/components/site";
import {works} from "@/lib/content";
export const metadata={title:"施工実績"};
export default function Works(){return <main id="main"><PageHeading en="WORKS" title="施工実績" description="一つひとつの現場を、丁寧に。NSHOMEが手がけた工事を、施工の過程とともにご紹介します。"/><div className="wrap page-body"><div className="work-list-intro"><span>すべての施工実績</span><span><strong>{String(works.length).padStart(2,"0")}</strong>PROJECTS</span></div><div className="work-grid works-list-grid">{works.map(work=><WorkCard key={work.slug} work={work}/>)}</div></div><ContactBand/></main>}
