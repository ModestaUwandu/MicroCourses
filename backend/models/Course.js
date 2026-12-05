const mongoose = require('mongoose');

// Course schema - the five fields from the brief are required.
// image, summary and modules are extra fields used by the React pages.
const courseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    instructor: { type: String, required: true },
    duration: { type: Number, required: true }, // hours to complete
    category: { type: String, required: true },
    summary: String,  // short description for the home page
    image: String,    // path to the course image
    modules: [String] // list of modules/lessons
});

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
