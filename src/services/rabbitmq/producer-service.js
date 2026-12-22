import amqp from 'amqplib';

function getAmqpUrl() {
  if (process.env.AMQP_URL) {
    return process.env.AMQP_URL;
  }

  const host = process.env.RABBITMQ_HOST || 'localhost';
  const port = process.env.RABBITMQ_PORT || '5672';
  const user = encodeURIComponent(process.env.RABBITMQ_USER || 'guest');
  const password = encodeURIComponent(process.env.RABBITMQ_PASSWORD || 'guest');

  return `amqp://${user}:${password}@${host}:${port}`;
}

export const producerService = {
  async sendMessage(queue, message) {
    const connection = await amqp.connect(getAmqpUrl());
    const channel = await connection.createChannel();

    await channel.assertQueue(queue, {
      durable: true,
    });

    channel.sendToQueue(queue, Buffer.from(message), {
      persistent: true,
    });

    setTimeout(() => {
      connection.close();
    }, 1000);
  },
};
