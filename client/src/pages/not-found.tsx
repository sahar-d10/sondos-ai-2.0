import { Card, CardContent } from '@/components/ui/card'
import { AlertCircle, Home } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import { Link } from 'wouter'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  const { locale } = useLanguage()
  
  return (
    <div className='flex min-h-screen w-full items-center justify-center bg-gray-50'>
      <Card className='mx-4 w-full max-w-md'>
        <CardContent className='pt-6'>
          <div className='mb-4 flex gap-2 items-center'>
            <AlertCircle className='h-8 w-8 text-red-500' />
            <h1 className='text-2xl font-bold text-gray-900'>
              {locale === 'ar' ? 'الصفحة غير موجودة' : '404 Page Not Found'}
            </h1>
          </div>

          <p className='mt-4 text-sm text-gray-600'>
            {locale === 'ar' 
              ? 'عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.'
              : 'Sorry, the page you are looking for does not exist or has been moved.'}
          </p>

          <Link href='/'>
            <Button className='mt-6 w-full' variant='default'>
              <Home className='h-4 w-4 mr-2' />
              {locale === 'ar' ? 'العودة للصفحة الرئيسية' : 'Back to Home'}
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
