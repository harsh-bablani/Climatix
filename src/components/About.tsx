const AboutSection = () => {
  return (
    <section
      className="py-20 bg-gradient-to-b from-white to-secondary-light"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Heading */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About Us
            </h2>
            <div className="h-1 w-24 bg-primary-blue mx-auto rounded-full"></div>
          </div>

          {/* Text Content */}
          <div className="max-w-4xl mx-auto mb-16 animate-fade-in-up">
            <p className="text-lg text-gray-700 leading-relaxed mb-6 text-center">
              CLIMATIX delivers high-performance home and commercial appliances
              engineered for efficiency, durability, and sustainability. We
              focus on innovative cooling and power-protection solutions using
              latest technology.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed text-center">
              Our commitment to quality and innovation drives us to create
              products that not only meet but exceed customer expectations,
              ensuring reliable performance in homes, restaurants, hotels, and
              commercial establishments worldwide.
            </p>
          </div>

          {/* Leadership Team */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Neeraj Vatwani - CEO & Director */}
            <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in-up">
              <div className="flex flex-col items-center text-center">
                {/* Profile Image */}
                <div className="w-32 h-32 rounded-full mb-6 flex items-center justify-center shadow-lg overflow-hidden bg-gray-200">
                  <img
                    src="/images/ceo/Neeraj.jpg"
                    alt="Neeraj Vatwani"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to initials if image not found
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      const parent = target.parentElement
                      if (parent) {
                        parent.innerHTML = '<span class="text-white text-4xl font-bold">NV</span>'
                        parent.className = 'w-32 h-32 rounded-full bg-gradient-to-br from-primary-blue to-primary-green mb-6 flex items-center justify-center shadow-lg'
                      }
                    }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Neeraj Vatwani
                </h3>
                <p className="text-lg text-primary-blue font-semibold mb-4">
                  CEO & Director
                </p>
                <p className="text-gray-600">
                  Leading CLIMATIX with a vision for sustainable innovation and
                  excellence in appliance technology.
                </p>
              </div>
            </div>

            {/* Manish Motiyani - Operational Manager & COO */}
            <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in-up">
              <div className="flex flex-col items-center text-center">
                {/* Profile Image */}
                <div className="w-32 h-32 rounded-full mb-6 flex items-center justify-center shadow-lg overflow-hidden bg-gray-200">
                  <img
                    src="/images/ceo/Manish.jpg"
                    alt="Manish Motiyani"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to initials if image not found
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      const parent = target.parentElement
                      if (parent) {
                        parent.innerHTML = '<span class="text-white text-4xl font-bold">MM</span>'
                        parent.className = 'w-32 h-32 rounded-full bg-gradient-to-br from-primary-blue to-primary-green mb-6 flex items-center justify-center shadow-lg'
                      }
                    }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Manish Motiyani
                </h3>
                <p className="text-lg text-primary-blue font-semibold mb-4">
                  Operational Manager & COO
                </p>
                <p className="text-gray-600">
                  Driving operational excellence and ensuring seamless execution
                  of CLIMATIX's strategic vision and business objectives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection

