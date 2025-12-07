import { useState } from 'react'

const ProductsGrid = () => {
  const openWhatsApp = (productName: string) => {
    const phoneNumber = '1234567890' // Update with real number
    const message = encodeURIComponent(
      `Hello, I am interested in ${productName}. Please provide more information.`
    )
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
  }

  const products = [
    {
      id: 1,
      name: 'Chest Freezer',
      category: 'Cooling Solutions',
      images: [
        '/images/products/WhatsApp Image 2025-11-30 at 04.58.25_0fd22acf.jpg',
        '/images/products/WhatsApp Image 2025-11-30 at 04.58.26_e636dc75.jpg',
      ],
      description:
        'High-performance cooling with fast-freeze, low-noise and energy-efficient operation.',
      features: [
        'Fast Freezing Technology',
        'Energy Efficient',
        'Low Noise Operation',
        'Large Storage Capacity',
      ],
      models: ['SV-SLW130C – 86L', 'SV-SLW210C – 150L'],
      applications: ['Homes', 'Shops', 'Restaurants', 'Hotels', 'Supermarkets'],
    },
    {
      id: 2,
      name: 'Automatic Voltage Regulator',
      category: 'Power Protection',
      images: [
        '/images/products/WhatsApp Image 2025-11-30 at 05.06.30_e133fa80.jpg',
        '/images/products/WhatsApp Image 2025-11-30 at 05.07.40_45c62aa2.jpg',
      ],
      description:
        'Smart voltage protection for sensitive appliances. Stable output, delay protection, heavy-duty metal build.',
      features: [
        'Smart Digital Display',
        'Automatic Stabilization',
        'Surge Protection',
        'Heavy-Duty Metal Body',
      ],
      models: ['SV-AVR-BL1500W03', 'SV-AVR-BL2000W04'],
      applications: [
        'Refrigerator',
        'Freezer',
        'Air Conditioner',
        'Computer',
        'Appliances',
      ],
    },
  ]

  const [selectedProduct, setSelectedProduct] = useState<number | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({})

  const nextImage = (productId: number, totalImages: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [productId]: ((prev[productId] || 0) + 1) % totalImages,
    }))
  }

  const prevImage = (productId: number, totalImages: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [productId]: ((prev[productId] || 0) - 1 + totalImages) % totalImages,
    }))
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-secondary-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Products
          </h2>
          <div className="h-1 w-24 bg-primary-blue mx-auto rounded-full"></div>
          <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
            Explore our range of high-performance appliances
          </p>
        </div>

        {/* Products Grid */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          {products.map((product, index) => {
            const currentImgIndex = currentImageIndex[product.id] || 0
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-[1.02] animate-fade-in-up group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Product Image */}
                <div className="relative h-80 bg-gradient-to-br from-primary-blue/10 to-primary-green/10 overflow-hidden group/image">
                  <img
                    src={product.images[currentImgIndex]}
                    alt={product.name}
                    className="w-full h-full object-contain transition-all duration-500 transform group-hover:scale-110"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Image Navigation (if multiple images) */}
                  {product.images.length > 1 && (
                    <>
                      <button
                        onClick={() => prevImage(product.id, product.images.length)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <button
                        onClick={() => nextImage(product.id, product.images.length)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                        {product.images.map((_, idx) => (
                          <div
                            key={idx}
                            className={`h-2 rounded-full transition-all ${
                              idx === currentImgIndex
                                ? 'w-8 bg-primary-blue'
                                : 'w-2 bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary-blue text-white px-4 py-1 rounded-full text-sm font-semibold">
                      {product.category}
                    </span>
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Key Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                      Key Features:
                    </h4>
                    <ul className="grid grid-cols-2 gap-2">
                      {product.features.slice(0, 4).map((feature, idx) => (
                        <li 
                          key={idx} 
                          className="flex items-start text-sm text-gray-600 transform transition-all duration-300 hover:translate-x-1 group/item"
                          style={{ animationDelay: `${idx * 0.05}s` }}
                        >
                          <svg
                            className="w-4 h-4 text-primary-green mr-1 mt-0.5 flex-shrink-0 transform group-hover/item:scale-125 transition-transform duration-300"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="group-hover/item:text-primary-blue transition-colors duration-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Models */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                      Available Models:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {product.models.map((model, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                        >
                          {model}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Applications */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                      Applications:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {product.applications.slice(0, 5).map((app, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-primary-green/10 text-primary-green px-3 py-1 rounded-full"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* WhatsApp Button */}
                  <button
                    onClick={() => openWhatsApp(product.name)}
                    className="w-full px-6 py-3 bg-primary-green hover:bg-primary-green/90 text-white font-semibold rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center justify-center gap-2 relative overflow-hidden group/btn"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <svg
                        className="w-5 h-5 transform group-hover/btn:rotate-12 transition-transform duration-300"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.77.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                      WhatsApp Enquiry
                    </span>
                    <span className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProductsGrid

