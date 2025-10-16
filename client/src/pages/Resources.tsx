import { useState, useMemo } from 'react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import SEOHead from '@/components/SEOHead'
import { useLanguage } from '@/hooks/useLanguage'
import { messages } from '@/lib/messages'
import { Search, Filter, X, BookOpen, HelpCircle } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export default function Resources() {
  const { locale } = useLanguage()
  const t = messages[locale as keyof typeof messages] || messages.en
  const isArabic = locale === 'ar'

  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [showFilters, setShowFilters] = useState(false)

  const sections = Object.values((t as any).resources.detailedFaq).map((section: any) => ({
    title: section.title,
    items: section.items,
  }))

  // Get all unique categories
  const categories = useMemo(() => {
    return ['All', ...sections.map(s => s.title)]
  }, [sections])

  // Helper to improve very short answers into short, useful sentences
  const polish = (a: string) => {
    const trimmed = a.trim()
    if (trimmed === 'نعم' || trimmed === 'نعم.' || trimmed.toLowerCase() === 'yes') {
      return 'نعم، متاح ومدعوم ضمن الإعدادات.'
    }
    if (trimmed === 'لا' || trimmed === 'لا.' || trimmed.toLowerCase() === 'no') {
      return 'لا، غير مدعوم حالياً.'
    }
    return a
  }

  const filtered = sections
    .filter(s => selectedCategory === 'All' || s.title === selectedCategory)
    .map(s => ({
      ...s,
      items: s.items.filter((qa: string[]) => {
        if (!query) return true
        const ql = query.toLowerCase()
        return qa[0].toLowerCase().includes(ql) || qa[1].toLowerCase().includes(ql)
      }),
    }))
    .filter(s => s.items.length > 0)

  const hasActiveFilters = query || selectedCategory !== 'All'

  const clearFilters = () => {
    setQuery('')
    setSelectedCategory('All')
  }

  return (
    <>
      <SEOHead page="resources" />
      {/* Hero Section */}
      <Section className='bg-gradient-to-br from-green-50/50 via-white to-blue-50/30 pt-32'>
        <Container>
          <div className='mb-16 text-center'>
            <h1 className='mb-6 text-5xl font-bold leading-tight text-gray-900 md:text-6xl'>
              {isArabic ? 'الأسئلة الشائعة' : 'Help & FAQ'}
            </h1>
            <p className='mx-auto max-w-3xl text-xl leading-relaxed text-gray-600'>
              {isArabic
                ? 'إجابات واضحة ومنظمة عن أكثر ما يهمك.'
                : 'Clear, organized answers to what matters most.'}
            </p>
          </div>
        </Container>
      </Section>

      {/* FAQ Section */}
      <Section className='bg-white'>
        <Container>
          <div className='mx-auto max-w-6xl'>
            {/* Enhanced Search and Filters */}
            <div className='mb-8'>
              {/* Search Bar */}
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder={isArabic ? 'ابحث في الأسئلة والإجابات…' : 'Search in questions and answers…'}
                  className='w-full rounded-xl border px-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                  style={{ borderColor: '#E5E7EB' }}
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Filter Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        selectedCategory === category
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Filter Controls */}
                <div className="flex items-center gap-3">
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      {isArabic ? 'مسح الفلاتر' : 'Clear Filters'}
                    </button>
                  )}
                </div>
              </div>

              {/* Results Count */}
              <div className="text-center mb-6">
                <p className="text-gray-600">
                  {filtered.reduce((total, section) => total + section.items.length, 0)} {isArabic ? 'سؤال' : 'question'}
                  {filtered.reduce((total, section) => total + section.items.length, 0) !== 1 && (isArabic ? 'ات' : 's')}
                  {hasActiveFilters && (
                    <span className="text-gray-400 ml-2">
                      {isArabic ? '(مع الفلاتر المطبقة)' : '(with filters applied)'}
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* FAQ Content */}
            {filtered.length > 0 ? (
              filtered.map((sec, si) => (
                <div key={si} className='mb-10'>
                  <h3 className='mb-4 text-2xl font-bold text-gray-900 flex items-center gap-2'>
                    {sec.title.includes('Phone & Calls') ? (
                      <HelpCircle className="h-6 w-6 text-blue-600" />
                    ) : (
                      <BookOpen className="h-6 w-6 text-green-600" />
                    )}
                    {sec.title}
                  </h3>
                  <Accordion type='single' collapsible className='w-full rounded-2xl border'>
                    {sec.items.map((qa: string[], qi: number) => (
                      <AccordionItem key={qi} value={`item-${si}-${qi}`}>
                        <AccordionTrigger className='px-4 text-right hover:text-blue-600 transition-colors'>
                          {qa[0]}
                        </AccordionTrigger>
                        <AccordionContent className='px-4 pb-4 text-gray-700'>
                          {polish(qa[1])}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))
            ) : (
              /* No Results */
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {isArabic ? 'لم يتم العثور على نتائج' : 'No results found'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {isArabic 
                    ? 'جرب تغيير الفلاتر أو البحث بكلمات مختلفة'
                    : 'Try changing your filters or searching with different terms'
                  }
                </p>
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {isArabic ? 'مسح جميع الفلاتر' : 'Clear all filters'}
                </button>
              </div>
            )}
          </div>
        </Container>
      </Section>
    </>
  )
}
