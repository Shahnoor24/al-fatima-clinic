"use client";
import {useEffect} from "react";import Lenis from "lenis";import gsap from "gsap";import {ScrollTrigger} from "gsap/ScrollTrigger";
export default function useLenis(){useEffect(()=>{gsap.registerPlugin(ScrollTrigger);
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const l=new Lenis({duration:1.15});l.on("scroll",ScrollTrigger.update);
const t=(time)=>l.raf(time*1000);gsap.ticker.add(t);gsap.ticker.lagSmoothing(0);
return()=>{gsap.ticker.remove(t);l.destroy();};},[]);}
