import React from 'react';

const Footer = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900">
      <div className="mx-auto w-full max-w-screen-xl p-2 py-6 lg:py-6">
        <div className="flex justify-center">
          <span className="text-center text-sm font-semibold text-gray-900 dark:text-white ">
            All rights reserved © <a href='https://gurujana.com/' className="text-blue-500">Guru & Jana </a> LLP Chartered Accountants
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
