import { Button, Container } from '@/components/ui'
import { content, heroSlides } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'
import { HeroSlideshow } from './components/HeroSlideshow'

const HEADING_ID = 'hero-heading'

export function HeroSection() {
  const locale = useLocale()
  const { hero } = content[locale].home

  return (
    <section
      aria-labelledby={HEADING_ID}
      className="relative isolate overflow-hidden bg-ink text-surface focus-ring-light"
    >
      {/* Scrims darken only behind the text, so the right side of the photo keeps its colour. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 via-ink/50 to-ink/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-ink/60 to-transparent"
      />

      <Container className="flex min-h-hero flex-col justify-center pt-16 pb-28 md:py-16">
        <span
          aria-hidden="true"
          className="block h-1 w-14 origin-left animate-grow-x bg-brand motion-reduce:animate-none"
        />
        <h1
          id={HEADING_ID}
          className="mt-6 animate-fade-up text-4xl leading-tight font-semibold tracking-tight motion-reduce:animate-none md:text-5xl 2xl:text-6xl"
        >
          {hero.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-xl animate-fade-up-delay-1 text-surface/85 motion-reduce:animate-none md:text-lg">
          {hero.intro}
        </p>
        <div className="mt-10 flex animate-fade-up-delay-2 flex-wrap gap-4 motion-reduce:animate-none">
          <Button to={localizePath('/services', locale)} variant="light" withArrow>
            {hero.primaryCta}
          </Button>
          <Button to={localizePath('/contact', locale)} variant="outlineLight">
            {hero.secondaryCta}
          </Button>
        </div>
      </Container>

      {/* After the content so keyboard focus reaches the CTAs before the slideshow controls. */}
      <HeroSlideshow
        slides={heroSlides}
        labels={{
          group: hero.slideshowLabel,
          slide: hero.slideLabel,
        }}
      />
    </section>
  )
}
