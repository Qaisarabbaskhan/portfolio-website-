export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} WAQAR UL HAQ. All rights reserved.</p>
        {/* <p className="muted">Built with MERN Stack</p> */}
      </div>
    </footer>
  );
}
