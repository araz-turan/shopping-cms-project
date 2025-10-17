import Products from './components/Products/Products'
import Comments from './components/Comments/Comments'
import Users from './components/Users/Users'
import Orders from './components/Orders/Orders'
import Discounts from './components/Discounts/Discounts'

const routes = [
    {path: '/', element: <Products />},
    {path: '/products', element: <Products />},
    {path: '/comments', element: <Comments />},
    {path: '/users', element: <Users />},
    {path: '/orders', element: <Orders />},
    {path: '/discounts', element: <Discounts />},
]

export default routes