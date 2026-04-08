# Tech Stack — OOU BusTracker

This document explains every tool we are using, what it does, and why we chose it.

---

## Frontend — React

**What it is:** A JavaScript library for building user interfaces that run in the browser.

**What we use it for:** Building all the pages students and drivers see — the map page, the driver panel, the entry screen.

**Why we chose it:**
- Runs in the browser — students don't need to install an app
- Built on JavaScript which is the most beginner-friendly language to learn
- Massive community with tons of tutorials on YouTube and Google
- `create-react-app` sets everything up in one command

**Who uses it:** Samuel (pages and UI), Damilare (map component)

---

## Backend — Node.js + Express

**What it is:** Node.js lets you run JavaScript on a server. Express is a lightweight framework that makes it easy to create API endpoints.

**What we use it for:** Receiving location data from drivers and sending it back to students. The middleman between the app and the database.

**Why we chose it:**
- Same language as the frontend (JavaScript) — the team only needs to learn one language
- Express is very simple to understand for beginners
- Huge amount of learning resources available

**Who uses it:** Joshua (building the API endpoints)

---

## Database — Supabase

**What it is:** A free, open-source database platform built on PostgreSQL. It has a visual dashboard where you can see and manage your data like a spreadsheet.

**What we use it for:** Storing driver information, route information, and live location data.

**Why we chose it:**
- Free tier is generous enough for a student project
- Has a visual dashboard — you can see your data without writing SQL
- Beginner friendly documentation
- Built-in real-time features we will use in Phase 2
- No server to manage — Supabase hosts the database for us

**Who uses it:** Joshua (setting up tables and connecting to the backend)

---

## Maps — Google Maps JavaScript API

**What it is:** Google's official API for embedding interactive maps into web applications.

**What we use it for:** Displaying the map on the student page and showing bus location pins.

**Why we chose it:**
- The most documented maps API in the world
- Works directly in the browser with React
- Dropping a pin on a map is straightforward to implement
- Free tier covers our usage for a student project

**Who uses it:** Damilare (map integration)

---

## Version Control — Git + GitHub

**What it is:** Git tracks changes to code. GitHub is where we store and share the code online.

**What we use it for:** Making sure everyone's work is saved, shareable, and doesn't overwrite each other.

**Why we chose it:** Industry standard. Every developer uses this. Free.

**Who uses it:** Everyone
