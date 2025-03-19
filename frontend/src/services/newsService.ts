
import defaultImage from '../assets/image.png'; // Import fallback image

export const fetchNews = async () => {
    try {
      const response = await fetch("https://www.lna-news.com/api/news/stories");
      if (!response.ok) {
        throw new Error("Failed to fetch news");
      }
      const data = await response.json();
      return data.stories.map((newsItem: any) => ({
        ...newsItem,
        imageUrl: newsItem.imageUrl || defaultImage,
        content: newsItem.summary, // Use summary as content if content is not provided
        details: "Details not available", // Placeholder
        sources: [], // Empty array or placeholder sources
        date: new Date(newsItem.publish_date) // Convert publish_date to Date object
    }));
    } catch (error) {
      console.error("Error fetching news:", error);
      return [];
    }
  };
  