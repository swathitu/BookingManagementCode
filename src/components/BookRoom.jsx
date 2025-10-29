import React from 'react';

export default function BookRoom() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 sm:p-6">
      <div
        className="
          bg-blue-100 border-l-4 border-blue-500 text-blue-700 
          p-2 rounded shadow-md mb-2 mt-16 w-full max-w-2xl
        "
      >
        <p className="font-medium text-center">
          Please use Vande Level 1 and Mataram floor 3 conference room for internal meetings
        </p>
      </div>

      <div className="w-full max-w-6xl bg-white rounded-lg shadow-md p-4 mb-16">
        {/* 
          Adjust max-w-6xl to control container width (e.g., max-w-4xl, max-w-5xl)
          Use aspect-[16/9] for widescreen 16:9 height ratio
          You can change aspect-[16/9] to aspect-[4/3], aspect-[1/1], or a custom ratio 
        */}
        <div className="relative w-full overflow-hidden aspect-[16/9]">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            frameBorder="0"
            allowTransparency="true"
            scrolling="auto"
            src="https://creatorapp.zohopublic.in/zoho_gurujana/conference-room-booking/form-embed/Booking_Form/jUzudHPG2vRXesvTu26ONsq0AxmayudfejyYMqjG7UyvBgzzXr9XDAXjWeCkPJs3vOJM9kU4NS25fz9xR1vAm5aJz3QNKD6FFN6Y"
            title="Conference Room Booking"
          />
        </div>
      </div>
    </div>
  );
}
