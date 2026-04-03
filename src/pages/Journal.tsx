import React from 'react';

const Journal: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen pt-32 px-8 flex flex-col items-center z-10">
      <h1 className="font-instrument text-6xl md:text-8xl tracking-tight text-black mb-6">
        Journal
      </h1>
      <p className="font-inter text-gray-600 max-w-2xl text-center text-lg md:text-xl font-light mb-16">
        Thoughts on design, engineering, and the future of the digital medium.
      </p>

      <div className="w-full max-w-4xl flex flex-col gap-12 text-left pb-24">
        {[
          {
            date: 'Oct 24, 2026',
            title: 'The Return of the Cinematic Web',
            excerpt: 'Why minimalism lost its edge, and how combining high-performance WebGL with immersive storytelling is paving the future for digital brands.'
          },
          {
            date: 'Sep 12, 2026',
            title: 'Typography as an Interface',
            excerpt: 'Exploring how scale, tension, and variable fonts do more than just display text—they define the user journey itself.'
          },
          {
            date: 'Aug 03, 2026',
            title: 'Building for Zero-Latency',
            excerpt: 'Our systematic approach to performance optimization in React applications to achieve sub-100ms interaction delays.'
          }
        ].map((post, idx) => (
          <article key={idx} className="group border-b border-gray-200 pb-12 cursor-pointer">
            <p className="font-inter text-xs tracking-widest text-gray-400 uppercase mb-4">{post.date}</p>
            <h2 className="font-instrument text-4xl mb-4 group-hover:opacity-60 transition-opacity duration-300">{post.title}</h2>
            <p className="font-inter text-gray-500 font-light leading-relaxed max-w-3xl">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Journal;
