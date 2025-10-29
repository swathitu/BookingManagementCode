import React from 'react';

const NotAuthorized = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white border border-red-200 shadow-lg rounded-2xl p-8 max-w-md w-full text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl font-bold">!</span>
          </div>
          <h2 className="text-3xl font-bold text-red-600 mb-2">Access Denied</h2>
          <div className="w-16 h-1 bg-red-500 mx-auto rounded-full"></div>
        </div>
        
        <p className="text-gray-700 mb-2 text-lg">
          You are not authorized to access this application.
        </p>
        <p className="text-sm text-gray-500">
          Please contact your administrator for access.
        </p>
      </div>
    </div>
  );
};

export default NotAuthorized;