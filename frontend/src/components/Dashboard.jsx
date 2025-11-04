import { useState, useEffect } from 'react';
import axios from 'axios';
import HistoryTable from './HistoryTable';

function Dashboard({ user, setUser }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory();
    const interval = setInterval(fetchUserData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchUserData = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.get('http://localhost:5000/api/profile', config);
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('userInfo', JSON.stringify(updatedUser));
    } catch (err) {
      console.error('Error fetching user data:', err);
    }
  };

  const fetchHistory = async () => {
    try {
      const { data } = await axios.get(`http://localhost:5000/api/history/${user._id}`);
      setHistory(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch transaction history');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.name}!</h1>
        <p className="text-gray-600 mt-2">Track your waste management contributions</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Points</p>
              <p className="text-3xl font-bold text-primary">{user.totalPoints || 0}</p>
            </div>
            <div className="text-4xl">🏆</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Balance</p>
              <p className="text-3xl font-bold text-green-600">₹{(user.balance || 0).toFixed(2)}</p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Transactions</p>
              <p className="text-3xl font-bold text-blue-600">{history.length}</p>
            </div>
            <div className="text-4xl">📊</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Recent Transactions</h2>
        {loading ? (
          <p className="text-gray-600">Loading...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <HistoryTable history={history} />
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
        <h3 className="text-lg font-semibold mb-2">How to Use the System</h3>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Dispose your waste in the smart bin</li>
          <li>The Arduino will automatically detect waste type and weight</li>
          <li>Your dashboard will update with points earned</li>
          <li>100g of waste = 1 point</li>
          <li>100 points = ₹5 redeemable</li>
        </ol>
      </div>
    </div>
  );
}

export default Dashboard;
