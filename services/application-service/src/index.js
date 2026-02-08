const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const applicationRoutes = require('./routes/applications');
const { connectRabbitMQ } = require('./events/publisher');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());

// Routes
app.use('/', applicationRoutes);

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'Application Service is healthy' });
});

// Database Connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});

// Connect RabbitMQ
connectRabbitMQ();

app.listen(PORT, () => {
    console.log(`Application Service running on port ${PORT}`);
});
