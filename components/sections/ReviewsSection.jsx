import {Star} from "lucide-react";import ReviewCard from "@/components/ui/ReviewCard";import Reveal from "@/components/ui/Reveal";import SectionHeading from "@/components/ui/SectionHeading";import Button from "@/components/ui/Button";import {reviews} from "@/lib/reviews";import {business} from "@/lib/business";
export default function ReviewsSection(){return <section className="mx-auto max-w-7xl px-5 md:px-10 py-24">
<SectionHeading eyebrow="Google reviews" title="What patients say."/>
<div className="mb-10 flex flex-wrap items-center gap-6 rounded-2xl bg-white border border-sage/40 p-6"><p className="font-serif text-6xl text-deep">{business.rating}<span className="text-2xl text-muted"> / 5</span></p>
<div><div className="flex gap-1">{[...Array(5)].map((_,i)=><Star key={i} size={20} className={i<4?"fill-gold text-gold":"text-sage"}/>)}</div><p className="text-sm text-muted mt-1">Overall rating from {business.reviewCount} Google reviews</p></div></div>
<p className="text-sm text-muted mb-6">Selected excerpts from Google reviews. These three do not represent all {business.reviewCount} reviews, and the overall rating is separate from each excerpt’s rating.</p>
<div className="grid md:grid-cols-3 gap-6">{reviews.map((r,i)=><Reveal key={r.name} delay={i*.12}><ReviewCard r={r}/></Reveal>)}</div>
<div className="mt-10"><Button href={business.maps} external variant="solid">Read All Google Reviews</Button></div></section>;}
