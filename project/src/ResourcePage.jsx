import { useParams, Link } from 'react-router-dom'
import { 
  FaBrain, 
  FaLightbulb, 
  FaGamepad, 
  FaTimes, 
  FaQuoteRight,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from 'react-icons/fa'

const resourceContent = {
  'mental-health-videos': {
    title: 'Mental Health Videos',
    content: (
      <div className="content-grid">
        <div className="content-card">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxZ62ybqRR0wkhC6vI3bOMVxMhuXSwvtBEHQ&s" alt="Understanding Anxiety" />
          <h3>Why is life tough?</h3>
          <p>Join us on a journey that unveils the secret to overcoming life's obstacles and achieving unparalleled success. </p>
          <a href="https://www.youtube.com/watch?v=z97_vajw-Do" target="_blank" rel="noopener noreferrer" className="content-link">Watch Video</a>
        </div>
        <div className="content-card">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2sb4nhNhzke7PTMV5PIG_uQlQqM9mK4lQHg&s" alt="Meditation Basics" />
          <h3>Mental Health Days</h3>
          <p> Hailey Hardcastle explains why schools should offer mental health days and allow students time to practice emotional hygiene without stigma. </p>
          <a href="https://www.youtube.com/watch?v=1qq7lDL-bzY" className="content-link">Watch Video</a>
        </div>
        <div className="content-card">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2Nw1fZAxUjVGmfhIcCkQ3bklmhgAwGCTAmA&s" />
          <img height="30" width="30"></img>
          <h3>Believe in yourself</h3>
          <p>This is a reminder to never give up on your dreams and always have faith in your abilities.</p>
          <a href="https://www.youtube.com/watch?v=q01E63DwN1c" target="_blank" rel="noopener noreferrer" className="content-link">Watch Video</a>
        </div>
      </div>
    )
  },
  'professionals': {
    title: 'Mental Health Professionals',
    content: (
      <div className="content-grid">
        <div className="content-card">
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&h=300" alt="Dr. Sarah" className="profile-image" />
          <h3>Dr. Sarah Johnson</h3>
          <p>Clinical Psychologist</p>
          <p>Specializes in student mental health</p>
          <a href="https://instagram.com/drsarah" target="_blank" rel="noopener noreferrer" className="content-link">Follow on Instagram</a>
        </div>
        <div className="content-card">
          <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&h=300" alt="Dr. Michael" className="profile-image" />
          <h3>Dr. Michael Chen</h3>
          <p>Mental Health Counselor</p>
          <p>Expert in anxiety and stress management</p>
          <a href="https://instagram.com/drmichael" target="_blank" rel="noopener noreferrer" className="content-link">Follow on Instagram</a>
        </div>
        <div className="content-card">
          <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=300&h=300" alt="Dr. Emily" className="profile-image" />
          <h3>Dr. Emily Martinez</h3>
          <p>Student Counselor</p>
          <p>Specializes in academic pressure and burnout</p>
          <a href="https://instagram.com/dremily" target="_blank" rel="noopener noreferrer" className="content-link">Follow on Instagram</a>
        </div>
      </div>
    )
  },
  'motivational-quotes': {
    title: 'Motivational Quotes',
    content: (
      <div className="content-grid">
        <div className="content-card">
          <FaQuoteRight className="section-icon" />
          <h3>"Believe you can and you're halfway there."</h3>
          <p>- Theodore Roosevelt</p>
        </div>
        <div className="content-card">
          <FaQuoteRight className="section-icon" />
          <h3>"The future belongs to those who believe in the beauty of their dreams."</h3>
          <p>- Eleanor Roosevelt</p>
        </div>
        <div className="content-card">
          <FaQuoteRight className="section-icon" />
          <h3>"You are never too old to set another goal or to dream a new dream."</h3>
          <p>- C.S. Lewis</p>
        </div>
      </div>
    )
  },
  'books': {
    title: 'Book Recommendations',
    content: (
      <div className="content-grid">
        <div className="content-card book-card">
          <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=300&h=400" alt="Book cover" />
          <h3>The Anxiety Toolkit</h3>
          <p>Practical strategies for managing anxiety</p>
          <a href="https://amazon.com/example1" target="_blank" rel="noopener noreferrer" className="content-link">Get the Book</a>
        </div>
        <div className="content-card book-card">
          <img src="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=300&h=400" alt="Book cover" />
          <h3>Mindful Learning</h3>
          <p>Techniques for focused studying</p>
          <a href="https://amazon.com/example2" target="_blank" rel="noopener noreferrer" className="content-link">Get the Book</a>
        </div>
        <div className="content-card book-card">
          <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=300&h=400" alt="Book cover" />
          <h3>Student Wellness Guide</h3>
          <p>Comprehensive guide to mental health</p>
          <a href="https://amazon.com/example3" target="_blank" rel="noopener noreferrer" className="content-link">Get the Book</a>
        </div>
      </div>
    )
  },
  'success-stories': {
    title: 'Success Stories',
    content: (
      <div className="content-grid">
        <div className="success-story-card">
          <h3>From Anxiety to Achievement</h3>
          <p className="success-story-quote">"I struggled with severe anxiety during my first year of college. Through therapy and support, I learned to manage my anxiety and graduated with honors. Now I'm pursuing my dream career in psychology."</p>
          <p className="success-story-author">- Sarah Chen, Psychology Graduate</p>
        </div>
        <div className="success-story-card">
          <h3>Overcoming Depression</h3>
          <p className="success-story-quote">"Depression made me feel like giving up on my studies. With professional help and a strong support system, I found my passion again. Today, I'm a successful software engineer and mental health advocate."</p>
          <p className="success-story-author">- James Rodriguez, Software Engineer</p>
        </div>
        <div className="success-story-card">
          <h3>Finding Balance</h3>
          <p className="success-story-quote">"Balancing academics and mental health seemed impossible. Learning proper self-care and stress management techniques changed everything. I'm now thriving in medical school."</p>
          <p className="success-story-author">- Emma Thompson, Medical Student</p>
        </div>
      </div>
    )
  },
  'study-techniques': {
    title: 'Study Techniques',
    content: (
      <div className="content-grid">
        <div className="study-technique-card">
          <h3>Pomodoro Technique</h3>
          <ul className="study-technique-steps">
            <li>Study for 25 minutes</li>
            <li>Take a 5-minute break</li>
            <li>Repeat 4 times</li>
            <li>Take a longer 15-30 minute break</li>
          </ul>
        </div>
        <div className="study-technique-card">
          <h3>Active Recall</h3>
          <ul className="study-technique-steps">
            <li>Read the material</li>
            <li>Close your books</li>
            <li>Write what you remember</li>
            <li>Check and fill gaps</li>
          </ul>
        </div>
        <div className="study-technique-card">
          <h3>Mind Mapping</h3>
          <ul className="study-technique-steps">
            <li>Write main topic in center</li>
            <li>Branch out related concepts</li>
            <li>Add details to branches</li>
            <li>Use colors and images</li>
          </ul>
        </div>
      </div>
    )
  },
  'mood-games': {
    title: 'Mood Boosting Games',
    content: (
      <div className="content-grid">
        <div className="game-card">
          <img src="https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?auto=format&fit=crop&w=300&h=200" alt="Stardew Valley" />
          <h3>Stardew Valley</h3>
          <p>A peaceful farming simulation game that helps reduce stress</p>
          <a href="https://www.stardewvalley.net" target="_blank" rel="noopener noreferrer" className="content-link">Play Now</a>
        </div>
        <div className="game-card">
          <img src="https://images.unsplash.com/photo-1580234811497-9df7fd2f357e?auto=format&fit=crop&w=300&h=200" alt="Journey" />
          <h3>Journey</h3>
          <p>A beautiful adventure game focused on emotional connection</p>
          <a href="https://thatgamecompany.com/journey" target="_blank" rel="noopener noreferrer" className="content-link">Play Now</a>
        </div>
        <div className="game-card">
          <img src="https://images.unsplash.com/photo-1580327332925-a10e6cb11baa?auto=format&fit=crop&w=300&h=200" alt="Flower" />
          <h3>Flower</h3>
          <p>A relaxing game about the journey of a flower petal</p>
          <a href="https://thatgamecompany.com/flower" target="_blank" rel="noopener noreferrer" className="content-link">Play Now</a>
        </div>
      </div>
    )
  
  },
  'expert-directory': {
    title: 'Mental Health Expert Directory',
    content: (
      <div className="content-grid">
        <div className="expert-card">
          <h3>Ms. Divija Bhasin</h3>
          <p>Counseling Psychologist</p>
          <div className="expert-details">
            <p><FaEnvelope />info1@csrindia.org</p>
            <p><FaPhone />+91 01146131929</p>
            <p><FaMapMarkerAlt />New Delhi<br />India</p>
          </div>
        </div>
        <div className="expert-card">
          <h3>Ms. Ipsa James</h3>
          <p>Psychotherapist and Counselor</p>
          <div className="expert-details">
            <p><FaEnvelope />info1@csrindia.org</p>
            <p><FaPhone />+91 01146131729</p>
            <p><FaMapMarkerAlt />Bombay<br />India</p>
          </div>
        </div>
        <div className="expert-card">
          <h3>Dr. Maria Garcia</h3>
          <p>Counseling Psychologist, PsyD</p>
          <div className="expert-details">
            <p><FaEnvelope /> maria.garcia@email.com</p>
            <p><FaPhone /> (555) 345-6789</p>
            <p><FaMapMarkerAlt /> 789 Counseling Center<br />Chicago, IL 60601</p>
          </div>
        </div>
      </div>
    )
  }
}

function ResourcePage() {
  const { resourceId } = useParams()
  const resource = resourceContent[resourceId]

  if (!resource) {
    return <div>Resource not found</div>
  }

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <Link to="/dashboard" className="logo">
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          SoulHeal
        </Link>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <div className="content-header">
            <h2 className="section-title">{resource.title}</h2>
            <Link to="/dashboard" className="close-content">
              <FaTimes />
            </Link>
          </div>
          {resource.content}
        </div>
      </div>
    </div>
  )
}

export default ResourcePage