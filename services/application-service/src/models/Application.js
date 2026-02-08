const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    jobId: {
        type: String,
        required: true
    },
    userId: {
        type: String, // Ideally ObjectId referencing User, but keeping simple string for microservice decoupling
        required: true
    },
    company: {
        type: String,
        required: true
    },
    position: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Applied', 'Shortlisted', 'Interview', 'Offer', 'Rejected'],
        default: 'Applied'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

applicationSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

const Application = mongoose.model('Application', applicationSchema);

module.exports = Application;
