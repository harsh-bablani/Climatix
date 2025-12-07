import { useNavigate } from 'react-router-dom'

const AboutPreview = () => {
  const navigate = useNavigate()

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 transform transition-all duration-300 hover:scale-105">
                About CLIMATIX
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                CLIMATIX delivers high-performance home and commercial appliances
                engineered for efficiency, durability, and sustainability. We
                focus on innovative cooling and power-protection solutions using
                latest technology.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                Our commitment to quality and innovation drives us to create
                products that not only meet but exceed customer expectations,
                ensuring reliable performance in homes, restaurants, hotels, and
                commercial establishments worldwide.
              </p>
              <button
                onClick={() => navigate('/about')}
                className="px-8 py-3 bg-primary-blue hover:bg-primary-blue/90 text-white font-semibold rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:shadow-xl relative overflow-hidden group"
              >
                <span className="relative z-10">Learn More About Us</span>
                <span className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </button>
            </div>
            <div className="animate-fade-in-right">
              <div className="bg-gradient-to-br from-primary-blue/10 to-primary-green/10 rounded-2xl p-8 h-full flex items-center justify-center transform transition-all duration-500 hover:scale-105 hover:from-primary-blue/20 hover:to-primary-green/20 group">
                <div className="text-center">
                  <div className="text-6xl mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">🏢</div>
                  <p className="text-gray-600 text-lg group-hover:text-gray-800 transition-colors duration-300">
                    Innovating for a Sustainable Future
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPreview

