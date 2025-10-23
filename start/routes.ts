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
import WishlistController from '#controllers/wishlists_controller'
import AuthController from '#controllers/auth_controller'
import SellerController from '#controllers/sellers_controller' 

router.get('/', [AuthController, 'showLogin'])
router.get('/login', [AuthController, 'showLogin'])

router.post('/login/buyer', [AuthController, 'loginAsBuyer']) 
router.post('/login/seller', [AuthController, 'loginAsSeller']) 

router.get('/home', [HomeController, 'index']) 
router.get('/products', [ProductsController, 'index'])
router.get('/contact', [ContactsController, 'index'])
router.get('/cart', [CartsController, 'index'])
router.get('/account', [AccountsController, 'index']) 
router.get('/wishlist', [WishlistController, 'index']) 
router.get('/seller', [SellerController, 'index'])  

router.get('/logout', [AuthController, 'logout'])