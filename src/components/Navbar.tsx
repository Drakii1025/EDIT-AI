function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h1>EditAI</h1>
        <span>AI Powered</span>
      </div>

      <div className="nav-buttons">
        <button className="login">Login</button>

        <button className="start">
          Get Started
        </button>
      </div>
    </nav>
  );
}

export default Navbar;