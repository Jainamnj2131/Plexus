import React from 'react';
import '../styles/pages.css';

const CareersPage = () => {
  const jobs = [
    { title: 'Security Systems Engineer', location: 'Mumbai', type: 'Full-time' },
    { title: 'Technical Sales Executive', location: 'Pune', type: 'Full-time' },
    { title: 'CCTV Support Technician', location: 'Mumbai', type: 'Full-time' },
    { title: 'Telecom Infrastructure Specialist', location: 'Ahmedabad', type: 'Full-time' },
  ];

  return (
    <div className="careers-page">
      <header className="page-header">
        <div className="container">
          <h1>Join Our Team</h1>
          <p>Build the future of security with Plexus</p>
        </div>
      </header>

      <main className="page-content container">
        <div className="section-grid">
          <div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>Work At Plexus</h2>
            <p>At Plexus, we foster a culture of innovation, integrity, and excellence. We are always looking for passionate individuals who want to make a difference in the world of security and telecommunications.</p>
            <ul className="list-check mt-1">
              <li><i className="ri-check-line text-primary"></i> Professional growth opportunities</li>
              <li><i className="ri-check-line text-primary"></i> Work with cutting-edge tech</li>
              <li><i className="ri-check-line text-primary"></i> Collaborative environment</li>
            </ul>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600" alt="Team" className="img-responsive" style={{ borderRadius: '15px' }} />
          </div>
        </div>

        <div className="mt-3">
          <h2 className="section-title">Open Positions</h2>
          <div className="card" style={{ padding: 0, marginTop: '30px' }}>
            {jobs.map((job, index) => (
              <div key={index} className="job-card">
                <div>
                  <h4>{job.title}</h4>
                  <p style={{ fontSize: '0.85rem' }}>{job.location} • {job.type}</p>
                </div>
                <button className="btn btn-outline btn-sm">Apply Now</button>
              </div>
            ))}
          </div>
        </div>

        <div className="info-box mt-3 center">
          <h3>Don't see a fit?</h3>
          <p>Send your resume to <strong className="text-primary">careers@plexus.com</strong> and we'll keep you in mind for future openings.</p>
        </div>
      </main>
    </div>
  );
};

export default CareersPage;
