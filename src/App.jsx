import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Ghee from "./pages/Ghee.jsx";
import Vibuthi from "./pages/Vibuthi.jsx";
import Arc from "./pages/Arc.jsx";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/ghee" element={<Ghee />} />
        <Route path="/vibuthi" element={<Vibuthi />} />
        <Route path="/arc" element={<Arc />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
