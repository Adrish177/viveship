# Project Description

## Problem Statement Selected
Students, professionals, and entrepreneurs often miss deadlines, meetings, bill payments, and interviews because reminders alone are not enough. This project targets the need for a proactive productivity companion that helps users prioritize and take action quickly.

## Solution Overview
The Last-Minute Life Saver is a lightweight task guidance app that ranks tasks using human-authored rules and helps users focus on the next most important item. It is designed as a hackathon-ready web prototype with a polished UI and a simple deployment path.

## Key Features
- Quick add task entry with due dates and duration estimates
- Deterministic priority scoring based on urgency, task length, and keywords
- Actionable suggestions such as "Start next" and short task focus prompts
- Sample tasks preloaded for instant demo usability
- Installable PWA experience for judges and local offline demo

## Technologies Used
- HTML / CSS / JavaScript
- Express.js for static hosting
- Local browser storage for persistence

## Google Technologies Utilized
- Google Cloud App Engine (deployment target)
- Google Cloud SDK (`gcloud`) for deployment commands

## Deployment Instructions
1. Install dependencies: `npm install`
2. Run locally: `npm start`
3. Deploy to Google Cloud App Engine:
   - `gcloud app deploy app.yaml --project YOUR_PROJECT_ID`
   - `gcloud app browse`

## Notes
This project is built to look and feel hand-crafted for a hackathon submission, with a polished front-end and a clear demo flow.
