import { Link } from 'react-router-dom'
import { popularPickProductIds } from '../../data/content'
import { findProduct } from '../../products'
import Reveal from '../Reveal'

/**
 * Horizontal scroll rail. Native scroll-snap replaces the template's Swiper
 * dependency and keeps keyboard/touch behaviour for free.
 */
export default function PopularPicks() {
  const popularPicks = popularPickProductIds
    .map((productId) => findProduct(productId))
    .filter((product) => product !== undefined)

  return (
    <section
      id="popular-products"
      className="scroll-mt-20 bg-surface py-16 lg:py-20"
    >
      <div className="container-page">
        <Reveal>
          <h2 className="text-3xl font-bold sm:text-4xl">Popular Picks</h2>
          <p className="mt-3 max-w-xl font-body text-gray-body">
            Discover handwoven cane, areca tableware, leather goods and regional
            specialties from our catalog.
          </p>
        </Reveal>

        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
          {popularPicks.map((product) => (
            <figure
              key={product.productId}
              className="w-[280px] shrink-0 snap-start overflow-hidden rounded-card bg-white sm:w-[340px]"
            >
              <Link to={`/product/${product.productId}`} className="group block">
                <img
                  src={product.productImages[0]}
                  alt={product.productName}
                  loading="lazy"
                  className="h-[300px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[380px]"
                />
                <figcaption className="p-5">
                  <h3 className="font-semibold text-ink group-hover:text-navy">
                    {product.productName}
                  </h3>
                  <p className="mt-1 text-sm text-gray-body">
                    {product.productCategory}
                  </p>
                </figcaption>
              </Link>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
