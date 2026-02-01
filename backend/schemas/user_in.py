from pydantic import BaseModel, EmailStr
from typing import Literal


class User(BaseModel):
    """model for users without password"""
    username: str
    full_name: str
    email: EmailStr
    disabled: bool | None = False
    role: Literal["user", "admin"] = "user"