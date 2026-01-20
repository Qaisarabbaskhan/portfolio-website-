export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-left">
          

          <h1 className="hero-title">
            Hi, I’m <span>WAQAR UL HAQ</span>
          </h1>
           <p className="hero-badge">FULL Stack Developer</p>
          {/* <p className="hero-text">
            I build fast, scalable web applications using MongoDB, Express, React, and Node.js.
            Clean UI, secure APIs, and production-ready deployments.
          </p> */}

          {/* <div className="hero-actions">
            <a className="btn btn-accent me-2" href="#projects">View Projects</a>
            <a className="btn btn-outline-accent" href="#contact">Contact</a>

          </div> */}

          <div className="hero-social">
            <a href="https://wqrulhaq@gmail.com/" target="_blank" rel="noreferrer">
              EMail
            </a>
            <a href="https://www.upwork.com/freelancers/~0172be7b5aa5974fbb" target="_blank" rel="noreferrer class">
              Upwork
            </a>
            <a href="https://github.com/wqrulhaq" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-card">
            <h3>Available for work</h3>
            <p>Freelance • Remote • Long-term</p>
            <div className="hero-stats">
              <div>
                <div className="stat-num">15+</div>
                <div className="stat-label">Years</div>
              </div>
              <div>
                <div className="stat-num">100+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div>
                <div className="stat-num">100%</div>
                <div className="stat-label">Client Focus</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
