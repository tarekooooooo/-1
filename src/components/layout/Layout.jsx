import Header from './Header';
import SideMenu from './SideMenu';
import CartDrawer from './CartDrawer';
import BottomNav from './BottomNav';
import Footer from './Footer';
import Toasts from '../ui/Toasts';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <SideMenu />
      <CartDrawer />
      <main className="flex-1 pb-24 md:pb-0">{children}</main>
      <Footer />
      <BottomNav />
      <Toasts />
    </div>
  );
}
