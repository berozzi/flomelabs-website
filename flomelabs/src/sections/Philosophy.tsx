import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'

export function Philosophy() {
  return (
    <section id="studio" className="relative overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-site px-6 py-28 md:py-40">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <Reveal>
            <h2 className="font-display text-[clamp(2.5rem,5.2vw,5rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-balance">
              Technology is a tool.{' '}
              <span className="text-gray">Impact is the goal.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:pt-3">
            <p className="max-w-md text-[17px] leading-[1.7] text-muted">
              We believe great digital products begin with great ideas. By combining
              engineering, design and creativity, we turn those ideas into meaningful
              experiences.
            </p>
            <a
              href="#standards"
              className="group mt-10 inline-flex items-center gap-3 border-b border-ink/20 pb-2 text-sm font-medium transition-colors hover:border-ink"
            >
              Our approach
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
