"use client";
import {useState} from "react";import Image from "next/image";import Lightbox from "@/components/ui/Lightbox";import {doctor} from "@/lib/business";
const items=[{src:doctor.src,w:doctor.w,h:doctor.h,alt:`${doctor.name} at his desk (supplied clinic photograph)`}];
export default function GalleryGrid(){const [sel,setSel]=useState(null);
return <section className="mx-auto max-w-7xl px-5 md:px-10 py-24"><h2 className="font-serif text-4xl md:text-6xl text-deep mb-4">Gallery</h2>
<p className="text-muted mb-10 max-w-xl">Only supplied clinic photography is shown. Add more images to the items list as they become available.</p>
<div className="columns-1 sm:columns-2 lg:columns-3 gap-5">{items.map(i=><button key={i.src} onClick={()=>setSel(i)} className="group block overflow-hidden rounded-xl w-full"><Image src={i.src} alt={i.alt} width={i.w} height={i.h} className="w-full transition-transform duration-700 group-hover:scale-105"/></button>)}</div>
<Lightbox item={sel} onClose={()=>setSel(null)}/></section>;}
