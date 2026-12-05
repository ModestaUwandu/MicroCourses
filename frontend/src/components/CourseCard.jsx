import { Link } from 'react-router-dom';

// Reusable card that shows one course on the home page
function CourseCard({ course }) {
  return (
    <div className="course-card">
      <img src={course.image} alt={course.title} className="course-image" />
      <div className="course-card-body">
        <h2>{course.title}</h2>
        <p>{course.summary}</p>
        <p className="hours">{course.duration} hours to complete</p>
        <Link to={`/courses/${course._id}`} className="button">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default CourseCard;
