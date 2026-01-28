import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

const courses = [
  {
    id: 1,
    title: 'Volunteer 101',
    subtitle: 'A Curriculum for New Volunteers',
    description: 'Train your volunteer camera operators to produce high-quality video content. This comprehensive course covers everything from basic camera operation to advanced techniques.',
    featured: true,
    topics: [
      'Vision, Mission, Core Values and Expectations',
      'Operating the Camera',
      'Basic Camera Training',
      'Camera Settings',
      'Navigating Camera Menus',
      'Camera Positions'
    ],
    link: 'https://productiononline.com/classes/volunteer-101/',
    cta: 'Get Instant Access'
  },
  {
    id: 2,
    title: 'Live Audio Mixing',
    instructor: 'Chris Greely',
    description: 'Master front-of-house engineering approaches and learn professional live audio mixing techniques from an industry expert.',
    link: 'https://classes.productiononline.com/p/live-mixing/?affcode=98710_cpqayxki',
    cta: 'Learn More'
  },
  {
    id: 3,
    title: 'Concert Films & Cinema Broadcast',
    description: 'Learn cinematic video techniques and how to create stunning concert films with the equipment you already have.',
    link: 'https://classes.productiononline.com/p/cinema-broadcast?affcode=98710_cpqayxki',
    cta: 'Learn More'
  },
  {
    id: 4,
    title: 'Producing a Concert Film',
    instructor: 'Drake',
    description: 'A complete guide covering pre-production, planning, gear selection, editing workflows, and working with clients.',
    link: 'https://productiononline.com/classes/producing-a-concert-film/?affcode=98710_cpqayxki',
    cta: 'Learn More'
  },
  {
    id: 5,
    title: 'Live-streaming for Broadcast',
    description: 'Cover all the basics of live streaming, ministry approaches, and navigation strategies for successful broadcasts.',
    link: 'https://classes.productiononline.com/p/livestream-broadcast',
    cta: 'Learn More'
  }
]

function Courses() {
  const [menuOpen, setMenuOpen] = useState(false)
  const featuredCourse = courses.find(c => c.featured)
  const otherCourses = courses.filter(c => !c.featured)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="page-wrapper">
      {/* Navigation */}
      <nav className={`nav nav-dark ${menuOpen ? 'nav-open' : ''}`}>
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
          <Link to="/#about" onClick={closeMenu}>About</Link>
          <Link to="/#services" onClick={closeMenu}>Services</Link>
          <Link to="/courses" className="active" onClick={closeMenu}>Courses</Link>
          <Link to="/#contact" onClick={closeMenu}>Contact</Link>
        </div>
      </nav>

      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1 className="page-title">Courses & Resources</h1>
          <p className="page-subtitle">Level up your production skills with these curated courses</p>
        </div>
      </header>

      {/* Featured Course */}
      {featuredCourse && (
        <section className="featured-course">
          <div className="container">
            <div className="featured-badge">Featured Course</div>
            <div className="featured-content">
              <div className="featured-info">
                <h2 className="featured-title">{featuredCourse.title}</h2>
                <p className="featured-subtitle">{featuredCourse.subtitle}</p>
                <p className="featured-description">{featuredCourse.description}</p>

                <div className="featured-topics">
                  <h4>What You'll Learn:</h4>
                  <ul>
                    {featuredCourse.topics.map((topic, index) => (
                      <li key={index}>{topic}</li>
                    ))}
                  </ul>
                </div>

                <a
                  href={featuredCourse.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-dark btn-large"
                >
                  {featuredCourse.cta}
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Other Courses */}
      <section className="courses-section">
        <div className="container">
          <h2 className="section-label">More Courses</h2>
          <div className="courses-grid">
            {otherCourses.map(course => (
              <div key={course.id} className="course-card">
                <div className="course-card-content">
                  <h3 className="course-title">{course.title}</h3>
                  {course.instructor && (
                    <p className="course-instructor">with {course.instructor}</p>
                  )}
                  <p className="course-description">{course.description}</p>
                </div>
                <a
                  href={course.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  {course.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Need Custom Training?</h2>
          <p className="cta-text">Looking for personalized training for your team? Let's create a custom program tailored to your needs.</p>
          <Link to="/#contact" className="btn btn-primary">Get In Touch</Link>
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

export default Courses
