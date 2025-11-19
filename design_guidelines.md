# Astron Computers Design Guidelines

## Design Approach

**Reference-Based Corporate Tech Aesthetic**  
Drawing inspiration from Techlene, IBM Cloud, Microsoft Azure, and Salesforce, this design emphasizes professional credibility, clear service hierarchy, and conversion-focused layouts. The aesthetic balances technical sophistication with approachable professionalism.

**Core Design Principles:**
- Enterprise credibility through structured layouts and polished components
- Clear information hierarchy for complex service offerings
- Conversion-focused design with prominent CTAs for demo requests
- Progressive disclosure: hero → services → differentiators → contact

---

## Typography System

**Font Stack:** Google Fonts via CDN
- **Primary (Headings):** Inter - Bold (700) for hero headlines, Semibold (600) for section headings, Medium (500) for card titles
- **Secondary (Body):** Inter - Regular (400) for body text, Medium (500) for emphasis
- **Accent (Technical):** JetBrains Mono - Medium (500) for technical specifications or stats

**Type Scale:**
- Hero headline: text-5xl md:text-6xl lg:text-7xl
- Section headings: text-3xl md:text-4xl lg:text-5xl
- Subsection headings: text-2xl md:text-3xl
- Card titles: text-xl md:text-2xl
- Body text: text-base md:text-lg
- Small text: text-sm

---

## Layout System

**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6, p-8
- Section vertical spacing: py-16, py-20, py-24
- Card gaps: gap-6, gap-8
- Element margins: mb-4, mb-6, mb-8

**Grid Structure:**
- Container: max-w-7xl mx-auto px-6 lg:px-8
- Service cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Feature highlights: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- ERP solutions: grid-cols-1 lg:grid-cols-2 (larger cards with more detail)

---

## Component Library

### Navigation
Fixed header with backdrop blur, shadow on scroll. Logo left, navigation center/right, "Request Demo" CTA button right. Dropdown menus for service categories with smooth transitions.

### Hero Section
**Full viewport height with layered parallax effect:**
- Background: Large tech-themed image (circuit boards, data centers, or abstract digital network visualization)
- Overlay: Subtle gradient for text readability
- Content: Centered or left-aligned with headline, subheadline, dual CTAs ("Get Started" + "Request Demo")
- Animated elements: Headline fades up (delay-100ms), subtext fades up (delay-200ms), CTAs fade up (delay-300ms)
- Hero image should feature: Modern server room, cloud infrastructure visualization, or abstract tech networks with depth

### Service Cards (Hardware/Software Solutions)
Elevated cards with hover lift effect. Icon top (from Heroicons - use outline variants), title, 2-3 line description, "Learn More" link. 3-column grid on desktop, single column mobile.

**Service Icons:**
- Hardware: ServerIcon, CloudIcon, CircleStackIcon
- Software: CodeBracketIcon, DevicePhoneMobileIcon, GlobeAltIcon
- ERP: BuildingOfficeIcon, WrenchScrewdriverIcon, AcademicCapIcon

### ERP Showcase Cards
Larger, feature-rich cards in 2-column layout. Include: industry icon, ERP solution name, 4-5 key features as bullet list, prominent "Request Demo" button (external link). Background subtle gradient or pattern.

**ERP Features to Highlight (per card):**
- Manufacturing: Production Planning, Inventory Management, Quality Control, Supply Chain Integration, Real-time Analytics
- Construction: Project Management, Resource Allocation, Cost Tracking, Equipment Management, Compliance Monitoring
- Retail: Point of Sale, Inventory Tracking, Customer Management, Multi-location Support, Sales Analytics
- Healthcare: Patient Management, Appointment Scheduling, Billing Integration, Medical Records, Compliance Tools
- Education: Student Information System, Attendance Tracking, Grade Management, Fee Collection, Parent Portal

### Key Differentiators Section
4-column grid (2-column tablet, 1-column mobile). Small icons with titles and brief descriptions:
- Certified Experts
- Rapid Implementation (14-day deployment)
- 24/7 Support
- ROI-Focused Solutions
- 10+ Years Experience
- Proven Track Record

### Contact Page
Two-column layout (stacked on mobile):
- **Left Column:** Contact form with fields (Name, Email, Phone, Company, Service Interest dropdown, Message). Submit button.
- **Right Column:** Office details, phone numbers (click-to-call), email (click-to-email), business hours, social media links. Map placeholder with comment `<!-- Embed Google Maps iframe -->`

### Footer
Three-column layout:
- **Column 1:** Logo, company tagline, contact info
- **Column 2:** Quick links (Services, Industries, About, Careers, Blog)
- **Column 3:** Newsletter signup, social media icons
- **Bottom Bar:** Copyright, Privacy Policy, Terms of Service

---

## Images

**Required Images:**

1. **Hero Background (Large):** High-resolution tech image - server room with blue lighting, abstract digital network, or cloud infrastructure visualization. Should convey enterprise scale and modern technology. Dimensions: 1920x1080 minimum.

2. **Service Section Backgrounds (Subtle):** Light tech patterns or gradients as section backgrounds - circuit board patterns, dot grids, or geometric shapes. Low opacity for readability.

3. **ERP Industry Images (Medium):** Industry-specific imagery for each ERP card:
   - Manufacturing: Factory floor, assembly line
   - Construction: Building site, blueprints
   - Retail: Modern storefront, POS system
   - Healthcare: Hospital corridor, medical tech
   - Education: Classroom, students with technology

4. **Team/About Section (Optional but Recommended):** Professional team photo or office workspace to build trust.

---

## Interactions

**Minimal, Professional Animations:**
- Card hover: Subtle lift (translateY -4px) with shadow increase, 200ms ease-out
- Button hover: Slight brightness increase, 150ms transition
- Scroll animations: Fade-in for section headings as they enter viewport (Intersection Observer)
- Navigation: Smooth scroll to anchor sections
- Dropdown menus: Slide-down with fade, 200ms ease-in-out

**Hero Background:** Subtle parallax scroll effect (background scrolls slower than foreground) using CSS transform

---

## Accessibility

- All interactive elements: min-height of 44px for touch targets
- Form inputs: Clear labels, visible focus states with outline
- Skip-to-content link for keyboard navigation
- Alt text for all images
- ARIA labels for icon-only buttons
- Color contrast ratio minimum 4.5:1 for text

---

## Icons

**Icon Library:** Heroicons (outline style) via CDN
Use consistent sizing: h-6 w-6 for service cards, h-8 w-8 for section headers, h-12 w-12 for hero icons

---

## Responsive Breakpoints

- Mobile: < 768px (single column, stacked navigation)
- Tablet: 768px - 1024px (2-column grids, condensed spacing)
- Desktop: > 1024px (full multi-column layouts, expanded spacing)

Navigation transforms to hamburger menu on mobile with slide-in drawer.