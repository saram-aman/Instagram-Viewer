from flask import Flask
from app.config import Config
from app.utils.db import Database

app = Flask(__name__)
app.config.from_object(Config)
db = Database()

# Import routes
from app.routes import user_routes, item_routes

# Register blueprints
app.register_blueprint(user_routes.bp)
app.register_blueprint(item_routes.bp)

if __name__ == '__main__':
    app.run(debug=True)
