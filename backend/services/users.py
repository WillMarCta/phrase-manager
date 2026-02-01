from backend.models.users import UserDB
from backend.schemas.userout import UserOut
from backend.mongodb.client import users_collection

async def search_user(username: str):
    """Searching user by username."""
    collection = await users_collection()
    user_doc = await collection.find_one({"username": username})
    if not user_doc:
        return None
    user_doc["id"] = str(user_doc["_id"])
    del user_doc["_id"]
    user = UserDB(**user_doc)
    return user


async def search_user_public(username: str) -> UserOut | None:
    """Searching user by username for public view."""
    collection = await users_collection()
    user_doc = await collection.find_one({"username": username})
    if not user_doc:
        return None
    user_doc["id"] = str(user_doc["_id"])
    del user_doc["_id"]
    user_doc.pop("hashed_password", None)
    user = UserOut(**user_doc)
    return user

async def create_user(user: UserDB):
    """creating a new user."""
    collection = await users_collection()
    user_dict = user.model_dump()
    result = await collection.insert_one(user_dict)
    return UserOut(
        id=str(result.inserted_id),
        username=user.username,
        email=user.email,
        full_name=user.full_name,
    )


async def update_user(username: str, data: dict) -> bool:
    """updating an existing user."""
    collection = await users_collection()
    data = {k: v for k, v in data.items() if v is not None}
    
    result = await collection.update_one(
        {"username" : username},
        {"$set": data}
    )
    return result.modified_count > 0

async def delete_user(username: str) -> bool:
    """deleting a user by username."""
    collection = await users_collection()
    result = await collection.delete_one({"username": username})
    return result.deleted_count > 0
    

