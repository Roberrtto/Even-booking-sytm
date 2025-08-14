import sqlite3
import os

# Change to backend directory
os.chdir('backend')

conn = sqlite3.connect('instance/events.db')
cursor = conn.cursor()

print("=== Database Check ===")

# Check users
try:
    cursor.execute('SELECT * FROM user')
    users = cursor.fetchall()
    print('Users:', users)
except Exception as e:
    print('Users table error:', e)

# Check events
try:
    cursor.execute('SELECT * FROM event')
    events = cursor.fetchall()
    print('Events:', events)
except Exception as e:
    print('Events table error:', e)

conn.close()
