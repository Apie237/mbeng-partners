import { ExternalLink, BookOpenText } from 'lucide-react'
import { PUBLICATIONS } from '../data/content'
import { Container, PageHero, Button } from '../components/ui'
import { CtaBand } from '../components/Sections'

export function PublicationCard({ pub }) {
  return (
    <article className="rounded-3xl border border-plum-100 bg-white p-8 shadow-card sm:p-10">
      <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate">
        <span className="rounded-full bg-plum-50 px-3 py-1 font-semibold text-plum-700">{pub.type}</span>
        <span>{pub.year}</span>
      </div>
      <h2 className="mt-5 font-display text-2xl font-semibold leading-snug text-plum-900 sm:text-3xl">{pub.title}</h2>
      <p className="mt-3 text-sm text-slate">{pub.authors.join(', ')}</p>
      <p className="mt-1 text-sm italic text-slate">{pub.journal}</p>
      <p className="mt-6 leading-relaxed text-ink">{pub.abstract}</p>
      <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-plum-700">Key findings</h3>
      <ul className="mt-3 space-y-2 text-slate">
        {pub.findings.map((f) => (
          <li key={f} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
      <Button href={pub.url} target="_blank" rel="noopener noreferrer" className="mt-8">
        Read on HAL <ExternalLink className="h-4 w-4" aria-hidden />
      </Button>
    </article>
  )
}

export default function Publications() {
  return (
    <>
      <PageHero
        eyebrow="Research"
        title="Research that informs our practice."
        intro="Peer-reviewed work by Dr. Mbeng on governance, land and conflict in Cameroon."
      />
      <section className="py-24">
        <Container className="space-y-8">
          {PUBLICATIONS.map((p) => (
            <PublicationCard key={p.url} pub={p} />
          ))}
          <p className="flex items-center gap-2 text-sm text-slate">
            <BookOpenText className="h-4 w-4" aria-hidden /> More publications will be added here.
          </p>
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
