# Project Notes (for my reflection report)

Notes I keep while building, so I can write the "Problem-solving" and
"Achievements" parts of the report at the end.

## Progress

- [x] MongoDB Atlas account and free cluster (Cluster0, Sydney)
- [x] Backend - Express server, Course model, GET /courses, GET /courses/:id, POST /courses
- [x] Sample courses added to the database (seed.js)
- [x] Simple caching with cache clearing on POST
- [x] Frontend - home page and course detail page (React + Vite)
- [x] Connect frontend to backend (axios calls in HomePage.jsx and CourseDetailPage.jsx)
- [x] Search box on home page (filters by title or category)
- [x] Responsive: 1 column on phone, 2 on tablet, 3 on desktop (CSS Grid)
- [x] Report - report/MicroCourses_Project_Report.docx (screenshots + GitHub link added)
- [x] README.md
- [x] GitHub repository - https://github.com/ModestaUwandu/MicroCourses
- [x] Video - not needed (teacher said no video)

## Challenges and how I solved them

1. **Keeping the database password safe.** The MongoDB connection string
   contains my password. I put it in a `.env` file and added `.env` to
   `.gitignore` so it is never uploaded to GitHub. I added `.env.example`
   so others can see what settings are needed.

2. **Create React App is no longer recommended.** The brief says to use
   Create React App, but it is deprecated and no longer maintained. I used
   Vite instead, which is what our course examples use (topics 1, 3 and 6).

3. **Handling errors.** If someone sends a POST without the required fields,
   or asks for a course with an invalid id, the server could crash. I used
   `try/catch` and `required: true` in the schema so the API sends back a
   clear error message instead.

4. **Front-end and back-end run on different ports.** React runs on port
   5173 and Express on port 5000, so the browser blocked the requests at
   first (CORS). I added the `cors` package to the Express server to allow
   the React app to call the API.

5. **Showing friendly messages while data loads or if it fails.** If the
   back-end is not running, the page would just be blank. I added
   "Loading..." and error messages using `useState`, so the user knows what
   is happening.

## Results worth mentioning

- First request for the course list comes from MongoDB; repeat requests come
  from the cache (the server console shows "served from DATABASE" then
  "served from CACHE"), so they are faster.
- When a new course is added, the cache is cleared so users never see an old
  list (cache invalidation).
