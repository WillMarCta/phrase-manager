from pydantic import BaseModel

class PhraseBase(BaseModel):
    """base model for phrases"""
    english: str
    spanish: str
    context: str


class PhraseCreate(PhraseBase):
    """model for creating phrases"""

class PhraseOut(PhraseBase):
    """model for outputting phrases"""
    id: str

    