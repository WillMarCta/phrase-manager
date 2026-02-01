from pydantic import BaseModel


class Token(BaseModel):
    """model for JWT token"""
    access_token: str
    token_type: str

class TokenData(BaseModel):
    """model for token data"""
    username: str | None = None