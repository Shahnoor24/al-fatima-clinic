"use client";
import {useEffect,useRef} from "react";import gsap from "gsap";import {ScrollTrigger} from "gsap/ScrollTrigger";import Button from "@/components/ui/Button";import {business} from "@/lib/business";
export default function Hero(){const root=useRef(null);
useEffect(()=>{gsap.registerPlugin(ScrollTrigger);if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const ctx=gsap.context(()=>{
gsap.from(".bg",{scale:1.25,duration:2,ease:"power3.out"});
gsap.from(".line>span",{yPercent:110,duration:1.1,stagger:.15,ease:"power4.out",delay:.3});
gsap.from(".fade",{opacity:0,y:24,duration:.9,stagger:.12,delay:1,ease:"power3.out"});
gsap.to(".bg",{yPercent:15,ease:"none",scrollTrigger:{trigger:root.current,start:"top top",end:"bottom top",scrub:true}});
gsap.to(".content",{opacity:0,y:-60,ease:"none",scrollTrigger:{trigger:root.current,start:"center top",end:"bottom top",scrub:true}});
},root);return()=>ctx.revert();},[]);
return <section ref={root} className="relative h-screen min-h-[640px] overflow-hidden bg-deep text-white">
<div className="bg absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,#2f6350_0%,#17382E_60%,#0f2820_100%)]" aria-hidden/>
<div className="content relative h-full mx-auto max-w-7xl px-5 md:px-10 flex flex-col justify-center">
<p className="fade flex items-center gap-2 text-xs uppercase tracking-[.25em] text-sage mb-8"><span className="h-2 w-2 rounded-full bg-gold animate-pulse"/>Listed as open 24 hours</p>
<h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl leading-[1.02]">
<span className="line block overflow-hidden"><span className="block">Care that</span></span>
<span className="line block overflow-hidden"><span className="block text-gold">puts you first.</span></span></h1>
<p className="fade mt-8 max-w-xl text-lg text-white/80">Your healthcare journey deserves attention, comfort, and a professional approach.</p>
<div className="fade mt-10 flex flex-wrap gap-4"><Button href={business.tel}>Contact Clinic</Button><Button href={business.maps} variant="outline" external>Get Directions</Button></div></div>
<div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[.3em] uppercase text-white/60">Scroll</div></section>;}
