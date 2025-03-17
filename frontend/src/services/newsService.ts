export const fetchNews = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/news/stories");
      if (!response.ok) {
        throw new Error("Failed to fetch news");
      }
      const data = await response.json();
      return data.stories; // Assuming "stories" is the key holding news items
    } catch (error) {
      console.error("Error fetching news:", error);
      return [];
    }
  };
  