function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <h2>JobBoard</h2>
      </div>


      <ul className="nav-links">
        <li>Home</li>
        <li>Jobs</li>
        <li>About</li>
        <li>Contact</li>
      </ul>


      <button className="post-btn">
        Post a Job
      </button>

    </nav>
  );
}

export default Navbar;