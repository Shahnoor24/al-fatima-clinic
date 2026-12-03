import Image from "next/image";import Reveal from "@/components/ui/Reveal";import SectionHeading from "@/components/ui/SectionHeading";import {business,doctor} from "@/lib/business";
export default function AboutSection(){return <section className="mx-auto max-w-7xl px-5 md:px-10 py-24 grid lg:grid-cols-2 gap-14 items-center">
<Reveal><SectionHeading eyebrow="About the clinic" title="Healthcare, with a human touch."/>
<p className="leading-relaxed text-lg">Al Fatima Clinic is a medical clinic in G-6 Markaz, Islamabad, listed on Google as open 24 hours. You can reach the clinic directly on <a className="text-forest underline" href={business.tel}>{business.phone}</a>.</p>
<ul className="mt-6 space-y-2 text-muted"><li>Location: Islamabad Medical and Surgical Centre, G-6 Markaz</li><li>Availability: {business.hours}</li></ul></Reveal>
<Reveal delay={.15}><figure><div className="overflow-hidden rounded-t-[200px] rounded-b-2xl shadow-xl"><Image src={doctor.src} alt={`${doctor.name} seated at his desk in the clinic`} width={doctor.w} height={doctor.h} priority className="w-full h-[480px] object-cover object-[65%_50%]"/></div>
<figcaption className="mt-4"><span className="font-serif text-2xl text-deep">{doctor.name}</span><span className="block text-xs text-muted mt-1">{doctor.caption}</span></figcaption></figure></Reveal></section>;}
