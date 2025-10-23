import type { HttpContext } from '@adonisjs/core/http'

export default class ContactsController {
  public async index({ view }: HttpContext) {
    return view.render('pages/contact', { activePage: 'contact' })
  }
}