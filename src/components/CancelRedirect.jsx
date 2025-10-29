import React from 'react';
import { useParams } from 'react-router-dom';

export default function CancelRedirect() {
  const { userId } = useParams(); 

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">

      {/* Embed Iframe Section */}
      <div id="embed" className="w-full max-w-full mt-20 mb-14">
        {/* <h2 className="text-2xl font-semibold text-center text-gray-700 mb-4">Check Out Our Services</h2> */}
        <iframe
          height="500px"
          width="100%"
          frameBorder="0"
          allowTransparency="true"
          scrolling="auto"
          src={`https://creatorapp.zohopublic.in/zoho_gurujana/conference-room-booking/form-embed/Reason_To_Cancel/a07Rb46GTfDC4VVAHZKyQbg06EGCGfC1sAD1SJONnur8xnVUgpdUWM9uwDXWAfNCSxEQJSRe1hT2Udpk14rTTSBBkBnXkf7tvVMq?User=${userId}`}
          title="Embedded Content"
          className="border rounded-lg shadow-lg"
        ></iframe>
      </div>
    </div>
  );
}
