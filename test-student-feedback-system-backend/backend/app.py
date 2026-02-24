from flask import Flask
from flask_cors import CORS
from auth import auth_bp
from feedback import feedback_bp

app = Flask(__name__)
CORS(app)  # Allow frontend requests

# Register blueprints
app.register_blueprint(auth_bp, url_prefix="/api")
app.register_blueprint(feedback_bp, url_prefix="/api")

if __name__ == "__main__":
    app.run(debug=True)
