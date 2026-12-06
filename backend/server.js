const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config({ quiet: true });

const courseRoutes = require('./routes/courses');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());         // allow the React app to call this API
app.use(express.json()); // read JSON from request bodies

// Stop with a clear message if the .env file is missing
if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI not found. Create a .env file in the backend folder (see README).');
    process.exit(1);
}

// MongoDB connection (connection string is kept in the .env file)
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.error('MongoDB connection error:', error));

// Course routes: GET /courses, GET /courses/:id, POST /courses
app.use('/courses', courseRoutes);

// Start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
