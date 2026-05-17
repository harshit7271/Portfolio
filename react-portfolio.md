# Implementation Plan: Harshit Singh - AI/ML Engineer Portfolio

## 1. Background & Motivation
The goal is to build a highly interactive, feature-rich React portfolio for Harshit Singh that breaks away from the typical minimalist AI portfolio aesthetic. The chosen direction is a **Cyberpunk / Sci-Fi** theme heavily utilizing **GSAP (GreenSock Animation Platform)** for advanced scroll animations and transitions, showcasing his full-stack capabilities and deep learning expertise in a visually striking way.

## 2. Scope & Impact
This plan covers the initialization and development of a modern React single-page application (SPA).
*   **Framework:** React (via Vite for speed).
*   **Styling:** Tailwind CSS for rapid styling, coupled with custom CSS for neon/glitch effects.
*   **Animations:** GSAP (ScrollTrigger, TextPlugin) and Framer Motion for micro-interactions.
*   **Content:** Extracted from `singhHarshit.pdf`.
*   **Impact:** Creates a unique personal brand, demonstrating front-end skills (React, animations) alongside his core AI/ML capabilities.

## 3. Proposed Solution & Architecture

### Theme Details (Cyberpunk / Sci-Fi)
*   **Color Palette:** Deep blacks (`#050505`), neon cyan (`#00f3ff`), electric purple (`#b026ff`), and glowing yellow/orange for warnings/accents.
*   **Typography:** Monospace fonts (e.g., 'Fira Code', 'Space Mono') for code/tech elements, paired with a bold, geometric sans-serif for headings.
*   **Visual Effects:**
    *   Glitch effects on headers on hover or scroll.
    *   CRT scanline overlay (subtle).
    *   Glowing neon borders around project cards.
    *   Animated particle background (representing data nodes).

### Component Structure
1.  **`HeroSection`:**
    *   Glitch text intro: "HARSHIT SINGH".
    *   Typewriter effect for: "AI/ML Engineer | Computer Vision | Full-Stack".
    *   Interactive particle background that reacts to mouse movement.
2.  **`AboutSection`:**
    *   Terminal-style UI window.
    *   Typing animation revealing the "Mathematical approach toward Deep Learning" summary.
3.  **`ExperienceSection`:**
    *   Vertical timeline with glowing nodes.
    *   Details of the Caprae Capital Partners internship.
    *   GSAP scroll animations: nodes light up as they enter the viewport.
4.  **`ProjectsSection`:**
    *   Grid layout with "Holographic" cards.
    *   Hover effects: Cards tilt (3D effect) and borders glow brighter.
    *   Projects: Audio CNN Classifier, AI Music Gen, Object Detection, Telco Churn.
5.  **`SkillsSection`:**
    *   Floating animated skill tags or a radar chart.
    *   Categorized: ML/DL, Backend, Frontend, Cloud/MLOps.
6.  **`ContactFooter`:**
    *   Links to GitHub, LinkedIn, Medium, and Email.
    *   Hover-triggered glitch effects on icons.

## 4. Implementation Plan

*   **Phase 1: Setup & Scaffolding**
    *   Initialize Vite React project (`npm create vite@latest`).
    *   Install dependencies: `tailwindcss`, `gsap`, `framer-motion`, `lucide-react` (for icons).
    *   Configure Tailwind and setup global CSS variables for the Cyberpunk theme.
*   **Phase 2: Core Components & Layout**
    *   Build standard React components (`Navbar`, `Hero`, `About`, `Experience`, `Projects`, `Skills`, `Footer`).
    *   Apply basic Tailwind styling and layout structures.
*   **Phase 3: Theming & Visuals**
    *   Implement the CRT overlay and particle background.
    *   Create custom CSS classes for neon glows and glitch text animations.
*   **Phase 4: Advanced Animations (GSAP)**
    *   Integrate `gsap.registerPlugin(ScrollTrigger)`.
    *   Animate sections fading/sliding in on scroll.
    *   Pin the Hero section temporarily while scrolling down.
    *   Animate the Experience timeline.
*   **Phase 5: Content Injection & Polish**
    *   Populate components with the specific data from Harshit's resume.
    *   Refine responsive design for mobile devices.

## 5. Verification
*   Ensure all links (GitHub, LinkedIn, Medium) work correctly.
*   Test GSAP animations on various screen sizes to ensure smooth scrolling and no layout shifts.
*   Verify contrast ratios to ensure text remains readable against the dark neon theme.
