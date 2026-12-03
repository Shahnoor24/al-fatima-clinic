"use client";
import {motion} from "framer-motion";import SectionHeading from "@/components/ui/SectionHeading";import Reveal from "@/components/ui/Reveal";import {services} from "@/lib/business";
export default function ServicesSection(){return <section className="bg-forest py-24"><div className="mx-auto max-w-7xl px-5 md:px-10"><SectionHeading light eyebrow="Services & facilities" title="What we can confirm."/>
<div className="grid md:grid-cols-3 gap-6" style={{perspective:1000}}>{services.map((s,i)=><Reveal key={s.title} delay={i*.12}><motion.div whileHover={{rotateX:4,rotateY:-4,y:-6}} className="h-full rounded-2xl border border-white/15 hover:border-gold p-8 bg-deep/60 transition-colors">
<span className="text-[11px] uppercase tracking-widest text-gold">{s.tag}</span><h3 className="font-serif text-3xl text-white mt-4">{s.title}</h3><p className="mt-4 text-white/70 leading-relaxed">{s.text}</p></motion.div></Reveal>)}</div></div></section>;}
