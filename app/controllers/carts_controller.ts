import type { HttpContext } from '@adonisjs/core/http'

export default class CartsController {
  public async index({ view }: HttpContext) {
    return view.render('pages/cart', { activePage: 'cart' })
  }
}