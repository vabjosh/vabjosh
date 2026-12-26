"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

const heroSlides = [
  {
    src: "/tantu-hero-1.jpg",
    alt: "Elegant indigo block-print saree",
    title: "The Art of Indian Textiles",
    subtitle: "Handwoven sarees from master weavers across India",
    cta: "Shop Sarees",
    href: "/in/store",
  },
  {
    src: "/tantu-hero-4.jpg",
    alt: "Royal blue Kalamkari saree",
    title: "Festive Collection",
    subtitle: "Banarasi, Kanjeevaram & Paithani silk sarees",
    cta: "Explore Now",
    href: "/in/store",
  },
  {
    src: "/tantu-hero-5.jpg",
    alt: "Deep maroon silk saree",
    title: "New Arrivals",
    subtitle: "Hand-dyed fabrics & premium silk blends",
    cta: "View Collection",
    href: "/in/store",
  },
]

const Hero = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative w-full" aria-label="Featured collections">
      {/* Full-width hero slider */}
      <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden bg-tantu-purple-900">
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover object-top"
              quality={85}
              sizes="100vw"
              priority={i === 0}
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </div>
        ))}

        {/* Text overlay */}
        <div className="absolute inset-0 flex items-center">
          <div className="content-container">
            <div className="max-w-lg text-white">
              {/* Decorative line */}
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <span className="block w-8 sm:w-12 h-px bg-tantu-gold-400" />
                <span className="text-tantu-gold-400 text-[10px] sm:text-xs uppercase tracking-[0.3em]">
                  तन्तु · Tantu by Ladachi Silk
                </span>
              </div>

              {heroSlides.map((slide, i) => (
                <div
                  key={i}
                  className="transition-all duration-700"
                  style={{
                    opacity: i === current ? 1 : 0,
                    position: i === current ? "relative" : "absolute",
                    transform: i === current ? "translateY(0)" : "translateY(20px)",
                  }}
                >
                  <h1 className="text-2xl sm:text-4xl md:text-5xl font-serif font-light leading-tight mb-2 sm:mb-3">
                    {slide.title}
                  </h1>
                  <p className="text-sm sm:text-base text-white/80 mb-4 sm:mb-6 max-w-sm">
                    {slide.subtitle}
                  </p>
                  <a
                    href={slide.href}
                    className="inline-block bg-tantu-gold-400 hover:bg-tantu-gold-500 text-tantu-purple-900 font-semibold text-xs sm:text-sm px-6 sm:px-8 py-2.5 sm:py-3 uppercase tracking-wider transition-colors"
                  >
                    {slide.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="transition-all duration-300"
              style={{
                width: i === current ? 28 : 8,
                height: 8,
                borderRadius: i === current ? 4 : "50%",
                background: i === current ? "#D4AF37" : "rgba(255,255,255,0.5)",
              }}
              aria-label={`Show slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Category quick links */}
      <div className="bg-tantu-cream-100 border-b border-tantu-cream-400">
        <div className="content-container py-4 sm:py-6">
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4">
            {[
              { name: "Banarasi", emoji: "🧵" },
              { name: "Kanjeevaram", emoji: "✨" },
              { name: "Chanderi", emoji: "🌸" },
              { name: "Paithani", emoji: "🦚" },
              { name: "Cotton", emoji: "☁️" },
            ].map((cat) => (
              <a
                key={cat.name}
                href={`/in/store?q=${cat.name}`}
                className="flex flex-col items-center gap-1.5 sm:gap-2 group"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white border-2 border-tantu-gold-200 group-hover:border-tantu-purple-500 flex items-center justify-center transition-colors shadow-sm">
                  <span className="text-xl sm:text-2xl">{cat.emoji}</span>
                </div>
                <span className="text-[10px] sm:text-xs font-medium text-tantu-purple-700 group-hover:text-tantu-purple-500 transition-colors text-center">
                  {cat.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative border */}
      <div className="tantu-border-pattern" />
    </section>
  )
}

export default Hero
