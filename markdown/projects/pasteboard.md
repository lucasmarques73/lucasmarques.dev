---
type: page
category: projects
title: Pasteboard
description: A shared board to move text and images between computers and phone.
image: /assets/img/pasteboard.png
featured: true
date: 2026-11-22
---

## About the Project

A single board for text and one image. Paste something, it saves automatically, and you can open the page on another device to copy it.

![Pasteboard screen with a text editor and the Clear and Copy text buttons](/assets/img/pasteboard.png)

## Why I built it

I wanted to copy and paste between my work computer, my phone and my personal computer. I also built this one with AI coding tools.

## Key decision

Keep it very simple: no login and no history, only the latest text and one image. I also used the project to try Netlify Blobs, which stores the content.

The trade-off is that the board is public. Anyone with the link can read, change or clear it, so it is not a place for passwords or private messages.

## Links

- [Live project](https://cp.lucasmarques.dev)

## Main Technologies

- **React** - JavaScript library for user interfaces
- **TypeScript** - JavaScript with static typing
- **Vite** - Modern build tool and development server
- **Netlify Functions** - Serverless functions
- **Netlify Blobs** - Storage for the text and the image
- **Netlify** - Deployment and hosting
