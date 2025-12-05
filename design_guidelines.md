# LoveStationery Design Guidelines

## Brand Identity
**Brand Name:** LoveStationery  
**Tagline:** "All your faves, one happy place"  
**Voice:** Fun, creative, youthful, passionate about stationery  
**Audience:** Students, creative professionals, stationery enthusiasts

## Visual Design System

### Color & Mood
- Vibrant, playful color palette with pastel accents
- Light pink backgrounds for featured sections (newsletter signup)
- Primary color for active states and CTAs
- Blue badges for "NEW" products, pink badges for "SALE"
- Blue/red gradient decorative elements (checkout header)

### Typography & Spacing
- Clean, modern typography with generous whitespace
- Rounded corners throughout (buttons, cards, images)
- Hierarchical text sizes: 3xl for product names, small uppercase for brands
- Maximum container width: max-w-7xl for full-width sections, max-w-640px for forms

### Layout Principles
- Full-width sections with centered content containers
- Two-column grids for product details (image left, info right)
- Responsive product grids: 1 column mobile, 2 tablet, 3 desktop
- Sticky sidebar filters (256px fixed width)
- Sticky header with backdrop blur effect

## Component Specifications

### Banners & Heroes
- **All Pages:** Fun stationery-based themed banners (critical requirement)
- **Homepage Hero:** Responsive heights (h-96 mobile, 60vh tablet, 70vh desktop) with 20% black overlay, CTAs positioned at bottom
- **Product List:** Rotating banner carousel (3 images, 5-second auto-advance, navigation dots, hover arrows)
- **Specialized Finders:** Custom static banners without text overlays

### Navigation
- Logo: Pink heart icon + "LoveStationery" text
- Main links: Shop, Pen Finder, Label Finder, Brands, Deals
- Icons: Search and shopping cart with badge count
- Active link highlighting with primary color background
- Sticky top positioning

### Product Cards
- Square aspect ratio images with colored backgrounds
- Hover effects: scale, shadow, border color changes
- Quick add-to-cart on desktop hover, plus button always visible mobile
- Display: brand name, product name, price, star ratings
- Badge overlays for NEW/SALE status

### Interactive Elements
- Hover interactions on brand ticker (shadow + translate-y)
- Quantity selectors with +/- buttons
- Multi-select checkboxes for brand filters
- Price range slider (R0-R1000)
- Active filter chips with remove buttons
- Remove buttons with trash icons

### Forms & CTAs
- Single-column layouts, centered
- All fields required with validation
- Marketing opt-in checkboxes
- Primary CTAs: "Shop Now", "Add to Cart", "Proceed to Checkout"
- Secondary CTAs: "Continue Shopping", "Track Order"

### Empty States
- Friendly messaging with icons
- Clear CTAs to guide users back to shopping

### Footer
- Logo + tagline branding
- Multi-column link sections: Shop (All Products, Pen Finder, Label Finder, New Arrivals, Featured Brands), Support (Contact Us, Shipping & Returns, FAQ)
- Copyright notice

## Page-Specific Elements

### Homepage
- Brand ticker: horizontal scrolling showcase of 10+ brands (white squares with logos)
- Category grid: 4 cards (Writing, Paper, Labeling, Markers) with colored backgrounds
- Newsletter signup: light pink background section

### Product Detail
- Image gallery with main image + 4 thumbnail previews
- Breadcrumb navigation
- Tabbed sections: Specifications, Reviews
- Related products: 4 items from same category

### Checkout
- Progress indicator: "Step X of 4" with progress bar
- Decorative gradient blob header
- Single-column form, max-width 640px

### Order Confirmation
- Large success checkmark icon
- Order number and delivery estimate
- Centered single-column layout

## Images Required
- Homepage hero banner image
- 3 rotating carousel images for product listing
- Custom "pen finder.jpg" banner
- Custom "label finder.jpg" banner
- Product images (square aspect ratio)
- Brand logo images for ticker
- Category card images with colored backgrounds