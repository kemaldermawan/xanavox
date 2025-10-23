import type { HttpContext } from '@adonisjs/core/http'

export default class WishlistController {
    public async index({ view }: HttpContext) {

        return view.render('pages/wishlist', {
        activePage: 'wishlist',
        wishlist: [], 
        })
    }
}