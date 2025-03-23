import defaultImage from '../assets/image.png';
import { News } from '../components/News'; // Update path as needed

export const fetchNews = async (): Promise<News[]> => {
  try {
    const response = await fetch("https://www.lna-news.com/api/news/stories");
    if (!response.ok) {
      throw new Error("Failed to fetch news");
    }

    const data = await response.json();

    // Convert each raw story into an instance of the News class
    return data.stories.map(
      (story: any) =>
        new News(
          story.title,
          story.summary || "No summary available",
          story.language,    
          story.imageUrl || defaultImage,                  // imageUrl fallback
          [],                                              // sources placeholder
          new Date(story.publish_date)                     // Date conversion
        )
    );
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
};
