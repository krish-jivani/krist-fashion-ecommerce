import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 to-purple-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="text-6xl sm:text-8xl lg:text-9xl font-bold text-transparent bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text mb-4">
            404
          </div>
          <div className="text-5xl sm:text-6xl mb-6">😕</div>
        </div>

        {/* Content */}
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-base sm:text-lg text-gray-600 mb-8">
          Oops! The page you're looking for doesn't exist. It might have been
          moved or deleted.
        </p>

        {/* Action Buttons */}
        <div className="flex gap-4 flex-col sm:flex-row justify-center">
          <Link
            to="/"
            className="bg-linear-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
          >
            Go Home
          </Link>
          <Link
            to="/product"
            className="bg-white border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-lg font-bold hover:bg-indigo-50 transition-all"
          >
            Shop Products
          </Link>
        </div>

        {/* Additional Help */}
        <div className="mt-12 p-6 bg-white rounded-xl shadow-lg">
          <p className="text-gray-600 mb-4">Need help?</p>
          <Link
            to="/contact"
            className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
          >
            Contact our support team →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
