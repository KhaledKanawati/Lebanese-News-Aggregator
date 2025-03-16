<<<<<<< HEAD
=======

>>>>>>> main
import * as React from 'react';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
<<<<<<< HEAD

import { News } from './News'; // Ensure this News type is updated to match your new API structure
=======
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';


import { News } from './News';
>>>>>>> main

interface NewsCardProps {
  newsItem: News;
  language: 'ar' | 'en';
}

export default function NewsCard({ newsItem, language }: NewsCardProps) {
<<<<<<< HEAD
=======
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
>>>>>>> main
  const [expanded, setExpanded] = React.useState(false);
  const [showAllSources, setShowAllSources] = React.useState(false);
  const isRTL = language === 'ar';

<<<<<<< HEAD
  const visibleSources = showAllSources ? newsItem.articles : newsItem.articles.slice(0, 2);
  const hasMoreSources = newsItem.articles.length > 2;

  // Optional: Use the first article's image as the news item image
  const imageUrl = newsItem.articles[0]?.article_url || 'default_image_path_here';
=======
  // Handle image URL
  const imageUrl = typeof newsItem.imageUrl === 'string' 
    ? newsItem.imageUrl 
    : newsItem.imageUrl.default;

  // Content logic
  const contentPreview = newsItem.content.split('\n')[0];
  const fullContent = newsItem.content;
  const hasMoreContent = newsItem.content.includes('\n');

  // Sources logic
  const visibleSources = showAllSources ? newsItem.sources : newsItem.sources.slice(0, 2);
  const hasMoreSources = newsItem.sources.length > 2;
>>>>>>> main

  return (
    <Card sx={{ 
      width: '100%',
      my: 2,
      boxShadow: 3,
      display: 'flex',
<<<<<<< HEAD
      flexDirection: { xs: 'column', md: isRTL ? 'row-reverse' : 'row' },
      alignSelf: 'center',
      margin: 'auto',
      direction: isRTL ? 'rtl' : 'ltr',
      gap: 3
    }}>
      {/* Image Section */}
      <Box sx={{ 
        flex: '0 0 30%',
        maxWidth: '30%',
        height: 300,
        overflow: 'hidden',
        order: isRTL ? 2 : 0,
        marginRight: isRTL ? 0 : 2,
        marginLeft: isRTL ? 2 : 0
=======
      flexDirection: isRTL ? 'row-reverse' : 'row', // Consistent layout for all screens
      alignSelf: 'center',
      margin: 'auto',
      direction: isRTL ? 'rtl' : 'ltr',
      gap: 3,
      p: 1,
      // Mobile adjustments while keeping layout
      flexWrap: isMobile ? 'wrap' : 'nowrap',
      maxHeight: isMobile ? 'auto' : 'auto',
    }}>
      {/* Image Section - Consistent layout */}
      <Box sx={{ 
        flex: '0 0 30%',
        maxWidth: '30%',
        height: isMobile ? 150 : 300,
        overflow: 'hidden',
        order: isRTL ? 2 : 0,
        marginRight: isRTL ? 0 : 2,
        marginLeft: isRTL ? 2 : 0,
        // Mobile adjustments
        flexShrink: 0,
        minWidth: isMobile ? '40%' : 'auto',
>>>>>>> main
      }}>
        <CardMedia
          component="img"
          image={imageUrl}
          alt={newsItem.title}
          sx={{ 
            height: '100%', 
            width: '100%', 
<<<<<<< HEAD
            objectFit: 'cover'
=======
            objectFit: 'cover',
            objectPosition: 'center center'
>>>>>>> main
          }}
        />
      </Box>

<<<<<<< HEAD
      {/* Content Section */}
      <Box sx={{ 
        flex: 1, 
        p: 3,
        minWidth: 0,
        maxWidth: '65%',
        flexShrink: 1,
=======
      {/* Content Section - Same structure for all screens */}
      <Box sx={{ 
        flex: 1, 
        p: isMobile ? 1 : 3,
        minWidth: 0,
>>>>>>> main
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        textAlign: isRTL ? 'right' : 'left',
<<<<<<< HEAD
        alignSelf: 'center'
      }}>
        <Box>
          <Typography variant="h4" gutterBottom sx={{ 
            fontWeight: 'bold',
            textAlign: isRTL ? 'right' : 'left'
          }}>
            {newsItem.title}
          </Typography>

          {/* Expandable Content - now using summary */}
=======
        alignSelf: 'center',
        // Mobile text scaling
        fontSize: isMobile ? '0.9rem' : '1rem',
      }}>
        <Box>
          <Typography 
            variant="h4" 
            gutterBottom 
            sx={{ 
              fontWeight: 'bold',
              textAlign: isRTL ? 'right' : 'left',
              fontSize: isMobile ? '1.2rem' : '2rem',
            }}
          >
            {newsItem.title}
          </Typography>

>>>>>>> main
          <Typography paragraph sx={{ 
            textAlign: isRTL ? 'right' : 'left',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: expanded ? 'unset' : 3,
            WebkitBoxOrient: 'vertical',
<<<<<<< HEAD
            overflowWrap: 'break-word'
          }}>
            {expanded ? newsItem.summary : newsItem.summary.substring(0, 150) + '...'}
          </Typography>
=======
            overflowWrap: 'break-word',
            lineHeight: isMobile ? 1.5 : 1.75,
          }}>
            {expanded ? fullContent : contentPreview}
          </Typography>
        </Box>

        {hasMoreContent && (
>>>>>>> main
          <Typography
            variant="body2"
            color="primary"
            onClick={() => setExpanded(!expanded)}
            sx={{ 
              cursor: 'pointer',
              display: 'block',
              textAlign: isRTL ? 'right' : 'left',
<<<<<<< HEAD
              mt: 1
            }}
          >
            {expanded ? (isRTL ? 'قراءة أقل' : 'Read LesS') : (isRTL ? 'قراءة المزيد' : 'Read More')}
          </Typography>
        </Box>

        {/* Sources Section */}
        <Box sx={{ flex: 1, p: 3, minWidth: 0, maxWidth: '35%' }}>
          <Typography variant="subtitle2" sx={{ color: 'text.secondary', mb: 1 }}>
            {isRTL ? 'المصادر:' : 'Sources:'}
          </Typography>
          {newsItem.articles.map((article, index) => (
            <Link
              key={index}
              href={article.article_url}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ display: 'block', color: 'primary.main', '&:hover': { textDecoration: 'underline' } }}
            >
              {article.source_name}
            </Link>
          ))}
=======
              mt: 1,
              fontSize: isMobile ? '0.8rem' : '0.9rem',
            }}
          >
            {expanded ? 
              (isRTL ? 'قراءة أقل' : 'Read Less') : 
              (isRTL ? 'قراءة المزيد' : 'Read More')}
          </Typography>
        )}

        <Box sx={{ mt: isMobile ? 1 : 3 }}>
          <Typography variant="subtitle2" sx={{ 
            color: 'text.secondary',
            textAlign: isRTL ? 'right' : 'left',
            mb: 1,
            fontSize: isMobile ? '0.8rem' : '0.9rem',
          }}>
            {isRTL ? 'المصادر:' : 'Sources:'}
          </Typography>
          
          <Box sx={{ 
            display: 'flex',
            flexWrap: 'wrap',
            gap: isMobile ? 1 : 2,
          }}>
            {visibleSources.map((source, index) => (
              <Link
                key={index}
                href={source.url}
                target="_blank"
                rel="noopener"
                sx={{ 
                  color: 'primary.main',
                  cursor: 'pointer',
                  '&:hover': { textDecoration: 'underline' },
                  fontSize: isMobile ? '0.8rem' : '0.9rem',
                }}
              >
                {source.name}
              </Link>
            ))}
            
            {hasMoreSources && (
              <Typography
                variant="body2"
                color="primary"
                onClick={() => setShowAllSources(!showAllSources)}
                sx={{ 
                  cursor: 'pointer',
                  '&:hover': { textDecoration: 'underline' },
                  fontSize: isMobile ? '0.8rem' : '0.9rem',
                }}
              >
                {showAllSources 
                  ? (isRTL ? 'عرض أقل' : 'Show Less') 
                  : (isRTL ? 'المزيد من المصادر' : 'More Sources')}
              </Typography>
            )}
          </Box>
>>>>>>> main
        </Box>
      </Box>
    </Card>
  );
<<<<<<< HEAD
};
=======
}
>>>>>>> main
