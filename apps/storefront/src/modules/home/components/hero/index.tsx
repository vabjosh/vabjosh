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
    <div className="w-full border-b border-ui-border-base bg-stone-50">
      {/* Text banner */}
      <div className="text-center py-8 small:py-12 px-6">
        <p className="text-amber-700 text-xs uppercase tracking-[0.3em] font-medium mb-3">
          Handcrafted with Heritage
        </p>
        <Heading
          level="h1"
          className="text-3xl small:text-5xl leading-tight text-stone-900 font-light mb-3"
        >
          The Art of Indian Textiles
        </Heading>
        <p className="text-stone-500 font-light text-sm small:text-base max-w-lg mx-auto mb-6">
          Sarees, fabrics, and apparel woven with centuries of tradition
        </p>
        <div className="flex gap-3 justify-center">
          <a href="/in/store">
            <Button variant="primary" className="rounded-full text-sm px-6">
              Shop Collection
            </Button>
          </a>
          <a href="/in/store?category=wholesale">
            <Button variant="secondary" className="rounded-full text-sm px-6">
              Wholesale
            </Button>
          </a>
        </div>
      </div>

      {/* Image gallery — 3 portrait images side by side */}
      <div className="relative overflow-hidden">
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
            <div className="grid grid-cols-3 gap-1 small:gap-2 px-1 small:px-4">
              {set.map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[3/4] overflow-hidden"
                >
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
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="flex gap-2 justify-center py-5">
        {heroSets.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSet(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSet
                ? "bg-amber-700 w-6"
                : "bg-stone-300 w-2 hover:bg-stone-400"
            }`}
            aria-label={`Show set ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Hero
