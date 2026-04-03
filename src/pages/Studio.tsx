import React from 'react';

const Studio: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen pt-32 px-8 flex flex-col items-center z-10 text-center">
      <h1 className="font-instrument text-6xl md:text-8xl tracking-tight text-black mb-6">
        Our Studio
      </h1>
      <p className="font-inter text-gray-600 max-w-2xl text-lg md:text-xl font-light">
        We are a digital design and engineering studio crafting premium web experiences that blend state-of-the-art technology with cinematic aesthetics.
      </p>
      
      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="aspect-video bg-gray-100 rounded-2xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
            <div className="absolute bottom-6 left-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 text-left">
              <h3 className="font-instrument text-3xl text-white">Project {i}</h3>
              <p className="font-inter text-white/80 text-sm mt-1 mb-0">E-Commerce & Branding</p>
            </div>
            <img 
              src={`https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop&sig=${i}`}
              alt={`Project ${i}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Studio;
