from flask import Blueprint, jsonify

bp = Blueprint('item', __name__, url_prefix='/items')

@bp.route('/', methods=['GET'])
def get_items():
    # Your code to retrieve items goes here
    return jsonify([])

@bp.route('/', methods=['POST'])
def create_item():
    # Your code to create an item goes here
    return jsonify({'message': 'Item created!'}), 201

@dp.route('/update', methods=['PUT'])
def update_item():

