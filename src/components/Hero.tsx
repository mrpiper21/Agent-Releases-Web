const Hero = () => {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-[#0d1117] via-[#161b22] to-[#0d1117]">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-32 sm:pt-40 sm:pb-40">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#21262d] border border-[#30363d] text-sm text-[#8b949e] mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Available for Windows, macOS, and Linux
          </div>
          
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight leading-tight">
            Printer Agent
          </h1>
          
          <p className="text-xl sm:text-2xl lg:text-3xl text-[#8b949e] mb-8 max-w-3xl mx-auto font-light leading-relaxed">
            Professional printing management
            <span className="block mt-2 text-[#58a6ff]">built for modern workflows</span>
          </p>
          
          <p className="text-lg text-[#6e7681] max-w-2xl mx-auto mb-12">
            Download the desktop application and streamline your printing operations with enterprise-grade features
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#download"
              className="group relative px-8 py-4 bg-[#238636] hover:bg-[#2ea043] text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-green-500/20 hover:shadow-green-500/30 hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                Download Now
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </a>
            <a
              href="#features"
              className="px-8 py-4 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-[#c9d1d9] font-semibold rounded-lg transition-all duration-200"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
      
      {/* Gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0d1117] to-transparent"></div>
    </section>
  )
}

export default Hero
