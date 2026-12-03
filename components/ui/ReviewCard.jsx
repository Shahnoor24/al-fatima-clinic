import {Star} from "lucide-react";import {business} from "@/lib/business";
export default function ReviewCard({r}){return <article className="rounded-2xl bg-white p-7 shadow-sm border border-sage/40 flex flex-col h-full">
<div className="flex items-center gap-4 mb-4"><div aria-hidden className="h-11 w-11 rounded-full bg-forest text-white grid place-items-center font-serif text-lg">{r.initial}</div>
<div><p className="font-medium text-deep">{r.name}</p><p className="text-xs text-muted">{r.date} · Google review</p></div></div>
<div className="flex gap-1 mb-1" aria-label={`${r.stars} out of 5 stars`}>{[...Array(5)].map((_,i)=><Star key={i} size={16} className={i<r.stars?"fill-gold text-gold":"text-sage"}/>)}</div>
<p className="text-[11px] text-muted mb-4">Rating as shown in the supplied profile information</p>
<p className="whitespace-pre-line leading-relaxed flex-1">“{r.text}”</p>
{r.incomplete&&<p className="mt-4 text-xs text-muted italic">Excerpt incomplete. <a className="underline" href={business.maps} target="_blank" rel="noopener noreferrer">Read the original on Google</a>.</p>}
</article>;}
