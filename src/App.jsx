import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import DynamicPage from './pages/DynamicPage';
import Home from './pages/Home'
import Navbar  from './Components/Navbar';

// Simple Layout wrapper
function Layout() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pb-20">
        <Outlet /> {/* This is where Home or DynamicPage will render */}
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes> 
      <Route path="/" element={<Layout />}>
        {/* 1. Static or dynamic Home Route FIRST */}
        <Route index element={<DynamicPage />} />

        {/* 2. Dynamic Slug Route SECOND */}
        <Route path="/:slug" element={<DynamicPage />} />

        {/* 3. Optional: Catch-all 404 Route LAST */}
        <Route path="*" element={<div>404 - Page Not Found</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;