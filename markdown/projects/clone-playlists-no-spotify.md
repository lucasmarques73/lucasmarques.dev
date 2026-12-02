---
type: page
category: projects
title: Clone Spotify Playlists
description: Clone any public Spotify playlist to your account, with the option to choose which tracks to include.
image: /assets/img/clone-spotify-playlists.png
date: 2020-08-19
---

**Note:** the Spotify sign-in is not working at the moment, so the live app can't clone playlists.

## About the Project

A web application that allows you to clone public Spotify playlists to your personal account. You can select which tracks to include in the new playlist, making playlist creation more practical and personalized.

Project built to study and practice [React](https://react.dev) and [NextJS](https://nextjs.org), consuming the Spotify API to search and create new playlists.

![](/assets/img/clone-spotify-playlists-full.png)

## Why I built it

I sometimes find a good playlist but want to leave some songs out and add a few of my own. I can't edit other people's playlists, so I copied them to my account and made the changes I wanted there.

It was also a way to study and practice React and Next.js with a real API.

## Key decision

Next.js with Vercel let me have the front end and the back end together. The app uses API Routes to connect to Spotify from the back end, and they run as functions on Vercel.

## What I learned

I learned Styled Components and got better at testing the front end with Jest.

## Links

- [Live project](https://clone-spotify-playlists.vercel.app) (sign-in not working at the moment)
- [Source code on GitHub](https://github.com/lucasmarques73/clone-spotify-playlists)

## Main Technologies

- **React** - JavaScript library for building user interfaces
- **Next.js** - React framework for production
- **Styled Components** - Styling with CSS-in-JS
- **Jest** - Testing framework
- **Spotify API** - Integration with Spotify services
- **Vercel** - Deployment and hosting
