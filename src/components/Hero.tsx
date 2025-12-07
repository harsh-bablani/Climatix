import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate()

  const scrollToSection = (path: string) => {
    navigate(path)
    // Scroll to top after navigation
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openWhatsApp = () => {
    const phoneNumber = '918946867383' // +91 89468 67383
    const message = encodeURIComponent('Hello, I am interested in CLIMATIX products.')
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
  }

  return (
    <section
      className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden -mt-16"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/images/hero-background.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/90 via-primary-blue/80 to-primary-green/90"></div>
        </div>
      </div>

      {/* Animated Background Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-green/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-blue/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        {/* Logo */}
        <div className="mb-8 animate-scale-in">
          <div className="inline-block bg-white/20 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-2xl transform transition-all duration-500 hover:scale-105 hover:bg-white/30">
            <img
              src="/images/logo.png"
              alt="CLIMATIX Logo"
              className="h-20 md:h-28 w-auto mx-auto mb-2"
              onError={(e) => {
                // Fallback to text logo if image not found
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
                const parent = target.parentElement
                if (parent) {
                  parent.innerHTML = '<h1 class="text-5xl md:text-7xl font-bold mb-2 bg-gradient-to-r from-white via-primary-green to-white bg-clip-text text-transparent animate-gradient">CLIMATIX</h1><div class="h-1 w-24 bg-primary-green mx-auto rounded-full animate-slide-in-up"></div>'
                }
              }}
            />
          </div>
        </div>

        {/* Tagline */}
        <h2 className="text-2xl md:text-4xl font-light mb-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Innovating for a Sustainable Future
        </h2>
        <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto opacity-90 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          High-performance home and commercial appliances engineered for
          efficiency, durability, and sustainability
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <button
            onClick={() => scrollToSection('/products')}
            className="px-8 py-4 bg-primary-green hover:bg-primary-green/90 text-white font-semibold rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:shadow-2xl flex items-center gap-2 group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore Products
              <svg
                className="w-5 h-5 transform group-hover:translate-y-1 transition-transform duration-300"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </span>
            <span className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
          </button>
          <button
            onClick={openWhatsApp}
            className="px-8 py-4 bg-white text-primary-blue font-semibold rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:shadow-2xl flex items-center gap-2 group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg
                className="w-5 h-5 transform group-hover:rotate-12 transition-transform duration-300"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.77.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp Enquiry
            </span>
            <span className="absolute inset-0 bg-primary-blue/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce animate-float">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

export default Hero

