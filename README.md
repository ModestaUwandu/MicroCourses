# MicroCourses

A full-stack MERN (MongoDB, Express, React, Node.js) web application for **MicroCourses**, a fictional online learning platform. Users can browse and search courses and view the details of each course.

This project was built for the Back-end Web Development micro-credential assessment.

## Features

- **Home page** - list of courses with image, title, short description, hours to complete and a "View Details" button
- **Search** - filter courses by title or category as you type
- **Course detail page** - title, image, instructor, category, duration, full description, list of modules and an "Enrol Now" button
- **Responsive, mobile-first design** - 1 column on phones, 2 on tablets, 3 on desktops (CSS Grid and Flexbox)
- **REST API** built with Express and MongoDB
- **Caching** - repeat requests are served from memory instead of the database

## Project structure

```
MicroCourses/
  backend/                 Express + MongoDB API
    server.js              starts the server and connects to MongoDB
    models/Course.js       course data model
    routes/courses.js      API endpoints and caching
    seed.js                adds sample courses
    .env.example           settings needed to run the server
  frontend/                React app (Vite)
    src/App.jsx            routing
    src/api.js             back-end address
    src/components/        Header, CourseCard
    src/pages/             HomePage, CourseDetailPage
    src/index.css          responsive styles
    public/images/         course images
```

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/courses` | Get a list of all courses |
| GET | `/courses/:id` | Get the details of one course |
| POST | `/courses` | Add a new course |

Example POST body:

```json
{
  "title": "Intro to Git",
  "description": "Learn version control with Git and GitHub.",
  "instructor": "Alex Lee",
  "duration": 6,
  "category": "Tools"
}
```

`title`, `description`, `instructor`, `duration` (hours) and `category` are required. `summary`, `image` and `modules` are optional.

## How to run the project locally

### What you need

- [Node.js](https://nodejs.org) (version 20 or newer)
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account and cluster

### 1. Set up the back-end

```bash
cd backend
npm install
```

Copy `.env.example` to a new file called `.env` and add your MongoDB Atlas connection string:

```
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/microcourses?retryWrites=true&w=majority
```

Add the sample courses to the database (only needed once):

```bash
npm run seed
```

Start the server:

```bash
npm run dev
```

The API runs at http://localhost:5000 (try http://localhost:5000/courses).

### 2. Set up the front-end

Open a **second terminal**:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

> Note: the brief asks for Create React App, but it is deprecated and no longer maintained, so this project uses **Vite** (as used in the course examples). The React code is the same; routing is set up in `App.jsx`.

## Caching, load balancing and high availability

Full details are in the project report. In short:

### Caching

- **Implemented:** a simple in-memory cache in `routes/courses.js`. The first request gets data from MongoDB and saves it; later requests are served from the cache. The terminal shows `served from DATABASE` or `served from CACHE`. In testing, cached requests took about 3-4 ms compared to 42-84 ms from the database.
- **Cache invalidation:** the cache is cleared whenever a new course is added with `POST /courses`.
- **Plan for large numbers of courses:** use Redis as a shared cache for all servers, add an expiry time (TTL) to cached data, add pagination, and use a CDN for images.

### Load balancing

Run several copies of the Express server (for example with PM2 cluster mode or several cloud servers) behind a load balancer such as Nginx or Azure Load Balancer. The load balancer shares requests between the servers (round robin) and uses health checks to stop sending traffic to a server that is down. The servers share one Redis cache and one MongoDB database, so any server can answer any request.

### High availability

- **Back-end:** at least two servers in different Availability Zones behind the load balancer, automatic restarts with PM2, monitoring and alerts, and a standby copy in a second region for disasters.
- **MongoDB:** a replica set (one primary and two secondaries) that automatically picks a new primary if one fails. MongoDB Atlas already runs clusters as replica sets. In production, use a paid tier for automatic backups and spread members across zones or regions.

## Technologies

MongoDB Atlas, Mongoose, Express, Node.js, React, Vite, React Router, axios, cors, dotenv, nodemon

## Author

Modesta Uwandu
