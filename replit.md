# Overview

VictoryPips-FX is a static WordPress site that has been exported and converted to run as a standalone web application with enhanced functionality. The site focuses on forex trading services, featuring member profiles, testimonials, and trading-related content. The exported WordPress site maintains its original structure while being served through a Node.js Express server with comprehensive video modal system, performance optimizations, and interactive button animations.

## Recent Enhancements (January 2025)

- **Video Modal System**: Implemented GLightbox-based video popup system with dynamic aspect ratio detection for portrait and landscape videos
- **Button Animations**: Added random shake animations (every 5-9 seconds per button) and hover bounce effects for all CTA buttons
- **Performance Optimizations**: Implemented lazy loading, font preloading, script deferring, and CSS optimizations for faster page loads
- **Link Fixes**: Corrected all broken external links and ensured proper Telegram channel connections
- **UI Enhancements**: Added modern hover effects, smooth scrolling, enhanced accessibility, and visual feedback improvements
- **Carousel Fix**: Resolved infinite loop video modal issues with aggressive handler reattachment system

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend consists of static HTML files that preserve the original WordPress structure and styling. The site uses a traditional multi-page architecture with individual HTML files for different content types:

- **Content Organization**: The site follows WordPress's URL structure with directories for different content types (posts, pages, authors, categories, testimonials, and member profiles)
- **Static Assets**: WordPress core JavaScript libraries and CSS files are maintained in the `wp-includes/js/` directory, providing functionality for emoji handling, media management, customization features, and various UI components
- **Responsive Design**: The HTML structure includes viewport meta tags and WordPress's responsive CSS framework

## Backend Architecture
The backend uses a minimal Node.js Express server designed specifically for serving static WordPress exports:

- **Static File Serving**: Express serves all static files directly from the root directory with proper MIME type handling and cache control headers disabled for development
- **URL Routing**: The server implements WordPress-style URL routing by serving `index.html` for requests without file extensions, maintaining the original permalink structure
- **Development Optimization**: Cache headers are disabled and proper MIME types are set for CSS and JavaScript files to ensure smooth development experience

## Content Management
The site operates as a read-only static export with no database or dynamic content generation:

- **Static Content**: All blog posts, pages, member profiles, and testimonials are stored as pre-rendered HTML files
- **WordPress Structure**: Maintains the original WordPress directory structure for authors, categories, and custom post types
- **SEO-Friendly URLs**: Pretty URLs are preserved through the Express routing system

## Performance Considerations
The architecture prioritizes simplicity and fast loading times:

- **No Database**: Eliminates database queries and connection overhead
- **CDN-Ready**: Static assets can be easily served from CDN services
- **Minimal Server Requirements**: Simple Express server with low resource usage
- **Fast Response Times**: Direct file serving without processing overhead

# External Dependencies

## Node.js Runtime Dependencies
- **Express 5.1.0**: Web application framework for serving static files and handling routing
- **Serve 14.2.5**: Static file serving utility (installed but not actively used in the current server implementation)

## WordPress Core Libraries
The site includes numerous WordPress JavaScript libraries for various functionalities:
- **Media Management**: Libraries for handling audio/video content, image galleries, and media upload interfaces
- **Editor Components**: TinyMCE integration, quicktags, and content editing tools
- **UI Framework**: Backbone.js, jQuery utilities, and WordPress-specific UI components
- **Customization**: Theme customizer, live preview functionality, and selective refresh capabilities
- **Utility Libraries**: Underscore.js, clipboard handling, emoji support, and various helper functions

## External CDN Services
- **WordPress Core Assets**: References to WordPress.org CDN for emoji and core assets
- **CloudFlare CDN**: DNS prefetch hints for CloudFlare-hosted resources
- **jsDelivr CDN**: Emoji assets served from jsDelivr CDN for Twemoji library

The architecture represents a hybrid approach that maintains WordPress functionality and user experience while operating as a lightweight static site, making it suitable for hosting on various platforms without requiring WordPress server infrastructure.