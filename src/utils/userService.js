// User service for managing user data in localStorage
const STORAGE_KEY = 'stockUser';
const SUBSCRIPTIONS_KEY = 'stockSubscriptions';

export function saveUser(email) {
  const userData = {
    email,
    subscriptions: getUserSubscriptions(email),
    supportedStocks: ['GOOG', 'TSLA', 'AMZN', 'META', 'NVDA']
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  return userData;
}

export function getUser() {
  const userData = localStorage.getItem(STORAGE_KEY);
  return userData ? JSON.parse(userData) : null;
}

export function clearUser() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getUserSubscriptions(email) {
  const key = `${SUBSCRIPTIONS_KEY}_${email}`;
  const subscriptions = localStorage.getItem(key);
  return subscriptions ? JSON.parse(subscriptions) : [];
}

export function saveUserSubscriptions(email, subscriptions) {
  const key = `${SUBSCRIPTIONS_KEY}_${email}`;
  localStorage.setItem(key, JSON.stringify(subscriptions));
  
  // Update user data
  const user = getUser();
  if (user && user.email === email) {
    user.subscriptions = subscriptions;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }
}

export function subscribeToStock(email, ticker) {
  const subscriptions = getUserSubscriptions(email);
  if (!subscriptions.includes(ticker)) {
    subscriptions.push(ticker);
    saveUserSubscriptions(email, subscriptions);
  }
  return subscriptions;
}

export function unsubscribeFromStock(email, ticker) {
  const subscriptions = getUserSubscriptions(email);
  const filtered = subscriptions.filter(t => t !== ticker);
  saveUserSubscriptions(email, filtered);
  return filtered;
}

