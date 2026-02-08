import React, { useEffect, useState } from 'react';
import { getApplications, createApplication, updateApplicationStatus, logout } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [applications, setApplications] = useState([]);
    const [newApp, setNewApp] = useState({ company: '', position: '', jobId: '' });
    const navigate = useNavigate();

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const res = await getApplications();
            setApplications(res.data);
        } catch (error) {
            console.error('Error fetching applications', error);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await createApplication({ ...newApp, userId: JSON.parse(localStorage.getItem('user'))._id });
            setNewApp({ company: '', position: '', jobId: '' });
            fetchApplications();
        } catch (error) {
            console.error('Error creating application', error);
        }
    };

    const handleStatusChange = async (id, status) => {
        try {
            await updateApplicationStatus(id, status);
            fetchApplications();
        } catch (error) {
            console.error('Error updating status', error);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Job Applications</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={() => navigate('/analytics')} className="btn btn-success">Analytics</button>
                    <button onClick={handleLogout} className="btn btn-danger">Logout</button>
                </div>
            </div>

            {/* Application Form */}
            <div className="card mb-8">
                <h2 className="mb-4">Add New Application</h2>
                <form onSubmit={handleCreate} className="form-row">
                    <input
                        placeholder="Company"
                        className="form-input"
                        value={newApp.company}
                        onChange={(e) => setNewApp({ ...newApp, company: e.target.value })}
                        required
                    />
                    <input
                        placeholder="Position"
                        className="form-input"
                        value={newApp.position}
                        onChange={(e) => setNewApp({ ...newApp, position: e.target.value })}
                        required
                    />
                    <input
                        placeholder="Job ID"
                        className="form-input"
                        value={newApp.jobId}
                        onChange={(e) => setNewApp({ ...newApp, jobId: e.target.value })}
                        required
                    />
                    <button type="submit" className="btn btn-primary" style={{ width: 'auto' }}>Add</button>
                </form>
            </div>

            {/* Applications List */}
            <div className="app-grid">
                {applications.map((app) => (
                    <div key={app._id} className="app-card">
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{app.position}</h3>
                        <p style={{ color: '#4b5563' }}>{app.company}</p>
                        <p style={{ fontSize: '0.875rem', color: '#9ca3af', marginTop: '0.5rem' }}>
                            Applied: {new Date(app.createdAt).toLocaleDateString()}
                        </p>
                        <div className="mt-4">
                            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>
                                Status: {app.status}
                            </label>
                            <div className="status-badges">
                                {['Applied', 'Shortlisted', 'Interview', 'Offer', 'Rejected'].map((status) => (
                                    <button
                                        key={status}
                                        onClick={() => handleStatusChange(app._id, status)}
                                        className={`badge ${app.status === status ? 'active' : ''}`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
