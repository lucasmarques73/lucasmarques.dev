---
type: page
title: Goal Tracker
description: Application for tracking and managing personal and professional goals.
image: /assets/img/goal-tracker.png
category: projects
featured: true
date: 2026-01-07
---

## About the Project

A productivity tool to define, track, and manage personal and professional goals. It allows users to create goals with deadlines, monitor progress, and stay focused on priorities.

You set a target and a deadline, record each time you do it, and see how close you are to the goal.

![](/assets/img/goal-tracker.png)

## Why I built it

I built it for myself, to keep count of goals I set day to day: going to the gym 150 times in a year, watching one AI video a day, playing footvolley three times a week.

I wasn't using anything before, and the hard part was remembering how many times I had done something, especially for a goal as big as 150 times a year. Now I mark the day I did it, and the app shows my count against the target.

## Key decision

Keep it simple and free to run. The app is a React PWA that calls a few routes I created with Netlify Functions, and Firebase stores the data. Everything runs on free plans.

Sign-in uses Google OAuth, and the backend verifies the Google token before letting anyone in. Access is limited to an allowlist, since I built it for personal use.

![Diagram: the React PWA calls Netlify Functions, which store data in Firebase. The user signs in with Google OAuth in the app, and the functions verify the token.](/assets/img/goal-tracker-architecture.svg)

## What I learned

I built this project with AI coding tools, so the biggest challenge was guiding the AI to follow the right steps and deliver a quality project.

## Links

- [Live project](https://goal-tracker.lucasmarques.dev)

## Main Technologies

- **React** - JavaScript library for user interfaces
- **TypeScript** - JavaScript with static typing
- **Vite** - Modern build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **PWA** - Installable on the phone's home screen
- **React Router** - Page routing
- **TanStack Query** - Asynchronous state management
- **Radix UI** - Accessible and customizable components
- **Firebase Admin** - Data storage with Firestore
- **Google OAuth** - Sign in with Google
- **Netlify Functions** - Serverless functions
- **Hono** - Web framework for the API routes
- **Zod** - Schema validation
- **Netlify** - Deployment and hosting
