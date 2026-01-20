import { useState } from "react";

export default function Contact() {
  const [showPopup, setShowPopup] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2500);
  };

  return (
    
    <section className="py-5 border-top" id="contact">
      <div className="container">
        <div className="row g-4 align-items-start">
          {/* LEFT INFO */}
          <div className="col-12 col-lg-6">
            <h2 className="fw-bold mb-2">Contact</h2>
            <p className="text-muted mb-4">
              Want to work with WAQAR UL HAQ? Send a message and we’ll get back to you.
            </p>

            <div className="card p-3 p-lg-4 contact-card">
              <div className="mb-2">
                <span className="fw-semibold">Email:</span>{" "}
                <a className="text-muted text-decoration-none" href="mailto:waqar@email.com">
                  wqrulhaq@gmail.com
                </a>
              </div>

              <div className="mb-2">
                <span className="fw-semibold">LinkedIn:</span>{" "}
                <a
                  className="text-muted text-decoration-none"
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/waqar
                </a>
              </div>
              <div>
                <span className="fw-semibold">Upwork:</span>{" "}
                <a
                  className="text-muted text-decoration-none"
                  href="https://www.upwork.com/freelancers/~0172be7b5aa5974fbb"
                  target="_blank"
                  rel="noreferrer"
                >
                  upwork.com/freelancers/waqar
                </a>
              </div>
            </div>
                 <a
                href="https://wa.me/971551259427"
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent w-100 py-2 mt-3 text-center"
                >
                Chat on WhatsApp
                </a>
          </div>

          {/* RIGHT FORM */}
          <div className="col-12 col-lg-6">
            <div className="card p-3 p-lg-4 contact-card">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Name</label>
                  <input
                    className="form-control contact-input"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control contact-input"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea
                    className="form-control contact-input"
                    rows="5"
                    placeholder="Write your message..."
                    required
                  />
                </div>

                <button className="btn btn-accent w-100" type="submit">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* POPUP */}
      {showPopup && (
        <div className="popup">
          <div className="popup-box">
            ✅ Your message has been sent successfully!
          </div>
        </div>
      )}
    </section>
  );
}
