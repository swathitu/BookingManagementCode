import React from 'react';

export default function Calendar() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      {/* Hero Section */}
      <div id="embed" className="w-full max-w-full mt-20 mb-10">
        <iframe
          src="https://creatorapp.zohopublic.in/zoho_gurujana/conference-room-booking/report-embed/Reserved_Booking_Schedule_In_Timeline/d6PsFtqOQFzRp3PQRZ2GqSwfFYjuAZVRAay0f8OvCsReaF5Tpn4GGV5fnbtZTQJbRwG5Q4bqV3HJ6DAK2m6uePmJCaU2PPaB2gtQ"
          title="Embedded Content"
          width="100%"
          height="600"
          className="border rounded-lg shadow-lg"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
