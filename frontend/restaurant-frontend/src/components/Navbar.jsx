
function Navbar({ onLogout }) {
  return (
    <nav className="navbar">
      <h2 className="navbar-title">Vijay's Restaurant</h2>

      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <button
        type="button"
        className="logout-btn"
        onClick={onLogout}
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
