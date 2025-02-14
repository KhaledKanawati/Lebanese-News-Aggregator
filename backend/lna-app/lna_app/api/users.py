from fastapi import APIRouter, HTTPException
from uuid import UUID, uuid4

from ..schema.schema import Language, User, UserPreferences

router = APIRouter()

# Dummy data for users
dummy_users = [
    User(
        id=uuid4(),  # Example UUID
        email="user@example.com",
        preferences=UserPreferences(source_ids=[uuid4()], language=Language.ENGLISH)
    )
]

@router.get("/users/{user_id}", response_model=User)
async def get_user(user_id: UUID):
    for user in dummy_users:
        if user.id == user_id:
            return user
    raise HTTPException(status_code=404, detail="User not found")
