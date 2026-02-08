const amqp = require('amqplib');

const consumeNotifications = async () => {
    try {
        const connection = await amqp.connect(process.env.RABBITMQ_URI || 'amqp://localhost');
        const channel = await connection.createChannel();
        const queue = 'notification_queue';

        await channel.assertQueue(queue, { durable: true });
        console.log(`Waiting for messages in ${queue}`);

        channel.consume(queue, (msg) => {
            if (msg !== null) {
                const content = JSON.parse(msg.content.toString());
                console.log(`[Notification] Received event: ${msg.fields.routingKey}`);
                console.log(`[Notification] Sending alert to User ${content.userId}: Your application for ${content.company} is now ${content.status}`);
                channel.ack(msg);
            }
        });
    } catch (error) {
        console.error('Error in notification consumer:', error);
        setTimeout(consumeNotifications, 5000);
    }
};

module.exports = { consumeNotifications };
