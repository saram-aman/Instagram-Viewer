import pytest
from app.main import create_app
from app.utils.db import db

@pytest.fixture
def app():
    app = create_app()
    app.config.update({
        "TESTING": True,
    })

    with app.app_context():
        db.create_all()
        yield app
        db.drop_all()

@pytest.fixture
def client(app):
    return app.test_client()

def test_get_users(client):
    response = client.get('/users/')
    assert response.status_code == 200
    assert response.get_json() == []
