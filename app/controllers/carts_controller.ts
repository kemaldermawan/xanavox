import type { HttpContext } from '@adonisjs/core/http'

export default class CartsController {
  public async index({ view }: HttpContext) {
    // Render: resources/views/pages/cart.edge
    return view.render('pages/cart', { activePage: 'cart' })
  }
}