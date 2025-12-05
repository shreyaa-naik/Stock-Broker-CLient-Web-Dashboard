import React from 'react';
import './StockSelector.css';

const StockSelector = ({ supportedStocks, subscriptions, onSubscribe, onUnsubscribe }) => {
  return (
    <div className="stock-selector">
      <div className="stock-buttons">
        {supportedStocks.map((ticker) => {
          const isSubscribed = subscriptions.includes(ticker);
          return (
            <button
              key={ticker}
              className={`stock-button ${isSubscribed ? 'subscribed' : ''}`}
              onClick={() => isSubscribed ? onUnsubscribe(ticker) : onSubscribe(ticker)}
            >
              <span className="ticker">{ticker}</span>
              {isSubscribed ? (
                <>
                  <span className="check-icon">✓</span>
                  <span className="button-text">Subscribed</span>
                </>
              ) : (
                <span className="button-text">Subscribe</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default StockSelector;

