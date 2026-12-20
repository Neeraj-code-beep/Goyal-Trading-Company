# RESEARCH 5: DIGITAL ASSET & VISUAL INVENTORY
## Goyal Trading Company — Enterprise B2B Textile & Garment Manufacturing
**Document Type:** Digital Asset Audit, Claims Classification & Photography Requirements  
**Author:** Ashmita (UI/UX Lead)  
**Coordinated with:** Neeraj (Technical Lead)  
**Repository Branch:** `feature/design-system-ui`  
**Date:** 11 November 2026  
**Status:** Audited & Verified Content  

---

## 1. Executive Summary & Asset Health Overview

An empirical filesystem and codebase audit of `D:\goyal trading company\gtc\Goyal-Trading-Company-Ashmita` reveals the following asset architecture:
1. **Local Asset Directory (`public/`):** There are currently **zero** local image assets on disk. The directory `public/` is not present in the repository.
2. **Branding & Logos:** There is **no confirmed official graphic logo** or emblem for Goyal Trading Company. In accordance with approved executive direction, the website relies strictly on a high-contrast typographic wordmark (**Goyal Trading Company**). No synthetic logos, artificial emblems, or business-card marks are permitted.
3. **Favicon:** Missing from disk. A neutral, generic temporary favicon (e.g., standard geometric SVG) may be proposed separately, but creating an official-looking monogram or fabricated brand badge is strictly prohibited.
4. **Product Imagery (`data/products.ts`):** Across all product families and SKU items, `image` and `heroImage` fields are currently empty (`undefined`). All catalogue routes and product cards rely on the programmatic SVG/CSS [`ProductImageFallback`](file:///D:/goyal%20trading%20company/gtc/Goyal-Trading-Company-Ashmita/components/ui/ProductImageFallback.tsx) component.
5. **Third-Party Stock Photography:** The project references **31 remote Unsplash URLs** across marketing pages, capabilities sections, and `data/hero-images.ts`. While licensed for commercial use, **none of these images represent authentic Goyal Trading Company facilities, machines, workers, or manufactured apparel**.
6. **Commercial Risk & Action Requirement:** Authentic company photography is required to establish true B2B manufacturing credibility and replace stock placeholders prior to public commercial deployment.

---

## 2. Business Claims & Information Classification Register

To prevent unverified claims from being published, all factual, operational, and commercial statements across the project are classified into four strict evidentiary tiers:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                      CLAIMS & INFORMATION CLASSIFICATION REGISTER                      │
├────────────────────┬───────────────────────────────────────┬───────────────────────────┤
│ Tier               │ Classification Definition             │ Project Items & Scope     │
├────────────────────┼───────────────────────────────────────┼───────────────────────────┤
│ Tier 1             │ Confirmed by Business Owner           │ • Full Company Name:      │
│                    │ (Explicit written authorization)      │   "Goyal Trading Company" │
│                    │                                       │ • Core B2B Wholesale      │
│                    │                                       │   Operating Model         │
├────────────────────┼───────────────────────────────────────┼───────────────────────────┤
│ Tier 2             │ Verified in Source Code               │ • 13 Product Families     │
│                    │ (Present in codebase data/types, but  │   Taxonomy in types/data  │
│                    │ not yet formally owner-approved)      │ • Specific SKU structures │
│                    │                                       │ • Catalogue route paths   │
├────────────────────┼───────────────────────────────────────┼───────────────────────────┤
│ Tier 3             │ Supported by Existing Research        │ • Registered address:     │
│                    │ (Documented in directory records /    │   Shastri Nagar, Delhi    │
│                    │ discovery, but pending owner sign-off)│ • General domestic supply │
│                    │                                       │ • Proprietor mobile lines │
├────────────────────┼───────────────────────────────────────┼───────────────────────────┤
│ Tier 4             │ Unverified or Pending Approval        │ • "Est. 2000" / Year claim│
│                    │ (Quarantined; excluded from public UI)│ • "2 Manufacturing Units" │
│                    │                                       │ • Confirmed Export Supply │
│                    │                                       │ • Multi-needle stitching  │
│                    │                                       │ • Specific factory tours  │
│                    │                                       │ • Client names/logos      │
│                    │                                       │ • Statutory GSTIN/IEC/PAN │
│                    │                                       │ • AQL / Quality test data │
└────────────────────┴───────────────────────────────────────┴───────────────────────────┘
```

> [!IMPORTANT]
> The 13 product families defined in `types/product.ts` (`track-suits-activewear`, `t-shirts`, `sports-wear-athletic-gear`, `jackets-outerwear`, `shorts`, `school-wear`, `corporate-wear`, `bags-accessories`, `swimming-water-sports`, `medical-equipment`, `uniforms`, `fabrics-materials`, `promotional-items`) are **Verified in Source Code (Tier 2)**. They represent technical data structures and must be formally reviewed and confirmed by the business owner before being treated as authorized business offerings.

---

## 3. Comprehensive Asset Inventory by Category

### Category 1: Product Photographs (Individual SKUs)
| # | Product Name / Target | Current Path / Source | Usage Location | Dimensions | Format | Status | Permission Status | Design Suitability | Replacement Required? |
|---|---|---|---|---|---|---|---|---|---|
| 1.1 | Track Suit General | `ProductImageFallback` (No URL) | `/products/track-suits-activewear/track-suits/track-suit-general` | Vector (SVG) | Component | Missing | N/A (CSS/SVG Fallback) | Low (Functional placeholder only) | **YES — Priority 1 (P0)** |
| 1.2 | Track Pant General | `ProductImageFallback` (No URL) | `/products/track-suits-activewear/track-pants/track-pant-general` | Vector (SVG) | Component | Missing | N/A (CSS/SVG Fallback) | Low (Functional placeholder only) | **YES — Priority 1 (P0)** |
| 1.3 | Round Neck Cotton T-Shirt | `ProductImageFallback` (No URL) | `/products/t-shirts/round-neck-t-shirts/round-neck-cotton-tshirt` | Vector (SVG) | Component | Missing | N/A (CSS/SVG Fallback) | Low (Functional placeholder only) | **YES — Priority 1 (P0)** |
| 1.4 | Polo Collar T-Shirt | `ProductImageFallback` (No URL) | `/products/t-shirts/polo-t-shirts/*` | Vector (SVG) | Component | Missing | N/A (CSS/SVG Fallback) | Low (Functional placeholder only) | **YES — Priority 1 (P0)** |
| 1.5 | School Uniform Shirts/Pants | `ProductImageFallback` (No URL) | `/products/school-wear/*` | Vector (SVG) | Component | Missing | N/A (CSS/SVG Fallback) | Low (Functional placeholder only) | **YES — Priority 1 (P0)** |
| 1.6 | Corporate Staff Uniforms | `ProductImageFallback` (No URL) | `/products/corporate-wear/*` | Vector (SVG) | Component | Missing | N/A (CSS/SVG Fallback) | Low (Functional placeholder only) | **YES — Priority 1 (P0)** |
| 1.7 | Athletic Shorts & Warmup Tops | `ProductImageFallback` (No URL) | `/products/sports-wear-athletic-gear/*` | Vector (SVG) | Component | Missing | N/A (CSS/SVG Fallback) | Low (Functional placeholder only) | **YES — Priority 1 (P0)** |
| 1.8 | Winter Jackets & Windcheaters | `ProductImageFallback` (No URL) | `/products/jackets-outerwear/*` | Vector (SVG) | Component | Missing | N/A (CSS/SVG Fallback) | Low (Functional placeholder only) | **YES — Priority 2 (P1)** |

---

### Category 2: Apparel Category Images (13 Product Families)
| # | Product Family | Current Path / Source | Usage Location | Dimensions | Format | Status | Permission Status | Design Suitability | Replacement Required? |
|---|---|---|---|---|---|---|---|---|---|
| 2.1 | Track Suits & Activewear | `https://images.unsplash.com/photo-1515886657613-9f3515b0c78f` | `data/hero-images.ts`, `components/homepage/Hero.tsx` | 1200x1500 (crop) | JPEG/WebP | Third-party placeholder | Unsplash Commercial License | Moderate (Clean editorial model, not authentic factory product) | **YES — Priority 1 (P0)** |
| 2.2 | Corporate Wear | `https://images.unsplash.com/photo-1507679799987-c73779587ccf` | `data/hero-images.ts` | 1920x1080 | JPEG | Third-party placeholder | Unsplash Commercial License | Moderate (Generic corporate apparel) | **YES — Priority 2 (P1)** |
| 2.3 | School Wear | `https://images.unsplash.com/photo-1558769132-cb1aea458c5e` | `data/hero-images.ts`, `about/page.tsx`, `products/[familySlug]/[categorySlug]` | 1920x1280 | JPEG | Third-party placeholder | Unsplash Commercial License | Moderate (Generic student clothing) | **YES — Priority 1 (P0)** |
| 2.4 | T-Shirts | `https://images.unsplash.com/photo-1521572163474-6864f9cf17ab` | `data/hero-images.ts`, `products/page.tsx` | 1920x1280 | JPEG | Third-party placeholder | Unsplash Commercial License | Moderate (White t-shirt flat lay) | **YES — Priority 1 (P0)** |
| 2.5 | Sports Wear & Athletic Gear | `https://images.unsplash.com/photo-1556821840-3a63f95609a7` | `data/hero-images.ts` | 1920x1280 | JPEG | Third-party placeholder | Unsplash Commercial License | Moderate (Athletic model) | **YES — Priority 1 (P0)** |
| 2.6 | Jackets & Outerwear | `https://images.unsplash.com/photo-1544923246-77307dd628b1` | `data/hero-images.ts` | 1920x1280 | JPEG | Third-party placeholder | Unsplash Commercial License | Moderate (Generic puffer/windcheater) | **YES — Priority 2 (P1)** |
| 2.7 | Shorts | `ProductImageFallback` (No URL) | `ProductCategories.tsx` | Vector (SVG) | Component | Missing | N/A | Low (Fallback icon) | **YES — Priority 2 (P1)** |
| 2.8 | Bags & Accessories | `ProductImageFallback` (No URL) | `ProductCategories.tsx` | Vector (SVG) | Component | Missing | N/A | Low (Fallback icon) | **YES — Priority 3 (P2)** |
| 2.9 | Swimming & Water Sports | `ProductImageFallback` (No URL) | `ProductCategories.tsx` | Vector (SVG) | Component | Missing | N/A | Low (Fallback icon) | **YES — Priority 3 (P2)** |
| 2.10| Medical Equipment & Wear | `ProductImageFallback` (No URL) | `ProductCategories.tsx` | Vector (SVG) | Component | Missing | N/A | Low (Fallback icon) | **YES — Priority 3 (P2)** |
| 2.11| Uniforms | `ProductImageFallback` (No URL) | `ProductCategories.tsx` | Vector (SVG) | Component | Missing | N/A | Low (Fallback icon) | **YES — Priority 2 (P1)** |
| 2.12| Fabrics & Materials | `ProductImageFallback` (No URL) | `ProductCategories.tsx` | Vector (SVG) | Component | Missing | N/A | Low (Fallback icon) | **YES — Priority 2 (P1)** |
| 2.13| Promotional Items | `ProductImageFallback` (No URL) | `ProductCategories.tsx` | Vector (SVG) | Component | Missing | N/A | Low (Fallback icon) | **YES — Priority 3 (P2)** |

---

### Category 3: Manufacturing & Machinery Photographs
| # | Asset Target | Current Path / Source | Usage Location | Dimensions | Format | Status | Permission Status | Design Suitability | Replacement Required? |
|---|---|---|---|---|---|---|---|---|---|
| 3.1 | Garment Stitching Line | `https://images.unsplash.com/photo-1556906781-9a412961c28c` | `components/homepage/TrustStatistics.tsx`, `about/page.tsx` | 1200x800 | JPEG | Third-party placeholder | Unsplash Commercial License | High (Editorial sewing room aesthetic) | **YES — Priority 1 (P0)** (Replace with real stitching floor photo) |
| 3.2 | Industrial Sewing Machinery | `https://images.unsplash.com/photo-1504384308090-c54be3852f33` | `capabilities/manufacturing/page.tsx`, `data/hero-images.ts` | 1920x1080 | JPEG | Third-party placeholder | Unsplash Commercial License | Moderate (Heavy industrial machinery) | **YES — Priority 2 (P1)** |
| 3.3 | Circular / Flat Knitting Unit | None (Missing) | Not implemented | N/A | N/A | Missing | N/A | N/A | **YES — Priority 2 (P1)** |
| 3.4 | Pattern & Fabric Cutting Table | None (Missing) | Not implemented | N/A | N/A | Missing | N/A | N/A | **YES — Priority 2 (P1)** |

---

### Category 4: Factory & Infrastructure Images
| # | Asset Target | Current Path / Source | Usage Location | Dimensions | Format | Status | Permission Status | Design Suitability | Replacement Required? |
|---|---|---|---|---|---|---|---|---|---|
| 4.1 | Infrastructure Hero Banner | `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158` | `capabilities/infrastructure/page.tsx` | 1920x1080 | JPEG | Third-party placeholder | Unsplash Commercial License | Low (Generic cleanroom, unrepresentative) | **YES — Priority 1 (P0)** |
| 4.2 | Warehouse / Storage Facility | `https://images.unsplash.com/photo-1565514020176-6c3c8b8f4a3a` | `capabilities/infrastructure/page.tsx` | 800x600 | JPEG | Third-party placeholder | Unsplash Commercial License | Low (Stock warehouse) | **YES — Priority 2 (P1)** |
| 4.3 | Dispatch & Packing Area | None (Missing) | Not implemented | N/A | N/A | Missing | N/A | N/A | **YES — Priority 2 (P1)** |

---

### Category 5: Fabric Close-Up Images & Material Swatches
| # | Asset Target | Current Path / Source | Usage Location | Dimensions | Format | Status | Permission Status | Design Suitability | Replacement Required? |
|---|---|---|---|---|---|---|---|---|---|
| 5.1 | Polyester Athletic Mesh Swatch | None (Missing) | Not implemented | N/A | N/A | Missing | N/A | N/A | **YES — Priority 2 (P1)** |
| 5.2 | Combed Cotton Single Jersey Swatch | None (Missing) | Not implemented | N/A | N/A | Missing | N/A | N/A | **YES — Priority 2 (P1)** |
| 5.3 | Fleece & French Terry Swatch | None (Missing) | Not implemented | N/A | N/A | Missing | N/A | N/A | **YES — Priority 2 (P1)** |
| 5.4 | Spandex / Lycra Rib Swatch | None (Missing) | Not implemented | N/A | N/A | Missing | N/A | N/A | **YES — Priority 2 (P1)** |

---

### Category 6: Product Detail & Garment Variation Images
| # | Asset Target | Current Path / Source | Usage Location | Dimensions | Format | Status | Permission Status | Design Suitability | Replacement Required? |
|---|---|---|---|---|---|---|---|---|---|
| 6.1 | Zipper & Collar Construction Detail | None (Missing) | Not implemented | N/A | N/A | Missing | N/A | N/A | **YES — Priority 2 (P1)** |
| 6.2 | Elastic Waistband & Drawstring Detail | None (Missing) | Not implemented | N/A | N/A | Missing | N/A | N/A | **YES — Priority 2 (P1)** |
| 6.3 | Hem Stitching & Interlock Seams | None (Missing) | Not implemented | N/A | N/A | Missing | N/A | N/A | **YES — Priority 2 (P1)** |
| 6.4 | Custom Embroidery / Screen Printing | None (Missing) | Not implemented | N/A | N/A | Missing | N/A | N/A | **YES — Priority 2 (P1)** |

---

### Category 7: Client & Collaboration Logos
| # | Client / Partner Name | Current Path / Source | Usage Location | Dimensions | Format | Status | Permission Status | Design Suitability | Replacement Required? |
|---|---|---|---|---|---|---|---|---|---|
| 7.1 | Institutional Client Logos | None | Not active | N/A | N/A | **Quarantined** | **Unconfirmed** (Discovery mentions Delhi Police, CRPF, etc., but strictly withheld pending written authorization) | Zero tolerance for unverified client logos | **DO NOT DISPLAY until written client permission is provided.** |

---

### Category 8: Brand Assets & Favicon
| # | Asset Target | Current Path / Source | Usage Location | Dimensions | Format | Status | Permission Status | Design Suitability | Replacement Required? |
|---|---|---|---|---|---|---|---|---|---|
| 8.1 | Official Corporate Logo | None (No file on disk) | Global Navbar / Footer | N/A | Typographic Wordmark | **Not Required / Wordmark Approved** | N/A | High (Elegant typographic wordmark eliminates need for synthetic logo) | **NO — Wordmark is the approved official brand standard.** |
| 8.2 | Browser Favicon | None (Missing from root / `app/`) | Browser tab icon | N/A | N/A | **Missing** | N/A | High Priority | **YES — Priority 1 (P0)** (Propose a neutral, letterless temporary SVG favicon separately. Do not fabricate a brand logo or monogram.) |
| 8.3 | OpenGraph Social Sharing Card | None (Fallback to metadata string) | `app/layout.tsx` metadata | 1200x630 | PNG/WebP | Missing | N/A | High Priority | **YES — Priority 2 (P1)** |

---

### Category 9: Homepage Hero Photographs
| # | Asset Target | Current Path / Source | Usage Location | Dimensions | Format | Status | Permission Status | Design Suitability | Replacement Required? |
|---|---|---|---|---|---|---|---|---|---|
| 9.1 | Editorial Hero Apparel Showcase | `https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80` | `components/homepage/Hero.tsx` | 1200x1500 (aspect 4/5) | JPEG/WebP | Third-party placeholder | Unsplash Commercial License | High (Minimalist editorial apparel shot) | **YES — Priority 1 (P0)** (Replace with authentic Goyal Trading sportswear flagship photograph) |
| 9.2 | Editorial About Workshop Photo | `https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1200&q=80` | `components/homepage/TrustStatistics.tsx` | 1200x800 (aspect 4/3) | JPEG/WebP | Third-party placeholder | Unsplash Commercial License | High (Garment craft and workshop aesthetic) | **YES — Priority 1 (P0)** (Replace with authentic photo of cutting/stitching operations) |

---

## 4. Missing-Asset Priority Matrix

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              MISSING ASSET PRIORITY MATRIX                             │
├──────────┬────────────────────────────────────────────┬───────────┬────────────────────┤
│ Priority │ Asset Description                          │ Quantity  │ Primary Purpose    │
├──────────┼────────────────────────────────────────────┼───────────┼────────────────────┤
│ P0 (Top) │ Flagship Hero Sportswear Photograph        │ 1 photo   │ Homepage Hero      │
│ P0 (Top) │ Garment Stitching Workshop Scene           │ 1 photo   │ Homepage About     │
│ P0 (Top) │ Product Family Lead Photographs (Top 4)    │ 4 photos  │ Track Suits, Polo, │
│          │ (Track Suits, T-Shirts, School, Corporate) │           │ School, Corporate  │
│ P0 (Top) │ Neutral Temporary Favicon (`icon.svg`)     │ 1 icon    │ Tab Identification │
│          │ (Standard geometric; NO monogram or logo)  │           │                    │
│ P1 (High)│ Category Images for Remaining 9 Families   │ 9 photos  │ MegaMenu / Catalog │
│ P1 (High)│ OpenGraph Social Image (`og-image.jpg`)    │ 1 graphic │ B2B Link Sharing   │
│ P1 (High)│ Cutting & Quality Inspection Stills        │ 2 photos  │ Capabilities Pages │
│ P2 (Med) │ Fabric Texture & Swatch Close-Ups          │ 4 photos  │ Technical Specs    │
│ P2 (Med) │ Garment Construction Macro Details         │ 4 photos  │ Quality Proof      │
└──────────┴────────────────────────────────────────────┴───────────┴────────────────────┘
```

---

## 5. Recommended Photography Shot List for Business Owner

Prepared for Mr. Sanjay / Mr. Bhoj Raj Goyal:

* **Shot 1 (Hero Showcase — 4:5 Portrait, min 1600×2000px):**  
  Two-piece athletic track suit displayed on an invisible mannequin or flat-lay on clean, diffuse neutral background. Highlights collar construction, zipper finish, and fabric drape.
* **Shot 2 (Workshop Operations — 4:3 Landscape, min 2400×1800px):**  
  Wide perspective of the garment assembly lines showing sewing machines, active operators, and organized fabric bundles in natural light.
* **Shot 3 (Pattern & Cutting Table — 16:9 Landscape, min 1920×1080px):**  
  Layered fabric cutting table with patterns and cutting equipment in operation, demonstrating bulk manufacturing scale.
* **Shot 4 (Category Stills — 1:1 Square, min 1200×1200px):**  
  Clean studio product photos for Track Suits, Polo T-Shirts, School Uniforms, and Corporate Shirts.
* **Shot 5 (Macro Stitching & Detail — 1:1 Square, min 1000×1000px):**  
  Close-up of interlock seams, reinforcement bar-tacks, drawstrings, and fabric knit texture proving durable construction.
