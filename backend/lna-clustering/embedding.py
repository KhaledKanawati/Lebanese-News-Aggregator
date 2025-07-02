from cohere import Client, EmbedByTypeResponseEmbeddings
from typing import Protocol
from lna_db.models.news import Article
from typing import List
from lna_db.db.db import initialize
from pandas import DataFrame, Series

import time

import os
import dotenv
dotenv.load_dotenv()

client = Client(client_name= "Ibrahim Khaled", api_key= os.environ.get('COHERE_API'), )

async def populate_articles_embeddings(articles: list[Article])-> None:
    """
    Takes as input the list of articles(in our case in the last 3 days) and transforms them into vectors using cohere
    """

    timer: int = len(articles) // 90 #since we are limited to 100 requests per minute

    for i in range(0, len(articles), 90):
        batch = articles[i:i + 90]
        texts = [article.title + article.content for article in batch]
        response = client.v2.embed(
            texts=texts,
            model="embed-v4.0",
            input_type="clustering",
            embedding_types=["float"]
        )

        time.sleep(60)

        embedding: EmbedByTypeResponseEmbeddings = response.embeddings
        vectors: List[List[float]] = embedding.float_ if embedding.float_ else []
        if not vectors:
            raise ValueError("problem with embeddings")
        for i, article in enumerate(batch):
            article.vector = vectors[i]
            await article.save()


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
