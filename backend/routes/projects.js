const express = require('express');
const router = express.Router();

/**
 * GET /api/projects
 * Static list of projects. You can later replace this with GitHub API fetch or DB.
 */
const projects = [
  {
    id: 1,
    title: "AI Voice Changer",
    desc: "RVC-based prototype built during a 24-hour hackathon",
    link: "https://github.com/PranavHGI/AI-Voice-Changer"
  },
  {
    id: 2,
    title: "Ice-Cream Selling App (Flutter)",
    desc: "E-commerce style app with PHP backend and XAMPP integration",
    link: "https://github.com/PranavHGI/IceCreamApp"
  }
];

router.get('/', (req, res) => res.json(projects));

module.exports = router;
