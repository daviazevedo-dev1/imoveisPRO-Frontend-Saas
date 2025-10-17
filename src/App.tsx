import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Navbar from './components/Navbar';
import PropertyDetails from './pages/PropertyDetails';

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Navbar />
      <main className="page-content-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/imovel/:id" element={<PropertyDetails />} />
        </Routes>
      </main>
    </>
  );
}

export default App;