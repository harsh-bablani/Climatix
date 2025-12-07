import { useState } from 'react'

const Products = () => {
  const openWhatsApp = (productName: string) => {
    const phoneNumber = '1234567890' // Update with real number
    const message = encodeURIComponent(
      `Hello, I am interested in ${productName}. Please provide more information.`
    )
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
  }

  const chestFreezerFeatures = [
    'Fast Freezing Technology',
    'Energy Efficient',
    'Low Noise Operation',
    'Large Storage Capacity',
    'Durable Build Quality',
    'Secure Lock System',
    'Adjustable Temperature Control',
  ]

  const avrFeatures = [
    'Smart Digital Display (Input/Output Voltage)',
    'Automatic Stabilization & Surge Protection',
    'High-Quality Copper Coil',
    'Delay & Protection Mode',
    'Heavy-Duty Metal Body',
    'Silent Performance',
    'Easy ON/OFF Control',
  ]

  const applications = {
    freezer: [
      { name: 'Homes', icon: '🏠' },
      { name: 'Shops', icon: '🏪' },
      { name: 'Restaurants', icon: '🍽️' },
      { name: 'Hotels', icon: '🏨' },
      { name: 'Supermarkets', icon: '🛒' },
      { name: 'Cold Storage', icon: '❄️' },
    ],
    avr: [
      { name: 'Refrigerator', icon: '🧊' },
      { name: 'Freezer', icon: '❄️' },
      { name: 'Air Conditioner', icon: '❄️' },
      { name: 'Computer', icon: '💻' },
      { name: 'Appliances', icon: '⚡' },
    ],
  }

  return (
    <section
      className="py-20 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore Our Products
          </h2>
          <div className="h-1 w-24 bg-primary-blue mx-auto rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto space-y-20">
          {/* Product 1: Chest Freezer */}
          <div className="animate-fade-in-up">
            <div className="bg-gradient-to-br from-white to-secondary-light rounded-3xl shadow-2xl overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
                {/* Product Images Gallery */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="w-full h-64 sm:h-72 bg-gradient-to-br from-primary-blue/10 to-primary-green/10 rounded-2xl flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/products/WhatsApp Image 2025-11-30 at 04.58.25_0fd22acf.jpg"
                      alt="Chest Freezer - View 1"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                        const parent = target.parentElement
                        if (parent) {
                          parent.innerHTML = '<div class="text-center"><div class="text-6xl mb-4">🧊</div><p class="text-gray-500">Chest Freezer Image</p></div>'
                        }
                      }}
                    />
                  </div>
                  <div className="w-full h-64 sm:h-72 bg-gradient-to-br from-primary-blue/10 to-primary-green/10 rounded-2xl flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/products/WhatsApp Image 2025-11-30 at 04.58.26_e636dc75.jpg"
                      alt="Chest Freezer - View 2"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                        const parent = target.parentElement
                        if (parent) {
                          parent.innerHTML = '<div class="text-center"><div class="text-6xl mb-4">🧊</div><p class="text-gray-500">Chest Freezer Image</p></div>'
                        }
                      }}
                    />
                  </div>
                </div>

                {/* Product Details */}
                <div className="flex flex-col justify-center">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    Chest Freezer
                  </h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    High-performance cooling with fast-freeze, low-noise and
                    energy-efficient operation. Durable build with secure lock,
                    ideal for homes, restaurants & supermarkets.
                  </p>

                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      Key Features:
                    </h4>
                    <ul className="space-y-2">
                      {chestFreezerFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-primary-green mr-2 mt-0.5 flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Applications */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      Applications:
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {applications.freezer.map((app, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm"
                        >
                          <span className="text-xl">{app.icon}</span>
                          <span className="text-sm text-gray-700">{app.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Models */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      Available Models:
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <p className="font-semibold text-primary-blue">
                          SV-SLW130C – 86L
                        </p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <p className="font-semibold text-primary-blue">
                          SV-SLW210C – 150L
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp Button */}
                  <button
                    onClick={() => openWhatsApp('Chest Freezer')}
                    className="mt-4 px-6 py-3 bg-primary-green hover:bg-primary-green/90 text-white font-semibold rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.77.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    WhatsApp Enquiry
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Product 2: AVR */}
          <div className="animate-fade-in-up">
            <div className="bg-gradient-to-br from-white to-secondary-light rounded-3xl shadow-2xl overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
                {/* Product Details */}
                <div className="flex flex-col justify-center order-2 md:order-1">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    Automatic Voltage Regulator (AVR)
                  </h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    Smart voltage protection for sensitive appliances. Stable
                    output, delay protection, heavy-duty metal build, supports
                    refrigerators, ACs, computers etc.
                  </p>

                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      Key Features:
                    </h4>
                    <ul className="space-y-2">
                      {avrFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-primary-green mr-2 mt-0.5 flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Applications */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      Compatible With:
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {applications.avr.map((app, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm"
                        >
                          <span className="text-xl">{app.icon}</span>
                          <span className="text-sm text-gray-700">{app.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Models */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      Available Models:
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <p className="font-semibold text-primary-blue">
                          SV-AVR-BL1500W03
                        </p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <p className="font-semibold text-primary-blue">
                          SV-AVR-BL2000W04
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp Button */}
                  <button
                    onClick={() => openWhatsApp('Automatic Voltage Regulator')}
                    className="mt-4 px-6 py-3 bg-primary-green hover:bg-primary-green/90 text-white font-semibold rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.77.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    WhatsApp Enquiry
                  </button>
                </div>

                {/* Product Images Gallery */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 order-1 md:order-2">
                  <div className="w-full h-64 sm:h-72 bg-gradient-to-br from-primary-blue/10 to-primary-green/10 rounded-2xl flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/products/WhatsApp Image 2025-11-30 at 05.06.30_e133fa80.jpg"
                      alt="Automatic Voltage Regulator - View 1"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                        const parent = target.parentElement
                        if (parent) {
                          parent.innerHTML = '<div class="text-center"><div class="text-6xl mb-4">⚡</div><p class="text-gray-500">AVR Image</p></div>'
                        }
                      }}
                    />
                  </div>
                  <div className="w-full h-64 sm:h-72 bg-gradient-to-br from-primary-blue/10 to-primary-green/10 rounded-2xl flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/products/WhatsApp Image 2025-11-30 at 05.07.40_45c62aa2.jpg"
                      alt="Automatic Voltage Regulator - View 2"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                        const parent = target.parentElement
                        if (parent) {
                          parent.innerHTML = '<div class="text-center"><div class="text-6xl mb-4">⚡</div><p class="text-gray-500">AVR Image</p></div>'
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductsSection

