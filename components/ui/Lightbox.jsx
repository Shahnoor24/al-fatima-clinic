"use client";
import {useEffect} from "react";import Image from "next/image";import {motion,AnimatePresence} from "framer-motion";import {X} from "lucide-react";
export default function Lightbox({item,onClose}){useEffect(()=>{const k=e=>e.key==="Escape"&&onClose();window.addEventListener("keydown",k);return()=>window.removeEventListener("keydown",k);},[onClose]);
return <AnimatePresence>{item&&<motion.div role="dialog" aria-modal="true" aria-label={item.alt} className="fixed inset-0 z-[100] bg-black/90 grid place-items-center p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
<button aria-label="Close" className="absolute top-5 right-5 text-white" onClick={onClose}><X/></button>
<Image src={item.src} alt={item.alt} width={item.w} height={item.h} className="max-h-[85vh] w-auto rounded-lg"/></motion.div>}</AnimatePresence>;}
