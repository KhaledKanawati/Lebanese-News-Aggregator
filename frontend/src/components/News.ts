export class News {
  constructor(
<<<<<<< HEAD
    public id: string,
    public title: string,
    public summary: string,
    public publish_date: string,
    public articles: Array<{
      article_title: string;
      article_url: string;
      article_content: string;
      source_name: string;
      source_url: string;
    }>
  ) {}
}
=======
    public title: string,
    public content: string,
    public imageUrl: string | { default: string }, 
    public details: string,
    public sources: Array<{ name: string; url: string }>,
    public date: Date
  ) {}
}
>>>>>>> main
