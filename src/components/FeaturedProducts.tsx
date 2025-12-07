import { useNavigate } from 'react-router-dom'

const FeaturedProducts = () => {
  const navigate = useNavigate()

  const products = [
    {
      name: 'Chest Freezer',
      image: '/images/products/WhatsApp Image 2025-11-30 at 04.58.25_0fd22acf.jpg',
      description: 'High-performance cooling with fast-freeze technology',
      models: ['SV-SLW130C – 86L', 'SV-SLW210C – 150L'],
    },
    {
      name: 'Automatic Voltage Regulator',
      image: '/images/products/WhatsApp Image 2025-11-30 at 05.06.30_e133fa80.jpg',
      description: 'Smart voltage protection for sensitive appliances',
      models: ['SV-AVR-BL1500W03', 'SV-AVR-BL2000W04'],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-secondary-light to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <div className="h-1 w-24 bg-primary-blue mx-auto rounded-full"></div>
            <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
              Discover our range of innovative and sustainable appliances
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-[1.02] animate-fade-in-up cursor-pointer group"
                style={{ animationDelay: `${index * 0.15}s` }}
                onClick={() => navigate('/products')}
              >
                <div className="h-64 bg-gradient-to-br from-primary-blue/10 to-primary-green/10 flex items-center justify-center overflow-hidden relative group-hover:from-primary-blue/20 group-hover:to-primary-green/20 transition-all duration-500">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary-blue transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-4 group-hover:text-gray-800 transition-colors duration-300">{product.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.models.map((model, idx) => (
                      <span
                        key={idx}
                        className="text-sm bg-primary-blue/10 text-primary-blue px-3 py-1 rounded-full"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate('/products')
                    }}
                    className="w-full px-6 py-3 bg-primary-green hover:bg-primary-green/90 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg relative overflow-hidden group/btn"
                  >
                    <span className="relative z-10">View Details</span>
                    <span className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => navigate('/products')}
              className="px-8 py-4 bg-primary-blue hover:bg-primary-blue/90 text-white font-semibold rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105"
            >
              View All Products
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts

