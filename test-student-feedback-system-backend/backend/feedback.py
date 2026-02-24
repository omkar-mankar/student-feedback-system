from flask import Blueprint, request, jsonify
from models import save_feedback, get_all_feedback

feedback_bp = Blueprint("feedback", __name__)

@feedback_bp.route("/submit-feedback", methods=["POST"])
def submit_feedback():
    data = request.json
    save_feedback(data)
    return jsonify({"message": "Feedback submitted successfully"}), 200

@feedback_bp.route("/all-feedback", methods=["GET"])
def all_feedback():
    feedbacks = get_all_feedback()
    return jsonify(feedbacks), 200
