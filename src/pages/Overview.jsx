import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import './Overview.css';

const Overview = ({ onLogout, user }) => {
    const [userData, setUserData] = useState(null);
    const [fetchLoading, setFetchLoading] = useState(true);

    // Fetch user details from Firestore when component mounts
    useEffect(() => {
        const fetchUserData = async () => {
            if (!user?.uid) return;

            try {
                const userDocRef = doc(db, 'users', user.uid);
                const userDocSnap = await getDoc(userDocRef);

                if (userDocSnap.exists()) {
                    console.log('Fetched user from Firestore:', userDocSnap.data());
                    setUserData(userDocSnap.data());
                } else {
                    // If no Firestore doc (e.g. email/password user), fall back to Firebase Auth data
                    console.log('No Firestore doc found, using Firebase Auth data.');
                    setUserData({
                        displayName: user.displayName || 'User',
                        email: user.email,
                        photoURL: user.photoURL || null,
                    });
                }
            } catch (error) {
                console.error('Error fetching user data:', error);
            } finally {
                setFetchLoading(false);
            }
        };

        fetchUserData();
    }, [user]);

    // Get initials from name for avatar fallback
    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    const displayName = userData?.displayName || user?.email || 'User';
    const firstName = displayName.split(' ')[0];

    return (
        <div className="overview-container">
            <nav className="sidebar">
                <div className="logo">
                    <h2>Nexus<span>App</span></h2>
                </div>
                <ul className="nav-links">
                    <li className="active"><a href="#">Dashboard</a></li>
                    <li><a href="#">Analytics</a></li>
                    <li><a href="#">Projects</a></li>
                    <li><a href="#">Settings</a></li>
                </ul>
                <div className="sidebar-footer">
                    <button onClick={onLogout} className="logout-button">Log Out</button>
                </div>
            </nav>

            <main className="main-content">
                <header className="topbar">
                    <div className="search-bar">
                        <input type="text" placeholder="Search..." />
                    </div>
                    <div className="user-profile">
                        {userData?.photoURL ? (
                            <img src={userData.photoURL} alt="Profile" className="avatar-img" referrerPolicy="no-referrer" />
                        ) : (
                            <div className="avatar">{getInitials(userData?.displayName)}</div>
                        )}
                        <div className="user-info">
                            <span className="user-name">{fetchLoading ? '...' : displayName}</span>
                            <span className="user-email">{fetchLoading ? '' : userData?.email}</span>
                        </div>
                    </div>
                </header>

                <div className="dashboard-content">
                    <div className="welcome-banner">
                        <h1>Welcome back, {fetchLoading ? '...' : firstName}! 👋</h1>
                        <p>Here's what's happening with your projects today.</p>
                    </div>

                    {/* User Info Card */}
                    {!fetchLoading && userData && (
                        <div className="user-info-card">
                            <div className="user-info-card-left">
                                {userData.photoURL ? (
                                    <img src={userData.photoURL} alt="Profile" className="user-info-avatar" referrerPolicy="no-referrer" />
                                ) : (
                                    <div className="user-info-avatar-placeholder">{getInitials(userData.displayName)}</div>
                                )}
                                <div>
                                    <h3>{userData.displayName || 'User'}</h3>
                                    <p>{userData.email}</p>
                                    <span className="provider-badge">
                                        {userData.provider === 'google' ? '🔵 Signed in with Google' : '📧 Email / Password'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon purple">
                                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <div className="stat-details">
                                <h3>Total Revenue</h3>
                                <p className="stat-value">$24,560</p>
                                <span className="stat-change positive">+12.5%</span>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon blue">
                                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <div className="stat-details">
                                <h3>New Users</h3>
                                <p className="stat-value">1,432</p>
                                <span className="stat-change positive">+5.2%</span>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon pink">
                                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <div className="stat-details">
                                <h3>Active Sessions</h3>
                                <p className="stat-value">5,204</p>
                                <span className="stat-change negative">-2.1%</span>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon orange">
                                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <div className="stat-details">
                                <h3>Bounce Rate</h3>
                                <p className="stat-value">42%</p>
                                <span className="stat-change positive">-1.4%</span>
                            </div>
                        </div>
                    </div>

                    <div className="recent-activity">
                        <div className="card-header">
                            <h2>Recent Activity</h2>
                            <button className="view-all">View All</button>
                        </div>
                        <div className="activity-list">
                            <div className="activity-item">
                                <div className="activity-avatar bg-indigo">AP</div>
                                <div className="activity-info">
                                    <h4>Anna Patel added a new project</h4>
                                    <p>Design System Update • 2 hours ago</p>
                                </div>
                            </div>
                            <div className="activity-item">
                                <div className="activity-avatar bg-green">ML</div>
                                <div className="activity-info">
                                    <h4>Mark Lee completed task</h4>
                                    <p>Homepage Refactor • 4 hours ago</p>
                                </div>
                            </div>
                            <div className="activity-item">
                                <div className="activity-avatar bg-rose">ST</div>
                                <div className="activity-info">
                                    <h4>Sarah Taylor left a comment</h4>
                                    <p>API Integration • Yesterday</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Overview;
