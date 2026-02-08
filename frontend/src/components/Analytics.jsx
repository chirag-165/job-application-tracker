import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Analytics = () => {
    const navigate = useNavigate();

    return (
        <div className="p-8">
            <button
                onClick={() => navigate('/dashboard')}
                style={{ background: 'none', border: 'none', color: '#3b82f6', marginBottom: '1rem', cursor: 'pointer' }}
            >
                ← Back to Dashboard
            </button>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}>Analytics Dashboard</h1>

            <div className="stat-grid">
                <div className="stat-card">
                    <h3 style={{ color: '#6b7280', fontWeight: 'bold', marginBottom: '0.5rem' }}>Application to Interview</h3>
                    <p className="stat-value text-blue">25%</p> {/* Mock data */}
                </div>
                <div className="stat-card">
                    <h3 style={{ color: '#6b7280', fontWeight: 'bold', marginBottom: '0.5rem' }}>Interview to Offer</h3>
                    <p className="stat-value text-green">10%</p> {/* Mock data */}
                </div>
                <div className="stat-card">
                    <h3 style={{ color: '#6b7280', fontWeight: 'bold', marginBottom: '0.5rem' }}>Avg Response Time</h3>
                    <p className="stat-value text-orange">3 Days</p> {/* Mock data */}
                </div>
            </div>

            <div style={{ marginTop: '2rem', background: '#eff6ff', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #bfdbfe' }}>
                <p style={{ fontSize: '0.875rem', color: '#1e40af' }}>
                    <strong>Note:</strong> Real-time analytics are processed by the Python worker via RabbitMQ.
                    (Mock visualization for demo).
                </p>
            </div>
        </div>
    );
};

export default Analytics;
