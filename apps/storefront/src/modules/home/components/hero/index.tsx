"use client"

import { Heading } from "@medusajs/ui"
import Button from "@/modules/common/components/button"
import Image from "next/image"
import { useEffect, useState } from "react"

const heroImages = [
  { src: "/tantu-hero-1.jpg", alt: "Elegant indigo block-print saree" },
  { src: "/tantu-hero-2.jpg", alt: "Vibrant festival saree with traditional motifs" },
  { src: "/tantu-hero-3.jpg", alt: "Kerala kasavu saree in sunshine yellow" },
  { src: "/tantu-hero-4.jpg", alt: "Royal blue Kalamkari saree with peacock motifs" },
  { src: "/tantu-hero-5.jpg", alt: "Deep maroon silk saree with hibiscus" },
  { src: "/tantu-hero-6.jpg", alt: "Traditional red Paithani saree with golden border" },
  { src: "/tantu-hero-7.jpg", alt: "Navy blue draped saree against bougainvillea" },
  { src: "/tantu-hero-8.jpg", alt: "Maroon bridal saree with jasmine flowers" },
  { src: "/tantu-hero-9.jpg", alt: "Blue and white linen saree with lotus prints" },
  { src: "/tantu-hero-10.jpg", alt: "Heritage bridal look with kundan jewelry" },
]

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="h-[85vh] w-full border-b border-ui-border-base relative overflow-hidden bg-neutral-900">
      {heroImages.map((image, index) => (
        <div
          key={image.src}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: index === currentImage ? 1 : 0 }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover object-top"
            quality={90}
            priority={index === 0}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-[1]" />

      <div className="absolute inset-0 z-[2] flex flex-col justify-end items-start p-8 small:p-16 pb-16 small:pb-24 gap-5">
        <p className="text-amber-300 text-xs small:text-sm uppercase tracking-[0.3em] font-medium">
          Handcrafted with Heritage
        </p>

        <Heading
          level="h1"
          className="text-4xl small:text-6xl leading-tight text-white font-light max-w-2xl"
        >
          The Art of Indian Textiles
        </Heading>

        <p className="text-white/80 font-light text-base small:text-lg max-w-xl leading-relaxed">
          Discover sarees, fabrics, and apparel woven with centuries of tradition.
          From handloom to haute couture.
        </p>

        <div className="flex gap-3 mt-2">
          <a href="/in/store">
            <Button variant="primary" className="rounded-full px-8">
              Shop Collection
            </Button>
          </a>
          <a href="/in/store?category=wholesale">
            <Button variant="secondary" className="rounded-full px-8 text-white border-white/40 hover:bg-white/10">
              Wholesale Inquiry
            </Button>
          </a>
        </div>

        <div className="flex gap-2 mt-4">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImage
                  ? "bg-amber-400 w-6"
                  : "bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Show image ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Hero
