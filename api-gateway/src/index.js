const express = require('express');
const cors = require('cors');
const proxy = require('express-http-proxy');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'API Gateway is healthy' });
});

// Service Proxies
const authServiceUrl = process.env.AUTH_SERVICE_URL || 'http://localhost:5001';
const applicationServiceUrl = process.env.APPLICATION_SERVICE_URL || 'http://localhost:5002';
const analyticsServiceUrl = process.env.ANALYTICS_SERVICE_URL || 'http://localhost:5004';

// Log requests
app.use((req, res, next) => {
    console.log(`[Gateway] ${req.method} ${req.url}`);
    next();
});

// Routes
app.use('/auth', proxy(authServiceUrl));
app.use('/applications', proxy(applicationServiceUrl));
app.use('/analytics', proxy(analyticsServiceUrl));

app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});
