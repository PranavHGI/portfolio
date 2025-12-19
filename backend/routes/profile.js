const express = require('express');
const router = express.Router();

/**
 * GET /api/profile
 * Basic profile information used by the frontend.
 * Edit values to match your details.
 */
router.get('/', (req, res) => {
  res.json({
    name: "Pranav Arvind Agalgave",
    title: "Computer Engineering — Python, Cybersecurity, IoT",
    location: "Sangli, India",
    email: "Pranavagalgave4011@gmail.com",
    github: "https://github.com/PranavHGI",
    linkedin: "https://www.linkedin.com/in/pranav-agalgave-b64388296/",
    leetcode: "https://leetcode.com/u/Pranav4011/",
    summary: "Computer Engineering student focused on Python development, cybersecurity practices, and IoT projects.",
    certifications: [
      {
        name: "Cisco Networking Academy Certificate",
        provider: "Cisco NetAcad",
        url: "https://www.netacad.com/certificates/?issuanceId=3cc1a0bf-72de-491a-a427-9c946dfc28f5"
      }
    ]
  });
});

module.exports = router;
