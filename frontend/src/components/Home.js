import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      
      <div className="home-hero">
        <div className="overlay">
          <h1 className="hero-title">Welcome to EventSphere</h1>
          <p className="hero-subtitle">Your gateway to managing and joining events</p>

          
          <div className="home-boxes">
            
            <div className="home-box">
              <h2>Organizers</h2>
              <p>Manage your events easily and track your audience.</p>
              <ul className="card-actions">
                <li onClick={() => navigate("/create-event")}>Create Events</li>
                <li onClick={() => navigate("/delete-event")}>Delete Events</li>
                <li onClick={() => navigate("/view-attendees")}>View Attendees</li>
              </ul>
            </div>

            
            <div className="home-box">
              <h2>Users</h2>
              <p>Join events you love and manage your registrations.</p>
              <ul className="card-actions">
                <li onClick={() => navigate("/register-event")}>Register for Events</li>
                <li onClick={() => navigate("/unregister-event")}>Unregister from Events</li>
                <li onClick={() => navigate("/event-details")}>View Event Details</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      
      <div className="about-us">
        <h2>About Us</h2>
        <p>
          EventSphere is a platform that connects organizers and participants.
          Our mission is to simplify event management and make it easy for
          people to find and join events they love. Whether you're creating
          an event or looking to attend one, EventSphere makes it possible
          in just a few clicks.
        </p>
      </div>
    </div>
  );
};

export default Home;
