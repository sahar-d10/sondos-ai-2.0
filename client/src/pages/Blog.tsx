import { useState, useMemo, useEffect } from 'react'
import { useLocation } from 'wouter'
import Container from '@/components/Container'
import Section from '@/components/Section'
import SEOHead from '@/components/SEOHead'
import LazyImage from '@/components/LazyImage'
import { useLanguage } from '@/hooks/useLanguage'
import { Search, Calendar, User, Tag, ArrowRight, BookOpen, Filter, X } from 'lucide-react'
import { blogPosts, categories, BlogPost } from '@/lib/blog-data'

export default function Blog() {
  const { locale } = useLanguage()
  const [, setLocation] = useLocation()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showFilters, setShowFilters] = useState(false)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<'date' | 'title' | 'popularity'>('date')
  
  const isArabic = locale === 'ar'
  
  // Debug: Log blog posts
  console.log('Blog posts:', blogPosts)
  console.log('Featured post:', blogPosts[0])
  console.log('Blog component rendered, locale:', locale)
  
  const t = {
    title: isArabic ? 'مدونة سندس AI' : 'Sondos AI Blog',
    subtitle: isArabic 
      ? 'اكتشف أحدث الأخبار والنصائح حول الذكاء الاصطناعي وأتمتة الأعمال'
      : 'Discover the latest news and tips about AI and business automation',
    search: isArabic ? 'ابحث في المقالات...' : 'Search articles...',
    featuredPost: isArabic ? 'المقال المميز' : 'Featured Post',
    recentPosts: isArabic ? 'أحدث المقالات' : 'Recent Posts',
    allPosts: isArabic ? 'جميع المقالات' : 'All Posts',
    readMore: isArabic ? 'اقرأ المزيد' : 'Read More',
    noResults: isArabic ? 'لا توجد نتائج تطابق بحثك' : 'No results match your search',
    filters: isArabic ? 'الفلاتر' : 'Filters',
    clearFilters: isArabic ? 'مسح الفلاتر' : 'Clear Filters',
    sortBy: isArabic ? 'ترتيب حسب:' : 'Sort by:',
    tags: isArabic ? 'العلامات' : 'Tags',
    results: isArabic ? 'نتيجة' : 'result',
    resultsPlural: isArabic ? 'نتائج' : 'results'
  }

  // Get all unique tags from blog posts
  const allTags = useMemo(() => {
    const tags = new Set<string>()
    blogPosts.forEach(post => {
      post.tags?.forEach(tag => tags.add(tag))
    })
    return Array.from(tags).sort()
  }, [])

  // Enhanced filtering with multiple criteria
  const filteredPosts = useMemo(() => {
    let filtered = blogPosts

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(post => post.category === selectedCategory)
    }

    // Tag filter
    if (selectedTags.length > 0) {
      filtered = filtered.filter(post => 
        selectedTags.some(tag => post.tags?.includes(tag))
      )
    }

    // Search filter
    if (searchQuery.trim()) {
      const searchTerm = searchQuery.toLowerCase()
      filtered = filtered.filter(post => 
        post.title[locale as keyof typeof post.title]?.toLowerCase().includes(searchTerm) ||
        post.excerpt[locale as keyof typeof post.title]?.toLowerCase().includes(searchTerm) ||
        post.tags?.some(tag => tag.toLowerCase().includes(searchTerm)) ||
        post.category?.toLowerCase().includes(searchTerm) ||
        post.author?.toLowerCase().includes(searchTerm)
      )
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date).getTime() - new Date(a.date).getTime()
        case 'title':
          return a.title[locale as keyof typeof a.title]?.localeCompare(b.title[locale as keyof typeof b.title] || '') || 0
        case 'popularity':
          // You can add popularity logic here based on views, likes, etc.
          return 0
        default:
          return 0
      }
    })

    return filtered
  }, [blogPosts, selectedCategory, selectedTags, searchQuery, locale, sortBy])

  const featuredPost = blogPosts[0]
  const recentPosts = blogPosts.slice(1, 4)

  // Debug: Log featured post image
  if (featuredPost) {
    console.log('Featured post image URL:', featuredPost.image)
  }

  const handlePostClick = (post: BlogPost) => {
    console.log('Clicking on post:', post.id, post.title[locale as keyof typeof post.title])
    setLocation(`/blog/${post.id}`)
  }

  const clearAllFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
    setSelectedTags([])
    setSortBy('date')
  }

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const hasActiveFilters = searchQuery || selectedCategory !== 'All' || selectedTags.length > 0 || sortBy !== 'date'

  return (
    <>
      <SEOHead 
        page="blog"
        title={isArabic ? 'مدونة سندس AI - أحدث الأخبار والنصائح حول الذكاء الاصطناعي' : 'Sondos AI Blog - Latest News and Tips About AI'}
        description={isArabic 
          ? 'اكتشف أحدث الأخبار والنصائح حول الذكاء الاصطناعي وأتمتة الأعمال. مقالات شاملة عن وكلاء الذكاء الاصطناعي الصوتي وتطبيقاتهم في مختلف الصناعات.'
          : 'Discover the latest news and tips about AI and business automation. Comprehensive articles about AI voice agents and their applications across industries.'
        }
        keywords="AI blog, artificial intelligence news, business automation tips, AI voice agents, machine learning, customer service automation"
      />
      
      {/* Hero Section */}
      <Section className="section-responsive bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-32">
        <Container>
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-responsive-4xl sm:text-responsive-5xl lg:text-responsive-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              {t.title}
            </h1>
            <p className="text-responsive-lg sm:text-responsive-xl text-gray-600 max-w-3xl mx-auto">
              {t.subtitle}
            </p>
          </div>

          {/* Enhanced Search and Filters */}
          <div className="max-w-6xl mx-auto mb-8 sm:mb-12">
            {/* Search Bar */}
            <div className="relative mb-6 sm:mb-8">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder={t.search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-responsive w-full pl-12 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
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
                    className={`touch-target px-4 py-2 rounded-full text-responsive-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Filter Toggle */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                    showFilters 
                      ? 'bg-blue-50 border-blue-200 text-blue-700' 
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Filter className="h-4 w-4" />
                  {t.filters}
                </button>

                {hasActiveFilters && (
                  <button
                    onClick={clearAllFilters}
                    className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {t.clearFilters}
                  </button>
                )}
              </div>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6 animate-in slide-in-from-top-2 duration-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Tags */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">{t.tags}</h3>
                    <div className="flex flex-wrap gap-2">
                      {allTags.map(tag => (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                            selectedTags.includes(tag)
                              ? 'bg-blue-100 text-blue-800 border border-blue-200'
                              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sort Options */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">{t.sortBy}</h3>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { value: 'date', label: isArabic ? 'التاريخ' : 'Date' },
                        { value: 'title', label: isArabic ? 'العنوان' : 'Title' },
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
                </div>
              </div>
            )}

            {/* Results Count */}
            <div className="text-center mb-6">
              <p className="text-gray-600">
                {filteredPosts.length} {filteredPosts.length === 1 ? t.results : t.resultsPlural}
                {hasActiveFilters && (
                  <span className="text-gray-400 ml-2">
                    {isArabic ? '(مع الفلاتر المطبقة)' : '(with filters applied)'}
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Featured Post */}
          {featuredPost && (
            <div className="mb-12 sm:mb-16">
              <h2 className="text-responsive-2xl sm:text-responsive-3xl font-bold text-gray-900 mb-6 sm:mb-8">
                {t.featuredPost}
              </h2>
              <div 
                className="card-responsive bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => handlePostClick(featuredPost)}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                  <div className="relative">
                    <LazyImage
                      src={featuredPost.image}
                      alt={featuredPost.title[locale as keyof typeof featuredPost.title]}
                      className="img-responsive-video w-full h-64 sm:h-80 lg:h-full object-cover"
                      onError={() => {
                        console.log('Image error for featured post:', featuredPost.image)
                      }}
                    />
                    <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-responsive-xs font-medium">
                      {featuredPost.category}
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 flex flex-col justify-center">
                    <div className="flex items-center space-x-4 rtl:space-x-reverse text-responsive-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1 rtl:space-x-reverse">
                        <Calendar className="h-4 w-4" />
                        <span>{featuredPost.date}</span>
                      </div>
                      <div className="flex items-center space-x-1 rtl:space-x-reverse">
                        <User className="h-4 w-4" />
                        <span>{featuredPost.author}</span>
                      </div>
                    </div>
                    <h3 className="text-responsive-xl sm:text-responsive-2xl font-bold text-gray-900 mb-4 line-clamp-2">
                      {featuredPost.title[locale as keyof typeof featuredPost.title]}
                    </h3>
                    <p className="text-responsive-base text-gray-600 mb-6 line-clamp-3">
                      {featuredPost.excerpt[locale as keyof typeof featuredPost.excerpt]}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {featuredPost.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-responsive-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center text-blue-600 font-medium text-responsive-sm">
                        {t.readMore}
                        <ArrowRight className="h-4 w-4 ml-1 rtl:ml-0 rtl:mr-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Recent Posts */}
          <div className="mb-12 sm:mb-16">
            <h2 className="text-responsive-2xl sm:text-responsive-3xl font-bold text-gray-900 mb-6 sm:mb-8">
              {t.recentPosts}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {recentPosts.map((post) => (
                <div
                  key={post.id}
                  className="card-responsive bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => handlePostClick(post)}
                >
                  <div className="relative">
                    <LazyImage
                      src={post.image}
                      alt={post.title[locale as keyof typeof post.title]}
                      className="img-responsive-video w-full h-48 object-cover"
                      onError={() => {
                        console.log('Image error for post:', post.id, post.image)
                      }}
                    />
                    <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-responsive-xs font-medium">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse text-responsive-xs text-gray-500 mb-3">
                      <div className="flex items-center space-x-1 rtl:space-x-reverse">
                        <Calendar className="h-3 w-3" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center space-x-1 rtl:space-x-reverse">
                        <User className="h-3 w-3" />
                        <span>{post.author}</span>
                      </div>
                    </div>
                    <h3 className="text-responsive-lg font-bold text-gray-900 mb-3 line-clamp-2">
                      {post.title[locale as keyof typeof post.title]}
                    </h3>
                    <p className="text-responsive-sm text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt[locale as keyof typeof post.excerpt]}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-responsive-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center text-blue-600 font-medium text-responsive-xs">
                        {t.readMore}
                        <ArrowRight className="h-3 w-3 ml-1 rtl:ml-0 rtl:mr-1" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All Posts */}
          <div>
            <h2 className="text-responsive-2xl sm:text-responsive-3xl font-bold text-gray-900 mb-6 sm:mb-8">
              {t.allPosts}
            </h2>
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="card-responsive bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => handlePostClick(post)}
                  >
                    <div className="relative">
                      <LazyImage
                        src={post.image}
                        alt={post.title[locale as keyof typeof post.title]}
                        className="img-responsive-video w-full h-48 object-cover"
                        onError={() => {
                          console.log('Image error for post:', post.id, post.image)
                        }}
                      />
                      <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-responsive-xs font-medium">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-4 sm:p-6">
                      <div className="flex items-center space-x-3 rtl:space-x-reverse text-responsive-xs text-gray-500 mb-3">
                        <div className="flex items-center space-x-1 rtl:space-x-reverse">
                          <Calendar className="h-3 w-3" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center space-x-1 rtl:space-x-reverse">
                          <User className="h-3 w-3" />
                          <span>{post.author}</span>
                        </div>
                      </div>
                      <h3 className="text-responsive-base font-bold text-gray-900 mb-3 line-clamp-2">
                        {post.title[locale as keyof typeof post.title]}
                      </h3>
                      <p className="text-responsive-sm text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt[locale as keyof typeof post.excerpt]}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 bg-gray-100 text-gray-600 text-responsive-xs rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center text-blue-600 font-medium text-responsive-xs">
                          {t.readMore}
                          <ArrowRight className="h-3 w-3 ml-1 rtl:ml-0 rtl:mr-1" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 sm:py-16">
                <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-responsive-xl font-semibold text-gray-900 mb-2">
                  {t.noResults}
                </h3>
                <p className="text-responsive-base text-gray-600">
                  {isArabic 
                    ? 'جرب البحث بكلمات مختلفة أو تصفح جميع الفئات'
                    : 'Try searching with different words or browse all categories'
                  }
                </p>
              </div>
            )}
          </div>
        </Container>
      </Section>
    </>
  )
} 