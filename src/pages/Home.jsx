import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
        <Link to="/" className="nav-logo">JESSE MAITLAND</Link>
        <button
          className={`nav-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <Link to="/courses" onClick={closeMenu}>Courses</Link>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-image-container">
          <img
            src="/hero-image.jpg"
            alt="Jesse Maitland at work"
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">Created For Impact</h1>
          <p className="hero-subtitle">Content Creator • Speaker • Consultant</p>
          <div className="hero-cta">
            <a href="#services" className="btn btn-primary">Explore Services</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-layout">
            <div className="about-image">
              <img src="/about-image.jpg" alt="Jesse Maitland at a live event" />
            </div>
            <div className="about-grid">
              <div className="about-main">
                <h2 className="section-label">About Me</h2>
                <p className="about-lead">
                  I leverage technology to amplify personal, professional, and organizational impact through media.
                </p>
                <p className="about-text">
                  With experience spanning television and digital broadcasting, I've created meaningful impact for millions by partnering with clients to uncover their true passions and purpose. My greatest joy is helping others discover their bigger purpose and monetize it for maximum impact. I'm always ready to ask the right questions, inspire action, educate, and build confidence.
                </p>
              </div>

              <div className="about-history">
                <h3 className="about-subtitle">18+ Years of Experience</h3>
                <p className="about-text">
                  I've built my career across broadcast audio, video production, and marketing. I've collaborated with JCPenney, Philips Healthcare, Energy Star, and networks like DayStar and GodTV. My credits include live concert films with Bethel Music and Jesus Culture Music—many of which have earned awards and top iTunes rankings.
                </p>
                <p className="about-text">
                  Over 300 successful events with audiences ranging from 300 to 10,000 have shaped my versatile portfolio of skills and built my reputation as a valuable team member.
                </p>
              </div>

              <div className="about-passion">
                <h3 className="about-subtitle">My Passion</h3>
                <p className="about-text">
                  Media and communications aren't just a career for me—they're a calling. The power of media to shift perspectives and transform lives is what drives every project I take on.
                </p>
                <p className="about-text">
                  I'm a forward-thinking strategist who anticipates technology trends, and I have a natural talent for facilitating conversations that inspire deeper connections.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2 className="section-label">Services</h2>
          <p className="section-intro">Comprehensive solutions to amplify your message and maximize your reach.</p>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="23 7 16 12 23 17 23 7"></polygon>
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                </svg>
              </div>
              <h3 className="service-title">Video Production</h3>
              <p className="service-description">
                Professional videography, editing, and post-production services that bring your vision to life with cinematic quality.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3 className="service-title">Consulting</h3>
              <p className="service-description">
                Strategic guidance on building high-performing teams, developing leadership skills, and crafting your media strategy.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <h3 className="service-title">Live Events & AV</h3>
              <p className="service-description">
                High-end streaming and AV expertise for conferences, concerts, and live productions of any scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-label">What People Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p className="testimonial-text">
                "Jesse helped bring our original content to life in a new way, helping to engage our clients and take our video content to the next level in production quality. Jesse is a strategic thinker, always listening for opportunities to make our content even more powerful. I value his advice. He's never missed a deadline, and is easily accessible. I wholeheartedly recommend Jesse and his work."
              </p>
              <div className="testimonial-author">
                <p className="testimonial-name">Namaan Mian</p>
                <p className="testimonial-role">COO | Management Consulted</p>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-text">
                "Jesse is an easy and relatable guy to work with. As part of the process of creating a man's conference, we didn't consider several variables. However, Jesse and his team came through with lights, flexible sound equipment, etc. He also went above and beyond to take still photos and interview some of the attendees. He's a great guy, with a great team. Looking forward to working with him in the future."
              </p>
              <div className="testimonial-author">
                <p className="testimonial-name">Blair Reynolds</p>
                <p className="testimonial-role">Designer</p>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-text">
                "Jesse is a fantastic videographer. He is an expert at tech and is incredibly knowledgeable about high-end streaming setups and AV equipment. I have hired him many times for projects and would highly recommend him for video production, editing or AV needs!"
              </p>
              <div className="testimonial-author">
                <p className="testimonial-name">C. Blake Davis</p>
                <p className="testimonial-role">Designer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-info">
              <h2 className="contact-title">Let's Create Something Impactful</h2>
              <p className="contact-description">
                Whether you need video production, strategic consulting, or help with your next live event, I'm here to help you amplify your message.
              </p>

              <div className="contact-benefits">
                <div className="contact-benefit">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Free initial consultation</span>
                </div>
                <div className="contact-benefit">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Response within 24 hours</span>
                </div>
                <div className="contact-benefit">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>18+ years of experience</span>
                </div>
              </div>

              <div className="contact-stats">
                <div className="contact-stat">
                  <span className="stat-number">300+</span>
                  <span className="stat-label">Events Produced</span>
                </div>
                <div className="contact-stat">
                  <span className="stat-number">18+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <form
                className="contact-form"
                action="https://formspree.io/f/xojdzbao"
                method="POST"
              >
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input type="text" id="name" name="name" placeholder="Your name" className="form-input" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" id="email" name="email" placeholder="your@email.com" className="form-input" required />
                </div>
                <div className="form-group">
                  <label htmlFor="project" className="form-label">What can I help you with?</label>
                  <select id="project" name="project_type" className="form-input form-select">
                    <option value="">Select a service...</option>
                    <option value="video-production">Video Production</option>
                    <option value="live-events">Live Events & AV</option>
                    <option value="consulting">Consulting</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Tell me about your project</label>
                  <textarea id="message" name="message" placeholder="Share the details of your project, timeline, and goals..." className="form-textarea" rows="4" required></textarea>
                </div>
                <div className="form-group form-checkbox-group">
                  <label className="form-checkbox-label">
                    <input type="checkbox" name="newsletter" value="yes" className="form-checkbox" />
                    <span className="checkbox-custom"></span>
                    <span className="checkbox-text">Keep me updated with tips on video production, media strategy, and industry insights.</span>
                  </label>
                </div>
                <button type="submit" className="btn btn-primary btn-dark btn-full">
                  Start the Conversation
                </button>
                <p className="form-disclaimer">No spam, ever. Your information stays private.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <Link to="/" className="footer-logo">JESSE MAITLAND</Link>
            <div className="footer-social">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
                </svg>
              </a>
            </div>
          </div>
          <p className="footer-copyright">&copy; {new Date().getFullYear()} Jesse Maitland. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Home
