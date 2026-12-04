import { BrowserRouter, type RouteObject } from 'react-router-dom';
import { RootLayout } from '@/layouts/RootLayout';
import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import ProductDetail from '@/pages/ProductDetail';
import CartPage from '@/pages/CartPage';
import Checkout from '@/pages/Checkout';
import OrderConfirmation from '@/pages/OrderConfirmation';
import OurStory from '@/pages/OurStory';
import CustomCakes from '@/pages/CustomCakes';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';

const routes: RouteObject[] = [
  { path: '/', element: <Home /> },
  { path: '/menu', element: <Shop /> },
  { path: '/shop', element: <Shop /> },
  { path: '/collections', element: <Shop /> },
  { path: '/product/:slug', element: <ProductDetail /> },
  { path: '/cart', element: <CartPage /> },
  { path: '/checkout', element: <Checkout /> },
  { path: '/order-confirmation', element: <OrderConfirmation /> },
  { path: '/our-story', element: <OurStory /> },
  { path: '/custom-cakes', element: <CustomCakes /> },
  { path: '/contact', element: <Contact /> },
  { path: '*', element: <NotFound /> },
];

export default function App() {
  return (
    <BrowserRouter>
      <RootLayout routes={routes} />
    </BrowserRouter>
  );
}
