import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <span
          className="font-serif text-[10rem] font-bold text-[#E8E0D6] leading-none select-none"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          404
        </span>
        <span className="block w-14 h-px bg-[#C5A46D] mx-auto my-6" />
        <h1
          className="font-serif text-3xl font-semibold text-[#242424] mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Page Not Found
        </h1>
        <p className="text-[#6B6B6B] mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-primary">Return Home</Link>
      </div>
    </div>
  );
}
