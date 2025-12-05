import React, { useState, useEffect } from 'react';
import StockCard from './StockCard';
import StockSelector from './StockSelector';
import { initializeStockPrices, updateStockPrices, SUPPORTED_STOCKS } from '../utils/stockService';
import { subscribeToStock, unsubscribeFromStock, getUserSubscriptions } from '../utils/userService';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const [stockPrices, setStockPrices] = useState(initializeStockPrices());
  const [subscriptions, setSubscriptions] = useState(user.subscriptions || []);
  const [supportedStocks] = useState(SUPPORTED_STOCKS);

  // Simulate real-time stock price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStockPrices(prevPrices => updateStockPrices(prevPrices));
    }, 1000); // Update every second

    return () => clearInterval(interval);
  }, []);

  // Load subscriptions from localStorage on mount
  useEffect(() => {
    const savedSubscriptions = getUserSubscriptions(user.email);
    setSubscriptions(savedSubscriptions);
  }, [user.email]);

  const handleSubscribe = (ticker) => {
    const updatedSubscriptions = subscribeToStock(user.email, ticker);
    setSubscriptions(updatedSubscriptions);
  };

  const handleUnsubscribe = (ticker) => {
    const updatedSubscriptions = unsubscribeFromStock(user.email, ticker);
    setSubscriptions(updatedSubscriptions);
  };

  const subscribedStocks = subscriptions.filter(ticker => 
    supportedStocks.includes(ticker)
  );

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1>Stock Dashboard</h1>
            <p className="user-email">{user.email}</p>
          </div>
          <button onClick={onLogout} className="logout-button">
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <section className="subscription-section">
            <h2>Subscribe to Stocks</h2>
            <StockSelector
              supportedStocks={supportedStocks}
              subscriptions={subscriptions}
              onSubscribe={handleSubscribe}
              onUnsubscribe={handleUnsubscribe}
            />
          </section>

          <section className="stocks-section">
            <h2>Your Subscriptions</h2>
            {subscribedStocks.length === 0 ? (
              <div className="empty-state">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p>No stocks subscribed yet</p>
                <span>Subscribe to stocks above to see real-time prices</span>
              </div>
            ) : (
              <div className="stocks-grid">
                {subscribedStocks.map((ticker) => (
                  <StockCard
                    key={ticker}
                    ticker={ticker}
                    price={stockPrices[ticker]}
                    onUnsubscribe={() => handleUnsubscribe(ticker)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

