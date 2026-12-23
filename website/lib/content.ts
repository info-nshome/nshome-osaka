export const company={name:"株式会社 NSHOME",address:"大阪府大阪市城東区諏訪1-8-11",postal:"536-0021",phone:"070-4175-1099",email:"info.nshome.osaka@gmail.com",line:"https://lin.ee/Tio6nJl",instagram:"https://www.instagram.com/nshome_osaka/"};
// 【事業写真】画像は public/media/ に置き、image のファイル名と alt（写真の説明）を変更してください。
// トップと事業紹介の両方に反映されます。拡張子も実際の画像に合わせます。
export const services=[
{id:"renovation",no:"01",en:"REFORM & RENOVATION",name:"住宅リフォーム・リノベーション",image:"service-renovation-20261224.png",alt:"木目の対面キッチンとリビングの内装",catch:"住まいのこれからを、丁寧につくる。",text:"水回りの改修から、クロス・床・建具、間取りの調整まで。暮らし方や建物の状態に合わせて、住まいの改修に対応します。",items:["水回りの改修","クロス・床の張り替え","建具・間取りの調整","住まい全体のリノベーション"]},
{id:"interior",no:"02",en:"STORE & OFFICE",name:"店舗・オフィスの内装工事",image:"page-works.jpg",alt:"内装工事の施工現場",catch:"働く場所にも、迎える場所にも。",text:"店舗やオフィスの改装、内装の仕上げ、部分的な補修に対応。用途や現場の条件を踏まえ、使う人に合った空間を形にします。",items:["店舗・オフィスの改装","内装仕上げ","床・壁・天井の補修","部分的な改修"]},
{id:"lgs",no:"03",en:"LIGHT GAUGE STEEL",name:"軽天工事",image:"skill1.jpg",alt:"店舗・倉庫の軽天フレーム施工",catch:"空間を支える、見えないところから。",text:"店舗・倉庫などの軽天工事に対応します。現場の状況と施工条件を確認し、次の工程につながる仕事を大切にしています。",items:["店舗・倉庫の軽天施工","天井・間仕切りの下地","現場条件に合わせた施工","施工範囲のご相談"]},
{id:"restoration",no:"04",en:"RESTORATION",name:"原状回復工事",image:"service-restoration-20261224.png",alt:"白い壁と木目の床の洋室",catch:"次の使い方へ、空間を整える。",text:"原状回復工事に対応します。物件の状態やご依頼内容を確認し、必要な施工範囲を整理して進めます。",items:["指定条件の確認","内装の撤去・補修","仕上げの復旧","施工範囲・工程の調整"]}];
// 施工事例の追加・写真変更は lib/works.ts を編集してください。
export {works} from "./works";
export const flow=[["ご相談","工事内容・現場・ご希望の時期をお聞かせください。"],["現地調査・お見積もり","現場の状況とご依頼の範囲を確認します。"],["内容の確認・ご契約","施工内容と工程を共有し、進め方を整えます。"],["施工・お引渡し","工程に沿って施工し、完了後に確認します。"]];
