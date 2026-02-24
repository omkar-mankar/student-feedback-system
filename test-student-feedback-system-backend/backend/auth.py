from flask import Blueprint, request, jsonify 
from models import find_user, add_user
from werkzeug.security import generate_password_hash, check_password_hash

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.json
    user = find_user(data["username"])
    if user:
        return jsonify({"message": "User already exists"}), 400

    hashed_password = generate_password_hash(data["password"])
    add_user({
        "username": data["username"],
        "password": hashed_password,
        "role": data["role"]
    })
    return jsonify({"message": "Signup successful"}), 201

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json
    user = find_user(data["username"])
    if user and check_password_hash(user["password"], data["password"]):
        return jsonify({"message": "Login successful", "role": user["role"]}), 200
    return jsonify({"message": "Invalid credentials"}), 401
