# Bootstrap Business Template

This is a comprehensive HTML template for business websites, migrated to use Bootstrap 5 for responsive design and modern styling. It includes Bootstrap components, accessibility features, and modern web standards.

## Features

- Responsive design using Bootstrap 5 grid system
- Bootstrap components: navbar, cards, forms, accordion, alerts
- Accessibility features (ARIA labels, skip links, semantic HTML)
- SEO optimized (meta tags, structured data)
- Contact form with Bootstrap form classes and validation
- Newsletter subscription with Bootstrap form
- FAQ section with Bootstrap accordion
- Portfolio showcase using Bootstrap cards
- Team member profiles with Bootstrap cards
- Testimonials with Bootstrap blockquotes
- Cookie consent banner using Bootstrap alert
- Back to top button
- Smooth scrolling navigation

## File Structure

```
bootstrap-template/
├── index.html          # Main homepage
├── pages/
│   ├── about.html      # About page
│   ├── contact.html    # Contact page
│   ├── faq.html        # FAQ page
│   └── ...             # Other pages
├── js/
│   └── script.js       # JavaScript functionality (adapted for Bootstrap)
├── images/             # Image assets
├── sitemap.xml         # XML sitemap for SEO
└── robots.txt          # Robots file for crawlers
```

## Usage

1. Clone or download the repository.
2. Open `index.html` in a web browser or serve it with a local server (e.g., `python -m http.server 8000`).
3. Customize the content, images, and Bootstrap classes as needed.
4. For production, replace placeholder content and implement server-side form handling.

## Customization

- Replace placeholder text and images with your own content.
- Modify Bootstrap classes to match your brand (e.g., change `btn-primary` to custom colors).
- Update meta tags for SEO.
- Implement server-side validation for forms.
- Add custom CSS if needed, but the template relies on Bootstrap for styling.

## Dependencies

- Bootstrap 5.3.3 (CDN: https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Migration Notes

This template was migrated from a custom CSS-based template to Bootstrap 5. Key changes:
- Removed custom CSS files; all styling now uses Bootstrap classes.
- Navbar uses Bootstrap navbar component.
- Sections use Bootstrap container, row, col for layout.
- Cards used for services, portfolio, team sections.
- Forms use Bootstrap form classes.
- FAQ uses Bootstrap accordion.
- JavaScript adapted to remove custom hamburger toggle (handled by Bootstrap).

## Testing

### Manual Testing
- Open each page in a browser and check navigation, animations, forms, responsiveness.
- Use browser dev tools to simulate mobile devices (e.g., iPhone, Android).
- Test animations by scrolling through sections.
- Verify accessibility with tab navigation and screen reader tools.
- Check form validation and submission.
- Ensure responsive design by resizing the browser window.

### QA Checklist
- [ ] Navigation links work across all pages
- [ ] Scroll-triggered animations trigger correctly
- [ ] FAQ accordion toggles with keyboard and mouse
- [ ] Forms validate input and show live feedback
- [ ] Responsive design on mobile/tablet/desktop
- [ ] Accessibility: tab order, ARIA attributes, live regions, skip links

## License

This template is free to use for personal and commercial projects.
