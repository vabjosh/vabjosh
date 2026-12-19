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
    <div className="w-full border-b border-ui-border-base bg-neutral-900">
      <div className="flex flex-col small:flex-row min-h-[500px] small:h-[70vh] max-h-[700px]">
        <div className="flex-1 flex flex-col justify-center px-8 small:px-16 py-12 small:py-0 order-2 small:order-1">
          <p className="text-amber-400 text-xs uppercase tracking-[0.3em] font-medium mb-4">
            Handcrafted with Heritage
          </p>

          <Heading
            level="h1"
            className="text-3xl small:text-5xl leading-tight text-white font-light mb-4"
          >
            The Art of Indian Textiles
          </Heading>

          <p className="text-white/70 font-light text-sm small:text-base max-w-md leading-relaxed mb-6">
            Discover sarees, fabrics, and apparel woven with centuries of tradition.
            From handloom to haute couture.
          </p>

          <div className="flex gap-3 mb-6">
            <a href="/in/store">
              <Button variant="primary" className="rounded-full text-sm px-6 py-2">
                Shop Collection
              </Button>
            </a>
            <a href="/in/store?category=wholesale">
              <Button variant="secondary" className="rounded-full text-sm px-6 py-2 text-white border-white/30 hover:bg-white/10">
                Wholesale
              </Button>
            </a>
          </div>

          <div className="flex gap-1.5">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentImage
                    ? "bg-amber-400 w-5"
                    : "bg-white/30 w-1.5 hover:bg-white/50"
                }`}
                aria-label={`Show image ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="relative w-full small:w-[45%] h-[350px] small:h-auto order-1 small:order-2 overflow-hidden">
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
                quality={80}
                sizes="(max-width: 768px) 100vw, 45vw"
                priority={index === 0}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 via-transparent to-transparent hidden small:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent small:hidden" />
        </div>
      </div>
    </div>
  )
}

export default Hero
