
import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

function App() {
  const [page, setPage] = useState('register')
  const [student, setStudent] = useState(null)
  const [form, setForm] = useState({
    name: '',
    email: '',
    education: '',
    skills: '',
    interests: '',
    preferred_location: '',
  })
  const [opportunities, setOpportunities] = useState([])
  const [selectedOpportunity, setSelectedOpportunity] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const categories = [
    { name: 'All', icon: '🌐' },
    { name: 'Internships', icon: '💼' },
    { name: 'Scholarships', icon: '🎓' },
    { name: 'Training', icon: '📚' },
    { name: 'Jobs', icon: '🚀' },
  ]

  function updateField(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  async function registerStudent(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await axios.post(`${API}/students`, form)

      setStudent({
        id: response.data.student_id,
        name: response.data.name,
      })

      setPage('dashboard')
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Registration failed. Please check your details.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (page !== 'dashboard' || !student) return

    async function loadOpportunities() {
      setLoading(true)
      setError('')

      try {
        const [opportunityResponse, recommendationResponse] =
          await Promise.all([
            axios.get(`${API}/opportunities`),
            axios.get(`${API}/recommendations/${student.id}`),
          ])

        const recommendationMap = new Map(
          recommendationResponse.data.recommendations.map((item) => [
            item.opportunity_id,
            item,
          ])
        )

        const records = opportunityResponse.data.map((item) => {
          const recommendation = recommendationMap.get(item.id)

          return {
            ...item,
            displayCategory:
              item.category.charAt(0).toUpperCase() +
              item.category.slice(1),
            score: recommendation?.similarity_score ?? null,
            eligibilityStatus:
              recommendation?.eligibility?.status || 'needs_review',
          }
        })

        setOpportunities(records)
      } catch (err) {
        console.error(err)
        setError('Unable to load opportunities. Please check the backend.')
      } finally {
        setLoading(false)
      }
    }

    loadOpportunities()
  }, [page, student])

  const filteredOpportunities =
    activeCategory === 'All'
      ? opportunities
      : opportunities.filter(
          (item) => item.displayCategory === activeCategory
        )

  if (page === 'register') {
    return (
      <div className="app">
        <header className="navbar">
          <div className="brand">
            <span className="brand-icon">✦</span>
            <span>OpportunityAI</span>
          </div>
          <div className="nav-label">STUDENT REGISTRATION</div>
        </header>

        <main className="container">
          <section className="opportunities-section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">START YOUR JOURNEY</span>
                <h2>Create your student profile</h2>
                <p>Enter your details to discover relevant opportunities.</p>
              </div>
            </div>

            <form
              onSubmit={registerStudent}
              className="opportunity-card"
              style={{
                maxWidth: '650px',
                display: 'grid',
                gap: '15px',
              }}
            >
              <label>
                Student name *
                <input
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder="Enter your name"
                />
              </label>

              <label>
                Email address *
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  required
                  placeholder="Enter your email"
                />
              </label>

              <label>
                Education
                <input
                  name="education"
                  value={form.education}
                  onChange={updateField}
                  placeholder="Example: B.Tech Computer Science"
                />
              </label>

              <label>
                Skills
                <textarea
                  name="skills"
                  value={form.skills}
                  onChange={updateField}
                  placeholder="Example: Python, Java, HTML, CSS"
                  rows="3"
                />
              </label>

              <label>
                Interests
                <textarea
                  name="interests"
                  value={form.interests}
                  onChange={updateField}
                  placeholder="Example: AI, Web Development"
                  rows="3"
                />
              </label>

              <label>
                Preferred location
                <input
                  name="preferred_location"
                  value={form.preferred_location}
                  onChange={updateField}
                  placeholder="Example: Chennai or Online"
                />
              </label>

              {error && <p role="alert">{error}</p>}

              <button
                className="primary-button"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Creating profile...' : 'Create Student Profile →'}
              </button>
            </form>
          </section>
        </main>
      </div>
    )
  }

  if (page === 'details' && selectedOpportunity) {
    const item = selectedOpportunity

    return (
      <div className="app">
        <header className="navbar">
          <div className="brand">
            <span className="brand-icon">✦</span>
            <span>OpportunityAI</span>
          </div>
          <button
            className="profile-button"
            onClick={() => setPage('dashboard')}
          >
            Back to dashboard
          </button>
        </header>

        <main className="container">
          <section className="opportunity-card" style={{ padding: '35px' }}>
            <span className="eyebrow">{item.displayCategory}</span>
            <h1>{item.title}</h1>

            <p className="organization">{item.organization}</p>
            <p className="location">📍 {item.location || 'Not specified'}</p>

            <div className="divider"></div>

            <h3>About this opportunity</h3>
            <p>{item.description}</p>

            <h3>Required skills</h3>
            <p>{item.required_skills || 'Not specified'}</p>

            <h3>Eligibility requirements</h3>
            <p>{item.eligibility || 'Not specified'}</p>

            <h3>AI similarity score</h3>
            <p>
              {item.score === null
                ? 'Not available'
                : `${item.score}% similarity`}
            </p>

            <div className="eligibility">
              <span className="review-dot"></span>
              Eligibility status: {item.eligibilityStatus.replace('_', ' ')}
            </div>

            <button
              className="primary-button"
              onClick={() => {
                if (item.application_url) {
                  window.open(
                    item.application_url,
                    '_blank',
                    'noopener,noreferrer'
                  )
                }
              }}
              disabled={!item.application_url}
            >
              Visit application page →
            </button>

            <p style={{ fontSize: '12px', color: '#858ba0' }}>
              Prototype demonstration listing. Verify the organization and
              application link before using it. Current example.com links
              are placeholders.
            </p>

            <button
              className="details-button"
              onClick={() => setPage('dashboard')}
            >
              ← Back to opportunities
            </button>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">✦</span>
          <span>OpportunityAI</span>
        </div>
        <div className="nav-label">AI-POWERED OPPORTUNITY DISCOVERY</div>
        <button
          className="profile-button"
          onClick={() => setPage('register')}
        >
          {student?.name || 'Student'}
        </button>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">WELCOME TO OPPORTUNITYAI</span>
            <h1>
              Discover opportunities.<br />
              <span>Unlock your potential.</span>
            </h1>
            <p>
              Welcome, {student?.name}! Explore opportunities compared
              with your skills and interests.
            </p>
            <button
              className="primary-button"
              onClick={() =>
                document.getElementById('opportunities').scrollIntoView({
                  behavior: 'smooth',
                })
              }
            >
              Explore opportunities →
            </button>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span className="stat-icon">🌟</span>
            <div>
              <strong>{opportunities.length}</strong>
              <p>Total Opportunities</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📂</span>
            <div>
              <strong>4</strong>
              <p>Categories</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🤖</span>
            <div>
              <strong>{loading ? 'Loading' : 'Active'}</strong>
              <p>AI Matching</p>
            </div>
          </div>
        </section>

        <section id="opportunities" className="opportunities-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">PERSONALIZED DISCOVERY</span>
              <h2>Explore opportunities</h2>
              <p>Ranked using AI semantic similarity.</p>
            </div>
            <span className="demo-label">DEMO DATA</span>
          </div>

          <div className="category-tabs">
            {categories.map((category) => (
              <button
                key={category.name}
                className={
                  activeCategory === category.name
                    ? 'category-tab active'
                    : 'category-tab'
                }
                onClick={() => setActiveCategory(category.name)}
              >
                {category.icon} {category.name}
              </button>
            ))}
          </div>

          {loading && <p>Loading opportunities...</p>}
          {error && <p role="alert">{error}</p>}

          <div className="opportunity-grid">
            {filteredOpportunities.map((item) => (
              <article
                className="opportunity-card"
                key={item.id}
                onClick={() => {
                  setSelectedOpportunity(item)
                  setPage('details')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                style={{ cursor: 'pointer' }}
              >
                <div className="card-top">
                  <span className="opportunity-icon">✨</span>
                  <span className="match-score">
                    {item.score === null
                      ? 'Not scored'
                      : `${item.score}% similarity`}
                  </span>
                </div>

                <span className="category-label">
                  {item.displayCategory}
                </span>
                <h3>{item.title}</h3>
                <p className="organization">{item.organization}</p>
                <p className="location">📍 {item.location}</p>

                <div className="eligibility">
                  <span className="review-dot"></span>
                  Eligibility: {item.eligibilityStatus.replace('_', ' ')}
                </div>

                <button
                  className="details-button"
                  onClick={(event) => {
                    event.stopPropagation()
                    setSelectedOpportunity(item)
                    setPage('details')
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  View opportunity details →
                </button>
              </article>
            ))}
          </div>
        </section>

        <footer>
          <strong>OpportunityAI</strong>
          <p>Discover more. Learn more. Achieve more.</p>
          <small>Prototype • Demonstration data only</small>
        </footer>
      </main>
    </div>
  )
}

export default App
