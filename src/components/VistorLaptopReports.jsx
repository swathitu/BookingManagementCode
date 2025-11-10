import React from 'react';
import { motion } from "framer-motion";

export default function VisitorLaptopReports() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 sm:p-6">
      <h1 className="text-3xl font-bold text-blue-900 mb-8 mt-4">
       <br></br>
      </h1>
      <div className="w-full max-w-5x1 bg-white rounded-lg shadow-md p-4 mb-16">
        <h2 className="text-xl font-bold mb-2 text-blue-800 text-center">Visitor Laptop Tracking Report</h2>
        <p className="mb-4 text-gray-700 text-center">
          {/* Add any extra info here if you want */}
        </p>
        <div className="relative w-full flex-grow h-full min-h-[950px]">
          <iframe
            title="Visitor Laptop Tracking Report"
            className="absolute top-0 left-0 w-full h-full"
             frameBorder="0"
            allowTransparency="true"
            scrolling="auto"
            src="https://analytics.zoho.in/open-view/157137000015118644/4a5d7ad5214f264fde22ca4419eb2ab8"
          />
        </div>
      </div>
    </div>
  );
}