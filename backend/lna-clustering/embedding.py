from cohere import Client, EmbedByTypeResponseEmbeddings
from lna_db.models.news import Article
from typing import List
from lna_db.db.db import initialize

import time

import os
import dotenv
dotenv.load_dotenv()

client = Client(client_name= "Ibrahim Khaled", api_key= os.environ.get('COHERE_API'), )

async def vector_article(articles: list[Article])-> None:
    """
    Takes as input the list of articles(in our case in the last 3 days) and transforms them into vectors using cohere
    """

    #Connecting to DB:
    username = os.environ.get("username_of_db")
    password = os.environ.get("password_of_db")
    part2 = os.environ.get("mongo_uri_part2")

    db = initialize(username=username, password=password, mongo_uri_part2=part2) if username and password and part2 else None
    if not db:
        raise ValueError("Database connection parameters are not set correctly.")

    timer: int = len(articles) // 90 #since we are limited to 100 requests per minute

    for i in range(0, len(articles), timer):
        batch = articles[i:i + timer]
        texts = [article.content for article in batch]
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
