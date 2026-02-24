from flask import Flask, jsonify, request
from pymongo import MongoClient # type: ignore
 
app = Flask(__name__)
 
# Connect to MongoDB
client = MongoClient("mongodb://localhost:27017/")  # Local DB connection
db = client["test_db"]  # Database name
users_collection = db["users"]  # Collection (table)
 
@app.route("/")
def home():
    return jsonify({"message": "Flask + MongoDB is working!"})
 
@app.route("/add_user", methods=["POST"])
def add_user():
    data = request.json
    users_collection.insert_one(data)
    return jsonify({"message": "User added successfully!"})
 
@app.route("/users", methods=["GET"])
def get_users():
    users = list(users_collection.find({}, {"_id": 0}))
    return jsonify(users)
 
if __name__ == "__main__":
    app.run(debug=True)