import type { HttpContext } from '@adonisjs/core/http'

export default class ContactsController {
  public async index({ view }: HttpContext) {
    // Render: resources/views/pages/contact.edge
    return view.render('pages/contact', { activePage: 'contact' })
  }
}