import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './NavBar.css';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <Link className="brand" to="/">PI</Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/student">Student</Link>
          <Link to="/employer">Employer</Link>
          <Link to="/officer">Officer</Link>
        </div>

        <div className="nav-right">
          {user ? (
            <>
              <div className="nav-user">{user.displayName || user.name || user.email}</div>
              <button className="nav-logout" onClick={handleLogout}>Sign out</button>
            </>
          ) : (
            <>
              <Link className="btn-link" to="/login">Log in</Link>
              <Link className="btn-primary" to="/signup">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
