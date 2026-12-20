/**
 * The product catalogue, collected by category.
 *
 * To add a product: create a folder alongside these, drop its photographs in,
 * write a `product.ts` that default-exports a `Product`, then import it here
 * and list it under its category. Nothing else needs to change — the catalog
 * page derives its filters and its listing from `products`.
 */
import arecaLeafBowl from './areca-leaf-bowl/product'
import squareArecaLeafPlate from './square-areca-leaf-plate/product'
import roundArecaLeafPlate from './areca-leaf-plates/product'
import boatShapedBasket from './boat-shaped-basket/product'
import bhutJolokiaChilliPaste from './bhut-jolokia-chilli-paste/product'
import leatherWeekenderBag from './leather-weekender-bag/product'
import ovalBasketWithLoopHandles from './oval-basket-with-loop-handles/product'
import utilityBasket from './utility-basket/product'
import graduatedHandledBasketSet from './graduated-handled-basket-set/product'
import fourCompartmentCarryBasket from './four-compartment-carry-basket/product'
import cylindricalWovenPlanters from './cylindrical-woven-planters-storage/product'
import roundTrayCompartmentSet from './round-tray-compartment-set/product'
import twoTierWovenDisplayStand from './two-tier-woven-display-stand/product'
import wovenCaneCarryPurse from './woven-cane-carry-purse/product'
import roundWovenCoasterSet from './round-woven-coaster-set/product'
import lowRoundLiddedBasket from './low-round-lidded-basket/product'
import roundedLiddedStorageVessel from './rounded-lidded-storage-vessel/product'
import wovenCaneCatHouse from './woven-cane-cat-house/product'
import tallFlaredNeckDecorativeVase from './tall-flared-neck-decorative-vase/product'
import rectangularWovenTissueBoxCover from './rectangular-woven-tissue-box-cover/product'
import openWeaveConicalLampshade from './open-weave-conical-lampshade/product'
import { productCategories, type Product, type ProductCategory } from './types'

/** Grouped by category, so a new product is added under one obvious key. */
export const productsByCategory: Record<ProductCategory, Product[]> = {
  'Bamboo and Cane Products': [
    boatShapedBasket,
    ovalBasketWithLoopHandles,
    utilityBasket,
    graduatedHandledBasketSet,
    fourCompartmentCarryBasket,
    cylindricalWovenPlanters,
    roundTrayCompartmentSet,
    twoTierWovenDisplayStand,
    wovenCaneCarryPurse,
    roundWovenCoasterSet,
    lowRoundLiddedBasket,
    roundedLiddedStorageVessel,
    wovenCaneCatHouse,
    tallFlaredNeckDecorativeVase,
    rectangularWovenTissueBoxCover,
    openWeaveConicalLampshade,
  ],
  'Leather Products': [leatherWeekenderBag],
  'Bhut Jolokia': [bhutJolokiaChilliPaste],
  'Disposable Products': [arecaLeafBowl, squareArecaLeafPlate, roundArecaLeafPlate],
}

/** Flattened in category order — what the catalog page renders. */
export const products: Product[] = productCategories.flatMap(
  (category) => productsByCategory[category],
)

export function findProduct(productId: string): Product | undefined {
  return products.find((p) => p.productId === productId)
}

export { productCategories }
export type { Product, ProductCategory }
