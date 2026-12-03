"use client";
import Link from "next/link";import {ArrowUp} from "lucide-react";import {business} from "@/lib/business";
export default function Footer(){return <footer className="bg-deep text-white/80 mt-24"><div className="mx-auto max-w-7xl px-5 md:px-10 py-16 grid md:grid-cols-3 gap-10">
<div><p className="font-serif text-3xl text-white">Al Fatima Clinic</p><p className="mt-3 text-sm">Islamabad, Pakistan</p></div>
<address className="not-italic text-sm leading-relaxed">{business.address.map(a=><span key={a} className="block">{a}</span>)}<a className="block mt-3 text-gold" href={business.tel}>{business.phone}</a></address>
<div className="text-sm space-y-2">{["about","services","reviews","gallery","contact","appointment"].map(p=><Link key={p} className="block capitalize hover:text-gold" href={"/"+p}>{p}</Link>)}</div></div>
<div className="border-t border-white/10 py-6 px-5 flex justify-between text-xs"><span>© 2026 Al Fatima Clinic. Website concept for client presentation.</span>
<button aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}><ArrowUp size={18}/></button></div></footer>;}
