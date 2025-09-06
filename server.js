const express = require('express');
const path = require('path');

const app = express();
const PORT = 5000;

// Serve static files from the current directory
app.use(express.static('.', {
    // Set proper MIME types for various file extensions
    setHeaders: (res, filePath) => {
        // Disable caching for development
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        
        // Set correct MIME types
        if (filePath.endsWith('.css')) {
            res.setHeader('Content-Type', 'text/css');
        } else if (filePath.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript');
        }
    }
}));

// For all other requests that aren't files (no extension), serve index.html
app.use((req, res, next) => {
    // If the request has a file extension, let it continue to 404
    if (path.extname(req.path)) {
        return next();
    }
    
    // Otherwise, serve index.html for WordPress-style URLs
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`VictoryPips-FX WordPress site running on http://0.0.0.0:${PORT}`);
    console.log(`Site ready for preview!`);
});