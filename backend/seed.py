from app import app, db
from models import User, Event
from werkzeug.security import generate_password_hash

with app.app_context():
    # Drop and recreate tables for a fresh start (optional, comment out if not needed)
    # db.drop_all()
    db.create_all()

    # ---------- USERS ----------
    if not User.query.filter_by(email="admin@example.com").first():
        admin = User(
            username="admin",
            email="admin@example.com",
            password=generate_password_hash("admin123", method="pbkdf2:sha256"),
            role="admin"
        )
        db.session.add(admin)

    if not User.query.filter_by(email="user@example.com").first():
        user = User(
            username="user",
            email="user@example.com",
            password=generate_password_hash("user123", method="pbkdf2:sha256"),
            role="user"
        )
        db.session.add(user)

    # ---------- EVENTS ----------
    sample_events = [
        {
            "name": "Tech Conference 2025",
            "description": "A conference about the latest in technology.",
            "date": "2025-09-15",
            "category": "Technology",
            "location": "New York"
        },
        {
            "name": "Music Festival",
            "description": "Live music from top artists around the world.",
            "date": "2025-10-10",
            "category": "Entertainment",
            "location": "Los Angeles"
        },
        {
            "name": "Art Exhibition",
            "description": "Showcasing modern art from emerging artists.",
            "date": "2025-08-25",
            "category": "Art",
            "location": "Chicago"
        }
    ]

    for ev in sample_events:
        if not Event.query.filter_by(name=ev["name"]).first():
            event = Event(
                name=ev["name"],
                description=ev["description"],
                date=ev["date"],
                category=ev["category"],
                location=ev["location"]
            )
            db.session.add(event)

    db.session.commit()
    print("✅ Database seeded successfully!")
