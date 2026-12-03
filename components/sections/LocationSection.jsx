import {MapPin,Phone,Clock} from "lucide-react";import Button from "@/components/ui/Button";import SectionHeading from "@/components/ui/SectionHeading";import {business} from "@/lib/business";
export default function LocationSection(){return <section className="mx-auto max-w-7xl px-5 md:px-10 py-24"><SectionHeading eyebrow="Find us" title="Visit Al Fatima Clinic."/>
<div className="grid md:grid-cols-3 gap-8"><div className="flex gap-4"><MapPin className="text-gold shrink-0"/><address className="not-italic">{business.address.map(a=><span key={a} className="block">{a}</span>)}</address></div>
<div className="flex gap-4"><Phone className="text-gold shrink-0"/><a href={business.tel}>{business.phone}</a></div>
<div className="flex gap-4"><Clock className="text-gold shrink-0"/><p>{business.hours}</p></div></div>
<div className="mt-8"><Button href={business.maps} external>Get Directions</Button></div></section>;}
