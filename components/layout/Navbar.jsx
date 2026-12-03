"use client";
import Link from "next/link";import {useState,useEffect} from "react";import {motion,AnimatePresence} from "framer-motion";import {Menu,X,Phone} from "lucide-react";import {business} from "@/lib/business";
const links=[["About","/about"],["Services","/services"],["Reviews","/reviews"],["Gallery","/gallery"],["Contact","/contact"],["Appointment","/appointment"]];
export default function Navbar(){const [open,setOpen]=useState(false);const [solid,setSolid]=useState(false);
useEffect(()=>{const f=()=>setSolid(window.scrollY>40);f();window.addEventListener("scroll",f,{passive:true});return()=>window.removeEventListener("scroll",f);},[]);
return <><motion.header initial={{y:-80}} animate={{y:0}} className={`fixed top-0 inset-x-0 z-50 transition-colors ${solid||open?"bg-deep/95 backdrop-blur":"bg-deep/40"}`}>
<nav aria-label="Main" className="mx-auto max-w-7xl flex items-center justify-between px-5 md:px-10 h-20 text-white">
<Link href="/" className="font-serif text-xl tracking-wide">Al Fatima <span className="text-gold">Clinic</span></Link>
<ul className="hidden lg:flex gap-8 text-sm">{links.map(([l,h])=><li key={h}><Link href={h} className="hover:text-gold transition-colors">{l}</Link></li>)}</ul>
<a href={business.tel} className="hidden lg:flex items-center gap-2 text-sm"><Phone size={16}/>{business.phone}</a>
<button className="lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></nav></motion.header>
<AnimatePresence>{open&&<motion.div initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="fixed inset-0 z-40 bg-deep pt-28 px-8 lg:hidden">
<ul className="space-y-6 font-serif text-3xl text-white">{links.map(([l,h])=><li key={h}><Link href={h} onClick={()=>setOpen(false)}>{l}</Link></li>)}</ul>
<a href={business.tel} className="mt-10 inline-block text-gold">{business.phone}</a></motion.div>}</AnimatePresence></>;}
