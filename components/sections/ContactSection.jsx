"use client";
import {useState} from "react";import {business} from "@/lib/business";
export default function ContactSection({appointment=false}){const [err,setErr]=useState({});const [done,setDone]=useState(false);
function submit(e){e.preventDefault();const v=Object.fromEntries(new FormData(e.target));const x={};
if(!v.name||v.name.trim().length<2)x.name="Enter your full name.";
if(!/^\+?[0-9\s-]{10,15}$/.test(v.phone||""))x.phone="Enter a valid phone number.";
if(v.email&&!/^\S+@\S+\.\S+$/.test(v.email))x.email="Enter a valid email address.";
if(appointment&&!v.date)x.date="Choose a preferred date.";
if(!v.message||v.message.trim().length<5)x.message="Please add a short message.";
setErr(x);setDone(Object.keys(x).length===0);}
const field="w-full rounded-lg border border-sage bg-white px-4 py-3";
const fld=(n,l,t="text",req)=><label className="block text-sm">{l}{req&&" *"}<input name={n} type={t} className={field+" mt-1"}/>{err[n]&&<span role="alert" className="text-red-700 text-xs">{err[n]}</span>}</label>;
return <section className="mx-auto max-w-3xl px-5 py-24"><h2 className="font-serif text-4xl md:text-5xl text-deep mb-8">{appointment?"Request an appointment":"Contact the clinic"}</h2>
<form onSubmit={submit} noValidate className="space-y-5">{fld("name","Full name","text",true)}{fld("phone","Phone number","tel",true)}{fld("email","Email (optional)","email")}{fld("date","Preferred date","date",appointment)}
<label className="block text-sm">Message *<textarea name="message" rows={4} className={field+" mt-1"}/>{err.message&&<span role="alert" className="text-red-700 text-xs">{err.message}</span>}</label>
<p className="text-xs text-muted">Privacy: please do not include sensitive medical details. This form collects only what is needed to respond.</p>
<button className="rounded-full bg-forest text-white px-8 py-3.5">Check request</button></form>
{done&&<p role="status" className="mt-6 rounded-lg bg-white border border-gold p-4 text-sm">Your details look valid, but this is a frontend-only form and nothing has been sent or booked. Please call <a className="underline" href={business.tel}>{business.phone}</a> to reach the clinic.</p>}</section>;}
