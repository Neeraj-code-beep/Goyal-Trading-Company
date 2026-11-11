'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ShieldCheck, Shirt, Layers } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { ProductImageFallback } from '@/components/ui/ProductImageFallback'

export function Hero() {
  const [imageError, setImageError] = useState(false)

  return (
    <section className="relative bg-surface-neutral border-b border-gray-200/80 overflow-hidden py-12 sm:py-16 md:py-20 lg:py-24">
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Heading Hierarchy & B2B Actions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Overline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/10 rounded-full">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="font-sans text-xs md:text-sm font-semibold uppercase tracking-wider text-primary">
                B2B Apparel &amp; Sportswear Manufacturing
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold text-primary tracking-tight leading-[1.12]">
              Wholesale Apparel &amp; Sportswear Manufacturing Built for Reliability
            </h1>

            {/* Supporting Text */}
            <p className="font-body text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl">
              <strong className="font-semibold text-primary">Goyal Trading Company</strong> specializes in the manufacturing and wholesale supply of track suits, athletic gear, school uniforms, and corporate apparel for institutional and commercial buyers.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button variant="primary" size="lg" asChild>
                <Link href="/products" className="inline-flex items-center gap-2">
                  <span>Explore Products</span>
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/contact/request-quote">Request a Quote</Link>
              </Button>
            </div>

            {/* Neutral Verified Operational Attributes */}
            <div className="pt-8 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/5 rounded-lg text-primary flex-shrink-0 mt-0.5">
                  <Shirt size={18} />
                </div>
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-gray-500">Apparel Focus</p>
                  <p className="font-sans text-sm font-semibold text-primary">Sportswear &amp; Activewear</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/5 rounded-lg text-primary flex-shrink-0 mt-0.5">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-gray-500">Order Model</p>
                  <p className="font-sans text-sm font-semibold text-primary">Direct Wholesale &amp; Bulk</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/5 rounded-lg text-primary flex-shrink-0 mt-0.5">
                  <Layers size={18} />
                </div>
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-gray-500">Supply Scope</p>
                  <p className="font-sans text-sm font-semibold text-primary">Custom &amp; Batch Orders</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/5] max-h-[540px] rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm">
              {!imageError ? (
                <Image
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
                  alt="Athletic sportswear and track suits manufactured by Goyal Trading Company"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  className="object-cover object-center"
                  onError={() => setImageError(true)}
                />
              ) : (
                <ProductImageFallback
                  categoryName="sports-wear"
                  productName="Goyal Trading Company Apparel"
                  aspectRatio="portrait"
                  className="w-full h-full"
                />
              )}

              {/* Minimalist Editorial Floating Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3.5 border border-gray-200/80 shadow-sm flex items-center justify-between">
                <div>
                  <p className="font-sans text-xs font-semibold text-primary">Performance Track Suits &amp; Activewear</p>
                  <p className="font-body text-[11px] text-gray-500">Precision stitching • Durable athletic fabric blends</p>
                </div>
                <Link
                  href="/products/track-suits-activewear"
                  className="font-sans text-xs font-semibold text-accent hover:text-accent-dark transition-colors inline-flex items-center gap-1 ml-2 flex-shrink-0"
                >
                  <span>Catalogue</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
