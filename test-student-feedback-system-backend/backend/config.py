from pymongo import MongoClient   # type: ignore

client = MongoClient("mongodb://localhost:27017/")
db = client["feedback_system"]

users_collection = db["users"]
feedback_collection = db["feedback"]
