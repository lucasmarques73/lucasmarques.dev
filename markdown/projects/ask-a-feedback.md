---
type: page
title: Ask a Feedback
description: Personal tool to request feedback from coworkers and keep it all in one place.
image: /assets/img/ask-a-feedback.png
category: projects
featured: true
date: 2026-01-13
---

## About the Project

A web application to request feedback from people I work with and keep all the answers in one place.

![](/assets/img/ask-a-feedback.png)

## Why I built it

The idea came when a friend asked me for feedback through a tool from her company, where she could manage everything she received. I wanted a tool of my own, so I could collect feedback from coworkers throughout my whole career.

The feedback I received in the past got lost because I had nowhere to keep it, and today I can't look back and see how I evolved. I have already sent requests to some coworkers, and now I can see the year's feedback in one place, without depending on anyone to ask for it.

## Key decision

The tool belongs to me, not to a company, so the history stays with me.

The flow is simple: I create a form with questions in Portuguese or English, build a contact list with each person's name and language, and start a campaign that combines the two. Each contact gets an email and answers, and I read the responses in the app. Sign-in is limited to an allowlist, since I built it for personal use.

## What I learned

I also built this project with AI coding tools. It added two challenges: sending emails, which I do with Resend, and working with a different database. I started with Firebase and moved to Turso because I wanted to try a free tool where I could host a relational database instead of a non-relational one.

The project also has automated tests, which run before every push.

## Links

- [Live project](https://ask-a-feedback.lucasmarques.dev)

## Main Technologies

- **React** - JavaScript library for user interfaces
- **TypeScript** - JavaScript with static typing
- **Vite** - Modern build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Page routing
- **TanStack Query** - Asynchronous state management
- **Radix UI** - Accessible and customizable components
- **Turso** - SQLite database
- **Drizzle ORM** - Database access and migrations
- **Better Auth** - Authentication
- **Google OAuth** - Sign in with Google
- **Resend** - Email delivery
- **Netlify Functions** - Serverless functions
- **Hono** - Web framework for the API routes
- **Zod** - Schema validation
- **Netlify** - Deployment and hosting
