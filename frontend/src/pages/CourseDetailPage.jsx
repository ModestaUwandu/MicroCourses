import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../api.js';

function CourseDetailPage() {
  const { id } = useParams(); // course id from the URL
  const [course, setCourse] = useState(null);
  const [error, setError] = useState('');
  const [enrolled, setEnrolled] = useState(false);

  // Get this course from the back-end
  useEffect(() => {
    axios.get(`${API_URL}/courses/${id}`)
      .then((response) => setCourse(response.data))
      .catch((err) => {
        console.error(err);
        setError('Course not found.');
      });
  }, [id]);

  if (error) return <p className="error">{error} <Link to="/">Back to courses</Link></p>;
  if (!course) return <p>Loading course...</p>;

  return (
    <div className="course-detail">
      <Link to="/" className="back-link">&larr; Back to courses</Link>

      <h1>{course.title}</h1>
      <img src={course.image} alt={course.title} className="detail-image" />

      <div className="detail-info">
        <p><strong>Instructor:</strong> {course.instructor}</p>
        <p><strong>Category:</strong> {course.category}</p>
        <p><strong>Duration:</strong> {course.duration} hours</p>
      </div>

      <h2>About this course</h2>
      <p>{course.description}</p>

      <h2>Modules</h2>
      <ol className="module-list">
        {course.modules.map((module, index) => (
          <li key={index}>{module}</li>
        ))}
      </ol>

      {enrolled ? (
        <p className="success">You are enrolled in {course.title}!</p>
      ) : (
        <button className="button" onClick={() => setEnrolled(true)}>
          Enrol Now
        </button>
      )}
    </div>
  );
}

export default CourseDetailPage;
