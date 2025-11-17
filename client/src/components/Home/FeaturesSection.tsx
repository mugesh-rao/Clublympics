export const FeaturesSection = (): JSX.Element => {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block bg-orange-400 px-4 py-2 mb-6">
              <span className="text-black font-bold text-sm tracking-widest">CLUBLYMPICS FITNESS RACING</span>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Clublympics: The ultimate hybrid fitness racing competition combining running and strength-based events.<br/><br/>
              Compete in city events across Delhi, Mumbai, and Bangalore. Top performers advance to the National Finale and claim territory for their clubs.
            </p>
            <button 
              onClick={() => window.location.href = '/about'}
              className="px-6 py-3 border border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-black transition-all duration-300 font-medium tracking-wide"
            >
              WHAT IS CLUBLYMPICS?
            </button>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
              alt="Fitness Athlete" 
              className="w-full h-full object-cover filter grayscale"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
