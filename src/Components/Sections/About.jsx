export default function About() {
  return (

    <section id="about" className="section">
      <div className="container two-col">
        <div>
          <h2 className="sec-title">About</h2>
          <p className="sec-text">I’m a Full Stack Developer who builds modern web and app solutions, handling everything from frontend design to secure, scalable backend development.
          </p>

          <div className="about-grid">
            <div className="pill">Fullstack Develper</div>
            <div className="pill">Architect</div>
            <div className="pill">Cloud & Deployment Strategy</div>
            <div className="pill">Solution Manager</div>
            {/* <div className="pill">REST APIs</div>
            <div className="pill">JWT Auth</div> */}
          </div>
        </div>      
        <div className="about-card">
          <h3>Quick Info</h3>
          <ul>
            {/* <li><b>Location:</b> Pakistan (Remote)</li>
            <li><b>Availability:</b> 20–40 hrs/week</li> */}
            <li><b>Email:</b> wqrulhaq@gmail.com</li>
            <li><b>Focus:</b> Full-stack mob & web apps</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
