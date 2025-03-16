<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Box from '@mui/material/Box';
import NewsCard from './NewsCard';

// Define the structure for each article in the news story
interface Article {
  article_title: string;
  article_url: string;
  article_content: string;
  source_name: string;
  source_url: string;
}

// Define the structure of a news item
class News {
  id: string;
  title: string;
  summary: string;
  publish_date: string;
  articles: Article[];

  constructor(id: string, title: string, summary: string, publish_date: string, articles: Article[]) {
    this.id = id;
    this.title = title;
    this.summary = summary;
    this.publish_date = publish_date;
    this.articles = articles;
  }
}

// Explicitly define the type for props
=======
import Box from '@mui/material/Box';
import NewsCard from './NewsCard';
import newsItemsByLang from './content';

>>>>>>> main
interface NewsStackProps {
  language: 'en' | 'ar';
}

<<<<<<< HEAD
const NewsStack = ({ language }: NewsStackProps) => {
  const [newsItems, setNewsItems] = useState<News[]>([]);  // Use generic to define state type

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/aggregated-stories')
      .then(response => {
        // Transform API data to News instances if needed
        setNewsItems(response.data.map((item: any) => new News(
          item.id,
          item.title,
          item.summary,
          item.publish_date,
          item.articles
        )));
      })
      .catch(error => console.error('Fetching news failed:', error));
  }, [language]);  // Refetch when language changes if your API supports language queries

=======
export default function NewsStack({ language }: NewsStackProps) {
>>>>>>> main
  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
<<<<<<< HEAD
      width: '100%',
      padding: 3
    }}>
      {newsItems.map((item, index) => (
        <NewsCard key={index} newsItem={item} language={language} />
      ))}
    </Box>
  );
};

export default NewsStack;
=======
      justifyContent: 'center',
      width: '90vw', 
      maxWidth: '100%',
      
      padding: 3,
      direction: language === 'ar' ? 'rtl' : 'ltr' ,
      
    }}>
      {newsItemsByLang[language]?.map((newsItem, index) => (
        <Box key={index} sx={{ 
          width: '100%',
          maxWidth: 1200,
          mb: 4,
          display: 'flex',
          justifyContent: 'center'
        }}>
          <NewsCard newsItem={newsItem} language={language} />
        </Box>
      ))}
    </Box>
  );
}
>>>>>>> main
