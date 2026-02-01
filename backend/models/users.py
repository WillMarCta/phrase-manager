from backend.schemas.user_in import User


class UserDB(User):
    """model for users with password"""
    hashed_password: str
