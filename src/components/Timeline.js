import React from 'react';
import './Timeline.css';

const Timeline = () => {
  // Add your milestones here
  const milestones = [
    {
      date: 'Example Date',
      title: 'First Meeting',
      description: 'The day we first met and everything changed.',
      icon: '💫'
    },
    {
      date: 'Example Date',
      title: 'First Date',
      description: 'Our first official date together.',
      icon: '🌹'
    },
    {
      date: 'Example Date',
      title: 'Special Moment',
      description: 'A moment that meant the world to us.',
      icon: '⭐'
    },
    // Add more milestones here
  ];

  return (
    <section className="timeline-section" id="timeline">
      <div className="timeline-container">
        <h2 className="section-title">Our Journey Together</h2>
        <p className="section-subtitle">Milestones and memories along the way</p>
        
        <div className="timeline">
          {milestones.map((milestone, index) => (
            <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-content">
                <div className="timeline-icon">{milestone.icon}</div>
                <div className="timeline-date">{milestone.date}</div>
                <h3 className="timeline-title">{milestone.title}</h3>
                <p className="timeline-description">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;

