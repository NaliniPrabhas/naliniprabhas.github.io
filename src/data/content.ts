import type { ProductCategory } from '../products/types'

/**
 * Hash targets point at homepage section ids, so they work from any route —
 * the router navigates home first, then scrolls.
 */
export const navLinks = [
  { label: 'Popular Products', to: '/#popular-products' },
  { label: 'Specialities', to: '/specialities' },
  { label: 'Catalog', to: '/collection' },
  { label: 'About Us', to: '/about' },
]

export const popularPicks = [
  '/assets/img/popular-picks-01.jpg',
  '/assets/img/popular-picks-02.jpg',
  '/assets/img/popular-picks-03.jpg',
  '/assets/img/popular-picks-04.jpg',
  '/assets/img/popular-picks-05.jpg',
  '/assets/img/popular-picks-06.jpg',
]

/**
 * Homepage Specialities tiles. `title` is typed as ProductCategory so these
 * cannot drift from the categories the catalog actually filters on, and `to`
 * is derived from it so each tile lands on its own products.
 */
export const categories: { title: ProductCategory; image: string; to: string }[] =
  (
    [
      ['Bamboo Products', '/assets/img/categories-img-01.jpg'],
      ['Leather Products', '/assets/img/categories-img-02.jpg'],
      ['Bhut Jolokia', '/assets/img/categories-img-03.jpg'],
      ['Disposable Products', '/assets/img/categories-img-04.jpg'],
    ] as const
  ).map(([title, image]) => ({
    title,
    image,
    to: `/specialities?category=${encodeURIComponent(title)}`,
  }))

export const faqs = [
  {
    question: 'Do you offer samples before I place an order?',
    answer:
      'Sample availability depends on the product and supplier. Contact us with the item you are interested in, and we can confirm availability, cost, and delivery options.',
  },
  {
    question: 'Can you support bulk or private label orders?',
    answer:
      'We can discuss bulk supply and private-label options for selected products. Share the product, specifications, quantity, and target market so we can confirm what is possible.',
  },
  {
    question: 'What are your minimum order quantities and lead times?',
    answer:
      'Minimum quantities and lead times vary by product, supplier, and order requirements. We will confirm them with you before you place an order.',
  },
  {
    question: 'Can you help with packaging and shipping?',
    answer:
      'We can discuss packaging and shipping requirements for your order. Available options, costs, and timelines depend on the product, quantity, and destination.',
  },
  {
    question: 'How do you ensure product quality and consistency?',
    answer:
      'We work closely with artisans, manufacturers, cooperatives, and producer groups, and discuss product specifications and quality expectations before an order is confirmed.',
  },
  {
    question: 'How do you provide transparency throughout the order fulfillment?',
    answer:
      'We aim to keep you informed about the agreed product details, order requirements, and progress as your order is fulfilled. We will discuss the updates you can expect when confirming your order.',
  },
]

/** The four things we want a visitor to take away, in the footer trust bar. */
export const trustBadges = [
  'Quality, No Compromise',
  'Customer First',
  'Total Transparency',
  'Backing Small Suppliers',
]

export const socialIcons = [
  { name: 'Facebook', icon: '/assets/img/ic-facebook.svg' },
  { name: 'Instagram', icon: '/assets/img/ic-instagram.svg' },
  { name: 'Twitter', icon: '/assets/img/ic-twitter.svg' },
  { name: 'LinkedIn', icon: '/assets/img/ic-linkedin.svg' },
]
