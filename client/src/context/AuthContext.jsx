import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('cb_token'));
  const [loading, setLoading] = useState(true);
  const [results, setResultsState] = useState(() =>
    JSON.parse(localStorage.getItem('cb_results') || '{}')
  );

  const setResults = useCallback((newResults) => {
    setResultsState(newResults);
    localStorage.setItem('cb_results', JSON.stringify(newResults));
  }, []);

  const saveTestResult = useCallback((testId, resultData) => {
    setResultsState(prev => {
      const updated = { ...prev, [testId]: resultData };
      localStorage.setItem('cb_results', JSON.stringify(updated));
      return updated;
    });
  }, []);

  useEffect(() => {
    if (token && token !== 'demo') {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      api.get('/auth/me')
        .then(res => setUser(res.data.user))
        .catch(() => { localStorage.removeItem('cb_token'); setToken(null); })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    localStorage.setItem('cb_token', res.data.token);
    api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
    setToken(res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const signup = async (name, email, password) => {
    const res = await api.post('/auth/signup', { name, email, password });
    localStorage.setItem('cb_token', res.data.token);
    api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
    setToken(res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('cb_token');
    localStorage.removeItem('cb_results');
    delete api.defaults.headers.common['Authorization'];
    setToken(null);
    setUser(null);
    setResultsState({});
  };

  const updateUser = (userData) => setUser(prev => ({ ...prev, ...userData }));

  const googleLogin = async (credential) => {
    const res = await api.post('/auth/google', { credential });
    localStorage.setItem('cb_token', res.data.token);
    api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
    setToken(res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  // For demo mode without backend
  const demoLogin = (name) => {
    const demoUser = { id: 'demo', name, email: 'demo@careerbridge.com', onboardingComplete: true, interests: ['Software Development', 'Data Science'], skills: [], completedTests: [] };
    setUser(demoUser);
    setToken('demo');
    localStorage.setItem('cb_token', 'demo');
    setResults({});
  };

  // Login as a dummy user with pre-populated results
  const dummyLogin = (dummyUser) => {
    const { results: userResults, ...profile } = dummyUser;
    setUser({ ...profile, onboardingComplete: true, skills: [], completedTests: Object.keys(userResults) });
    setToken('demo');
    localStorage.setItem('cb_token', 'demo');
    setResults(userResults);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout, updateUser, googleLogin, demoLogin, dummyLogin, results, saveTestResult, isDemo: token === 'demo' }}>
      {children}
    </AuthContext.Provider>
  );
}
