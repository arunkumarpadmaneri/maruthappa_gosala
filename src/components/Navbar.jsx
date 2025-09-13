import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <img src="/logo2.jpg" alt="Pure Cow Ghee" className="logo-img" />
      <h2>Maruthappa Goshala</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}
