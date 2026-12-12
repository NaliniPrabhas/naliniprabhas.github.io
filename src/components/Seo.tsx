import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { findProduct } from '../products'

const siteName = 'Nalini and Prabhas'
const baseUrl = 'https://naliniprabhas.github.io'

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.content = content
}

export default function Seo() {
  const { pathname } = useLocation()
  const productId = pathname.match(/^\/product\/([^/]+)$/)?.[1]

  useEffect(() => {
    let title = `${siteName} | Seven Sisters Products & Cane Furniture`
    let description = 'Discover cane and bamboo products, furniture, sustainable goods and regional specialties from the Seven Sister States. Nalini and Prabhas connects Northeast India’s makers with buyers.'

    let robots = 'index,follow,max-image-preview:large'
    if (pathname === '/about') {
      title = `About ${siteName} | Northeast India and the Seven Sisters`
      description = 'Learn about Nalini and Prabhas, a Northeast India focused enterprise working with artisans, farmers and producer groups across the Seven Sister States.'
    } else if (pathname === '/specialities') {
      title = `Cane, Bamboo and Regional Specialities | ${siteName}`
      description = 'Explore cane and bamboo furniture, Bhut Jolokia, leather goods and sustainable disposable products sourced from Northeast India.'
    } else if (pathname === '/collection') {
      title = `Products from Northeast India | ${siteName} Catalog`
      description = 'Browse the Nalini and Prabhas catalog, including cane furniture, bamboo products, Bhut Jolokia and other regional specialties.'
    } else if (pathname.startsWith('/product/')) {
      const product = productId ? findProduct(productId) : undefined
      if (product) {
        title = `${product.productName} | ${siteName}`
        description = `${product.productDescription} Explore this ${product.productCategory.toLowerCase()} product from Nalini and Prabhas, Northeast India.`
      }
    } else if (pathname.startsWith('/sign-')) {
      title = `Account | ${siteName}`
      description = `Sign in or create an account with ${siteName}.`
      robots = 'noindex,follow'
    } else if (pathname !== '/') {
      title = `Page not found | ${siteName}`
      description = `The requested page could not be found on ${siteName}.`
      robots = 'noindex,follow'
    }

    document.title = title
    upsertMeta('name', 'robots', robots)
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', `${baseUrl}${pathname}`)
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = `${baseUrl}${pathname}`
  }, [pathname, productId])

  return null
}
