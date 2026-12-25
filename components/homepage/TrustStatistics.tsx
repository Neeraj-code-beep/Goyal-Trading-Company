'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, MapPin, Layers, Tag, ArrowRight, CheckCircle2 } from 'lucide-react'
import { StatCard } from '@/components/shared/StatCard'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProductImageFallback } from '@/components/ui/ProductImageFallback'
import { getCatalogueStats } from '@/data/products'

export function AboutPreview() {
  const [imageError, setImageError] = useState(false)

  const operationalPillars = [
    {
      title: 'Apparel Fabric Sourcing',
      description:
        'Selected fabric blends suitable for athletic sportswear, institutional uniforms, and daily commercial use.',
    },
    {
      title: 'Garment Construction & Stitching',
      description:
        'Pattern development, garment stitching, and dedicated finishing across our core product categories.',
    },
    {
      title: 'B2B Wholesale & Custom Supply',
      description:
        'Direct wholesale fulfillment for schools, sports clubs, corporate programs, and regional distributors.',
    },
  ]

  return (
    <section
      className="bg-white py-16 md:py-24 border-b border-gray-100"
      aria-labelledby="about-preview-heading"
    >
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Editorial Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              overline="COMPANY OVERVIEW"
              title="About Goyal Trading Company"
              align="left"
              className="mb-4"
            />

            <div className="space-y-4 font-body text-base md:text-lg text-gray-600 leading-relaxed">
              <p>
                <strong className="font-semibold text-primary">Goyal Trading Company</strong> is an
                apparel manufacturer, supplier, and trader providing a structured catalogue of
                sportswear, activewear, educational uniforms, and corporate clothing.
              </p>
              <p>
                We partner with institutional buyers, stockists, and corporate organizations seeking
                dependable garment construction, organized wholesale order handling, and responsive
                communication for bulk requirements.
              </p>
            </div>

            {/* Factual Highlights List */}
            <div className="space-y-4 pt-4">
              {operationalPillars.map((pillar) => (
                <div key={pillar.title} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-sans text-sm md:text-base font-semibold text-primary">
                      {pillar.title}
                    </h4>
                    <p className="font-body text-xs md:text-sm text-gray-600 leading-relaxed mt-0.5">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Link to Full About Page */}
            <div className="pt-6">
              <Button variant="secondary" size="md" asChild>
                <Link href="/about" className="inline-flex items-center gap-2">
                  <span>Learn More About Our Operations</span>
                  <ArrowRight size={16} />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Column: Editorial Plant & Textile Image */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] max-h-[500px] rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm">
              {!imageError ? (
                <Image
                  src="https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1200&q=80"
                  alt="Garment and sportswear textile manufacturing at Goyal Trading Company"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  className="object-cover object-center"
                  onError={() => setImageError(true)}
                />
              ) : (
                <ProductImageFallback
                  categoryName="fabrics"
                  productName="Garment Manufacturing Facility"
                  aspectRatio="portrait"
                  className="w-full h-full"
                />
              )}

              {/* Caption Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-primary/90 backdrop-blur-sm rounded-lg p-3 border border-white/10 shadow-sm text-white">
                <p className="font-sans text-xs font-semibold text-white">
                  Apparel &amp; Sportswear Supply
                </p>
                <p className="font-body text-[11px] text-white/80">
                  Custom garment stitching &amp; wholesale fulfillment
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export function TrustStatistics() {
  const stats = getCatalogueStats()

  return (
    <>
      <section
        className="bg-surface-neutral py-14 sm:py-16 border-b border-gray-200/80 relative overflow-hidden"
        aria-labelledby="trust-statistics-heading"
      >
        <Container size="default">
          <h2 id="trust-statistics-heading" className="sr-only">
            Business Overview and Catalogue Scope
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <StatCard
              icon={Calendar}
              value="2000"
              label="Year Established"
              description="Textile Manufacturing Heritage"
              iconColor="text-accent"
              delay={0}
            />
            <StatCard
              icon={MapPin}
              value="Delhi"
              label="Business Base"
              description="Delhi-Based B2B Business"
              iconColor="text-accent"
              delay={0.1}
            />
            <StatCard
              icon={Layers}
              value={stats.familyCount}
              label="Product Families"
              description="Sportswear & Institutional Apparel"
              iconColor="text-accent"
              delay={0.2}
            />
            <StatCard
              icon={Tag}
              value={stats.categoryCount}
              label="Product Categories"
              description="Activewear, Uniforms & Basics"
              iconColor="text-accent"
              delay={0.3}
            />
          </div>
        </Container>
      </section>

      <AboutPreview />
    </>
  )
}
