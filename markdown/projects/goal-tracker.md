---
type: page
title: Goal Tracker
description: Application for tracking and managing personal and professional goals.
image: /assets/img/goal-tracker.png
category: projects
featured: true
date: 2024-09-01
---

## About the Project

A productivity tool to define, track, and manage personal and professional goals. It allows users to create goals with deadlines, monitor progress, and stay focused on priorities.

The application helps break large goals into smaller, manageable tasks, making progress easier to follow and helping users stay motivated over time.

![](/assets/img/goal-tracker.png)

## Why I built it

Large goals are easier to follow when they are broken into smaller, manageable tasks with deadlines.

I wanted one place to do that for my own personal and professional goals. <!-- TODO: revisar -->

## Key decision

The app is a React front end hosted on Netlify. Netlify Functions, Firebase Admin and Google OAuth cover the backend and sign-in.

I kept the server side in serverless functions, next to the front end, so there is no server of my own to maintain. <!-- TODO: revisar -->

![Diagram: the React app signs in with Google OAuth and calls Netlify Functions, which use Firebase Admin](/assets/img/goal-tracker-architecture.svg) <!-- TODO: revisar -->

## What I learned

Showing progress clearly matters as much as recording it: that is what helps people stay motivated over time. <!-- TODO: revisar -->

## Links

- [Live project](https://goal-tracker.lucasmarques.dev)

## Main Technologies

- **React** - JavaScript library for user interfaces
- **TypeScript** - JavaScript with static typing
- **Vite** - Modern build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Page routing
- **TanStack Query** - Asynchronous state management
- **Radix UI** - Accessible and customizable components
- **Firebase Admin** - Backend and authentication
- **Google OAuth** - Sign in with Google
- **Netlify Functions** - Serverless functions
- **Netlify** - Deployment and hosting
