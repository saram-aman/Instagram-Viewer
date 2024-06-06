from flask import Flask
from app.config import Config
from app.utils.db import db

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    db.init_app(app)

    with app.app_context():
        # Import routes here to avoid circular imports
        from app.routes import user_routes, item_routes
        app.register_blueprint(user_routes.bp)
        app.register_blueprint(item_routes.bp)

        db.create_all()

    return app
