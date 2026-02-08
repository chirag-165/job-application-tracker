import pika
import json
import os
import time
from pymongo import MongoClient

# Environment variables
RABBITMQ_URI = os.getenv('RABBITMQ_URI', 'amqp://guest:guest@localhost:5672/')
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/analytics-db')

def connect_db():
    try:
        client = MongoClient(MONGO_URI)
        db = client.get_default_database()
        print("Connected to MongoDB")
        return db
    except Exception as e:
        print(f"Failed to connect to MongoDB: {e}")
        return None

def connect_rabbitmq():
    try:
        if RABBITMQ_URI.startswith('amqp://'):
            # Parse the URI slightly manaually or just use URLParameters
             params = pika.URLParameters(RABBITMQ_URI)
        else:
             params = pika.ConnectionParameters(host='localhost')

        connection = pika.BlockingConnection(params)
        channel = connection.channel()
        
        # Ensure queue exists
        queue_name = 'analytics_queue'
        channel.queue_declare(queue=queue_name, durable=True)
        
        print(f"Connected to RabbitMQ, waiting for messages in {queue_name}")
        return channel, queue_name
    except Exception as e:
        print(f"Failed to connect to RabbitMQ: {e}")
        return None, None

def callback(ch, method, properties, body, db):
    try:
        message = json.loads(body)
        print(f"Received event: {method.routing_key}")
        
        # Simple analytics: Store raw event for now, can aggregate later
        collection = db['events']
        event_doc = {
            'routing_key': method.routing_key,
            'payload': message,
            'timestamp': time.time()
        }
        collection.insert_one(event_doc)
        
        # Upsert aggregate stats
        stats_collection = db['stats']
        status = message.get('status')
        if status:
            stats_collection.update_one(
                {'_id': 'application_stats'},
                {'$inc': {f'status_counts.{status}': 1}},
                upsert=True
            )
        
        print("Event processed and stored")
        ch.basic_ack(delivery_tag=method.delivery_tag)
    except Exception as e:
        print(f"Error processing message: {e}")
        ch.basic_nack(delivery_tag=method.delivery_tag)

def main():
    db = connect_db()
    
    while True:
        channel, queue_name = connect_rabbitmq()
        if channel and db is not None:
            channel.basic_consume(queue=queue_name, on_message_callback=lambda ch, method, properties, body: callback(ch, method, properties, body, db))
            try:
                channel.start_consuming()
            except Exception as e:
                print(f"Connection lost: {e}")
                time.sleep(5)
        else:
            print("Retrying connection in 5 seconds...")
            time.sleep(5)

if __name__ == '__main__':
    print("Starting Analytics Service...")
    main()
