import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './components/Login';
import Add from './pages/Add';
import List from './pages/List';
import Orders from './pages/Orders';

const App = () => {
  const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
  const currency = '$';

  const [token, setToken] = useState(
    () => localStorage.getItem('forever_admin_token') || ''
  );

  useEffect(() => {
    if (token) {
      localStorage.setItem('forever_admin_token', token);
    } else {
      localStorage.removeItem('forever_admin_token');
    }
  }, [token]);

  return (
    <div className="min-h-screen bg-[#FAF8F9] text-[#3A383A] flex flex-col">
      <ToastContainer position="top-right" autoClose={3000} />

      {token === '' ? (
        <Login setToken={setToken} backendUrl={backendUrl} />
      ) : (
        <>
          <Navbar setToken={setToken} />
          <div className="flex-1 flex flex-col md:flex-row">
            <Sidebar />
            <main className="flex-1 p-5 md:p-8 lg:p-10">
              <Routes>
                <Route path="/" element={<Navigate to="/add" replace />} />
                <Route
                  path="/add"
                  element={<Add token={token} backendUrl={backendUrl} />}
                />
                <Route
                  path="/list"
                  element={
                    <List token={token} backendUrl={backendUrl} currency={currency} />
                  }
                />
                <Route
                  path="/orders"
                  element={
                    <Orders token={token} backendUrl={backendUrl} currency={currency} />
                  }
                />
                <Route path="*" element={<Navigate to="/add" replace />} />
              </Routes>
            </main>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
