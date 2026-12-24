import HomePage from '@/components/home/HomePage'
import { SEOHead } from '@/components/SEOHead'
import { DEFAULT_SEO } from '@/lib/seo'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <>
      <SEOHead
        title='Jonathan Pe - Senior Frontend Software Engineer'
        description={DEFAULT_SEO.description}
        keywords={[
          'frontend engineer',
          'react developer',
          'typescript',
          'software engineer',
          'epic games',
          'meta',
          'apple',
          'web development',
          'javascript',
          'ui/ux',
          'portfolio',
        ]}
        url='/'
        type='website'
      />
      <div className='flex flex-col min-h-screen px-4'>
        <HomePage />
      </div>
    </>
  )
}
