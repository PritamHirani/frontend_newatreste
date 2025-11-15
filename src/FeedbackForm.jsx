// FeedbackForm.jsx - Public Feedback Form
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FeedbackForm.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function FeedbackForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: '',
    rating: 0
  });
  const [hoveredStar, setHoveredStar] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Client-side validation
    if (formData.rating === 0) {
      setMessage('❌ Please select a rating');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('✅ ' + data.message);
        setFormData({ name: '', email: '', mobile: '', message: '', rating: 0 });
      } else {
        setMessage(`❌ ${data.error}`);
      }
    } catch (error) {
      setMessage('❌ Failed to submit feedback. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleStarClick = (rating) => {
    setFormData({ ...formData, rating });
  };

  return (
    <div className="feedback-page">
      <div className="background-animation">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      {/* Admin Button */}
      <button 
        className="admin-access-btn" 
        onClick={() => navigate('/admin')}
        title="Admin Access"
      >
        🔐 Admin
      </button>

      <div className="feedback-container">
        <div className="feedback-header">
          <h1>💬 Share Your Feedback</h1>
          <p>We'd love to hear from you! Your feedback helps us improve.</p>
        </div>

        <form onSubmit={handleSubmit} className="feedback-form">
          <div className="form-group">
            <label>Name <span className="required">*</span></label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email <span className="required">*</span></label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Mobile <span className="required">*</span></label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="10-digit number"
                maxLength="10"
                pattern="[0-9]{10}"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Your Feedback <span className="required">*</span></label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Share your thoughts, suggestions, or concerns..."
              rows="5"
              required
            />
          </div>

          <div className="form-group">
            <label>Rate Your Experience <span className="required">*</span></label>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`star ${star <= (hoveredStar || formData.rating) ? 'active' : ''}`}
                  onClick={() => handleStarClick(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                >
                  ★
                </button>
              ))}
            </div>
            {formData.rating > 0 && (
              <p className="rating-text">
                You rated: {formData.rating} star{formData.rating !== 1 ? 's' : ''}
              </p>
            )}
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner"></span> Submitting...
              </>
            ) : (
              '✨ Submit Feedback'
            )}
          </button>
        </form>

        {message && (
          <div className={`message ${message.includes('✅') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <div className="footer-note">
          <p>🔒 Your information is secure and will only be used to improve our services.</p>
        </div>
      </div>
    </div>
  );
}

export default FeedbackForm;