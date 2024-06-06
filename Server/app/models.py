from app.utils.db import Database

db = Database()

# SQL CREATE TABLE statements
CREATE_TABLE_USERS = """
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL
)
"""

CREATE_TABLE_ITEMS = """
CREATE TABLE IF NOT EXISTS items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    owner_id INTEGER REFERENCES users(id)
)
"""

# Execute the CREATE TABLE statements
db.execute_query(CREATE_TABLE_USERS)
db.execute_query(CREATE_TABLE_ITEMS)

# Define the User and Item classes
class User:
    @staticmethod
    def create(username, email):
        query = "INSERT INTO users (username, email) VALUES (%s, %s)"
        db.execute_query(query, (username, email))

    @staticmethod
    def get_all():
        query = "SELECT * FROM users"
        return db.fetch_query(query)

class Item:
    @staticmethod
    def create(name, owner_id):
        query = "INSERT INTO items (name, owner_id) VALUES (%s, %s)"
        db.execute_query(query, (name, owner_id))

    @staticmethod
    def get_all():
        query = "SELECT * FROM items"
        return db.fetch_query(query)
