import React from 'react';
import { HashRouter, Route, Routes } from "react-router-dom";
import Home from './components/Home';
import Header from './Header';
import BookRoom from './components/BookRoom';
import CancelBooking from './components/CancelBookings';
import Logout from './components/Logout';
import CancelRedirect from './components/CancelRedirect';
import Calendar from './components/Calendar';
import OpenRequests from './components/OpenRequests';
import ClosedRequests from './components/ClosedRequests';
import ProtectedRoute from './ProtectedRoute';
import NotAuthorized from './components/not-authorized';
import VisitorLaptop from './components/VistorLaptopReports';
import { UserProvider } from './UserContext';  // <-- Import the provider

function App() {
  return (
    <UserProvider> {/* <-- Wrap everything in the provider! */}
      <HashRouter>
        <Header />
        <Routes>
          {/* IT Team Exclusive Route */}
          <Route
            path='/itteam/openrequests'
            element={
              <ProtectedRoute allowedRoles={["IT Team"]}>
                <OpenRequests />
              </ProtectedRoute>
            }
          />
          <Route
            path='/itteam/closedrequests'
            element={
              <ProtectedRoute allowedRoles={["IT Team"]}>
                <ClosedRequests />
              </ProtectedRoute>
            }
          />
          <Route
            path='/itteam/VisitorLaptopReports'
            element={
              <ProtectedRoute allowedRoles={["IT Team"]}>
                <VisitorLaptop />
              </ProtectedRoute>
            }
          />

          {/* Only appuser can access these */}
          <Route
            path='/'
            element={
              <ProtectedRoute allowedRoles={["App User", "Bhagya_s role"]}>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path='/calendar'
            element={
              <ProtectedRoute allowedRoles={["App User", "Bhagya_s role"]}>
                <Calendar />
              </ProtectedRoute>
            }
          />
          <Route
            path='/booking'
            element={
              <ProtectedRoute allowedRoles={["App User", "Bhagya_s role"]}>
                <BookRoom />
              </ProtectedRoute>
            }
          />
          <Route
            path='/cancel-booking'
            element={
              <ProtectedRoute allowedRoles={["App User", "Bhagya_s role"]}>
                <CancelBooking />
              </ProtectedRoute>
            }
          />
          <Route
            path='/logout'
            element={
              <ProtectedRoute allowedRoles={["App User", "Bhagya_s role"]}>
                <Logout title={undefined} />
              </ProtectedRoute>
            }
          />
          <Route
            path='/cancel-redirect'
            element={
              <ProtectedRoute allowedRoles={["App User", "Bhagya_s role"]}>
                <CancelRedirect />
              </ProtectedRoute>
            }
          />
          <Route
            path='/VisitorLaptopReports'
            element={
              <ProtectedRoute allowedRoles={["Bhagya_s role", "IT Team"]}>
                <VisitorLaptop />
              </ProtectedRoute>
            }
          />          
          {/* Not Authorized Page */}
          <Route
            path='/not-authorized'
            element={<NotAuthorized />}
          />
        </Routes>
      </HashRouter>
    </UserProvider>
  );
}

export default App;
