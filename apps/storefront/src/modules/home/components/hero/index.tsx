"use client"

import { Heading } from "@medusajs/ui"
import Button from "@/modules/common/components/button"
import Image from "next/image"
import { useEffect, useState } from "react"

const heroSets = [
  [
    { src: "/tantu-hero-1.jpg", alt: "Elegant indigo block-print saree" },
    { src: "/tantu-hero-2.jpg", alt: "Vibrant festival saree" },
    { src: "/tantu-hero-3.jpg", alt: "Kerala kasavu saree" },
  ],
  [
    { src: "/tantu-hero-4.jpg", alt: "Royal blue Kalamkari saree" },
    { src: "/tantu-hero-5.jpg", alt: "Deep maroon silk saree" },
    { src: "/tantu-hero-6.jpg", alt: "Traditional Paithani saree" },
  ],
  [
    { src: "/tantu-hero-7.jpg", alt: "Navy blue draped saree" },
    { src: "/tantu-hero-8.jpg", alt: "Maroon bridal saree" },
    { src: "/tantu-hero-9.jpg", alt: "Blue linen saree with lotus" },
  ],
]

const Hero = () => {
  const [currentSet, setCurrentSet] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSet((prev) => (prev + 1) % heroSets.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full border-b border-ui-border-base" style={{ background: "linear-gradient(180deg, #FDF8F3 0%, #F5EDE4 50%, #EDE3D6 100%)" }}>
      {/* Decorative top border — paisley-inspired */}
      <div className="w-full h-1" style={{ background: "linear-gradient(90deg, #8B2323, #C17A2F, #8B6914, #C17A2F, #8B2323)" }} />

      {/* Text banner */}
      <div className="text-center pt-10 small:pt-14 pb-6 small:pb-8 px-6 relative">
        {/* Decorative motif */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="block w-12 h-px" style={{ background: "linear-gradient(90deg, transparent, #C17A2F)" }} />
          <span className="text-amber-800 text-lg" style={{ fontFamily: "serif" }}>&#10047;</span>
          <span className="block w-12 h-px" style={{ background: "linear-gradient(270deg, transparent, #C17A2F)" }} />
        </div>

        <p className="text-amber-800 text-[10px] small:text-xs uppercase tracking-[0.4em] font-medium mb-3" style={{ fontFamily: "serif" }}>
          &#x0924;&#x0928;&#x094D;&#x0924;&#x0941; &middot; Handwoven Heritage
        </p>

        <Heading
          level="h1"
          className="text-3xl small:text-5xl leading-tight font-light mb-3"
          style={{ color: "#3D1F0E", fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          The Art of Indian Textiles
        </Heading>

        <p className="font-light text-sm small:text-base max-w-lg mx-auto mb-2" style={{ color: "#7A5C47" }}>
          Sarees, fabrics &amp; apparel woven with centuries of tradition
        </p>
        <p className="text-xs mb-6" style={{ color: "#B08968", fontFamily: "serif", letterSpacing: "0.15em" }}>
          Banarasi &middot; Kanjeevaram &middot; Chanderi &middot; Paithani &middot; Tussar
        </p>

        <div className="flex gap-3 justify-center">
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
              style={{ color: "#5C3A1E", borderColor: "#C9A87C" }}
            >
              Wholesale
            </Button>
          </a>
        </div>

        {/* Decorative motif below buttons */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <span className="block w-20 h-px" style={{ background: "linear-gradient(90deg, transparent, #D4B896)" }} />
          <span className="text-xs" style={{ color: "#C9A87C" }}>&#9670;</span>
          <span className="block w-20 h-px" style={{ background: "linear-gradient(270deg, transparent, #D4B896)" }} />
        </div>
      </div>

      {/* Image gallery — 3 portrait images with ornate frames */}
      <div className="relative overflow-hidden px-3 small:px-8">
        {heroSets.map((set, setIndex) => (
          <div
            key={setIndex}
            className="transition-opacity duration-1000"
            style={{
              opacity: setIndex === currentSet ? 1 : 0,
              position: setIndex === currentSet ? "relative" : "absolute",
              top: 0,
              left: 0,
              right: 0,
            }}
          >
            <div className="grid grid-cols-3 gap-3 small:gap-5">
              {set.map((image) => (
                <div key={image.src} className="flex flex-col items-center">
                  {/* Ornate frame */}
                  <div
                    className="relative aspect-[3/4] w-full overflow-hidden shadow-lg"
                    style={{
                      border: "3px solid #C9A87C",
                      padding: "4px",
                      background: "#FFF9F0",
                    }}
                  >
                    <div className="relative w-full h-full overflow-hidden">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover object-top hover:scale-105 transition-transform duration-700"
                        quality={80}
                        sizes="33vw"
                        priority={setIndex === 0}
                      />
                    </div>
                  </div>
                  {/* Caption */}
                  <p className="text-[10px] small:text-xs mt-2 text-center" style={{ color: "#8B7355", fontFamily: "serif", letterSpacing: "0.05em" }}>
                    {image.alt}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Dots with decorative border */}
      <div className="flex flex-col items-center pt-5 pb-6">
        <div className="flex gap-2 justify-center mb-4">
          {heroSets.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSet(index)}
              className="transition-all duration-300"
              style={{
                width: index === currentSet ? 24 : 8,
                height: 8,
                borderRadius: index === currentSet ? 4 : "50%",
                background: index === currentSet ? "#8B2323" : "#D4B896",
              }}
              aria-label={`Show set ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Decorative bottom border */}
      <div className="w-full h-1" style={{ background: "linear-gradient(90deg, #8B2323, #C17A2F, #8B6914, #C17A2F, #8B2323)" }} />
    </div>
  )
}

export default Hero
