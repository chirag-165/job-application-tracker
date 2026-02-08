const express = require('express');
const Application = require('../models/Application');
const { publishEvent } = require('../events/publisher');

const router = express.Router();

// Create application
router.post('/', async (req, res) => {
    try {
        const application = new Application(req.body);
        await application.save();

        // Publish event
        publishEvent('application.status.applied', {
            applicationId: application._id,
            status: 'Applied',
            userId: application.userId,
            jobId: application.jobId,
            company: application.company
        });

        res.status(201).send(application);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

// Get all applications (for a user - simplified)
router.get('/', async (req, res) => {
    try {
        const applications = await Application.find({});
        res.send(applications);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// Get specific application
router.get('/:id', async (req, res) => {
    try {
        const application = await Application.findById(req.params.id);
        if (!application) {
            return res.status(404).send();
        }
        res.send(application);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// Update application status
router.patch('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ['Applied', 'Shortlisted', 'Interview', 'Offer', 'Rejected'];

        if (!validStatuses.includes(status)) {
            return res.status(400).send({ error: 'Invalid status' });
        }

        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!application) {
            return res.status(404).send();
        }

        // Publish event
        publishEvent(`application.status.${status.toLowerCase()}`, {
            applicationId: application._id,
            status: status,
            userId: application.userId,
            jobId: application.jobId,
            company: application.company,
            timestamp: new Date()
        });

        res.send(application);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

module.exports = router;
