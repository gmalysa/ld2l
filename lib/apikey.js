/**
 * Shared checks for requests that authenticate with the KBaaS (KaedeBot) API key.
 */

var crypto = require('crypto');
var _ = require('underscore');

var config = require('../config.js');

/**
 * Check a supplied key against the configured KBaaS key. Fails closed: if no key is
 * configured on the server, every request is rejected. Uses a constant-time compare.
 * @param[in] supplied The key sent by the caller
 * @return true only if a key is configured and the supplied key matches it exactly
 */
function isValidKey(supplied) {
	var expected = config.kbaas_key;
	if ('string' !== typeof expected || expected.length === 0)
		return false;
	if ('string' !== typeof supplied)
		return false;

	var a = Buffer.from(supplied, 'utf8');
	var b = Buffer.from(expected, 'utf8');
	if (a.length !== b.length)
		return false;

	return crypto.timingSafeEqual(a, b);
}

/**
 * Return a copy of a request body that is safe to log, with the API key removed
 * @param[in] body The request body
 * @return Shallow copy of body with any key field redacted
 */
function redact(body) {
	if (!body || 'object' !== typeof body)
		return body;

	var copy = _.clone(body);
	if (undefined !== copy.key)
		copy.key = '[redacted]';
	return copy;
}

module.exports = {
	isValidKey : isValidKey,
	redact : redact
};
