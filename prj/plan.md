

# College Symposium 2026 Website

## Overview
A complete, modern, responsive college symposium website with animated UI, countdown timer, and detailed event pages for both technical and non-technical events.

---

## Page 1: Landing Page
- Title: **"College Symposium 2026"**
- Animated tech gradient background with glowing effects
- **Live reverse countdown timer** counting down to **February 18, 2026** showing days, hours, minutes, and seconds
- One large glowing **"Get Started"** button that navigates to the Event Categories page

## Page 2: Event Categories
- Two animated hover-effect cards: **Technical Events** and **Non-Technical Events**
- Each card is clickable and navigates to its respective events list
- Back button to return to Landing Page

## Page 3: Technical Events List
- 5 event cards with hover animations:
  1. Paper Presentation
  2. Tech Quiz
  3. Problem Solving and Decoding
  4. Prompt Challenge
  5. UI/UX (Visual Designing)
- Each card links to its own detailed event page
- Back button to Event Categories

## Pages 4–8: Technical Event Detail Pages (one per event)
Each page includes:
- Event title with attractive header image
- **Complete rules section** with every rule displayed as bullet points
- Register button
- Back button

Events & rules:
- **Paper Presentation** – 9 rules (Keep Slides Simple, Use Clear Fonts, Choose Good Colors, Use Images, Limit Animations, Be Consistent, Don't Read From Slides, Structure Presentation, Practice Timing)
- **Tech Quiz** – 6 rules (Team 2–3 members, Multiple Rounds, Time limit, Points/negative marking, No devices, Quiz Master final)
- **Problem Solving and Decoding** – 6 rules (Individual, Time limit, Permitted languages, No help, Correctness & efficiency, Judges final)
- **Prompt Challenge** – 6 rules (Individual, AI prompts on theme, Creativity judged, Time limit, No copying, Judges final)
- **UI/UX (Visual Designing)** – 6 rules (Individual, Time limit, Figma/Adobe XD only, No templates, Creativity/usability/innovation, Judges final)

## Page 9: Non-Technical Events List
- 8 event cards with hover animations:
  1. Chess
  2. E-Sports BGMI
  3. E-Sports Free Fire
  4. Non-Tech Quiz
  5. Gully Cricket
  6. Mystery Box
  7. Filmy Fusion
  8. Fun Games
- Each card links to its own detailed event page
- Back button to Event Categories

## Pages 10–17: Non-Technical Event Detail Pages (one per event)
Each page includes:
- Event title with related image
- **Complete rules section** with every rule as bullet points
- Register button
- Back button

Events & rules:
- **Chess** – 6 rules (Individual, Fixed time, Knockout/league, Touch-move, No devices, Arbiter final)
- **E-Sports BGMI** – 6 rules (4 members, Specified mode/map, Join on time, No hacks, Kills & placement points, Organizer final)
- **E-Sports Free Fire** – 6 rules (4 members, Specified mode/map, Follow schedule, No hacks, Performance points, Organizer final)
- **Non-Tech Quiz** – 5 rules (Team allowed, GK rounds, Time limit, No devices, Quiz master final)
- **Gully Cricket** – 5 rules (5 members, Limited overs, Organizers decide pitch, No unfair play, Organizer final)
- **Mystery Box** – 5 rules (Individual, One attempt, No help, Complete in time, Organizer final)
- **Filmy Fusion** – 5 rules (2–4 members, Film theme, Limited time, Must be original, Judges final)
- **Fun Games** – 5 rules (Individual/team, Fixed time, Follow instructions, No cheating, Judges final)

## Design & UX
- Modern UI with tech-themed gradient backgrounds
- Smooth page transitions and card hover animations
- Fully mobile responsive layout
- Glowing buttons and interactive card effects
- Footer on all pages: "Organized by [Your College Name]"
- React Router for seamless navigation between all pages

## Technical Approach
- React + Tailwind CSS + React Router
- Reusable `EventDetailPage` component for all 13 event detail pages
- Centralized event data (titles, rules, images) for maintainability
- Live countdown timer component using `setInterval`
- Production-ready file structure

