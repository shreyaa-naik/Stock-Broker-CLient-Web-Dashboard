import React, { useState, useEffect } from 'react';
import './StockCard.css';

const StockCard = ({ ticker, price, onUnsubscribe }) => {
  const [previousPrice, setPreviousPrice] = useState(price);
  const [priceChange, setPriceChange] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (price && previousPrice && price !== previousPrice) {
      const change = parseFloat(price) - parseFloat(previousPrice);
      setPriceChange(change);
      setIsAnimating(true);
      
      setTimeout(() => {
        setIsAnimating(false);
      }, 600);
      
      setPreviousPrice(price);
    } else if (price && !previousPrice) {
      setPreviousPrice(price);
    }
  }, [price, previousPrice]);

  const isPositive = priceChange >= 0;
  const changePercent = previousPrice 
    ? ((priceChange / parseFloat(previousPrice)) * 100).toFixed(2)
    : '0.00';

  return (
    <div className={`stock-card ${isAnimating ? (isPositive ? 'pulse-up' : 'pulse-down') : ''}`}>
      <div className="stock-card-header">
        <div className="stock-ticker">
          <h3>{ticker}</h3>
          <button 
            onClick={onUnsubscribe}
            className="unsubscribe-button"
            title="Unsubscribe"
          >
            ×
          </button>
        </div>
      </div>
      
      <div className="stock-price-section">
        <div className="price-container">
          <span className="currency">$</span>
          <span className={`price ${isPositive ? 'up' : 'down'}`}>
            {price || '--'}
          </span>
        </div>
        
        {priceChange !== 0 && (
          <div className={`price-change ${isPositive ? 'positive' : 'negative'}`}>
            <span className="change-arrow">
              {isPositive ? '↑' : '↓'}
            </span>
            <span className="change-amount">
              ${Math.abs(priceChange).toFixed(2)}
            </span>
            <span className="change-percent">
              ({Math.abs(changePercent)}%)
            </span>
          </div>
        )}
      </div>

      <div className="stock-chart">
        <svg viewBox="0 0 200 60" className="mini-chart">
          <polyline
            points="0,50 50,45 100,40 150,35 200,30"
            fill="none"
            stroke={isPositive ? 'var(--up-color)' : 'var(--down-color)'}
            strokeWidth="2"
            className="chart-line"
          />
        </svg>
      </div>
    </div>
  );
};

export default StockCard;

