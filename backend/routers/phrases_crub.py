from fastapi import APIRouter, HTTPException, Depends
from backend.schemas.phrases import PhraseCreate, PhraseOut
from backend.schemas.userout import UserOut
from backend.models.phrasedb import PhraseDB
from backend.security.oauth import get_current_user
from backend.services.phrases import ( 
    create_phrase, list_phrases, 
    get_phrase, update_phrase, delete_phrase
)

router = APIRouter(prefix="/phrases", tags=["phrases"])

@router.post("/", response_model=PhraseOut, status_code=201)
async def create_new_phrase(body: PhraseCreate, current_user: UserOut= Depends(get_current_user)):
    """Create a new phrase"""
    return await create_phrase(body, current_user.username)

@router.get("/", response_model=list[PhraseOut]) 
async def list_phrases_route(current_user: UserOut = Depends(get_current_user)):
    """List all phrases"""
    return await list_phrases(current_user.username)

@router.get("/{phrase_id}", response_model=PhraseOut) 
async def get_phrase_route(phrase_id: str, current_user: UserOut = Depends(get_current_user)):
    """Get a phrase by its ID (ensuring ownership)"""
    phrase = await get_phrase(phrase_id, current_user.username) 
    if not phrase:
        raise HTTPException(status_code=404, detail="Phrase not found")
    return phrase

@router.put("/{phrase_id}", response_model=PhraseOut)
async def update_phrase_route(phrase_id: str, body: PhraseCreate, current_user: UserOut = Depends(get_current_user)):
    """Update an existing phrase only if it belongs to the current user"""
    updated = await update_phrase(phrase_id, PhraseDB(**body.model_dump()), current_user.username) 
    if not updated: 
        raise HTTPException(status_code=404, detail="Phrase not found")
    return await get_phrase(phrase_id, current_user.username)

@router.delete("/{phrase_id}") 
async def delete_phrase_route(phrase_id: str, body: PhraseCreate, current_user: UserOut = Depends(get_current_user)):
    """Delete a phrase by its ID only if it belongs to the current user"""
    deleted = await delete_phrase(phrase_id, current_user.username) 
    if not deleted: 
        raise HTTPException(status_code=404, detail="Phrase not found")
    return {"detail": "Phrase deleted"}