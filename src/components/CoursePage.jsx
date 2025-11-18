import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { coursesData } from '../data';

function CoursePage({ userEmail, onLogout }) {
  const { courseName } = useParams();
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState(null);
  const courseData = coursesData[courseName];

  useEffect(() => {
    if (!courseData) {
      navigate('/dashboard');
    }
  }, [courseData, navigate]);

  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    const handleKeyDown = (e) => {
      if (
        (e.ctrlKey && (e.key === 'c' || e.key === 's' || e.key === 'u')) ||
        (e.metaKey && (e.key === 'c' || e.key === 's'))
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!courseData) {
    return null;
  }

  const handleDayClick = (dayData) => {
    setSelectedDay(dayData);
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="course-page">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>{courseName} Course</h1>
          <div className="header-actions">
            <span className="user-email">Welcome, {userEmail}</span>
            <button onClick={onLogout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="course-content">
        <div className="course-sidebar">
          <button onClick={handleBackToDashboard} className="btn-back">
            ← Back to Dashboard
          </button>

          <div className="days-list">
            <h3>Course Lessons</h3>
            {courseData.map((dayData, index) => (
              <button
                key={index}
                onClick={() => handleDayClick(dayData)}
                className={`day-button ${selectedDay?.day === dayData.day ? 'active' : ''}`}
              >
                <span className="day-number">{dayData.day}</span>
                <span className="day-title">{dayData.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="video-section">
          {selectedDay ? (
            <div className="video-player-container">
              <h2 className="video-title">
                {selectedDay.day}: {selectedDay.title}
              </h2>
              <div className="video-wrapper">
                <iframe
                  src={`${selectedDay.url}?controls=1&modestbranding=1&rel=0&showinfo=0`}
                  title={selectedDay.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="video-iframe"
                ></iframe>
              </div>
              <div className="video-info">
                <p className="protection-notice">
                  🔒 This video is protected. Right-click and downloads are disabled.
                </p>
              </div>
            </div>
          ) : (
            <div className="no-video-selected">
              <div className="placeholder-content">
                <h2>Welcome to {courseName} Course</h2>
                <p>Select a lesson from the sidebar to start learning</p>
                <div className="course-stats">
                  <div className="stat-item">
                    <span className="stat-number">{courseData.length}</span>
                    <span className="stat-label">Total Lessons</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CoursePage;
