from config import users_collection, feedback_collection

def find_user(username):
    return users_collection.find_one({"username": username})

def add_user(user):
    users_collection.insert_one(user)

def save_feedback(feedback_data):
    feedback_collection.insert_one(feedback_data)

def get_all_feedback():
    return list(feedback_collection.find({}, {"_id": 0}))
