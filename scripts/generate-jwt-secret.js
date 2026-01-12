#!/usr/bin/env node

/**
 * JWT Secret Generator
 * Generates a secure random string for JWT_SECRET environment variable
 */

const crypto = require('crypto');

console.log('\n🔐 JWT Secret Generator\n');
console.log('Generating secure random JWT secret...\n');

// Generate 32 random bytes and convert to hex string
const jwtSecret = crypto.randomBytes(32).toString('hex');

console.log('Your JWT Secret:');
console.log('─────────────────────────────────────────────────────────────────');
console.log(jwtSecret);
console.log('─────────────────────────────────────────────────────────────────\n');

console.log('Add this to your backend environment variables:');
console.log(`JWT_SECRET=${jwtSecret}\n`);

console.log('✅ Keep this secret safe! Never commit it to version control.\n');
