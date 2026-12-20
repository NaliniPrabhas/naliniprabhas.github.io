import type { Product } from '../types'
import image01 from './utility-basket-01.jpg'
import image02 from './utility-basket-02.jpg'
import image03 from './utility-basket-03.jpg'
import image04 from './utility-basket-04.jpg'

const product: Product = {
  productId: 'utility-basket',
  productName: 'Utility Basket',
  productCategory: 'Bamboo and Cane Products',
  productDescription: 'An open woven basket with a softly rounded rim and textured sides. A versatile piece for tabletop presentation, organising small items and decorative storage.',
  productSpecification: 'Product code: NP-008. Material: Cane. Customisation: Available. Minimum order quantity: On request. Price: On request.',
  productPrice: null,
  productDetails: 'An open woven basket with a softly rounded rim and textured sides. A versatile piece for tabletop presentation, organising small items and decorative storage. Handwoven from cane in Assam, India. Customisation is available; minimum order quantity and pricing are on request.',
  productImages: [image01, image02, image03, image04],
}

export default product
