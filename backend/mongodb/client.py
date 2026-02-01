"""Module to manage the MongoDB database connection."""
import asyncio
from pymongo import AsyncMongoClient
from pymongo.server_api import ServerApi


async def get_client():
    """ function to get mongofb client"""
    uri = "mongodb+srv://wmarquez:25859068Ww..@willmar.ro1lrnr.mongodb.net/?appName=willmar"
    client = AsyncMongoClient(uri, server_api=ServerApi('1'))
    return client

async def get_database():
    """getting the main database"""
    client = await get_client()
    return client["English4_futuredb"]

async def users_collection():
    """function to get the users collection"""
    db = await get_database()
    return db.get_collection("users")

async def get_phrases_collection():
    """function to get the phrases collection"""
    db = await get_database()
    return db.get_collection("phrases")

async def test_connection():
    """function to test the connection to the server"""
    client = await get_client()
    try:
        await client.admin.command("ping")
        print("✅ Connected to MongoDB Atlas")
    except Exception as e:
        print("❌ Error:", e)


if __name__ == "__main__":
    asyncio.run(test_connection())