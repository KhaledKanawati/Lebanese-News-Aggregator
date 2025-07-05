from sentence_transformers import SentenceTransformer
from lna_db.models.news import Article
from lna_db.db.db import initialize
import logging
from pandas import DataFrame

import asyncio
import dotenv
dotenv.load_dotenv()


async def populate_articles_embeddings(articles: list[Article])-> None:
    """
    Takes as input the list of articles(in our case in the last 3 days) and transforms them into vectors using cohere
    """
    model = SentenceTransformer('paraphrase-multilingual-MiniLM-L12-v2')

    batch = articles
    texts = [article.title + article.content for article in batch]
    embeddings = model.encode(texts)
    for i, article in enumerate(batch):
        article.embedding = embeddings[i].tolist()
    print("begin gather")
    try:
        await asyncio.gather(
            *[article.save() for article in batch]
        )
    except Exception as e:
        logging.error(f"Error saving articles: {e} \n check connection to db")


def df_to_article_list(df: DataFrame) -> list[Article]:

    article_list: list[Article] = [
        Article(
            id= row["_id"],
            uuid= row["uuid"],
            source_id= row["source_id"],
            url = row["url"],
            publish_date= row["publish_date"],
            title= row["title"],
            content= row["content"],
        )
        for _,row in df.iterrows()
    ]
    return article_list
