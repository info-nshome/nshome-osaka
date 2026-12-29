"use client";
import {useEffect,useRef} from "react";
export default function ScrollMarker({children}:{children:React.ReactNode}){
 const ref=useRef<HTMLSpanElement>(null);
 useEffect(()=>{const el=ref.current;if(!el)return;if(!('IntersectionObserver' in window))return;const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){el.classList.add('marker-visible');observer.disconnect();}},{threshold:.4});el.classList.add('marker-ready');observer.observe(el);return()=>observer.disconnect();},[]);
 return <span ref={ref} className="scroll-marker">{children}</span>;
}
