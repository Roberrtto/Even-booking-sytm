from flask_sqlalchemy import SQLAlchemy
from flask_login import UserMixin

db = SQLAlchemy()

class User(UserMixin, db.Model):
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    role = db.Column(db.String(20), nullable=False, default="user")  # 'admin' or 'user'
    registrations = db.relationship('Registration', back_populates='user', cascade="all, delete")

    def __repr__(self):
        return f"<User {self.username}>"


class Event(db.Model):
    __tablename__ = 'events'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    description = db.Column(db.Text, nullable=False)
    date = db.Column(db.String(50), nullable=False)  # Kept as string for simplicity
    category = db.Column(db.String(50), nullable=False)
    location = db.Column(db.String(200), nullable=False)

    registrations = db.relationship(
        'Registration',
        back_populates='event',
        cascade="all, delete"
    )

    def serialize(self):
        """Return event data in JSON-serializable format"""
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "date": self.date,
            "category": self.category,
            "location": self.location
        }


class Registration(db.Model):
    __tablename__ = 'registrations'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    event_id = db.Column(db.Integer, db.ForeignKey('events.id'), nullable=False)
    user = db.relationship('User', back_populates='registrations')
    event = db.relationship('Event', back_populates='registrations')

    def __repr__(self):
        return f"<Registration User:{self.user_id} Event:{self.event_id}>"
