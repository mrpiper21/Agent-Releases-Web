import dashboardView from '../assets/images/dashboard_view.png'
import jobListView from '../assets/images/JobListView.png'
import jobPreview from '../assets/images/JobPreview.png'
import jobPreview2 from '../assets/images/Jobpreview2.png'

const Features = () => {
  const features = [
    {
      image: dashboardView,
      title: 'Analytics Dashboard',
      description: 'Get comprehensive insights into your printing operations with real-time analytics and performance metrics. Monitor usage patterns, track resource consumption, and optimize your printing workflow.',
      features: [
        'Real-time performance monitoring',
        'Usage statistics and trends',
        'Resource consumption tracking',
        'Customizable dashboard views'
      ],
      align: 'left' as const
    },
    {
      image: jobListView,
      title: 'Smart Job Management',
      description: 'Efficiently manage all your print jobs from a centralized interface. View, organize, and control print queues with advanced filtering and sorting capabilities.',
      features: [
        'Centralized job queue view',
        'Advanced filtering and search',
        'Priority-based scheduling',
        'Bulk job operations'
      ],
      align: 'right' as const
    },
    {
      image: jobPreview,
      title: 'Advanced Preview System',
      description: 'Preview your documents before printing with our advanced preview system. Ensure everything looks perfect and make adjustments on the fly.',
      features: [
        'High-quality document preview',
        'Zoom and pan controls',
        'Print settings adjustment',
        'Multi-page preview support'
      ],
      align: 'left' as const
    },
    {
      image: jobPreview2,
      title: 'Detailed Job Preview',
      description: 'Get detailed insights into each print job with comprehensive preview options. Review settings, check compatibility, and verify output before printing.',
      features: [
        'Detailed job information',
        'Settings verification',
        'Compatibility checks',
        'Print quality preview'
      ],
      align: 'right' as const
    },
  ]

  return (
    <section id="features" className="py-32 px-4 sm:px-6 lg:px-8 bg-[#0d1117]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6 tracking-tight">
            Powerful Features
          </h2>
          <p className="text-xl text-[#8b949e] max-w-2xl mx-auto font-light">
            Professional printing management solution built for teams and enterprises
          </p>
        </div>

        <div className="space-y-32">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                feature.align === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } items-center gap-12 lg:gap-16`}
            >
              {/* Image Section */}
              <div className="flex-1 w-full">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden shadow-2xl">
                    <div className="bg-[#0d1117] px-4 py-3 flex items-center gap-2 border-b border-[#30363d]">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                        <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                        <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                      </div>
                      <div className="flex-1 text-center">
                        <span className="text-xs text-[#8b949e] font-mono">Printer Agent</span>
                      </div>
                    </div>
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-1 w-full">
                <div className="max-w-lg mx-auto lg:mx-0">
                  <h3 className="text-4xl sm:text-5xl font-bold text-white mb-6 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-lg text-[#8b949e] mb-8 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  <ul className="space-y-4 mb-8">
                    {feature.features.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                          <svg
                            className="w-5 h-5 text-[#238636]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        <span className="text-[#c9d1d9]">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="inline-flex items-center gap-2 text-[#58a6ff] hover:text-[#79c0ff] transition-colors cursor-pointer group">
                    <span className="font-medium">Learn more</span>
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
