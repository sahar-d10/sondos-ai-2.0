import { useState, useEffect } from 'react'
import { useRoute } from 'wouter'
import Container from '@/components/Container'
import Section from '@/components/Section'
import SEOHead from '@/components/SEOHead'
import LazyImage from '@/components/LazyImage'
import { useLanguage } from '@/hooks/useLanguage'
import { Calendar, User, Tag, ArrowLeft, Share2, BookOpen, Eye, ThumbsUp } from 'lucide-react'
import { blogPosts, BlogPost as BlogPostType } from '@/lib/blog-data'

export default function BlogPost() {
  const [match, params] = useRoute('/blog/:id')
  const { locale } = useLanguage()
  const [post, setPost] = useState<BlogPostType | null>(null)
  const [relatedPosts, setRelatedPosts] = useState<BlogPostType[]>([])
  
  const isArabic = locale === 'ar'
  
  useEffect(() => {
    console.log('BlogPost useEffect - match:', match, 'params:', params)
    console.log('Current URL:', window.location.href)
    
    let postId: number | null = null;
    
    // Try to get ID from route params first
    if (match && params && params.id) {
      postId = parseInt(params.id as string)
      console.log('Got post ID from route params:', postId)
    } else {
      // Fallback: extract ID from URL pathname
      const pathMatch = window.location.pathname.match(/\/blog\/(\d+)/)
      if (pathMatch && pathMatch[1]) {
        postId = parseInt(pathMatch[1])
        console.log('Got post ID from URL fallback:', postId)
      }
    }
    
    if (postId !== null && !isNaN(postId)) {
      console.log('Looking for post with ID:', postId)
      console.log('Available blog posts:', blogPosts.map(p => ({ id: p.id, title: p.title })))
      
      const foundPost = blogPosts.find(p => p.id === postId)
      console.log('Found post:', foundPost)
      
      if (foundPost) {
        setPost(foundPost)
        
        // Get related posts (same category, excluding current post)
        const related = blogPosts
          .filter(p => p.id !== postId && p.category === foundPost.category)
          .slice(0, 3)
        setRelatedPosts(related)
      } else {
        console.log('No post found for ID:', postId)
        setPost(null)
      }
    } else {
      console.log('No valid post ID found')
      setPost(null)
    }
  }, [match, params?.id])

  if (!post) {
    return (
      <Section className="section-responsive pt-32">
        <Container>
          <div className="text-center py-12 sm:py-16">
            <h1 className="text-responsive-2xl sm:text-responsive-3xl font-bold text-gray-900 mb-4">
              {isArabic ? 'المقال غير موجود' : 'Post not found'}
            </h1>
            <p className="text-responsive-base text-gray-600">
              {isArabic 
                ? 'عذراً، المقال الذي تبحث عنه غير موجود'
                : 'Sorry, the post you are looking for does not exist'
              }
            </p>
          </div>
        </Container>
      </Section>
    )
  }

  const t = {
    backToBlog: isArabic ? 'العودة إلى المدونة' : 'Back to Blog',
    readTime: isArabic ? 'دقائق للقراءة' : 'min read',
    views: isArabic ? 'مشاهدات' : 'views',
    likes: isArabic ? 'إعجابات' : 'likes',
    share: isArabic ? 'مشاركة' : 'Share',
    relatedPosts: isArabic ? 'مقالات ذات صلة' : 'Related Posts',
    author: isArabic ? 'الكاتب' : 'Author',
    publishedOn: isArabic ? 'نشر في' : 'Published on',
    tags: isArabic ? 'العلامات' : 'Tags'
  }

  return (
    <>
      <SEOHead 
        page="blog"
        title={post.title[locale as keyof typeof post.title]}
        description={post.excerpt[locale as keyof typeof post.excerpt]}
        keywords={post.tags.join(', ')}
        image={post.image}
      />
      
      <Section className="section-responsive pt-32">
        <Container>
          {/* Back Button */}
          <div className="mb-6 sm:mb-8">
            <button
              onClick={() => window.history.back()}
              className="touch-target flex items-center space-x-2 rtl:space-x-reverse text-responsive-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t.backToBlog}</span>
            </button>
          </div>

          {/* Article Header */}
          <article className="max-w-4xl mx-auto">
            <header className="mb-8 sm:mb-12">
              {/* Category Badge */}
              <div className="mb-4 sm:mb-6">
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-responsive-sm font-medium">
                  {post.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-responsive-3xl sm:text-responsive-4xl lg:text-responsive-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                {post.title[locale as keyof typeof post.title]}
              </h1>

              {/* Meta Information */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-responsive-sm text-gray-600">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <BookOpen className="h-4 w-4" />
                    <span>{post.readTime} {t.readTime}</span>
                  </div>
                </div>

                {/* Stats and Share */}
                <div className="flex items-center space-x-4 rtl:space-x-reverse">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse text-responsive-xs text-gray-500">
                    <Eye className="h-3 w-3" />
                    <span>{post.views || '1.2K'} {t.views}</span>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse text-responsive-xs text-gray-500">
                    <ThumbsUp className="h-3 w-3" />
                    <span>{post.likes || '45'} {t.likes}</span>
                  </div>
                  <button className="touch-target flex items-center space-x-1 rtl:space-x-reverse text-responsive-xs text-gray-500 hover:text-gray-700 transition-colors">
                    <Share2 className="h-3 w-3" />
                    <span>{t.share}</span>
                  </button>
                </div>
              </div>

              {/* Featured Image */}
              <div className="relative mb-8 sm:mb-12">
                <LazyImage
                  src={post.image}
                  alt={post.title[locale as keyof typeof post.title]}
                  className="img-responsive-video w-full h-64 sm:h-80 lg:h-96 object-cover rounded-2xl"
                  onError={() => {
                    console.log('Image error for blog post:', post.image)
                  }}
                />
              </div>
            </header>

            {/* Article Content */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 sm:gap-12">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <div className="blog-content prose prose-lg sm:prose-xl max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: post.content[locale as keyof typeof post.content] }} />
                </div>

                {/* Tags */}
                {post.tags.length > 0 && (
                  <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200">
                    <h3 className="text-responsive-lg font-semibold text-gray-900 mb-4">
                      {t.tags}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-responsive-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="space-y-6 sm:space-y-8">
                  {/* Author Info */}
                  <div className="card-responsive bg-gray-50 rounded-xl p-6">
                    <h3 className="text-responsive-lg font-semibold text-gray-900 mb-4">
                      {t.author}
                    </h3>
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-responsive-lg">
                        {post.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{post.author}</h4>
                        <p className="text-responsive-sm text-gray-600">
                          {isArabic ? 'كاتب محتوى متخصص' : 'Content Specialist'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Article Stats */}
                  <div className="card-responsive bg-white border border-gray-200 rounded-xl p-6">
                    <h3 className="text-responsive-lg font-semibold text-gray-900 mb-4">
                      {isArabic ? 'إحصائيات المقال' : 'Article Stats'}
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-responsive-sm text-gray-600">{t.views}</span>
                        <span className="font-semibold">{post.views || '1.2K'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-responsive-sm text-gray-600">{t.likes}</span>
                        <span className="font-semibold">{post.likes || '45'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-responsive-sm text-gray-600">{t.readTime}</span>
                        <span className="font-semibold">{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-16 sm:mt-20">
              <h2 className="text-responsive-2xl sm:text-responsive-3xl font-bold text-gray-900 mb-8 sm:mb-12 text-center">
                {t.relatedPosts}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {relatedPosts.map((relatedPost) => (
                  <div
                    key={relatedPost.id}
                    className="card-responsive bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => window.location.href = `/blog/${relatedPost.id}`}
                  >
                    <div className="relative">
                      <LazyImage
                        src={relatedPost.image}
                        alt={relatedPost.title[locale as keyof typeof relatedPost.title]}
                        className="img-responsive-video w-full h-48 object-cover"
                        onError={() => {
                          console.log('Image error for related post:', relatedPost.image)
                        }}
                      />
                      <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-responsive-xs font-medium">
                        {relatedPost.category}
                      </div>
                    </div>
                    <div className="p-4 sm:p-6">
                      <div className="flex items-center space-x-3 rtl:space-x-reverse text-responsive-xs text-gray-500 mb-3">
                        <div className="flex items-center space-x-1 rtl:space-x-reverse">
                          <Calendar className="h-3 w-3" />
                          <span>{relatedPost.date}</span>
                        </div>
                        <div className="flex items-center space-x-1 rtl:space-x-reverse">
                          <User className="h-3 w-3" />
                          <span>{relatedPost.author}</span>
                        </div>
                      </div>
                      <h3 className="text-responsive-base font-bold text-gray-900 mb-3 line-clamp-2">
                        {relatedPost.title[locale as keyof typeof relatedPost.title]}
                      </h3>
                      <p className="text-responsive-sm text-gray-600 line-clamp-3">
                        {relatedPost.excerpt[locale as keyof typeof relatedPost.excerpt]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  )
} 