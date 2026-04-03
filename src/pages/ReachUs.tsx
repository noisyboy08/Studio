import React from 'react';

const ReachUs: React.FC = () => {
  return (
    <div className="relative w-full min-h-[90vh] pt-32 px-8 flex flex-col items-center justify-center z-10">
      <div className="w-full max-w-2xl bg-white/40 backdrop-blur-md rounded-[2rem] p-12 shadow-2xl border border-white/20">
        <h1 className="font-instrument text-5xl md:text-6xl text-black mb-4 text-center">
          Start a Conversation
        </h1>
        <p className="font-inter text-gray-500 text-center mb-10 font-light">
          Whether you have a specific project in mind or just want to explore possibilities, we're here.
        </p>
        
        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-inter text-sm text-gray-700 tracking-wide">Name</label>
            <input 
              type="text" 
              id="name" 
              className="bg-white/60 border-none rounded-xl px-4 py-3 font-inter text-gray-800 outline-none focus:ring-2 focus:ring-black/10 transition-all font-light"
              placeholder="John Doe"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-inter text-sm text-gray-700 tracking-wide">Email</label>
            <input 
              type="email" 
              id="email" 
              className="bg-white/60 border-none rounded-xl px-4 py-3 font-inter text-gray-800 outline-none focus:ring-2 focus:ring-black/10 transition-all font-light"
              placeholder="john@example.com"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="font-inter text-sm text-gray-700 tracking-wide">Message</label>
            <textarea 
              id="message" 
              rows={4}
              className="bg-white/60 border-none rounded-xl px-4 py-3 font-inter text-gray-800 outline-none focus:ring-2 focus:ring-black/10 transition-all font-light resize-none"
              placeholder="Tell us about your next big idea..."
            />
          </div>
          <button 
            type="submit"
            className="mt-4 bg-black text-white font-inter rounded-full py-4 px-8 tracking-wide hover:bg-black/90 transition-colors transform hover:scale-[1.02] duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReachUs;
