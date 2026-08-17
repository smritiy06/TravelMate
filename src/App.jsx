import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Home from './pages/Home.jsx';
import Explore from './pages/Explore.jsx';
import Destination from './pages/Destination.jsx';
import PlanTrip from './pages/PlanTrip.jsx';
import TripDetails from './pages/TripDetails.jsx';
import MyTrips from './pages/MyTrips.jsx';
import Saved from './pages/Saved.jsx';
import About from './pages/About.jsx';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/destination/:id" element={<Destination />} />
        <Route path="/plan" element={<PlanTrip />} />
        <Route path="/trip/:id" element={<TripDetails />} />
        <Route path="/trips" element={<MyTrips />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </div>
  );
}
