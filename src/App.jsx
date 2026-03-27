// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./assets/pages/home/Navbar.jsx";
import Home from "./assets/pages/Home.jsx";
import Community from "./assets/pages/Community.jsx";
import About from "./assets/pages/About.jsx";
import Explore from "./assets/pages/Explore.jsx";
{/*import Contact from "./assets/pages/Contact.jsx"; */}
import BackToTop from "./assets/pages/home/BackToTop.jsx";

// ✅ NEW AUTH PAGES
import Login from "./assets/pages/auth/Login.jsx";
import Signup from "./assets/pages/auth/Signup.jsx";
import ForgotPassword from "./assets/pages/auth/ForgotPassword.jsx";

import RouteDetails from "./assets/pages/routes/RouteDetails.jsx";
import SignupSuccess from "./assets/pages/auth/SignupSuccess.jsx";

import Profile from "./assets/pages/profile/Profile.jsx";


export default function App() {
  return (
    <BrowserRouter>

      {/* GLOBAL NAVBAR */}
      <Navbar />

      {/* ROUTES */}
      <Routes>
        {/* HOMEPAGE */}
        <Route path="/" element={<Home />} />

        {/* OTHER PAGES */}
        <Route path="/explore" element={<Explore />} />
        <Route path="/community" element={<Community />} />
        <Route path="/about" element={<About />} />
       {/* <Route path="/contact" element={<Contact />} /> /*}

        
        {/* ✅ AUTH ROUTES (THIS WAS MISSING) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot" element={<ForgotPassword />} />
         <Route path="/signupsuccess" element={<SignupSuccess />} />

         <Route path="/profile" element={<Profile />} />

        <Route path="/route/:id" element={<RouteDetails />} />

      </Routes>

        <BackToTop />
    </BrowserRouter>
  );
}