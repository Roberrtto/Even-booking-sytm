from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_login import LoginManager, login_user, login_required, logout_user, current_user
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from models import db, User, Event, Registration

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///events.db'
app.config['SECRET_KEY'] = 'yoursecretkey'

CORS(app, supports_credentials=True, origins=["http://localhost:3000"])

db.init_app(app)
migrate = Migrate(app, db)

login_manager = LoginManager()
login_manager.init_app(app)

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

# -------------------- AUTH ROUTES --------------------

@app.route('/signup', methods=['POST'])
def signup():
    data = request.json
    required_fields = ['username', 'email', 'password', 'role']
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing field: {field}"}), 400

    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email already registered'}), 409
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'error': 'Username already taken'}), 409

    hashed_pw = generate_password_hash(data['password'], method='pbkdf2:sha256')
    user = User(
        username=data['username'],
        email=data['email'],
        password=hashed_pw,
        role=data['role']
    )
    db.session.add(user)
    db.session.commit()

    return jsonify({'message': 'User created successfully'}), 201


@app.route('/login', methods=['POST'])
def login():
    data = request.json
    required_fields = ['email', 'password']
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing field: {field}"}), 400

    user = User.query.filter_by(email=data['email']).first()
    if not user or not check_password_hash(user.password, data['password']):
        return jsonify({'error': 'Invalid credentials'}), 401

    login_user(user)
    return jsonify({
        'message': 'Login successful',
        'role': user.role,
        'username': user.username
    })


@app.route('/logout', methods=['POST'])
@login_required
def logout():
    logout_user()
    return jsonify({'message': 'Logged out successfully'})


@app.route('/api/check-auth', methods=['GET'])
def check_auth():
    if current_user.is_authenticated:
        return jsonify({
            'isLoggedIn': True,
            'role': current_user.role,
            'username': current_user.username
        })
    return jsonify({
        'isLoggedIn': False,
        'role': None,
        'username': None
    })

# -------------------- EVENTS ROUTES --------------------

@app.route('/events', methods=['GET'])
def get_events():
    try:
        events = Event.query.all()
        if not events:
            return jsonify({"message": "No events found"}), 200
        return jsonify([event.serialize() for event in events]), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/events', methods=['POST'])
@login_required
def create_event():
    if current_user.role != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403

    data = request.json
    required_fields = ['name', 'description', 'date', 'category', 'location']
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing field: {field}"}), 400

    event = Event(
        name=data['name'],
        description=data['description'],
        date=data['date'],
        category=data['category'],
        location=data['location']
    )
    db.session.add(event)
    db.session.commit()

    return jsonify({'message': 'Event created successfully'}), 201


@app.route('/events/<int:event_id>', methods=['PUT'])
@login_required
def update_event(event_id):
    if current_user.role != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403

    data = request.json
    event = Event.query.get_or_404(event_id)

    for field in ['name', 'description', 'date', 'category', 'location']:
        if field in data:
            setattr(event, field, data[field])

    db.session.commit()
    return jsonify({'message': 'Event updated successfully'})


@app.route('/events/<int:event_id>', methods=['DELETE'])
@login_required
def delete_event(event_id):
    if current_user.role != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403

    event = Event.query.get_or_404(event_id)
    db.session.delete(event)
    db.session.commit()

    return jsonify({'message': 'Event deleted successfully'})

# -------------------- REGISTRATION ROUTES --------------------

@app.route('/events/<int:event_id>/register', methods=['POST'])
@login_required
def register_event(event_id):
    if Registration.query.filter_by(user_id=current_user.id, event_id=event_id).first():
        return jsonify({'error': 'Already registered'}), 400

    registration = Registration(user_id=current_user.id, event_id=event_id)
    db.session.add(registration)
    db.session.commit()

    return jsonify({'message': 'Registered successfully'})


@app.route('/events/<int:event_id>/unregister', methods=['POST'])
@login_required
def unregister_event(event_id):
    registration = Registration.query.filter_by(user_id=current_user.id, event_id=event_id).first()
    if not registration:
        return jsonify({'error': 'Not registered'}), 400

    db.session.delete(registration)
    db.session.commit()

    return jsonify({'message': 'Unregistered successfully'})


@app.route('/events/<int:event_id>/attendees', methods=['GET'])
@login_required
def get_attendees(event_id):
    if current_user.role != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403

    registrations = Registration.query.filter_by(event_id=event_id).all()
    attendees = [User.query.get(r.user_id).username for r in registrations]

    return jsonify(attendees)

if __name__ == '__main__':
    app.run(debug=True)

