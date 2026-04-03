
# Trekko - Nepal Adventure Guide

This is my Final Year Project for the BSc CSIT program. It is a web application designed to help people find and plan trekking adventures in Nepal.

## Project Overview
The application consists of a React frontend and a simple Node.js/Express backend. It allows users to:
- Explore major trekking routes in Nepal.
- Find "Hidden Gems" shared by other travelers.
- Plan their own itinerary by saving treks to their dashboard.
- View safety information and local emergency contacts.

## How to Run

### 1. Backend Server
Go into the `server` directory and install dependencies:
```bash
cd server
npm install
npm run dev
```
The server will run on `http://localhost:5001`.

## Features
- **Dynamic Trek Exploration:** Browse routes with real-time data from the backend.
- **Trip Planner:** Add treks to your personal itinerary and edit dates/notes.
- **Community Board:** Share your own hidden gems and see others' discoveries.
- **Dashboard:** Track your trekking statistics and upcoming plans.

### 2. Frontend Application
In the root directory, install dependencies and start the dev server:
```bash
npm install
npm run dev
```
Open `http://localhost:3000` to view the app. (Make sure the backend is running first!)

## Technology Stack
- **Frontend:** React, Tailwind CSS, Lucide Icons, Recharts
- **Backend:** Node.js, Express.js
- **Database:** Local JSON file (`db.json`)

Created by Aashika Lamsal
Project for Final Year Presentation
