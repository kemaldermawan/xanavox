/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

import HomeController from '#controllers/home_controller'
import ProductsController from '#controllers/products_controller'
import ContactsController from '#controllers/contacts_controller'
import CartsController from '#controllers/carts_controller'
import AccountsController from '#controllers/accounts_controller'

router.get('/', [HomeController, 'index'])
router.get('/products', [ProductsController, 'index'])
router.get('/contact', [ContactsController, 'index'])
router.get('/cart', [CartsController, 'index'])
router.get('/account', [AccountsController, 'index'])