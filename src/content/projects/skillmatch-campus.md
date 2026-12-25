---
title: SkillMatch Campus
order: 1
tier: flagship
meta: Team project · Team Leader & Backend · 2026
award: Semifinalist, STACK 2026 (GDGoC ITB)
summary: A web app where students find teammates for competitions, projects and study groups. Every applicant gets a 0–100 match score with readable reasons, so team leads can see why someone fits.
points:
  - "Designed the rule-based scoring service: six weighted parts (skills, level, schedule, goals and more)."
  - Accepting applicants runs in a database transaction with row locks, so a role never goes over quota.
  - 96 PHPUnit tests; deployed with Docker Compose at skillcampus.tech.
stack: [Laravel 13, React 19, TypeScript, PostgreSQL, Docker]
repo: https://github.com/Shevanka/SkillMatch-Campus
live: https://skillcampus.tech
images:
  - src: ../../assets/projects/skillmatch-score.png
    alt: SkillMatch Campus role page showing the match score broken into six parts, each with its points, and the list of reasons below.
demoVideo: skillmatch-demo
---
