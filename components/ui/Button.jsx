"use client";
import Link from "next/link";import {motion} from "framer-motion";
export default function Button({href,children,variant="solid",external}){
const c=variant==="solid"?"bg-gold text-deep":"border border-white/50 text-white";
const cls=`inline-block rounded-full px-7 py-3.5 text-sm font-medium tracking-wide ${c}`;
const inner=<motion.span className={cls} whileHover={{scale:1.04}} whileTap={{scale:.97}} style={{display:"inline-block"}}>{children}</motion.span>;
return external||href.startsWith("tel:")?<a href={href} target={external?"_blank":undefined} rel="noopener noreferrer">{inner}</a>:<Link href={href}>{inner}</Link>;}
