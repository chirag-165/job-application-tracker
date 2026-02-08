const amqp = require('amqplib');

let channel;

const connectRabbitMQ = async () => {
    try {
        const connection = await amqp.connect(process.env.RABBITMQ_URI || 'amqp://localhost');
        channel = await connection.createChannel();
        await channel.assertExchange('application_events', 'topic', { durable: true });
        console.log('Connected to RabbitMQ');
    } catch (error) {
        console.error('Failed to connect to RabbitMQ:', error);
        // Retry logic could go here
        setTimeout(connectRabbitMQ, 5000);
    }
};

const publishEvent = (routingKey, message) => {
    if (!channel) {
        console.error('RabbitMQ channel not available');
        return;
    }
    channel.publish('application_events', routingKey, Buffer.from(JSON.stringify(message)));
    console.log(`Event published: ${routingKey}`);
};

module.exports = { connectRabbitMQ, publishEvent };
