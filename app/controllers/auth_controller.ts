import type { HttpContext } from '@adonisjs/core/http'

export default class AuthController {

  public async showLogin({ view }: HttpContext) {
    return view.render('pages/login')
  }


  public async loginAsBuyer({ response /*, auth */ }: HttpContext) {

      return response.redirect('/home')
  }


  public async loginAsSeller({ response /*, auth */ }: HttpContext) {

      return response.redirect('/seller')

  }

  public async logout({ /* auth, */ response }: HttpContext) {
    return response.redirect('/') 
  }
}