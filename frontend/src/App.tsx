import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Pages
const Login = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
      <h2 className="text-center text-3xl font-bold text-gray-900">PetPal</h2>
      <p className="text-center text-gray-600">Track your pet's activities</p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Login />} />
        </Routes>
      </div>
        function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">PetPal</h2>
          <p className="mt-2 text-gray-600">Track your pet's activities</p>
        </div>
      </div>
    </div>
  );
}

export default App;
