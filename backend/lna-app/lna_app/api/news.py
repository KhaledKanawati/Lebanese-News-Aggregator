from fastapi import APIRouter, Query
from datetime import datetime, timezone
from typing import Optional

from lna_app.services.news_service import get_stories_enriched

router = APIRouter()

@router.get("/stories")
async def get_stories(
    start_time: Optional[datetime] = Query(default_factory=lambda: datetime.now(timezone.utc)),
    offset: int = 0,
    page_size: int = 10,
):
    """
    Fetch stories enriched with article source names and URLs.
    Filters stories published after start_time,
    skips the first `offset`, and returns up to `page_size` stories.
    """
    return await get_stories_enriched(start_time, offset, page_size)