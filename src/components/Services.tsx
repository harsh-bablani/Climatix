const Services = () => {
  const services = [
    {
      icon: '❄️',
      title: 'Cooling Solutions',
      description: 'Advanced cooling technology for homes and commercial spaces with energy-efficient performance.',
    },
    {
      icon: '⚡',
      title: 'Power Protection',
      description: 'Smart voltage regulation and surge protection to safeguard your valuable appliances.',
    },
    {
      icon: '🔧',
      title: 'Technical Support',
      description: 'Comprehensive after-sales service and technical assistance for all our products.',
    },
    {
      icon: '🌱',
      title: 'Sustainable Innovation',
      description: 'Eco-friendly solutions designed for long-term efficiency and environmental responsibility.',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <div className="h-1 w-24 bg-primary-blue mx-auto rounded-full"></div>
            <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
              Comprehensive solutions for all your appliance needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-secondary-light rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 animate-fade-in-up group cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl mb-4 text-center transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center group-hover:text-primary-blue transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                  {service.description}
                </p>
                <div className="mt-4 h-1 w-0 bg-primary-green group-hover:w-full transition-all duration-500 mx-auto rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services

