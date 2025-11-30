# CodeWRX Design System Style Guide

## Design Philosophy
Vibrant, playful, colorful, and modern design with energetic feel. Inspired by playful event platforms adapted for coding/development brand.

## Color Palette

### Primary Colors
- **Deep Purple (Headings)**: `text-purple-700` - Used for all section headings
- **Bright Purple (CTAs)**: `bg-gradient-to-r from-purple-600 to-purple-700` - Primary buttons
- **Dark Purple (Nav)**: `#2B2640` - Navigation bar background

### Background Colors (Alternating Pattern)
1. **Peach/Orange Section**: `bg-gradient-to-br from-orange-200 to-orange-300`
2. **White Section**: `bg-white`
3. **Purple Feature Section**: `bg-gradient-to-br from-purple-600 via-purple-500 to-purple-700`
4. **Light Purple/Pink (Footer)**: `bg-gradient-to-br from-purple-100 to-pink-100`

### Text Colors
- **Headings**: `text-purple-700` (deep purple - bold weight from globals.css)
- **Body Text**: `text-black` (black for high contrast and readability)
- **White Text**: `text-white` (on dark/purple backgrounds)

## Layout Pattern

### Section Alternation
Sections should alternate in this pattern:
1. Dark Hero (with video)
2. Peach/Orange section
3. White section
4. Purple feature section (with large illustration)
5. Peach/Orange section
6. White section
7. Light purple footer

### Section Structure
- **Padding**: `py-20 px-6` for major sections, `py-16 px-6` for smaller sections
- **Max Width**: `max-w-6xl mx-auto` for content containers
- **Spacing**: Use consistent spacing with `space-y-6` or `gap-8`

## Typography
- **DO NOT** use Tailwind font size classes (text-2xl, text-lg, etc.)
- **DO NOT** use Tailwind font weight classes (font-bold, font-semibold, etc.)
- **DO NOT** use Tailwind line-height classes (leading-tight, etc.)
- Use semantic HTML tags (h1, h2, h3, p) and rely on /styles/globals.css defaults
- Only override typography if user specifically requests it

## Components

### Buttons
- **Style**: Rounded-full pill shape
- **Primary CTA**: `bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all`
- **Hover**: Shadow lift effect

### Cards
- **Background**: Semi-transparent white with backdrop blur `bg-white/80 backdrop-blur-sm`
- **Borders**: Colorful 2px borders matching card theme `border-2 border-purple-200`
- **Corners**: Rounded-2xl `rounded-2xl`
- **Shadow**: `shadow-lg hover:shadow-xl`
- **Hover Effect**: Lift animation `transform hover:-translate-y-1 transition-all`

### Icon Containers (in cards)
- **Size**: `w-16 h-16`
- **Style**: Gradient backgrounds with rounded corners `bg-gradient-to-br from-[color] to-[color] rounded-xl`
- **Shadow**: `shadow-md`
- **Icon Size**: `w-8 h-8`

## Decorative Elements

### Diagonal Overlays (on peach sections)
- Semi-transparent diagonal shapes as visual interest
- Example: Diagonal orange gradient overlay on peach backgrounds

### Blur Orbs/Blobs
- Used as decorative background elements
- Example: `bg-gradient-to-br from-purple-300/30 to-orange-300/30 rounded-full blur-3xl`
- Positioned absolutely with z-index control

### Feature Badges
- **Style**: `bg-gradient-to-r from-purple-600 to-purple-700 text-white text-xs px-3 py-1 rounded-full shadow-md`
- **Position**: Absolute top-right corner `absolute top-3 right-3`

## Interactive Elements

### Hover States
- Cards: Lift with `-translate-y-1` and shadow increase
- Images: Scale with `hover:scale-105`
- Buttons: Shadow lift `hover:shadow-lg`
- All transitions: `transition-all` or `transition-transform duration-300`

## Images & Illustrations
- **Corners**: Rounded-3xl for feature images `rounded-3xl`
- **Shadow**: `shadow-xl` or `shadow-2xl`
- **Large illustrations**: Full-width or max-w-4xl on purple sections
- Use playful, colorful 3D illustrations when possible

## Responsive Design

### Grid Layouts
- Mobile: 1 column `grid-cols-1`
- Tablet: 2 columns `md:grid-cols-2`
- Desktop: 4 columns `lg:grid-cols-4`
- Gap: `gap-6` or `gap-8`

### Flex Layouts
- Stack on mobile: `flex-col`
- Row on desktop: `md:flex-row` or `md:flex-row-reverse`
- Center items: `items-center`

## Navigation
- **Background**: Dark purple `#2B2640`
- **Logo**: Left side
- **Menu**: Right side, hamburger on mobile
- **Links**: Features, Demos, Pricing, Developer Resources, Community, Contact
- **Sticky**: Fixed at top with video below

## Hero Section
- **Background**: Full-width looping video from S3
- **Overlay**: Dark overlay for text readability
- **Heading**: "Build or Convert Games for the Web"
- **Subtext**: "Accelerated by CodeWRX AI"
- **CTA**: Purple gradient button

## Consistency Checklist
- ✅ Use purple-700 for all headings
- ✅ Use gray-700 for body text
- ✅ Alternate peach/white/purple backgrounds
- ✅ Rounded-full buttons with purple gradient
- ✅ Hover effects on all interactive elements
- ✅ Consistent spacing (py-20 for sections)
- ✅ Max-width containers (max-w-6xl)
- ✅ No Tailwind typography classes unless requested
