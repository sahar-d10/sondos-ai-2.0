import React, { useEffect, useState } from 'react';

interface PerformanceVitals {
  lcp: number;
  fid: number;
  cls: number;
  fcp: number;
  ttfb: number;
}

interface PerformanceScores {
  lcp: number;
  fid: number;
  cls: number;
  fcp: number;
  ttfb: number;
  overall: number;
}

interface FirstInputEntry extends PerformanceEntry {
  processingStart: number;
}

interface LayoutShiftEntry extends PerformanceEntry {
  hadRecentInput: boolean;
  value: number;
}

interface NavigationEntry extends PerformanceEntry {
  responseStart: number;
  requestStart: number;
}

const PerformanceMonitor: React.FC = () => {
  const [vitals, setVitals] = useState<PerformanceVitals>({
    lcp: 0,
    fid: 0,
    cls: 0,
    fcp: 0,
    ttfb: 0
  });

  const [score, setScore] = useState<PerformanceScores>({
    lcp: 0,
    fid: 0,
    cls: 0,
    fcp: 0,
    ttfb: 0,
    overall: 0
  });

  const [isVisible, setIsVisible] = useState(false);

  // Calculate score based on metric and value
  const calculateScore = (metric: string, value: number): number => {
    const thresholds = {
      lcp: { good: 2500, poor: 4000 },
      fid: { good: 100, poor: 300 },
      cls: { good: 0.1, poor: 0.25 },
      fcp: { good: 1800, poor: 3000 },
      ttfb: { good: 800, poor: 1800 }
    };

    const threshold = thresholds[metric as keyof typeof thresholds];
    if (!threshold) return 0;

    if (value <= threshold.good) return 100;
    if (value <= threshold.poor) return 50;
    return 0;
  };

  // Get color based on score
  const getScoreColor = (score: number): string => {
    if (score >= 90) return '#10b981'; // green
    if (score >= 50) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  // Get label based on score
  const getScoreLabel = (score: number): string => {
    if (score >= 90) return 'ممتاز';
    if (score >= 50) return 'جيد';
    return 'ضعيف';
  };

  // Monitor visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setIsVisible(scrollTop > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor performance metrics
  useEffect(() => {
    if (!isVisible) return;

    const observePerformance = () => {
      // Largest Contentful Paint (LCP)
      new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        if (lastEntry) {
          const lcpValue = Math.round(lastEntry.startTime);
          setVitals(prev => ({ ...prev, lcp: lcpValue }));
          setScore(prev => ({ ...prev, lcp: calculateScore('lcp', lcpValue) }));
        }
      }).observe({ entryTypes: ['largest-contentful-paint'] });

      // First Input Delay (FID)
      new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach(entry => {
          const firstInputEntry = entry as FirstInputEntry;
          if (firstInputEntry.processingStart && firstInputEntry.startTime) {
            const fidValue = Math.round(firstInputEntry.processingStart - firstInputEntry.startTime);
            setVitals(prev => ({ ...prev, fid: fidValue }));
            setScore(prev => ({ ...prev, fid: calculateScore('fid', fidValue) }));
          }
        });
      }).observe({ entryTypes: ['first-input'] });

      // Cumulative Layout Shift (CLS)
      let clsValue = 0;
      new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach(entry => {
          const layoutShiftEntry = entry as LayoutShiftEntry;
          if (!layoutShiftEntry.hadRecentInput) {
            clsValue += layoutShiftEntry.value;
          }
        });
        const roundedCLS = Math.round(clsValue * 1000) / 1000;
        setVitals(prev => ({ ...prev, cls: roundedCLS }));
        setScore(prev => ({ ...prev, cls: calculateScore('cls', roundedCLS) }));
      }).observe({ entryTypes: ['layout-shift'] });

      // First Contentful Paint (FCP)
      new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        if (lastEntry) {
          const fcpValue = Math.round(lastEntry.startTime);
          setVitals(prev => ({ ...prev, fcp: fcpValue }));
          setScore(prev => ({ ...prev, fcp: calculateScore('fcp', fcpValue) }));
        }
      }).observe({ entryTypes: ['paint'] });

      // Time to First Byte (TTFB)
      new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach(entry => {
          if (entry.name === window.location.href) {
            const navigationEntry = entry as NavigationEntry;
            const ttfbValue = Math.round(navigationEntry.responseStart - navigationEntry.requestStart);
            setVitals(prev => ({ ...prev, ttfb: ttfbValue }));
            setScore(prev => ({ ...prev, ttfb: calculateScore('ttfb', ttfbValue) }));
          }
        });
      }).observe({ entryTypes: ['navigation'] });
    };

    // Start observing performance
    if (document.readyState === 'complete') {
      observePerformance();
    } else {
      window.addEventListener('load', observePerformance);
    }

    return () => {
      window.removeEventListener('load', observePerformance);
    };
  }, [isVisible]);

  // Calculate overall score
  useEffect(() => {
    const scores = [score.lcp, score.fid, score.cls, score.fcp, score.ttfb];
    const validScores = scores.filter(s => s > 0);
    if (validScores.length > 0) {
      const overall = Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length);
      setScore(prev => ({ ...prev, overall }));
    }
  }, [score.lcp, score.fid, score.cls, score.fcp, score.ttfb]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 bg-white dark:bg-gray-800 shadow-2xl rounded-lg p-4 z-50 min-w-[320px] border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white">
          مراقب الأداء المباشر
        </h3>
        <div className="flex items-center space-x-2">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: getScoreColor(score.overall) }}
          />
          <span className="text-xs font-medium" style={{ color: getScoreColor(score.overall) }}>
            {getScoreLabel(score.overall)} ({score.overall})
          </span>
        </div>
      </div>

      <div className="space-y-2">
        {/* LCP */}
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-600 dark:text-gray-400">LCP:</span>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono">{vitals.lcp ? `${vitals.lcp}ms` : '...'}</span>
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: vitals.lcp ? getScoreColor(score.lcp) : '#gray' }}
            />
          </div>
        </div>

        {/* FID */}
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-600 dark:text-gray-400">FID:</span>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono">{vitals.fid ? `${vitals.fid}ms` : '...'}</span>
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: vitals.fid ? getScoreColor(score.fid) : '#gray' }}
            />
          </div>
        </div>

        {/* CLS */}
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-600 dark:text-gray-400">CLS:</span>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono">{vitals.cls !== undefined ? vitals.cls : '...'}</span>
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: vitals.cls !== undefined ? getScoreColor(score.cls) : '#gray' }}
            />
          </div>
        </div>

        {/* FCP */}
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-600 dark:text-gray-400">FCP:</span>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono">{vitals.fcp ? `${vitals.fcp}ms` : '...'}</span>
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: vitals.fcp ? getScoreColor(score.fcp) : '#gray' }}
            />
          </div>
        </div>

        {/* TTFB */}
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-600 dark:text-gray-400">TTFB:</span>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono">{vitals.ttfb ? `${vitals.ttfb}ms` : '...'}</span>
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: vitals.ttfb ? getScoreColor(score.ttfb) : '#gray' }}
            />
          </div>
        </div>
      </div>

      <div className="mt-3 pt-2 border-t border-gray-200 dark:border-gray-600">
        <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
          التحديث المباشر • {new Date().toLocaleTimeString('ar-SA')}
        </div>
      </div>
    </div>
  );
};

export default PerformanceMonitor;