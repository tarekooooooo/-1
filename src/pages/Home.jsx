import { Link } from 'react-router-dom';
import { featuredSlugs, getProduct } from '../lib/catalog';
import HeroBanner from '../components/home/HeroBanner';
import Spotlight from '../components/home/Spotlight';
import WalletCard from '../components/home/WalletCard';
import FeatureStrip from '../components/home/FeatureStrip';
import ProductCard from '../components/home/ProductCard';
import DashboardPanels from '../components/home/DashboardPanels';
import CategoriesGrid from '../components/home/CategoriesGrid';
import PlatformStrip from '../components/home/PlatformStrip';
import Icon from '../components/ui/Icon';

export default function Home() {
  const featured = featuredSlugs.map(getProduct).filter(Boolean);
  const spotlight = getProduct('pubg-mobile');

  return (
    <div className="container-x space-y-6 py-5 sm:space-y-8 sm:py-7">
      <div className="grid gap-4 xl:grid-cols-12">
        <div className="xl:col-span-6">
          <HeroBanner />
        </div>
        <div className="xl:col-span-3">
          {spotlight && <Spotlight product={spotlight} />}
        </div>
        <div className="xl:col-span-3">
          <WalletCard />
        </div>
      </div>

      <FeatureStrip />

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="section-title">
            <Icon name="star" size={19} className="text-brand-gold" filled /> أشهر المنتجات
          </h2>
          <Link to="/store" className="text-xs font-bold text-brand-cyan hover:text-ink">
            عرض الكل
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <DashboardPanels />

      <CategoriesGrid />

      <PlatformStrip />
    </div>
  );
}
