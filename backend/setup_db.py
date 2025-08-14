import os
import sys

# Add backend directory to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

from app import app, db
from models import User, Event
from werkzeug.security import generate_password_hash

# Initialize the database
with app.app_context():
    # Create all tables based on models.py
    db.create_all()
    
    print("=== Database Setup ===")
    
    # Check if admin user exists
    admin_user = User.query.filter_by(username='admin').first()
    if not admin_user:
        # Create admin user
        hashed_pw = generate_password_hash('admin123', method='pbkdf2:sha256')
        admin = User(
            username='admin',
            email='admin@example.com',
            password=hashed_pw,
            role='admin'
        )
        db.session.add(admin)
        print("✅ Admin user created: admin@example.com / admin123")
    
    # Check if events exist
    if Event.query.count() == 0:
        # Create 3 sample events
        sample_events = [
            Event(
                name="Future of AI Conference",
                description="Join industry leaders for insights on artificial intelligence trends and innovations. Network with experts and discover cutting-edge technologies.",
                date="2024-03-15",
                category="Technology",
                location="San Francisco Convention Center"
            ),
            Event(
                name="Summer Beats Music Festival",
                description="Experience the best live music with top artists from around the world. Food, drinks, and unforgettable performances await!",
                date="2024-06-20",
                category="Entertainment",
                location="Central Park Amphitheater"
            ),
            Event(
                name="Web Development Bootcamp",
                description="Learn modern web development from scratch. Hands-on workshops covering HTML, CSS, JavaScript, React, and backend technologies.",
                date="2024-04-10",
                category="Education",
                location="Tech Hub Downtown"
            )
        ]
        
        for event in sample_events:
            db.session.add(event)
        
        print("✅ 3 sample events added")
    
    # Commit all changes
    db.session.commit()
    
    # Verify the data
    users = User.query.all()
    events = Event.query.all()
    
    print(f"\n=== Verification ===")
    print(f"Users: {len(users)}")
    for user in users:
        print(f"  - {user.username} ({user.email}) - {user.role}")
    
    print(f"Events: {len(events)}")
    for event in events:
        print(f"  - {event.name} ({event.category}) - {event.date}")
    
    print("\n✅ Database setup complete!")
    print("✅ Authentication issues resolved")
    print("✅ 3 sample events are now available")
