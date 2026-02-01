from typing import Annotated
from fastapi import Depends, HTTPException, status 
from fastapi.security import OAuth2PasswordBearer
from backend.schemas.userout import UserOut
from backend.security.jwt_handler import decode_access_token
from backend.mongodb.client import users_collection


oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

async def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]) -> UserOut:
    """Extracts and validates the JWT, then returms the user from db"""
    payload = decode_access_token(token)
    username = payload.get("sub")
    if username is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    collection = await users_collection()
    user = await collection.find_one({"username": username})

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="user not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return UserOut(
        id=str(user["_id"]),
        username=user["username"],
        full_name=user["full_name"],
        email=user["email"],
        disabled=user.get("disabled", False),
        role=user.get("role", "user")
    )

