import type { HttpContext } from '@adonisjs/core/http'

export default class AccountsController {
  public async index({ view }: HttpContext) {
    // Render: resources/views/pages/account.edge
    return view.render('pages/account', { activePage: 'account' })
  }
}