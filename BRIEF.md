# Portfolio Brief

## Goal
Static portfolio site to help me get hired as a backend developer
(PHP/Laravel). Hosted on Netlify. Plain HTML, CSS, vanilla JS. No frameworks,
no build step. I want to be able to read and edit the code myself.

## How to work with me
- Plan first (pages, folder structure) and wait for my approval
- Build one section at a time, then stop so I can review
- Explain the "why" behind key choices, briefly
- My HTML/CSS is beginner+, so keep the code simple
- Never invent experience, metrics or features. Leave a TODO

## About me
- Name: Siddhartha Sinha
- Title: Backend Developer (PHP / Laravel)
- Location: Durgapur, West Bengal. TODO: remote / relocation preference
- Bio notes: BTech graduate, backend focus with PHP, Laravel and MySQL.
  Java and Python background from BTech. Springer publication.
  Studying at Webskitter Academy.
- Links: GitHub (TODO: confirm github.com/notSinhaSid), LinkedIn (https://www.linkedin.com/in/siddhartha-sinha-98a4a322b/),
  TODO: email
- Resume: assets/resume.pdf

## Skills
- Comfortable with: PHP, Laravel, MySQL, PDO, REST APIs, Sanctum, Git, Bootstrap 5
- Also used: Tailwind, jQuery/AJAX, Bruno, Postman
- Currently learning: MongoDB, JavaScript

## Projects (strongest first)

### 1. HRMS (internship project, in progress)
- What it does: HR management system
- Stack: Laravel, MySQL, Blade, Bootstrap
- Built so far: role-based access control, forced password change,
  login rate limiting, departments, designations, employee management,
  offboarding, audit trail, attendance check-in/out with late and half-day rules
- In progress: attendance corrections with approval
- Testing: feature tests (72 tests / 330 assertions as of 4 Dec 2026)
- Hardest problem: TODO (in my own words)
- Key decisions (TODO: add why in my own words):
  - Attendance: one row per employee per date, enforced by a unique index
  - Times stored in UTC, converted to Asia/Kolkata for work date and display
  - Corrections kept in a separate table; attendance changes only on approval
- Links / screenshots: TODO, only if I'm allowed to share. Dummy data only
- Do NOT mention payroll, leave or other unbuilt modules

### 2. Recrivo (applicant tracking system for recruiting agencies)
- Stack: Laravel 13, MySQL, Tailwind, Alpine.js, Sanctum, Docker
- Features: multi-tenant, roles, pipeline stages, audit log, small REST API
- Deployed: Render + Aiven MySQL
- Live: https://recruitment-crm-project.onrender.com
  (free tier, first load can be slow)
- Code: https://github.com/notSinhaSid/Recruitment_CRM_project
- Note: built with AI guidance. TODO: list the parts I can explain confidently

### BlogCMS (separate from the Blog REST API below)
- Full project: multi-author blog in plain PHP 8, PDO, MySQL, Bootstrap 5.
  Same project as "Personal Blog Platform" on the resume (2026/03 – 2026/06)
- Live on the web. TODO: live link and GitHub link

### 3. Blog REST API (learning project, API only)
- Stack: Laravel 13, Sanctum, MySQL
- Features: versioned API, policies, tags (many-to-many), rate limiting,
  service and repository layers, third-party content moderation on post creation
- Link: TODO

## Design
- Feel: clean, minimal, professional
- Colours: neutral base, one accent colour (suggest options)
- Dark/light mode: yes, using CSS variables
- Must look good on mobile

## Sections
Hero → About → Skills → Projects (HRMS as a case study) → Publication → Contact

## Technical requirements
- Semantic HTML, accessible (alt text, contrast, keyboard nav)
- Fast: no heavy libraries, optimised images
- SEO basics: title, meta description, Open Graph tags
- Contact: Netlify Forms, with a visible email link as fallback

## Done when
- Works at 360px width
- Fully usable by keyboard
- Lighthouse scores 90+