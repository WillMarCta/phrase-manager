from typing import Union
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.routers.users import router as users
from backend.routers.user_oauth import router as user_oauth
from backend.routers.phrases_crub import router as phrases


app = FastAPI(
    title="English4Future API",
    description="Phrase Manager API with Authentication",
    version="1.0.0",
    contact={
        "name": "Wilson",
        "email": "wmjosemarquez@gmail.com",
        "url": "https://github.com/tu_usuario"
    }
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users, tags=["Users"])
app.include_router(user_oauth, tags=["OAuth"])
app.include_router(phrases, tags=["Phrases"])


@app.get("/")
async def root():
    return {"message": "Hello World"}

@app.get("/items/{item_id}")
async def read_item(item_id: int, q: Union[str, None] = None):
    return {"item_id": item_id, "q": q}