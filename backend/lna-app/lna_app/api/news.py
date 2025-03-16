from fastapi import APIRouter

from lna_app.schema.schema import AggregatedStoryListResponse
from lna_app.services.news_service import get_stories_paginated

from lna_db.db.mock_db import init_mock_db

router = APIRouter()

@router.get("/stories", response_model=AggregatedStoryListResponse)
async def get_stories() -> AggregatedStoryListResponse:
    """Fetch and return all stories from the mock DB."""
    await init_mock_db()

    # Fetch stories
    stories = await get_stories_paginated()

    return AggregatedStoryListResponse(stories=stories)
