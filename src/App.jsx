import './index.css';

function App() {
  return (
    <div className="app-wrapper">
      {/* 1. NAVBAR */}
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo">NuesHub</div>
          <div className="nav-links">
            <a href="#find">Find Newsletter</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact Us</a>
            <button className="btn-dark">Create your newsletter account</button>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <header className="hero-section">
        <div className="container hero-container">
          <div className="hero-text">
            <span className="badge">WRITING / NEWSLETTER DESIGN</span>
            <h1>Looking for a life changer Newsletter to Subscribe?</h1>
            <p>
              Find newsletters written by experts about Coding, Marketing, Design,
              Productivity, and business development.
            </p>
            <div className="hero-actions">
              <button className="btn-purple">Find newsletter</button>
              <button className="btn-outline-dark">Join your community</button>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img src="/hero.png" alt="Girl with laptop" className="hero-img" />
          </div>
        </div>
      </header>

      {/* 3. FILTER / SEARCH SECTION */}
      <section id="find" className="filter-section">
        <div className="container text-center">
          <h2 className="section-title">Find newsletter</h2>
          <p className="section-desc">Search and find the perfect match newsletters that fit your needs.</p>

          <div className="filter-tabs">
            <button className="tab active">All</button>
            <button className="tab">Programming</button>
            <button className="tab">Production</button>
            <button className="tab">Design</button>
            <button className="tab">Crypto</button>
            <button className="tab">Marketing</button>
            <button className="tab">Life</button>
          </div>
        </div>
      </section>

      {/* 4. NEWSLETTERS CATEGORIES GRID */}
      <main className="categories-section">
        <div className="container">

          {/* Category: Programming */}
          <div className="category-group">
            <h3 className="category-title">Programming</h3>
            <div className="cards-grid">
              <div className="newsletter-card">
                <img src="/Rectangle.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of MVP</h4>
                  <p className="author">By M Ahmed <span>1,200 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Monthly</small></span>
                  </div>
                </div>
              </div>
              <div className="newsletter-card">
                <img src="/Rectangle 1.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of React</h4>
                  <p className="author">By Sol Ahmed <span>1,500 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Weekly</small></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category: Designing */}
          <div className="category-group">
            <h3 className="category-title">Designing</h3>
            <div className="cards-grid">
              <div className="newsletter-card">
                <img src="/Rectangle 3.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of code</h4>
                  <p className="author">By M Ahmed <span>1,200 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Monthly</small></span>
                  </div>
                </div>
              </div>
              <div className="newsletter-card">
                <img src="/Rectangle 4.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of code</h4>
                  <p className="author">By Sol Ahmed <span>1,500 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Weekly</small></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category: Finance */}
          <div className="category-group">
            <h3 className="category-title">Finance</h3>
            <div className="cards-grid">
              <div className="newsletter-card">
                <img src="/Rectangle 5.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of code</h4>
                  <p className="author">By M Ahmed <span>1,200 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Monthly</small></span>
                  </div>
                </div>
              </div>
              <div className="newsletter-card">
                <img src="/Rectangle 6.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of code</h4>
                  <p className="author">By Sol Ahmed <span>1,500 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Weekly</small></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category: Crypto */}
          <div className="category-group">
            <h3 className="category-title">Crypto</h3>
            <div className="cards-grid">
              <div className="newsletter-card">
                <img src="/Rectangle 7.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of code</h4>
                  <p className="author">By M Ahmed <span>1,200 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Monthly</small></span>
                  </div>
                </div>
              </div>
              <div className="newsletter-card">
                <img src="/Rectangle 8.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of code</h4>
                  <p className="author">By Sol Ahmed <span>1,500 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Weekly</small></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category: Marketing */}
          <div className="category-group">
            <h3 className="category-title">Marketing</h3>
            <div className="cards-grid">
              <div className="newsletter-card">
                <img src="/Rectangle 9.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of code</h4>
                  <p className="author">By M Ahmed <span>1,200 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Monthly</small></span>
                  </div>
                </div>
              </div>
              <div className="newsletter-card">
                <img src="/Rectangle 10.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of code</h4>
                  <p className="author">By Sol Ahmed <span>1,500 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Weekly</small></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category: Life */}
          <div className="category-group">
            <h3 className="category-title">Life</h3>
            <div className="cards-grid">
              <div className="newsletter-card">
                <img src="/Rectangle 11.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of code</h4>
                  <p className="author">By M Ahmed <span>1,200 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Monthly</small></span>
                  </div>
                </div>
              </div>
              <div className="newsletter-card">
                <img src="/Rectangle 12.png" alt="Card preview" />
                <div className="card-content">
                  <h4>Intro to world of code</h4>
                  <p className="author">By Sol Ahmed <span>1,500 Subscribers</span></p>
                  <p className="card-desc">Welcome to dynamic world of coding where every syntax transforms a line of ideas...</p>
                  <div className="card-footer">
                    <button className="btn-purple-sm">Subscribe</button>
                    <span className="price">Free / <small>Weekly</small></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* 5. CALL TO ACTION SECTION */}
      <section className="cta-banner">
        <div className="container text-center">
          <h2>Are you a newsletter owner 🤩 ?</h2>
          <button className="btn-purple-lg">Join us now</button>
          <p className="cta-subtext">Start built your audience and monetize your letters</p>
        </div>
      </section>

      {/* 6. ABOUT SECTION */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title text-center">About <span className="highlight">Nues</span> Hub</h2>
          <div className="about-grid">
            <div className="about-card">
              <div className="icon">🚀</div>
              <h4>New features standard</h4>
              <p>Make better choices, more choices with few steps on how to optimize layout images.</p>
            </div>
            <div className="about-card">
              <div className="icon">🎨</div>
              <h4>Hot template layout UI UX</h4>
              <p>Interactive features space dynamically, construct modern elements for newsletter layouts.</p>
            </div>
            <div className="about-card">
              <div className="icon">📈</div>
              <h4>Perfect monetization models</h4>
              <p>Build your brand identity whether creator or enterprise, offering smooth experiences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT FORM */}
      <section id="contact" className="contact-section">
        <div className="container text-center">
          <p className="form-logo">Connect with <span>NuesHub</span></p>
          <p className="form-sub">Contact us for business inquires or newsletter support.</p>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <input type="text" placeholder="Full name" required />
              <input type="email" placeholder="Email" required />
            </div>
            <textarea placeholder="Your text" rows="5" required></textarea>
            <button type="submit" className="btn-purple-full">Submit</button>
          </form>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <h4>NuesHub</h4>
            <p>Ultimate newsletter directory platforms.</p>
          </div>
          <div>
            <h5>Platforms</h5>
            <p>Discover</p>
            <p>Contact us</p>
          </div>
          <div>
            <h5>Features</h5>
            <p>Analytics</p>
            <p>Monetization</p>
          </div>
          <div className="footer-socials">
            <h5>Follow us</h5>
            <div className="social-icons">
              <span>🌐</span> <span>🐦</span> <span>📸</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom text-center">
          <hr />
          <p>© 2026 NuesHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;