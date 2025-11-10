import React, { useState } from "react";
import { useUser } from "./UserContext";
import { PopoverGroup } from "@headlessui/react";
import { Bars3Icon } from "@heroicons/react/24/outline";
import gjlogo from "./gjlogo.jpg";
import VisitorLaptopReports from "./components/VistorLaptopReports";

function menuForRole(role) {  
  if (role === "App User" ) {
    return {
      Home: "/#/",
      "Bookings Calendar": "/#/calendar",
      "Book Conference Room": "/#/booking",
      "Cancel Bookings": "/#/cancel-booking",
    };
  }
  if (role === "Bhagya_s role") {
    return {
      Home: "/#/",
      "Bookings Calendar": "/#/calendar",
      "Book Conference Room": "/#/booking",
      "Cancel Bookings": "/#/cancel-booking",
      "Visitor Laptop Reports":"/#/VisitorLaptopReports",
    };
  }  
  if (role === "IT Team") {
    return {
      "Open Requests": "/#/itteam/openrequests",
      "Closed Requests": "/#/itteam/closedrequests",
      "Visitor Laptop Reports":"/#/itteam/VisitorLaptopReports",
    };
  }

  return {};
}

export default function Header() {
  const { userRole, handleLogout, authLoading } = useUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isLocal =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  const menuItems = menuForRole(userRole);

  const handleMobileMenuClick = () => setMobileMenuOpen(false);

  if (authLoading) return null;

  return (
    <header
      className="fixed top-0 left-0 right-0 shadow-md z-50 border-b border-gray-200 overflow-y-auto"
      style={{ backgroundColor: "#f5f5f5" }}
    >
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-1"
      >
        {/* Logo and Branding */}
        <div className="flex items-center space-x-4">
          <a href="/#/" className="flex items-center">
            <span className="sr-only">Book Conference Room</span>
            <img alt="Logo" src={gjlogo} className="h-16 w-auto" />
          </a>
          <div className="text-blue-700">
            <h1 className="text-2xl font-bold font-serif">
              Book Conference Room
            </h1>
            {isLocal && (
              <span className="text-xs text-gray-500">({userRole})</span>
            )}
          </div>
        </div>
        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="-m-2 inline-flex items-center justify-center rounded-md p-2 text-blue-700 hover:bg-blue-50"
            aria-label="Toggle navigation menu"
          >
            <Bars3Icon aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>
        {/* Desktop Navigation */}
        <PopoverGroup className="hidden lg:flex lg:gap-3 lg:items-center">
          {Object.entries(menuItems).map(([item, path]) => (
            <a
              key={item}
              href={path}
              className="text-sm font-semibold text-blue-700 hover:text-blue-900 transition duration-200 font-serif px-2 py-1 rounded hover:bg-blue-50"
            >
              {item}
            </a>
          ))}
          <button
            onClick={handleLogout}
            className="text-sm font-semibold text-blue-700 hover:text-blue-900 transition duration-200 font-serif px-2 py-1 rounded hover:bg-blue-50"
          >
            Logout
          </button>
        </PopoverGroup>
      </nav>
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="p-4 space-y-2">
            {Object.entries(menuItems).map(([item, path]) => (
              <a
                key={item}
                href={path}
                onClick={handleMobileMenuClick}
                className="block text-base font-medium text-blue-700 hover:text-blue-900 transition duration-200 px-3 py-2 rounded hover:bg-blue-50"
              >
                {item}
              </a>
            ))}
            <button
              onClick={() => {
                handleLogout();
                handleMobileMenuClick();
              }}
              className="block w-full text-left text-base font-medium text-blue-700 hover:text-blue-900 transition duration-200 px-3 py-2 rounded hover:bg-blue-50"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}