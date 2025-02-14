from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware
\
from .api.news import router as news_router
from .api.users import router as users_router


app = FastAPI(title="LNA App", description="this is the LNA App")


# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Specify the frontend host here
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

@app.get("/")
async def root():
    return {
        "message": "Nothing to see here! Click here to join the party -> http://localhost:8000/hello-world 🎉",
        "docs": "Check out the API docs at http://localhost:8000/docs"
    }

@app.get("/hello-world")
async def hello_world():
    return {"message": "Hello World"}

#api for the news
app.include_router(news_router)

#api for the user info 
app.include_router(users_router)