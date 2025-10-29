import React from 'react';
import { motion } from "framer-motion";

export default function ITPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 sm:p-6">
      <motion.div
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-2 rounded shadow-md mb-2 mt-16 w-full max-w-2xl"
      >
        <p className="font-medium text-center">
          Welcome, IT Team! <br />
        </p>
      </motion.div>

      <div className="w-full max-w-5x1 bg-white rounded-lg shadow-md p-4 mb-16">
        <h2 className="text-xl font-bold mb-2 text-blue-800 text-center">IT Operations Console</h2>
        <p className="mb-4 text-gray-700 text-center">
          {/* Add any extra info here if you want */}
        </p>
        <div className="relative w-full overflow-hidden pt-[150%] sm:pt-[100%]">
          <iframe
            title="Update WiFi Coupons IT Team Report"
            className="absolute top-0 left-0 w-full h-full"
            frameBorder="0"
            allowTransparency="true"
            scrolling="auto"
            src="https://creatorapp.zohopublic.in/zoho_gurujana/conference-room-booking/report-embed/Wifi_Coupons_not_Created/3Vfr8UhJRT7frQKKUXFuUWtffQNsnW2u1kEgGpyuVP8wAmXbrGKyKq8gvtOFKb04zens5WsjbgSSBZYS6sUs5Pps2VVrCnXPBHQm"
          />
        </div>
      </div>
    </div>
  );
}
