// src/pages/customer/components/HeroSlider.jsx
import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const slideInterval = useRef(null)

  // Hero Slides Data
  const heroSlides = [
    {
      id: 1,
      title: "New Tech Arrivals",
      description: "Experience the latest tech innovations and cutting-edge gadgets",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=600&fit=crop",
      color: "from-blue-600 to-purple-600",
      buttonText: "Explore Now",
      link: "/products"
    },
    {
      id: 2,
      title: "Flash Sale! 35% OFF",
      description: "Limited time offers on premium tech. Hurry before stock runs out!",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=600&fit=crop",
      color: "from-orange-500 to-red-500",
      buttonText: "Shop Deals",
      link: "/flash-sale"
    },
    {
      id: 3,
      title: "Premium Collection",
      description: "High-performance laptops, smartphones, and smart accessories",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&h=600&fit=crop",
      color: "from-emerald-500 to-teal-600",
      buttonText: "Browse All",
      link: "/products?category=laptop"
    }
  ]

  // Auto Slide Functionality
  useEffect(() => {
    if (isAutoPlaying) {
      slideInterval.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
      }, 5000)
    }

    return () => {
      if (slideInterval.current) {
        clearInterval(slideInterval.current)
      }
    }
  }, [heroSlides.length, isAutoPlaying])

  const goToSlide = (index) => {
    setCurrentSlide(index)
    if (slideInterval.current) {
      clearInterval(slideInterval.current)
    }
    if (isAutoPlaying) {
      slideInterval.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
      }, 5000)
    }
  }

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <section className="relative rounded-xl lg:rounded-2xl overflow-hidden h-[300px] sm:h-[350px] md:h-[400px] lg:h-[500px]">
      {/* Slides */}
      <div className="relative h-full">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
                loading={index === 0 ? 'eager' : 'lazy'}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&h=600&fit=crop'
                }}
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} opacity-80`}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative h-full flex items-center px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl w-full">
                <div className="max-w-2xl">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3 lg:mb-4">
                    {slide.title}
                  </h1>
                  <p className="text-sm sm:text-base lg:text-xl text-white/90 mb-4 sm:mb-6 lg:mb-8 line-clamp-2">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    <Link
                      to={slide.link}
                      className="inline-flex items-center px-4 sm:px-6 lg:px-8 py-2 sm:py-3 bg-white text-gray-900 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 text-sm sm:text-base shadow-lg hover:shadow-xl"
                    >
                      {slide.buttonText}
                      <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full z-20 transition-all duration-300 hidden sm:block"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full z-20 transition-all duration-300 hidden sm:block"
        aria-label="Next slide"
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-3 sm:bottom-4 lg:bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'w-6 sm:w-8 h-2 bg-white shadow-lg' 
                : 'w-2 h-2 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-3 sm:bottom-4 lg:bottom-6 right-2 sm:right-4 text-white text-xs sm:text-sm bg-black/30 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full z-20">
        {currentSlide + 1} / {heroSlides.length}
      </div>
    </section>
  )
}

export default HeroSlider