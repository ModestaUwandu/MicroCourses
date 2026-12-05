const express = require('express');
const Course = require('../models/Course');

const router = express.Router();

// Simple in-memory cache.
// The first request gets the data from MongoDB and saves a copy here.
// Later requests get the saved copy, which is much faster.
let cache = {};

// GET /courses - get all courses
router.get('/', async (req, res) => {
    try {
        if (cache.allCourses) {
            console.log('GET /courses - served from CACHE');
            return res.json(cache.allCourses);
        }

        const courses = await Course.find({});
        cache.allCourses = courses;
        console.log('GET /courses - served from DATABASE');
        res.json(courses);
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Error retrieving courses' });
    }
});

// GET /courses/:id - get one course by its id
router.get('/:id', async (req, res) => {
    try {
        const id = req.params.id;

        if (cache[id]) {
            console.log(`GET /courses/${id} - served from CACHE`);
            return res.json(cache[id]);
        }

        const course = await Course.findById(id);
        if (!course) {
            return res.status(404).send({ error: 'Course not found' });
        }

        cache[id] = course;
        console.log(`GET /courses/${id} - served from DATABASE`);
        res.json(course);
    } catch (error) {
        console.error(error);
        res.status(400).send({ error: 'Invalid course id' });
    }
});

// POST /courses - add a new course
router.post('/', async (req, res) => {
    try {
        const newCourse = new Course(req.body);
        await newCourse.save();

        // Cache invalidation: the course list has changed, so clear the cache
        cache = {};
        console.log('New course added - cache cleared');

        res.status(201).send(newCourse);
    } catch (error) {
        console.error(error);
        res.status(400).send({ error: 'Could not add course. Check all required fields are filled in.' });
    }
});

module.exports = router;
