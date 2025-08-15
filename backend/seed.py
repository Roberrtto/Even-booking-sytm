from app import app, db, Event, User
from werkzeug.security import generate_password_hash

with app.app_context():
    db.create_all()

    # Users
    if not User.query.filter_by(email="admin@example.com").first():
        db.session.add(User(
            username="admin",
            email="admin@example.com",
            password=generate_password_hash("admin123"),
            role="admin"
        ))

    if not User.query.filter_by(email="user@example.com").first():
        db.session.add(User(
            username="user",
            email="user@example.com",
            password=generate_password_hash("user123"),
            role="user"
        ))

    # Events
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
            db.session.add(Event(**ev))

    db.session.commit()
    print("✅ Database seeded successfully!")
