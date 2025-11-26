import { useReleases } from '../hooks/useReleases'
import { formatFileSize } from '../services/github'

const DownloadSection = () => {
  const { release, loading } = useReleases()

  const downloadOptions = {
    windows: {
      name: 'Windows',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3 12V6.75l6-1.32v6.48L3 12zm17-9v8.75l-10 .15V5.21L20 3zM3 13l6 .09v6.81l-6-1.15V13zm17 .25V22l-10-1.8v-7.15l10 .15z"/>
        </svg>
      ),
    },
    mac: {
      name: 'macOS',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
        </svg>
      ),
    },
    linux: {
      name: 'Linux',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.204-.45.488-.485.807-.032.302.087.582.332.785.058.05.123.095.195.135.078.15.17.29.275.42.12.15.26.29.41.42.08.07.16.13.25.18.1.07.21.13.32.18.08.04.16.07.24.1.08.03.16.05.24.07.08.01.16.02.24.02.04 0 .08 0 .12-.01.1-.01.2-.03.29-.06.08-.02.16-.05.24-.09.08-.03.16-.07.23-.11.06-.04.12-.08.17-.13.01 0 .01-.01.02-.01.01.01.03.01.04.02.1.08.19.17.26.27.06.09.11.19.15.29.03.08.05.16.07.24.01.08.02.16.01.24 0 .04 0 .08-.01.12-.01.08-.03.16-.06.24-.02.08-.05.16-.09.24-.03.08-.07.16-.11.23-.04.07-.08.13-.13.17 0 .01-.01.01-.01.02.01.01.01.03.02.04.08.1.17.19.27.26.09.06.19.11.29.15.08.03.16.05.24.07.08.01.16.02.24.01.04 0 .08 0 .12-.01.08-.01.16-.03.24-.07.08-.03.16-.07.24-.1.08-.04.16-.08.24-.13.08-.05.16-.11.25-.18.15-.13.29-.27.41-.42.1-.13.2-.27.27-.42.07-.04.14-.09.19-.14.25-.2.36-.48.33-.78-.03-.32-.22-.6-.48-.81a.424.424 0 00-.11-.14c.12-.8 0-1.65-.28-2.48-.59-1.77-1.83-3.47-2.72-4.52-.75-1.07-1.07-1.93-1.15-3.02-.065-1.491-1.056-5.965-3.17-6.298-.165-.013-.325-.021-.48-.021zM22.735 8.46c-.691-.059-1.369.191-1.779.65-.41.455-.582 1.088-.45 1.695.132.61.54 1.12 1.15 1.38.61.26 1.3.25 1.91.03.61-.23 1.1-.7 1.35-1.31.25-.6.23-1.27-.05-1.85-.28-.58-.78-1.02-1.38-1.2-.15-.05-.31-.08-.46-.1-.05 0-.1-.01-.15-.01l-.16.04zm1.85 3.75c-.25.06-.51.1-.77.1-.85.04-1.68-.19-2.38-.65-.7-.45-1.23-1.15-1.5-1.95-.27-.8-.25-1.67.05-2.45.3-.78.87-1.43 1.6-1.82.73-.4 1.57-.5 2.38-.3.81.2 1.54.7 2.02 1.42.48.72.66 1.58.5 2.41-.16.83-.65 1.57-1.37 2.05-.36.24-.76.4-1.18.5-.1.03-.21.05-.31.07l-.02.13zm-1.24 3.31c-.15.02-.3.03-.45.03-.58.03-1.15-.13-1.65-.45-.5-.32-.88-.78-1.08-1.32-.2-.54-.2-1.13 0-1.67.2-.54.58-1 1.08-1.32.5-.32 1.07-.48 1.65-.45.58.03 1.13.2 1.62.5.49.3.9.73 1.18 1.25.28.52.4 1.11.35 1.7-.05.59-.27 1.15-.63 1.62-.18.24-.4.44-.65.6-.13.08-.26.15-.4.2-.07.03-.14.05-.22.07l-.1-.06z"/>
        </svg>
      ),
    },
  }

  const handleDownload = (platform: 'windows' | 'mac' | 'linux') => {
    if (!release) return

    let downloadUrl: string | null = null
    switch (platform) {
      case 'windows':
        downloadUrl = release.windows?.url || null
        break
      case 'mac':
        downloadUrl = release.mac?.url || null
        break
      case 'linux':
        downloadUrl = release.linux?.url || null
        break
    }

    if (downloadUrl) {
      window.open(downloadUrl, '_blank')
    }
  }

  return (
    <section id="download" className="py-32 px-4 sm:px-6 lg:px-8 bg-[#0d1117]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6 tracking-tight">
            Download
          </h2>
          <p className="text-xl text-[#8b949e] font-light">
            {loading ? (
              'Loading latest version...'
            ) : release ? (
              <>
                Latest version: <span className="text-[#58a6ff] font-semibold">{release.version}</span>
              </>
            ) : (
              'Download the desktop application for your platform'
            )}
          </p>
        </div>

        {/* Download Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Windows Download */}
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 hover:border-[#58a6ff]/50 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-[#21262d] border border-[#30363d] text-[#58a6ff]">
                {downloadOptions.windows.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">Windows</h3>
            </div>
            {release?.windows ? (
              <>
                <p className="text-sm text-[#8b949e] mb-4">
                  {formatFileSize(release.windows.size)}
                </p>
                <button
                  onClick={() => handleDownload('windows')}
                  className="w-full px-4 py-3 bg-[#238636] hover:bg-[#2ea043] text-white font-semibold rounded-lg transition-all duration-200"
                >
                  Download for Windows
                </button>
              </>
            ) : (
              <p className="text-sm text-[#8b949e]">Not available</p>
            )}
          </div>

          {/* macOS Download */}
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 hover:border-[#58a6ff]/50 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-[#21262d] border border-[#30363d] text-[#58a6ff]">
                {downloadOptions.mac.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">macOS</h3>
            </div>
            {release?.mac ? (
              <>
                <p className="text-sm text-[#8b949e] mb-4">
                  {formatFileSize(release.mac.size)}
                </p>
                <button
                  onClick={() => handleDownload('mac')}
                  className="w-full px-4 py-3 bg-[#238636] hover:bg-[#2ea043] text-white font-semibold rounded-lg transition-all duration-200"
                >
                  Download for macOS
                </button>
              </>
            ) : (
              <p className="text-sm text-[#8b949e]">Not available</p>
            )}
          </div>

          {/* Linux Download */}
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 hover:border-[#58a6ff]/50 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-[#21262d] border border-[#30363d] text-[#58a6ff]">
                {downloadOptions.linux.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">Linux</h3>
            </div>
            {release?.linux ? (
              <>
                <p className="text-sm text-[#8b949e] mb-4">
                  {formatFileSize(release.linux.size)}
                </p>
                <button
                  onClick={() => handleDownload('linux')}
                  className="w-full px-4 py-3 bg-[#238636] hover:bg-[#2ea043] text-white font-semibold rounded-lg transition-all duration-200"
                >
                  Download for Linux
                </button>
              </>
            ) : (
              <p className="text-sm text-[#8b949e]">Not available</p>
            )}
          </div>
        </div>

        {/* System Requirements Section */}
        <div id="requirements" className="text-center mb-12">
          <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">
            System Requirements
          </h3>
          <p className="text-lg text-[#8b949e] font-light">
            Ensure your system meets the requirements for optimal performance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 hover:border-[#58a6ff]/50 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-[#21262d] border border-[#30363d] text-[#58a6ff]">
                {downloadOptions.windows.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white">Windows</h3>
            </div>
            <ul className="text-[#8b949e] space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-1">•</span>
                <span>Windows 10/11 (64-bit)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-1">•</span>
                <span>4 GB RAM minimum</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-1">•</span>
                <span>100 MB free disk space</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 hover:border-[#58a6ff]/50 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-[#21262d] border border-[#30363d] text-[#58a6ff]">
                {downloadOptions.mac.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white">macOS</h3>
            </div>
            <ul className="text-[#8b949e] space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-1">•</span>
                <span>macOS 11.0 or later</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-1">•</span>
                <span>4 GB RAM minimum</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-1">•</span>
                <span>100 MB free disk space</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 hover:border-[#58a6ff]/50 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-[#21262d] border border-[#30363d] text-[#58a6ff]">
                {downloadOptions.linux.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white">Linux</h3>
            </div>
            <ul className="text-[#8b949e] space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-1">•</span>
                <span>Linux (64-bit)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-1">•</span>
                <span>4 GB RAM minimum</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-1">•</span>
                <span>100 MB free disk space</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DownloadSection
