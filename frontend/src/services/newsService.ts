
import defaultImage from '../assets/image.png'; // Import fallback image

export const fetchNews = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/news/stories");
      if (!response.ok) {
        throw new Error("Failed to fetch news");
      }
      const data = await response.json();
      return data.stories.map((newsItem: any) => ({
        ...newsItem,
        imageUrl: newsItem.imageUrl || defaultImage, // Ensure imageUrl exists
      }));
    } catch (error) {
      console.error("Error fetching news:", error);
      return [];
    }
  };
  