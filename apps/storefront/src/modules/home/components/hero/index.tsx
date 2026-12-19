"use client"

import { Heading } from "@medusajs/ui"
import Button from "@/modules/common/components/button"
import Image from "next/image"
import { useEffect, useState } from "react"

const heroImages = [
  { src: "/tantu-hero-1.jpg", alt: "Royal blue silk saree with gold peacock embroidery", label: "Peacock Zari" },
  { src: "/tantu-hero-2.jpg", alt: "Deep black and maroon silk saree with floral border", label: "Heritage Maroon" },
  { src: "/tantu-hero-3.jpg", alt: "Classic black Kanjeevaram saree with gold pallu", label: "Kanjeevaram Gold" },
  { src: "/tantu-hero-4.jpg", alt: "Teal Bandhani saree with traditional motifs", label: "Bandhani Teal" },
  { src: "/tantu-hero-5.jpg", alt: "Teal silk saree with floral kalamkari work", label: "Kalamkari Bloom" },
]

const Hero = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const prev = (current - 1 + heroImages.length) % heroImages.length
  const next = (current + 1) % heroImages.length

  return (
    <div className="w-full border-b border-ui-border-base relative overflow-hidden" style={{ background: "#1A1210" }}>
      {/* Decorative top border */}
      <div className="w-full h-1" style={{ background: "linear-gradient(90deg, #8B2323, #C17A2F, #D4A855, #C17A2F, #8B2323)" }} />

      <div className="max-w-[1400px] mx-auto">
        {/* Layout: Text left, Images right on desktop; stacked on mobile */}
        <div className="flex flex-col medium:flex-row items-center medium:items-stretch min-h-[500px] small:min-h-[600px]">

          {/* Left: Brand text */}
          <div className="flex flex-col justify-center px-6 small:px-10 medium:px-14 py-10 small:py-14 medium:w-[42%] text-center medium:text-left">
            {/* Decorative motif */}
            <div className="flex items-center justify-center medium:justify-start gap-3 mb-5">
              <span className="block w-10 h-px" style={{ background: "linear-gradient(90deg, transparent, #C17A2F)" }} />
              <span className="text-lg" style={{ color: "#D4A855", fontFamily: "serif" }}>&#10047;</span>
              <span className="block w-10 h-px" style={{ background: "linear-gradient(270deg, transparent, #C17A2F)" }} />
            </div>

            <p className="text-[10px] small:text-xs uppercase tracking-[0.4em] font-medium mb-4" style={{ color: "#D4A855", fontFamily: "serif" }}>
              &#x0924;&#x0928;&#x094D;&#x0924;&#x0941; &middot; by Ladachi Silk
            </p>

            <Heading
              level="h1"
              className="text-3xl small:text-4xl medium:text-5xl leading-tight font-light mb-4"
              style={{ color: "#F5EDE4", fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              The Art of<br />Indian Textiles
            </Heading>

            <p className="font-light text-sm small:text-base max-w-md mx-auto medium:mx-0 mb-3" style={{ color: "#B8A08C" }}>
              Handcrafted sarees &amp; fabrics woven with centuries of tradition
            </p>

            <p className="text-xs mb-8" style={{ color: "#8B7355", fontFamily: "serif", letterSpacing: "0.15em" }}>
              Banarasi &middot; Kanjeevaram &middot; Chanderi &middot; Paithani &middot; Tussar
            </p>

            <div className="flex gap-3 justify-center medium:justify-start">
              <a href="/in/store">
                <Button
                  variant="primary"
                  className="rounded-none text-sm px-8 py-2.5 uppercase tracking-wider"
                  style={{ background: "#8B2323", borderColor: "#8B2323" }}
                >
                  Shop Collection
                </Button>
              </a>
              <a href="/in/store?category=wholesale">
                <Button
                  variant="secondary"
                  className="rounded-none text-sm px-8 py-2.5 uppercase tracking-wider"
                  style={{ color: "#D4A855", borderColor: "#8B7355" }}
                >
                  Wholesale
                </Button>
              </a>
            </div>

            {/* Decorative motif */}
            <div className="flex items-center justify-center medium:justify-start gap-3 mt-8">
              <span className="block w-16 h-px" style={{ background: "linear-gradient(90deg, transparent, #5C3A1E)" }} />
              <span className="text-xs" style={{ color: "#8B7355" }}>&#9670;</span>
              <span className="block w-16 h-px" style={{ background: "linear-gradient(270deg, transparent, #5C3A1E)" }} />
            </div>
          </div>

          {/* Right: 3-image showcase carousel */}
          <div className="relative medium:w-[58%] flex items-center justify-center py-6 small:py-8 medium:py-10 px-4 small:px-6">
            {/* Subtle vignette overlay on edges */}
            <div className="absolute inset-0 pointer-events-none" style={{
              background: "radial-gradient(ellipse at center, transparent 50%, #1A1210 100%)",
              zIndex: 2,
            }} />

            {/* 3 visible images: prev, current, next */}
            <div className="relative flex items-center justify-center gap-3 small:gap-5 w-full" style={{ zIndex: 1 }}>
              {/* Previous (smaller, faded) */}
              <div className="hidden small:block flex-shrink-0 transition-all duration-700" style={{ opacity: 0.4 }}>
                <div
                  className="relative overflow-hidden shadow-xl"
                  style={{
                    width: "140px",
                    height: "200px",
                    border: "2px solid #5C3A1E",
                  }}
                >
                  <Image
                    src={heroImages[prev].src}
                    alt={heroImages[prev].alt}
                    fill
                    className="object-cover object-top"
                    quality={60}
                    sizes="140px"
                  />
                </div>
              </div>

              {/* Current (large, highlighted) */}
              <div className="flex-shrink-0 transition-all duration-700 relative">
                <div
                  className="relative overflow-hidden shadow-2xl"
                  style={{
                    width: "min(320px, 65vw)",
                    height: "min(440px, 85vw)",
                    border: "3px solid #C9A87C",
                    padding: "4px",
                    background: "#2A1E18",
                  }}
                >
                  <div className="relative w-full h-full overflow-hidden">
                    {heroImages.map((image, index) => (
                      <div
                        key={image.src}
                        className="absolute inset-0 transition-opacity duration-1000"
                        style={{ opacity: index === current ? 1 : 0 }}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover object-top"
                          quality={85}
                          sizes="(max-width: 768px) 65vw, 320px"
                          priority={index === 0}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                {/* Label below center image */}
                <p className="text-center mt-3 text-xs small:text-sm uppercase tracking-widest transition-opacity duration-500" style={{ color: "#D4A855", fontFamily: "serif" }}>
                  {heroImages[current].label}
                </p>
              </div>

              {/* Next (smaller, faded) */}
              <div className="hidden small:block flex-shrink-0 transition-all duration-700" style={{ opacity: 0.4 }}>
                <div
                  className="relative overflow-hidden shadow-xl"
                  style={{
                    width: "140px",
                    height: "200px",
                    border: "2px solid #5C3A1E",
                  }}
                >
                  <Image
                    src={heroImages[next].src}
                    alt={heroImages[next].alt}
                    fill
                    className="object-cover object-top"
                    quality={60}
                    sizes="140px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center pb-6 gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className="transition-all duration-300"
              style={{
                width: index === current ? 24 : 8,
                height: 8,
                borderRadius: index === current ? 4 : "50%",
                background: index === current ? "#D4A855" : "#5C3A1E",
              }}
              aria-label={`Show ${heroImages[index].label}`}
            />
          ))}
        </div>
      </div>

      {/* Decorative bottom border */}
      <div className="w-full h-1" style={{ background: "linear-gradient(90deg, #8B2323, #C17A2F, #D4A855, #C17A2F, #8B2323)" }} />
    </div>
  )
}

export default Hero
