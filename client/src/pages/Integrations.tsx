import { useState, useMemo } from 'react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Search, Filter, X, Grid, List } from 'lucide-react'
import { INTEGRATIONS as DATA, CATEGORIES, type IntegrationItem, type IntegrationCategory } from '@/lib/integrationsData'


function Logo({ name, color, slug }: { name: string; color?: string; slug?: string }) {
  const url = slug
    ? `https://cdn.simpleicons.org/${slug}/${(color || '#111827').replace('#', '')}`
    : null
  if (url) {
    return (
      <div
        className='flex h-12 w-12 items-center justify-center rounded-xl border bg-white'
        style={{ borderColor: '#EEF2F7' }}
      >
        <img
          src={url}
          alt=''
          width={28}
          height={28}
          loading='lazy'
          decoding='async'
          onError={e => {
            ;(e.currentTarget as HTMLImageElement).style.display = 'none'
          }}
        />
      </div>
    )
  }
  const letters = (
    name
      .split(/\s+/)
      .map(p => p[0])
      .join('')
      .slice(0, 2) || '•'
  ).toUpperCase()
  return (
    <div
      className='flex h-12 w-12 items-center justify-center rounded-xl border'
      style={{
        background: `linear-gradient(135deg, ${color || '#3d2daa'}15, ${color || '#3d2daa'}25)`,
        borderColor: '#EEF2F7',
      }}
      aria-hidden
    >
      <span className='font-semibold' style={{ color: color || '#3d2daa' }}>
        {letters}
      </span>
    </div>
  )
}

export default function Integrations() {
  const { locale } = useLanguage()
  const isArabic = locale === 'ar'
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('All')
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState<'name' | 'category' | 'popularity'>('name')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let items: IntegrationItem[] =
      category === 'All' ? DATA : DATA.filter(i => i.categories.includes(category as IntegrationCategory))
    
    if (q) {
      items = items.filter(i => 
        i.name.toLowerCase().includes(q) ||
        i.categories.some(cat => cat.toLowerCase().includes(q))
      )
    }

    // Sorting
    items.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'category':
          return a.categories[0]?.localeCompare(b.categories[0] || '') || 0
        case 'popularity':
          // You can add popularity logic here
          return 0
        default:
          return 0
      }
    })

    return items
  }, [query, category, sortBy])

  const hasActiveFilters = query || category !== 'All' || sortBy !== 'name'

  const clearFilters = () => {
    setQuery('')
    setCategory('All')
    setSortBy('name')
  }

  return (
    <div className='min-h-screen'>
      <Section className='py-16'>
        <Container>
          {/* Header */}
          <div className='mx-auto mb-10 max-w-3xl text-center'>
            <h1 className='mb-4 text-4xl font-bold text-gray-900 md:text-5xl'>
              {isArabic ? 'التكاملات' : 'Integrations'}
            </h1>
            <p className='text-gray-600'>
              {isArabic
                ? 'عرض احترافي لأشهر الأدوات — الاسم والشعار فقط. ابحث بسرعة عن التكامل الذي تحتاجه.'
                : 'A professional, minimal gallery — name and logo only. Quickly find the integration you need.'}
            </p>
          </div>

          {/* Enhanced Search and Filters */}
          <div className='mx-auto mb-8 flex max-w-6xl flex-col gap-4'>
            {/* Search Bar */}
            <div className='mx-auto w-full max-w-2xl'>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  id='integration-search'
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder={isArabic ? 'ابحث باسم الأداة أو الفئة…' : 'Search by tool name or category…'}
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
            </div>

            {/* Filter Controls */}
            <div className='flex flex-wrap items-center justify-between gap-4'>
              {/* Categories */}
              <div className='flex flex-wrap gap-2'>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat as unknown as string}
                    onClick={() => setCategory(cat as unknown as string)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      category === (cat as unknown as string) 
                        ? 'text-white bg-blue-600 border-blue-600 shadow-md' 
                        : 'text-gray-700 bg-white border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {cat as unknown as string}
                  </button>
                ))}
              </div>

              {/* View and Filter Controls */}
              <div className='flex items-center gap-3'>
                {/* View Mode Toggle */}
                <div className='flex items-center border border-gray-200 rounded-lg overflow-hidden'>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 transition-colors ${
                      viewMode === 'grid' 
                        ? 'bg-blue-50 text-blue-600 border-r border-gray-200' 
                        : 'bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                    title={isArabic ? 'عرض شبكي' : 'Grid view'}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 transition-colors ${
                      viewMode === 'list' 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                    title={isArabic ? 'عرض قائمة' : 'List view'}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>

                {/* Filter Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                    showFilters 
                      ? 'bg-blue-50 border-blue-200 text-blue-700' 
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Filter className="h-4 w-4" />
                  {isArabic ? 'الفلاتر' : 'Filters'}
                </button>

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

            {/* Advanced Filters */}
            {showFilters && (
              <div className="bg-gray-50 rounded-lg p-4 animate-in slide-in-from-top-2 duration-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Sort Options */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">
                      {isArabic ? 'ترتيب حسب:' : 'Sort by:'}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { value: 'name', label: isArabic ? 'الاسم' : 'Name' },
                        { value: 'category', label: isArabic ? 'الفئة' : 'Category' },
                        { value: 'popularity', label: isArabic ? 'الشعبية' : 'Popularity' }
                      ].map(option => (
                        <button
                          key={option.value}
                          onClick={() => setSortBy(option.value as any)}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                            sortBy === option.value
                              ? 'bg-blue-100 text-blue-800 border border-blue-200'
                              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Results Info */}
                  <div className="flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">
                        {filtered.length} {isArabic ? 'تكامل' : 'integration'}
                        {filtered.length !== 1 && (isArabic ? 'ات' : 's')}
                      </p>
                      {hasActiveFilters && (
                        <p className="text-xs text-gray-400 mt-1">
                          {isArabic ? 'مع الفلاتر المطبقة' : 'with filters applied'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Results Grid/List */}
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6'
              : 'space-y-4'
          }`}>
            {filtered.map(item => {
              return (
                <div
                  key={item.key}
                  className={`group flex ${
                    viewMode === 'grid' 
                      ? 'flex-col items-center gap-3 rounded-2xl border bg-white p-4 text-center transition-all duration-200 hover:shadow-md'
                      : 'items-center gap-4 rounded-xl border bg-white p-4 transition-all duration-200 hover:shadow-md'
                  }`}
                  style={{ borderColor: '#EEF2F7' }}
                  dir='ltr'
                >
                  <Logo name={item.name} color={item.brandColor} slug={item.iconSlug} />
                  <div className={`font-semibold leading-tight text-gray-900 ${
                    viewMode === 'list' ? 'flex-1' : ''
                  }`}>
                    {item.name}
                  </div>
                  {viewMode === 'list' && (
                    <div className="flex flex-wrap gap-1">
                      {item.categories.map((cat, index) => (
                        <span 
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* No Results */}
          {filtered.length === 0 && (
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
        </Container>
      </Section>
    </div>
  )
}
