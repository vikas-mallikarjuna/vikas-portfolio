# Vikas Mallikarjuna Portfolio - Specification

## Project Overview
- **Project Name**: Vikas Mallikarjuna Portfolio
- **Type**: Personal Portfolio Website
- **Tech Stack**: React + Vite + Framer Motion + React Icons
- **Core Functionality**: Single-page portfolio showcasing personal information, skills, projects, and contact details
- **Target Users**: Recruiters, potential collaborators, tech communities

## UI/UX Specification

### Layout Structure
- **Navigation**: Sticky top navbar with smooth scroll to sections
- **Sections**: Hero → About → Skills → Projects → Collaboration → Education → Contact → Footer
- **Responsive Breakpoints**:
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

### Visual Design

#### Color Palette (Dark Theme)
- **Background Primary**: #0a0a0a (near black)
- **Background Secondary**: #111111 (dark gray)
- **Background Tertiary**: #1a1a1a (card backgrounds)
- **Accent Primary**: #00d9ff (cyan/teal)
- **Accent Secondary**: #7c3aed (purple)
- **Accent Gradient**: linear-gradient(135deg, #00d9ff, #7c3aed)
- **Text Primary**: #ffffff
- **Text Secondary**: #a1a1aa (muted gray)
- **Text Tertiary**: #71717a (darker gray)
- **Border**: #27272a

#### Typography
- **Font Family**: 'Outfit' (headings), 'Plus Jakarta Sans' (body)
- **Hero Title**: 4rem (desktop), 2.5rem (mobile)
- **Section Titles**: 2.5rem (desktop), 1.75rem (mobile)
- **Body Text**: 1rem
- **Small Text**: 0.875rem

#### Spacing System
- **Section Padding**: 100px vertical (desktop), 60px (mobile)
- **Container Max Width**: 1200px
- **Card Padding**: 24px
- **Element Gap**: 16px / 24px / 32px

#### Visual Effects
- **Card Shadows**: 0 4px 24px rgba(0, 217, 255, 0.1)
- **Hover Effects**: Scale 1.02, glow effect
- **Border Radius**: 12px (cards), 8px (buttons)
- **Glassmorphism**: backdrop-filter: blur(10px)

### Components

#### 1. Navbar
- Sticky position with blur background
- Logo/Name on left
- Navigation links center/right
- Active section highlighting with accent color
- Mobile: hamburger menu

#### 2. Hero Section
- Full viewport height
- Animated text reveal
- Name in large display
- Title and subtitle
- Two buttons: Contact Me, Download Resume
- Subtle background animation

#### 3. About Section
- Title with accent underline
- Two-column layout (text + decorative)
- Content paragraph

#### 4. Skills Section
- Grid of skill cards (4 columns desktop, 2 tablet, 1 mobile)
- Category headers
- Skill badges with icons
- Hover glow effect

#### 5. Projects Section
- Professional placeholder card
- "Coming Soon" message
- Under development styling

#### 6. Collaboration Section
- Grid of collaboration cards
- Icons for each type
- Hover animations

#### 7. Education Section
- Timeline or card design
- Degree and university info

#### 8. Contact Section
- Contact info cards
- Social media icons
- Clickable links
- Smooth hover animations

#### 9. Footer
- Quote
- Copyright
- Built with message

### Animations (Framer Motion)
- **Page Load**: Staggered fade-in from bottom
- **Scroll Reveal**: Fade-up on viewport entry
- **Hover**: Scale, glow, color transitions
- **Navbar**: Smooth background blur transition
- **Section Titles**: Underline slide animation

## Functionality Specification

### Core Features
1. Smooth scroll navigation to sections
2. Active section detection in navbar
3. Responsive design (mobile, tablet, desktop)
4. Animated page load sequence
5. Scroll-triggered reveal animations
6. Interactive hover effects
7. Social media links (LinkedIn, GitHub, Email)
8. Download resume button (placeholder)

### Data Structure
- All personal data in separate `portfolioData.js` file
- Easy to update without touching components

## Acceptance Criteria
- [ ] Page loads without errors
- [ ] All sections render correctly
- [ ] Smooth scroll works for all nav links
- [ ] Active section highlighted in navbar
- [ ] Responsive on mobile, tablet, desktop
- [ ] Animations play smoothly
- [ ] All text content matches provided data
- [ ] Dark theme applied consistently
- [ ] No console errors