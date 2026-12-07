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

- [Node.js](https://nodejs.org) (version 20.19 or newer)
- The `backend/.env` file (see below)

### The .env file and database login

The back-end needs a file called `.env` inside the `backend` folder. It holds the MongoDB Atlas connection string, which includes the database username and password.

**For marking:** the complete `backend/.env` file is included in both the Component 2 and Component 3 zips submitted through OpenLearning. If you start from this GitHub repository, copy that `.env` file into the `backend` folder. The password is not stored on GitHub for security.

Database details:

| | |
|---|---|
| Username | `marker` |
| Password | in the `.env` file in the submitted zips (also sent by email) |
| Cluster host | `cluster0.nb9kbam.mongodb.net` |
| Database | `microcourses` |

`backend/.env.example` shows the format with the real host and username:

```
PORT=5000
MONGODB_URI=mongodb+srv://marker:<password>@cluster0.nb9kbam.mongodb.net/microcourses?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173
```

The same steps are also in `HOW TO RUN.txt`. If the `.env` file is missing, the server stops with the message `MONGODB_URI not found`.

### 1. Set up the back-end

```bash
cd backend
npm install
```

The database already has the 6 sample courses. If you use your own empty database, add them with (only needed once):

```bash
npm run seed
```

Start the server:

```bash
npm run dev
```

Wait until the terminal shows `Connected to MongoDB`. The API runs at http://localhost:5000 (try http://localhost:5000/courses).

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
