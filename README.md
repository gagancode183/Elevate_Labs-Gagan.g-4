# Responsive Portfolio & Product Page

This project demonstrates the transition from a desktop-only web layout using floats and fixed widths to a fully mobile-friendly responsive layout using CSS media queries.

## Page Structure
- **Header**: Includes a logo on the left and navigation links (Home, About, Work, Contact) on the right (horizontal layout on desktop).
- **Hero Section (Two-Column Layout)**:
  - **Left Side**: Includes the heading (h1), paragraph, and a call-to-action button.
  - **Right Side**: Includes a modern colored gradient div acting as a placeholder image.
- **Features Section (Three-Column Layout)**: Contains 3 cards aligned horizontally, each with a visual icon, title, and descriptive text.
- **Footer**: Copyright text on the left and social media links on the right.

## Technical Details

### Desktop Layout (Default Styles)
- Fixed container width of `1100px` centered via `margin: 0 auto`.
- Header navigation links aligned horizontally with `margin-left` spacing and floating logo/navigation containers.
- Hero columns use a `50%` width with `float: left`.
- Feature cards are arranged horizontally using `width: 30%` and `display: inline-block`.
- Font sizes: `h1` at `2.4rem` and body text at `1rem`.

### Tablet & Below (Media Query: `max-width: 768px`)
- All columns revert to `width: 100%`, `display: block`, and `float: none` to stack vertically.
- Navigation links stack vertically and are center-aligned.
- Container side padding reduced to `15px`.
- Hero text is centered.
- The `h1` font size is scaled down to `1.6rem`.
- Feature cards take full width with vertical margins (`margin-bottom: 20px`).
- Page body is set to `overflow-x: hidden` to eliminate scroll bleed and horizontal scrollbars.

### Small Phones (Media Query: `max-width: 480px`)
- Further typography reduction: `h1` scaled down to `1.3rem`.
- Action buttons stretch to take up the full container width (`width: 100%`).
- Section padding and card inner spacing tightened for a compact mobile look.

## Technologies Used
- HTML5
- CSS3 (Vanilla, without frameworks or variables to maintain student-natural CSS styling)
- Google Fonts (Outfit)
