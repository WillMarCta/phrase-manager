from fastapi import APIRouter, Depends, HTTPException, status
from pwdlib import PasswordHash
from backend.schemas.userout import UserOut, UpdateUser
from backend.security.oauth import get_current_user
from backend.services.users import search_user_public, update_user, delete_user, search_user, create_user
from backend.schemas.userout import UserCreate
from backend.models.users import UserDB


router = APIRouter(prefix="/users", tags=["Users"])

password_hash = PasswordHash.recommended()

@router.get("/me", response_model=UserOut) 
async def get_me(current: UserOut = Depends(get_current_user)):
    """Return current authenticated user.""" 
    return current

@router.post("/", response_model=UserOut, status_code=201)
async def register_user(body: UserCreate):
    """Register a n ew user."""
    existing = await search_user(body.username)
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already exists"
        ) 

    # hashing password
    hashed = password_hash.hash(body.password)

    #creating UserDB model
    user_db = UserDB(
        username=body.username,
        email=body.email,
        full_name=body.full_name,
        hashed_password=hashed,
        role="user"  # default role
    )

    #saving user to database
    new_user = await create_user(user_db)

    return new_user

@router.put("/{username}", response_model=UserOut) 
async def update_user_route( 
    username: str, 
    body: UpdateUser, 
    current: UserOut = Depends(get_current_user)
    ):
    """ update user info, only the owner or admin can update"""
    if current.username != username and current.role != "admin":
        raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You do not have permission to modify this user"
            )
    update_data = body.model_dump(exclude_unset=True)

    # Only admin can change roles
    if "role" in update_data and current.role != "admin":
        raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Only admin can change user roles"
            )
        # Hash password if present
    if "password" in update_data:
        update_data["hashed_password"] = password_hash.hash(update_data["password"])
        del update_data["password"]

    modified = await update_user(username, update_data)

    if not modified:
        raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found or no changes applied"
                )     
    updated = await search_user_public(username) 
    return updated


@router.delete("/{username}") 
async def delete_user_route(username: str, current: UserOut = Depends(get_current_user)):
    """ delete user, only the owner or admin can delete"""
    if current.username != username and current.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to delete this user"
        )
    
    deleted = await delete_user(username)

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )     
    return {"detail": "User deleted successfully"}

