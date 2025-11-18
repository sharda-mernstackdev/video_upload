import { useNavigate } from 'react-router-dom';
import { courseDescriptions } from '../data';

function CourseList({ userEmail, onLogout }) {
  const navigate = useNavigate();
  const courses = ['HTML', 'CSS', 'JavaScript', 'jQuery', 'React'];

  const courseIcons = {
    HTML: '🌐',
    CSS: '🎨',
    JavaScript: '⚡',
    jQuery: '📦',
    React: '⚛️'
  };

  const handleViewCourse = (courseName) => {
    navigate(`/course/${courseName}`);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>My Courses</h1>
          <div className="header-actions">
            <span className="user-email">Welcome, {userEmail}</span>
            <button onClick={onLogout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="courses-grid">
          {courses.map((course) => (
            <div key={course} className="course-card">
              <div className="course-icon">{courseIcons[course]}</div>
              <h3 className="course-title">{course}</h3>
              <p className="course-description">
                {courseDescriptions[course]}
              </p>
              <button
                onClick={() => handleViewCourse(course)}
                className="btn-view-course"
              >
                View Course
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CourseList;
