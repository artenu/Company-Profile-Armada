import { Container, Heading } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { ABOUT_SECTION_IDS } from './sectionIds'

const HEADING_ID = 'story-heading'

// Top of /about: the page title (h1) and a short company introduction.
export function StorySection() {
  const locale = useLocale()
  const { story } = content[locale].about

  return (
    <section id={ABOUT_SECTION_IDS.story} aria-labelledby={HEADING_ID} className="scroll-mt-20">
      <Container className="py-12 md:py-16">
        <Heading
          as="h1"
          id={HEADING_ID}
          eyebrow={story.eyebrow}
          title={story.title}
          intro={story.body}
        />
      </Container>
    </section>
  )
}
