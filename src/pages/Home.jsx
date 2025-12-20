import { Link } from 'react-router-dom';
import { useState } from 'react';
import Header from "../components/Header";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  return (
    <div className="auth-container">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div className="home-container">
        <div style={{ textAlign: 'center' }}>
          <h1 className="home-title">
            Welcome to FITZDO & BUSINESS
          </h1>
          <p className="home-subtitle">
            Your one-stop solution for all your business needs.
          </p>
          <div className="home-actions">
            <div>
              <Link
                to="/register"
                className="home-button"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
