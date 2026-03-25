// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./assets/pages/home/Navbar.jsx";
import Home from "./assets/pages/Home.jsx";
import Community from "./assets/pages/Community.jsx";
import About from "./assets/pages/About.jsx";
import Explore from "./assets/pages/Explore.jsx";
import Contact from "./assets/pages/Contact.jsx";

import RouteDetails from "./assets/pages/routes/RouteDetails.jsx";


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
        <Route path="/contact" element={<Contact />} />

        <Route path="/route/:id" element={<RouteDetails />} />
      </Routes>

    </BrowserRouter>
  );
}