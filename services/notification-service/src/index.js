const dotenv = require('dotenv');
const { consumeNotifications } = require('./consumers/notificationConsumer');

dotenv.config();

console.log('Starting Notification Service...');
consumeNotifications();

// Keep process alive
process.stdin.resume();
