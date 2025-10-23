import type { HttpContext } from '@adonisjs/core/http'

export default class SellerController {
    public async index({ view }: HttpContext) {

        return view.render('pages/seller', {
        activePage: 'seller',
        wishlist: [], 
        })
    }
}