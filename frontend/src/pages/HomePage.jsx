import { useEffect, useState } from 'react';
import axios from 'axios';
import API_URL from '../api.js';
import CourseCard from '../components/CourseCard.jsx';

function HomePage() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Get all courses from the back-end when the page loads
  useEffect(() => {
    axios.get(`${API_URL}/courses`)
      .then((response) => {
        setCourses(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Could not load courses. Is the back-end server running?');
        setLoading(false);
      });
  }, []);

  // Only show courses whose title or category matches the search box
  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.category.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading courses...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <h1>Our Courses</h1>

      <input
        type="text"
        className="search"
        placeholder="Search courses by title or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredCourses.length === 0 && <p>No courses match your search.</p>}

      <div className="course-grid">
        {filteredCourses.map((course) => (
          <CourseCard key={course._id} course={course} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
