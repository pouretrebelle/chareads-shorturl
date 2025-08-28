'use strict';

const express = require('express');
const { handleBookRedirect, handleRootRedirect } = require('./routes/redirects');

// Setup server
const app = express();

// Health check endpoint
const healthcheck = {
	version: require('../package.json').version,
	http: 'okay',
	timestamp: new Date().toISOString(),
	node_version: process.version
};

app.get(['/healthcheck'], function(req, res) {
	res.json(healthcheck);
});

// Redirect routes
app.get(/\/([0-z]+)\/(\w+)\/?$/, handleBookRedirect);  // ISBN with website
app.get(/\/([0-z]+)\/?$/, handleBookRedirect);         // ISBN only (defaults to chareads)
app.get('/', handleRootRedirect);                      // Root redirect

// Error handling middleware
app.use((err, req, res, next) => {
	console.error('Error:', err);
	res.status(500).send('Internal Server Error');
});

// 404 handler
app.use((req, res) => {
	res.status(404).send('Not Found');
});

const port = process.env.PORT || 4000;

// Only start the server if this file is run directly (not when required for tests)
if (require.main === module) {
	const server = app.listen(port, function () {
		const host = server.address().address;
		const actualPort = server.address().port;
		console.log(`📚 Chareads URL Shortener listening at http://${host}:${actualPort}`);
		console.log(`🏥 Health check available at http://${host}:${actualPort}/healthcheck`);
	});
}

module.exports = app;
