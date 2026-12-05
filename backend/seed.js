// Fills the database with sample courses. Run with: npm run seed
require('dotenv').config({ quiet: true });

const mongoose = require('mongoose');
const Course = require('./models/Course');

const courses = [
  {
    title: 'Introduction to Web Development',
    summary: 'Build your first websites with HTML, CSS and JavaScript.',
    description:
      'Start from zero and learn how the web works. You will structure pages with semantic HTML, style them with modern CSS including Flexbox and Grid, and add interactivity with JavaScript. By the end you will have built and published a responsive personal portfolio site.',
    instructor: 'Sarah Nguyen',
    duration: 20,
    category: 'Web Development',
    image: '/images/web-development.svg',
    modules: [
      'How the web works',
      'HTML fundamentals',
      'Styling with CSS',
      'Responsive layouts with Flexbox and Grid',
      'JavaScript basics',
      'Project: personal portfolio',
    ],
  },
  {
    title: 'React for Beginners',
    summary: 'Create fast, reusable user interfaces with React components.',
    description:
      'Learn the most popular front-end library. This course covers components, props, state, hooks and routing, and shows you how to fetch data from an API. You will finish by building a multi-page React application.',
    instructor: 'James Patel',
    duration: 18,
    category: 'Web Development',
    image: '/images/react.svg',
    modules: [
      'Why React?',
      'Components and JSX',
      'Props and state',
      'Hooks: useState and useEffect',
      'Routing with React Router',
      'Fetching data from an API',
    ],
  },
  {
    title: 'Node.js and Express APIs',
    summary: 'Design and build RESTful back-end services with Node and Express.',
    description:
      'Go behind the scenes of modern web apps. You will set up an Express server, design REST endpoints, handle errors, validate input and secure your API. The course ends with a complete API connected to a database.',
    instructor: 'Aisha Mohammed',
    duration: 22,
    category: 'Back-end',
    image: '/images/node-express.svg',
    modules: [
      'Node.js runtime and npm',
      'Express routing and middleware',
      'Designing REST APIs',
      'Error handling and validation',
      'API security basics',
    ],
  },
  {
    title: 'MongoDB Essentials',
    summary: 'Store and query data with MongoDB and Mongoose.',
    description:
      'Learn how document databases work and when to use them. You will model data with schemas, write queries, use indexes for performance and connect a Node.js app to MongoDB Atlas in the cloud.',
    instructor: 'Daniel Kim',
    duration: 15,
    category: 'Databases',
    image: '/images/mongodb.svg',
    modules: [
      'Documents and collections',
      'CRUD operations',
      'Schemas with Mongoose',
      'Indexes and performance',
      'MongoDB Atlas and replica sets',
    ],
  },
  {
    title: 'Cloud Fundamentals with Azure',
    summary: 'Understand cloud computing, scaling and high availability.',
    description:
      'Discover how applications run in the cloud. Topics include virtual machines, load balancers, caching services, availability zones and disaster recovery, with hands-on labs in Microsoft Azure.',
    instructor: 'Emma Wilson',
    duration: 25,
    category: 'Cloud',
    image: '/images/cloud.svg',
    modules: [
      'What is cloud computing?',
      'Virtual machines and app services',
      'Load balancing',
      'Caching with Redis',
      'High availability and disaster recovery',
    ],
  },
  {
    title: 'Data Analysis with Python',
    summary: 'Clean, analyse and visualise data using Python and pandas.',
    description:
      'Turn raw data into insights. You will learn Python basics, then use pandas to clean and explore datasets and Matplotlib to build clear charts. Real-world datasets are used throughout.',
    instructor: 'Liam O\'Connor',
    duration: 30,
    category: 'Data',
    image: '/images/data-analysis.svg',
    modules: [
      'Python basics',
      'Working with pandas DataFrames',
      'Cleaning messy data',
      'Visualising data with Matplotlib',
      'Project: analyse a real dataset',
    ],
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');
  await Course.deleteMany({});
  const created = await Course.insertMany(courses);
  console.log(`Added ${created.length} courses`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seeding failed:', err.message);
  process.exit(1);
});
