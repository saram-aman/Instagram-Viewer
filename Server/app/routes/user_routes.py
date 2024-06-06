from flask import Blueprint, request, jsonify
from app.models import User
from app.utils.db import Database

bp = Blueprint('user', __name__, url_prefix='/users')

# Create a global instance of the Database class
db = Database()

@bp.route('/', methods=['GET'])
def get_users():
    # Fetch users from the database
    users = db.fetch_query("SELECT * FROM users")
    print(users)
    return jsonify(users)

@bp.route('/', methods=['POST'])
def create_user():
    data = request.get_json()
    # Extract username and email from the request data
    username = data.get('username')
    email = data.get('email')
    check_user = db.fetch_query("SELECT * FROM Users WHERE email = %s OR username = %s", (email, username))
    if check_user:
        return "User already exits"

    if not username or not email:
        return jsonify({'error': 'Username and email are required'}), 400
    # Insert new user into the database
    db.execute_query("INSERT INTO users (username, email) VALUES (%s, %s)", (username, email))
    return jsonify({'message': 'User created!'}), 201
