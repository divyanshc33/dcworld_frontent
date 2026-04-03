import React from "react";
import { Link } from "react-router-dom"; // or use <a> if not using React Router

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient from-blue-50 to-indigo-100 p-6">
      <h1 className="text-5xl font-bold text-gray-800 text-center mb-10">Home Page static</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* About Card */}
        <Link to="/about" className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">About Us</h2>
          <p className="text-gray-600">Learn more about our mission, values, and team.</p>
        </Link>

        {/* Contact Card */}
        <Link to="/contact" className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">Contact Us</h2>
          <p className="text-gray-600">Get in touch with us for support or inquiries.</p>
        </Link>
      </div>
    </div>
  );
}