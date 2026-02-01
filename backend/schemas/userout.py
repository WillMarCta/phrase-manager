from typing import Literal, Annotated
from pydantic import BaseModel, EmailStr, constr
from backend.models.users import User


class UpdateUser(BaseModel):
    """model for updating user information"""
    full_name: str | None
    email: EmailStr | None
    disabled: bool | None
    password: Annotated[int | str, constr(min_length=8, max_length=72)] | None
    role: Literal["user", "admin"] | None

class UserOut(User):
    """model for user output without password"""
    id: str

class UserCreate(BaseModel):
    """model for creating a new user"""
    username: str
    email: EmailStr
    password: Annotated[str, constr(min_length=8)]
    full_name: str
