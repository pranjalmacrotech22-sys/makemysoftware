# Framer Motion Animations Guide

This document outlines all the sophisticated Framer Motion animations implemented throughout the Dreelio website.

## 🎬 Animation Principles

All animations follow these principles:
- **Smooth easing**: Custom cubic-bezier `[0.6, -0.05, 0.01, 0.99]` for natural motion
- **Staggered children**: Sequential animations for lists and grids
- **Scroll-triggered**: Animations activate when elements enter viewport
- **Interactive feedback**: Hover and tap states for all interactive elements
- **Performance**: GPU-accelerated transforms (scale, rotate, translate)

## 📍 Component-by-Component Breakdown

### 1. Hero Section
**File**: `src/components/Hero.jsx`

**Animations**:
- **Cloud background**: Infinite animated gradient movement
- **Title**: Staggered word-by-word fade-in with slide-up
- **Subtitle**: Delayed fade-in with slide-up
- **Buttons**: Scale and fade-in with hover/tap states
  - Hover: Scale 1.05
  - Tap: Scale 0.95

**Variants**:
```javascript
containerVariants: Stagger children with 0.15s delay
itemVariants: Fade + slide up with custom easing
buttonVariants: Scale + fade with spring physics
```

---

### 2. Dashboard Section
**File**: `src/components/Dashboard.jsx`

**Animations**:
- **Card entrance**: 3D perspective with scale and slide-up
- **Sidebar items**: Staggered fade-in from left
- **Stat cards**: Sequential scale-up with number animation
- **Chart bars**: Height animation with staggered delays
- **Hover effects**: 
  - Card lifts with shadow increase
  - Sidebar items slide right
  - Stat cards scale and lift
  - Chart bars scale and color change

**Variants**:
```javascript
cardVariants: 3D entrance with rotateY
sidebarVariants: Staggered children
statVariants: Custom delay per index
chartBarVariants: Height animation with easing
```

---

### 3. Logos Section
**File**: `src/components/Logos.jsx`

**Animations**:
- **Text fade-in**: Smooth opacity transition
- **Logo grid**: Staggered scale-up from 0.8 to 1
- **Hover**: Scale 1.1 with color change

**Variants**:
```javascript
containerVariants: Stagger 0.1s between logos
logoVariants: Scale + fade with custom easing
```

---

### 4. Project Management Section
**File**: `src/components/ProjectManagement.jsx`

**Animations**:
- **Mockup card**: 3D entrance with rotateY perspective
- **Project rows**: Staggered slide-in from left
- **Content**: Fade-in from right
- **Feature items**: Scale-up with stagger
- **Hover effects**:
  - Card lifts with shadow
  - Rows highlight and slide right
  - Feature items scale and lift

**Variants**:
```javascript
cardVariants: 3D perspective entrance
rowVariants: Custom delay per row index
featureVariants: Scale animation with delay
```

---

### 5. Feature Cards Section
**File**: `src/components/FeatureCards.jsx`

**Animations**:
- **Cards**: Scale-up with fade-in
- **Color circles**: Rotate entrance with stagger
- **Toggle switch**: Spring physics for smooth transition
- **Integration icons**: Rotate entrance + continuous rotation
- **Interactive**:
  - Color selection with scale and glow
  - Toggle click with spring animation
  - Icon hover with rotation wiggle
  - Card hover with lift

**Special Features**:
- Active color state with scale and shadow
- Smooth toggle transition with spring physics
- Continuous icon rotation (20s loop)

---

### 6. Testimonials Section
**File**: `src/components/Testimonials.jsx`

**Animations**:
- **Featured avatar**: Rotate entrance from -180°
- **Featured text**: Staggered slide-in
- **Testimonial cards**: Scale-up with fade-in
- **Quote text**: Delayed fade-in
- **Hover effects**:
  - Cards lift significantly (y: -10)
  - Avatar scales and rotates

**Variants**:
```javascript
containerVariants: Stagger 0.15s between cards
cardVariants: Scale + fade with custom easing
```

---

### 7. Pricing Section
**File**: `src/components/Pricing.jsx`

**Animations**:
- **Toggle buttons**: Scale on hover/tap
- **Pricing cards**: Staggered scale-up entrance
- **Badge**: Rotate entrance with spring
- **Price**: AnimatePresence for smooth transitions
- **Features**: Staggered slide-in from left
- **Checkmarks**: Spring pop-in
- **Hover effects**:
  - Cards lift and scale
  - Highlighted card scales more (1.05)
  - Buttons scale and lift

**Special Features**:
- Price change animation when toggling billing
- Badge rotation entrance
- Feature list stagger animation

---

### 8. Blog Section
**File**: `src/components/Blog.jsx`

**Animations**:
- **Blog cards**: Staggered scale-up entrance
- **Images**: Scale on hover
- **Badges**: Rotate entrance with delay
- **Content**: Sequential fade-in
- **Author section**: Slide-in from left
- **Hover effects**:
  - Cards lift significantly
  - Images scale 1.05
  - Badges rotate and scale
  - Avatar scales and rotates

**Variants**:
```javascript
containerVariants: Stagger 0.12s between cards
cardVariants: Scale + fade entrance
```

---

### 9. Community Section
**File**: `src/components/Community.jsx`

**Animations**:
- **Community cards**: Scale-up with fade-in
- **Icons**: Rotate entrance from -180°
- **Stats**: Sequential fade-in
- **Description**: Delayed fade-in
- **Button**: Slide-up entrance
- **Hover effects**:
  - Cards lift and scale
  - Icons rotate and scale
  - Buttons scale and lift

**Variants**:
```javascript
containerVariants: Stagger 0.2s between cards
cardVariants: Scale + fade with custom easing
```

---

### 10. CTA Section
**File**: `src/components/CTA.jsx`

**Animations**:
- **Cloud background**: Infinite animated gradient
- **Title**: Fade-in with slide-up
- **Subtitle**: Delayed fade-in
- **Button**: Scale entrance with hover/tap
  - Hover: Scale 1.05 + lift
  - Tap: Scale 0.95

---

### 11. Navbar
**File**: `src/components/Navbar.jsx`

**Animations**:
- **Initial entrance**: Slide down from top
- **Scroll state**: Smooth background and border transition
- **Button hover**: Scale 1.05 with shadow

---

## 🎨 Animation Patterns Used

### 1. Stagger Children
Used for lists and grids to create sequential animations:
```javascript
containerVariants: {
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3
    }
  }
}
```

### 2. Custom Easing
Smooth, natural motion with custom cubic-bezier:
```javascript
ease: [0.6, -0.05, 0.01, 0.99]
```

### 3. Spring Physics
For interactive elements like toggles:
```javascript
transition: {
  type: "spring",
  stiffness: 500,
  damping: 30
}
```

### 4. Scroll-Triggered
Animations activate when entering viewport:
```javascript
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, margin: "-100px" }}
```

### 5. Hover States
Interactive feedback on all clickable elements:
```javascript
whileHover={{ scale: 1.05, y: -5 }}
whileTap={{ scale: 0.95 }}
```

### 6. AnimatePresence
Smooth transitions for conditional rendering:
```javascript
<AnimatePresence mode="wait">
  <motion.div key={state} />
</AnimatePresence>
```

## 🚀 Performance Optimizations

1. **GPU Acceleration**: All animations use transform properties
2. **Once viewport**: Animations trigger only once to save resources
3. **Viewport margin**: Animations start before element is fully visible
4. **Reduced motion**: Respects user's motion preferences
5. **Lazy loading**: Animations only initialize when needed

## 🎯 Interactive Elements

All interactive elements have:
- **Hover state**: Scale up + visual feedback
- **Tap state**: Scale down for tactile feedback
- **Smooth transitions**: 0.2-0.3s duration
- **Cursor feedback**: Pointer cursor on hover

## 📱 Responsive Considerations

- Animations work seamlessly on all screen sizes
- Touch devices get tap states instead of hover
- Reduced animation complexity on mobile for performance
- Viewport margins adjusted for mobile screens

## 🔧 Customization

To modify animations:
1. Adjust `duration` in transition objects
2. Change `ease` curves for different feels
3. Modify `delay` for timing adjustments
4. Update `scale`, `y`, `x` values for movement
5. Change `staggerChildren` for list timing

## 📚 Resources

- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Easing Functions](https://easings.net/)
- [Animation Principles](https://www.framer.com/motion/animation/)
