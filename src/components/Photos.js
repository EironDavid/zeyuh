import React, { useState, useEffect } from 'react';
import './Photos.css';

const Photos = () => {
  const photos = [
    'image-1.png',
    'menzea.png',
    'rolbox.png',
    'bagsak.png'
  ];

  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (selectedPhoto) {
      setZoomLevel(1);
      setPosition({ x: 0, y: 0 });
    }
  }, [selectedPhoto]);

  const openPhoto = (index) => {
    setSelectedPhoto(index);
    document.body.style.overflow = 'hidden';
  };

  const closePhoto = () => {
    setSelectedPhoto(null);
    document.body.style.overflow = 'unset';
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.25, 0.5));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (zoomLevel > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && zoomLevel > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e) => {
    if (selectedPhoto !== null) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      setZoomLevel(prev => Math.max(0.5, Math.min(3, prev + delta)));
    }
  };

  const goToPrevious = () => {
    if (selectedPhoto > 0) {
      setSelectedPhoto(selectedPhoto - 1);
    }
  };

  const goToNext = () => {
    if (selectedPhoto < photos.length - 1) {
      setSelectedPhoto(selectedPhoto + 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedPhoto !== null) {
        if (e.key === 'Escape') {
          closePhoto();
        } else if (e.key === 'ArrowLeft' && selectedPhoto > 0) {
          setSelectedPhoto(selectedPhoto - 1);
        } else if (e.key === 'ArrowRight' && selectedPhoto < photos.length - 1) {
          setSelectedPhoto(selectedPhoto + 1);
        } else if (e.key === '+' || e.key === '=') {
          handleZoomIn();
        } else if (e.key === '-') {
          handleZoomOut();
        } else if (e.key === '0') {
          handleResetZoom();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto, photos.length]);

  return (
    <section className="photos-section" id="photos">
      <div className="photos-container">
        <h2 className="section-title">Our Moments Together</h2>
        <p className="section-subtitle">Memories captured in time</p>
        
        {photos.length > 0 ? (
          <div className="photos-grid">
            {photos.map((photo, index) => (
              <div 
                key={index} 
                className="photo-item"
                onClick={() => openPhoto(index)}
              >
                <img 
                  src={`/photos/${photo}`} 
                  alt={`Memory ${index + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="photos-placeholder">
            <p className="placeholder-text">
              Add your photos to the <code>public/photos</code> folder
            </p>
            <p className="placeholder-text-small">
              Then update the photos array in <code>src/components/Photos.js</code>
            </p>
          </div>
        )}
      </div>

      {selectedPhoto !== null && (
        <div 
          className="photo-modal"
          onClick={closePhoto}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closePhoto}>×</button>
            
            {selectedPhoto > 0 && (
              <button className="modal-nav modal-nav-prev" onClick={goToPrevious}>
                ‹
              </button>
            )}
            
            {selectedPhoto < photos.length - 1 && (
              <button className="modal-nav modal-nav-next" onClick={goToNext}>
                ›
              </button>
            )}

            <div className="zoom-controls">
              <button onClick={handleZoomOut} title="Zoom Out (-)">−</button>
              <button onClick={handleResetZoom} title="Reset Zoom (0)">
                {Math.round(zoomLevel * 100)}%
              </button>
              <button onClick={handleZoomIn} title="Zoom In (+)">+</button>
            </div>

            <div 
              className="modal-image-container"
              onMouseDown={handleMouseDown}
            >
              <img
                src={`/photos/${photos[selectedPhoto]}`}
                alt={`Memory ${selectedPhoto + 1}`}
                className="modal-image"
                style={{
                  transform: `scale(${zoomLevel}) translate(${position.x / zoomLevel}px, ${position.y / zoomLevel}px)`,
                  cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default'
                }}
                draggable={false}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Photos;

