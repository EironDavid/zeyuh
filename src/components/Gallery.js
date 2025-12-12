import React from 'react';
import './Gallery.css';

const Gallery = () => {
  // Add your favorite things here
  const favoriteThings = [
    {
      title: 'Favorite Thing 1',
      description: 'Description of why this is special',
      image: null, // Add image path if you have one
      icon: '🌸'
    },
    {
      title: 'Favorite Thing 2',
      description: 'Another special item or memory',
      image: null,
      icon: '🎨'
    },
    {
      title: 'Favorite Thing 3',
      description: 'Something else she loves',
      image: null,
      icon: '☕'
    },
    // Add more favorite things here
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">
        <h2 className="section-title">Things You Love</h2>
        <p className="section-subtitle">A collection of your favorite things</p>
        
        <div className="gallery-grid">
          {favoriteThings.map((item, index) => (
            <div key={index} className="gallery-item">
              <div className="gallery-card">
                {item.image ? (
                  <div className="gallery-image">
                    <img src={`/gallery/${item.image}`} alt={item.title} />
                  </div>
                ) : (
                  <div className="gallery-icon">{item.icon}</div>
                )}
                <div className="gallery-content">
                  <h3 className="gallery-title">{item.title}</h3>
                  <p className="gallery-description">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

