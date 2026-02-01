from bson import ObjectId
from backend.mongodb.client import get_phrases_collection
from backend.schemas.phrases import PhraseCreate, PhraseOut
from backend.models.phrasedb import PhraseDB

async def get_phrase(phrase_id: str, username: str):
    """Function to get a phrase by its ID from the database"""
    collection = await get_phrases_collection()
    phrase_data = await collection.find_one({"_id": ObjectId(phrase_id), "owner": username})
    if phrase_data:
        return PhraseOut(id=str(phrase_data["_id"]), **phrase_data)
    return None 

async def create_phrase(phrase: PhraseCreate, username: str):
    """Function to create a new phrase in the database"""
    collection = await get_phrases_collection() 
    phrase_dict = phrase.model_dump(exclude={"id"})
    phrase_dict["owner"]=username
    result = await collection.insert_one(phrase_dict)
    return PhraseOut(id=str(result.inserted_id), **phrase_dict)

async def list_phrases(username: str):
    """Function to list all phrases from the database"""
    collection = await get_phrases_collection()
    phrases_cursor = collection.find({"owner": username})
    phrases = []
    async for phrase in phrases_cursor:
        phrases.append(PhraseOut(id=str(phrase["_id"]), **phrase))
    return phrases

async def update_phrase(phrase_id: str, phrase: PhraseDB, username: str):
    """Function to update an existing phrase in the database"""
    collection = await get_phrases_collection()
    phrase_dict = phrase.model_dump(exclude={"id"})
    result = await collection.update_one(
        {"_id": ObjectId(phrase_id), "owner": username},
        {"$set": phrase_dict}
    )
    return result.modified_count > 0

async def delete_phrase(phrase_id: str, username: str):
    """Function to delete a phrase from the database"""
    collection = await get_phrases_collection()
    result = await collection.delete_one({"_id": ObjectId(phrase_id), "owner": username})
    return result.deleted_count > 0