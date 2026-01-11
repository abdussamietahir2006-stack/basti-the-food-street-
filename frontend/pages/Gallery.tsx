
import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-serif text-center mb-16">Gallery</h1>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {GALLERY_IMAGES.map((img, i) => (
            <div key={i} className="rounded-[2rem] overflow-hidden shadow-lg"><img src={img.url} alt={img.title} className="w-full h-auto"/></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
