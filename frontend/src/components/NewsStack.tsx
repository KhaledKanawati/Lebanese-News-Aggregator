import Box from '@mui/material/Box';
import NewsCard from './NewsCard';
import { fetchNews } from "../services/newsService";
import { useEffect,useRef, useState } from 'react';

interface NewsStackProps {
  language: 'en' | 'ar';
}

export default function NewsStack({ language }: NewsStackProps) {
  const [news, setNews] = useState<any[]>([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [initialLoaded, setInitialLoaded] = useState(false); // track first load

  const pageSize = 10;
  const startTime = "2000-01-01T00:00:00Z";
  const observerRef = useRef<HTMLDivElement | null>(null);

  const loadNews = async (delayed = false) => {
    if (loading || !hasMore) return;
    setLoading(true);

    if (delayed) {
      // Add scroll delay only after first load
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    const newsData = await fetchNews({ startTime, offset, pageSize });

    if (newsData.length < pageSize) setHasMore(false);
    setNews((prev) => [...prev, ...newsData]);
    setOffset((prev) => prev + pageSize);
    setLoading(false);

    if (!initialLoaded) setInitialLoaded(true); //  mark after first load
  };

  const didInitialFetch = useRef(false);

useEffect(() => {
  if (!didInitialFetch.current) {
    loadNews(); // first load
    didInitialFetch.current = true;
  }
}, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && initialLoaded) {
          loadNews(true); //  add delay only after initial
        }
      },
      { threshold: 1.0 }
    );

    const target = observerRef.current;
    if (target) observer.observe(target);

    return () => {
      if (target) observer.unobserve(target);
    };
  }, [observerRef.current, loading, hasMore, initialLoaded]);

  if (!news.length && loading) return <p>Loading news...</p>;
  if (!news.length && !loading) return <p>No news available</p>;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '90vw',
        maxWidth: '100%',
        padding: 3,
        direction: language === 'ar' ? 'rtl' : 'ltr',
      }}
    >
      {news.map((newsItem, index) => (
        <Box
          key={index}
          sx={{
            width: '100%',
            maxWidth: 1200,
            mb: 4,
            display: 'flex',
            justifyContent: 'center'
          }}
        >
          <NewsCard newsItem={newsItem} language={language} />
        </Box>
      ))}

      <div ref={observerRef} style={{ height: '1px' }}></div>

      {loading && initialLoaded && <p>Loading more stories...</p>}
      {!hasMore && <p>No more stories available.</p>}
    </Box>
  );
}
