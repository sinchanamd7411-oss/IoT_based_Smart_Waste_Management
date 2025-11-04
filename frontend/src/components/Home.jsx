import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          IoT-based Smart Waste Management System
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Revolutionizing waste management with smart technology
        </p>
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">🗑️</div>
            <h3 className="text-xl font-semibold mb-2">Smart Bins</h3>
            <p className="text-gray-600">
              Three compartments for Dry, Wet, and Metal waste with automatic detection
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">⚖️</div>
            <h3 className="text-xl font-semibold mb-2">Weight Tracking</h3>
            <p className="text-gray-600">
              Accurate weight measurement using load cell sensors
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">🎁</div>
            <h3 className="text-xl font-semibold mb-2">Reward System</h3>
            <p className="text-gray-600">
              Earn points for every waste disposal and redeem for rewards
            </p>
          </div>
        </div>
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">How It Works</h2>
          <div className="bg-white p-8 rounded-lg shadow-md text-left max-w-2xl mx-auto">
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>Dispose your waste in the smart bin</li>
              <li>Sensors automatically detect the waste type (Dry/Wet/Metal)</li>
              <li>Load cell measures the weight accurately</li>
              <li>Earn points: 100g = 1 point</li>
              <li>Redeem rewards: 100 points = ₹5</li>
              <li>Track your contributions on the dashboard</li>
            </ol>
          </div>
        </div>
        <div className="mt-8">
          <Link 
            to="/register" 
            className="bg-primary hover:bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold inline-block"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
