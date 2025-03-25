import defaultImage from '../assets/image.png';
import { News } from '../components/News';
const DOMAIN = import.meta.env.VITE_DOMAIN;


interface Source {
  name: string;
  url: string;
}

interface Article {
  id: string;
  source_name: string;
  source_url: string;
}

interface Story {
  title: string;
  summary: string;
  language: 'ar' | 'en';
  imageUrl?: string;
  publish_date: string;
  articles: Article[];
}

interface FetchNewsParams {
  startTime: string;
  offset: number;
  pageSize: number;
}

export const fetchNews = async ({
  startTime,
  offset,
  pageSize,
}: FetchNewsParams): Promise<News[]> => {
  try {
    const url = `${DOMAIN}/api/news/stories?start_time=${startTime}&offset=${offset}&page_size=${pageSize}`;
    console.log("Requesting stories from:", url);

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch news");
    }

    const data = await response.json();

    return data.stories.map((story: Story) => {
      const sources: Source[] = Array.isArray(story.articles)
        ? story.articles.map((article) => ({
            name: article.source_name,
            url: article.source_url
          }))
        : [];

      const uniqueSources: Source[] = Array.from(
        new Map(sources.map((s) => [s.name, s])).values()
      );

      return new News(
        story.title,
        story.summary || "No summary available",
        story.language,
        story.imageUrl || defaultImage,
        uniqueSources,
        new Date(story.publish_date)
      );
    });
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
};
