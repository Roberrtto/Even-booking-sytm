import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">EventSphere</h1>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/browse-events">Browse Events</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </div>
    </nav>
  );
}

export default Navbar;
