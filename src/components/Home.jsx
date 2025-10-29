import React, { useEffect } from 'react';
import './home.css';

export default function Home() {
  useEffect(() => {
    document.body.classList.add('no-scroll');
    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6 mt-4">
      {/* Hero Section */}
      <div className="text-center py-8 px-4 sm:px-6 animate-fade-in">
        <h1 className="text-4xl font-extrabold text-blue-700 opacity-0 animate-fade-in-slow">
          {/* Welcome to Conference Room Booking Platform */}
        </h1>
      </div>

      {/* Guest Wifi Access Section */}
      <div className="max-w-2xl w-full text-left mb-4 bg-white shadow-lg rounded-lg p-6 border border-gray-200 animate-slide-in">
        <h2 className="text-xl font-bold text-blue-800 mb-4">
          Guest WiFi Access Instructions:
        </h2>
        <ul className="list-disc text-gray-800 space-y-3 text-base leading-7 ml-6">
          <li className="font-medium opacity-0 animate-fade-in delay-500">
            <a
              href="https://bookingapplicationpublicfiles.zohostratus.in/Guest%20WiFi%20Access%20Guide.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Guest-WiFi-Access-Guide.pdf"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-base transition-colors duration-200"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Guest WiFi Access Guide
            </a>
          </li>
        </ul>
      </div>

      {/* Other Instructions Section */}
      <div className="max-w-2xl w-full text-left mb-4 bg-white shadow-lg rounded-lg p-6 border border-gray-200 animate-slide-in">
        <h2 className="text-xl font-bold text-blue-800 mb-4">
          Other Tips to Use Conference Room Booking Application:
        </h2>
        <ul className="list-disc text-gray-800 space-y-3 text-base leading-7 ml-6">
          {[
            "Navigate to the appropriate tabs to view bookings, block, or cancel conference rooms.",
            "Consult the person who booked the room before canceling their booking.",
            "You have to enable pop ups and redirection in order to get the cancel booking window.",
            "Avoid choosing the huddle room as your first choice. Prioritize other conference rooms.",
            "Inform the relevant partners before booking the Board room.",
            "Access the application link in the 'Quick Links' section of Zoho People.",
          ].map((tip, index) => (
            <li
              key={index}
              className={`font-medium opacity-0 animate-fade-in delay-${index * 200}`}
              style={{ animationDelay: `${index * 200 + 500}ms` }}
            >
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
