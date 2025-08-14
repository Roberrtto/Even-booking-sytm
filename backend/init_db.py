import sqlite3
import os
from werkzeug.security import generate_password_hash

# Change to backend directory
os.chdir('backend')

# Connect to the database
conn = sqlite3.connect('instance/events.db')
cursor = conn.cursor()

print("=== Database Initialization ===")

# Check existing schema
cursor.execute("SELECT sql FROM sqlite_master WHERE type='table' AND name='user'")
user_table = cursor.fetchone()
if user_table:
    print("User table exists:", user_table[0])

cursor.execute("SELECT sql FROM sqlite_master WHERE type='table' AND name='event'")
event_table = cursor.fetchone()
if event_table:
    print("Event table exists:", event_table[0])

# Insert test admin user
hashed_pw = generate_password_hash('admin123', method='pbkdf2:sha256')
cursor.execute('''
INSERT OR IGNORE INTO user (username, email, password, role) 
VALUES (?, ?, ?, ?)
''', ('admin', 'admin@example.com', hashed_pw, 'admin'))

# Insert 3 sample events
sample_events = [
    ("Future of AI Conference", "Join industry leaders for insights on artificial intelligence trends and innovations. Network with experts and discover cutting-edge technologies.", "2024-03-15", "Technology", "San Francisco Convention Center"),
    ("Summer Beats Music Festival", "Experience the best live music with top artists from around the world. Food, drinks, and unforgettable performances await!", "2024-06-20", "Entertainment", "Central Park Amphitheater"),
    ("Web Development Bootcamp", "Learn modern web development from scratch. Hands-on workshops covering HTML, CSS, JavaScript, React, and backend technologies.", "2024-04-10", "Education", "Tech Hub Downtown")
]

for event in sample_events:
    cursor.execute('''
    INSERT OR IGNORE INTO event (name, description, date, category, location)
    VALUES (?, ?, ?, ?, ?)
    ''', event)

conn.commit()
conn.close()

print("✅ Database initialized successfully!")
print("✅ Test admin user created: admin@example.com / admin123")
print("✅ 3 sample events added")
