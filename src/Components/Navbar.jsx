export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <span className="brand-dot" />
          <span className="brand-text">WAQAR UL HAQ</span>
        </div>

        <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        </nav>


       <a
  className="nav-btn"
 
  target="_blank" href="https://www.upwork.com/freelancers/~0172be7b5aa5974fbb"
  rel="noreferrer"
>
  Hire Me
</a>

      </div>
    </header>
  );
}
