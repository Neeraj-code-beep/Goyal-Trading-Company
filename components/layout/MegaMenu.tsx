'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronRight, ArrowRight } from 'lucide-react'
import { getProductFamily, getFeaturedProductFamilies } from '@/data/products'
import { type ProductFamilySlug } from '@/types/product'
import { ProductImageFallback } from '@/components/ui/ProductImageFallback'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface MegaMenuProps {
  isOpen: boolean
  onClose: () => void
  onMenuEnter?: () => void
  onMenuLeave?: () => void
}

export function MegaMenu({ isOpen, onClose, onMenuEnter, onMenuLeave }: MegaMenuProps) {
  const pathname = usePathname()
  const prefersReducedMotion = useReducedMotion()
  const [hoveredFamily, setHoveredFamily] = useState<ProductFamilySlug | null>(null)
  const featuredFamilies = getFeaturedProductFamilies()

  const initialFamily = hoveredFamily || (featuredFamilies[0]?.slug || null)
  const activeFamily = getProductFamily(initialFamily as ProductFamilySlug)

  if (!isOpen) return null

  const featuredProducts = activeFamily?.categories
    .flatMap(cat => cat.subcategories.flatMap(sub => sub.products))
    .filter(p => p.featured)
    .slice(0, 2) || []

  const motionProps = !prefersReducedMotion
    ? {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.2, ease: 'easeOut' },
      }
    : {
        initial: { opacity: 1, y: 0 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 1, y: 0 },
        transition: { duration: 0 },
      }

  return (
    <AnimatePresence>
      <motion.div
        {...motionProps}
        className="fixed top-[72px] lg:top-[80px] left-0 right-0 z-40 bg-white border-b border-gray-200 shadow-md"
        onMouseEnter={onMenuEnter}
        onMouseLeave={onMenuLeave}
        role="region"
        aria-label="Products Mega Menu"
      >
        <div className="container mx-auto px-6 py-6">
          <div className="flex gap-8">
            {/* Product Families Sidebar */}
            <div className="w-56 flex-shrink-0">
              <h3 className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Product Families
              </h3>
              <ul className="space-y-0.5">
                {featuredFamilies.map((family) => (
                  <li key={family.slug}>
                    <Link
                      href={`/products/${family.slug}`}
                      className={`
                        flex items-center justify-between px-3 py-1.5 rounded-md transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
                        ${hoveredFamily === family.slug || pathname === `/products/${family.slug}`
                          ? 'bg-primary text-white font-medium'
                          : 'text-gray-700 hover:bg-gray-100 hover:text-primary'
                        }
                      `}
                      onMouseEnter={() => setHoveredFamily(family.slug)}
                      onFocus={() => setHoveredFamily(family.slug)}
                      onClick={onClose}
                    >
                      <span className="font-sans text-sm">{family.shortName}</span>
                      <ChevronRight size={14} className="flex-shrink-0 opacity-70" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories and Featured Products */}
            <div className="flex-1">
              {activeFamily && (
                <div className="grid grid-cols-3 gap-8">
                  {/* Categories */}
                  <div className="col-span-1">
                    <h3 className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                      {activeFamily.name} Categories
                    </h3>
                    <ul className="space-y-1.5">
                      {activeFamily.categories.map((category) => (
                        <li key={category.slug}>
                          <Link
                            href={`/products/${activeFamily.slug}/${category.slug}`}
                            className="flex items-center gap-2 text-gray-700 hover:text-accent transition-colors group py-1 px-1.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            onClick={onClose}
                          >
                            <span className="font-body text-sm group-hover:translate-x-1 transition-transform duration-150">
                              {category.name}
                            </span>
                            <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Featured Products with Visuals */}
                  <div className="col-span-2">
                    <h3 className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                      Featured Products
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {featuredProducts.map((product) => (
                        <Link
                          key={product.id}
                          href={`/products/${activeFamily.slug}/${product.categorySlug}/${product.slug}`}
                          className="group block p-2 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          onClick={onClose}
                        >
                          <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 mb-2 border border-gray-200/60">
                            <ProductImageFallback
                              categoryName={activeFamily.slug}
                              aspectRatio="landscape"
                              className="w-full h-full group-hover:scale-[1.02] transition-transform duration-200"
                            />
                          </div>
                          <p className="font-sans text-sm font-semibold text-primary mb-1 group-hover:text-accent transition-colors">
                            {product.name}
                          </p>
                          <p className="font-body text-xs text-gray-500 line-clamp-1 capitalize">
                            {product.categorySlug.replace(/-/g, ' ')}
                          </p>
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={`/products/${activeFamily.slug}`}
                      className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-accent hover:text-accent-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
                      onClick={onClose}
                    >
                      <span>View All {activeFamily.shortName}</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
