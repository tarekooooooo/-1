import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProduct, products } from '../lib/catalog';
import { useApp } from '../lib/store';
import { format } from '../lib/currency';
import ProductCard from '../components/home/ProductCard';
import Icon from '../components/ui/Icon';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProduct(slug);
  const { add, closeCart, currency } = useApp();
  const navigate = useNavigate();
  const [pkgId, setPkgId] = useState(
    product ? (product.packages.find((p) => p.popular) || product.packages[0]).id : '',
  );
  const [account, setAccount] = useState('');
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <p className="text-sm font-bold">المنتج غير موجود</p>
        <Link to="/store" className="btn-primary">العودة للمتجر</Link>
      </div>
    );
  }

  const pkg = product.packages.find((p) => p.id === pkgId) || product.packages[0];

  const entry = {
    gameSlug: product.slug,
    gameTitle: product.title,
    packageId: pkg.id,
    packageLabel: pkg.label,
    price: pkg.price,
    image: product.image,
    account: account.trim(),
    qty,
  };

  const addToCart = () => add(entry);
  const buyNow = () => {
    add(entry);
    closeCart();
    navigate('/checkout');
  };

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="container-x space-y-8 py-6">
      <nav className="flex items-center gap-1.5 text-[0.68rem] text-muted">
        <Link to="/" className="hover:text-ink">الرئيسية</Link>
        <Icon name="chevron-left" size={12} />
        <Link to="/store" className="hover:text-ink">المتجر</Link>
        <Icon name="chevron-left" size={12} />
        <span className="text-ink">{product.title}</span>
      </nav>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card relative overflow-hidden">
          <img src={product.image} alt={product.title} className="h-64 w-full object-cover sm:h-80 lg:h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-panel/90 via-transparent to-transparent" />
          <span className="badge absolute end-4 top-4 bg-brand-red/90 text-white">{product.badge}</span>
          <div className="absolute inset-x-5 bottom-4 flex items-center gap-3 text-[0.7rem] font-semibold text-muted">
            <span className="flex items-center gap-1"><Icon name="zap" size={14} className="text-brand-cyan" /> تسليم فوري</span>
            <span className="flex items-center gap-1"><Icon name="shield" size={14} className="text-brand-green" /> دفع آمن</span>
            <span className="flex items-center gap-1"><Icon name="headset" size={14} className="text-brand-violet" /> دعم 24/7</span>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <p className="eyebrow">{product.titleEn}</p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{product.title}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-[0.7rem] text-muted">
              <span className="flex items-center gap-1 text-brand-gold">
                <Icon name="star" size={14} filled /> {product.rating}
              </span>
              <span>{product.sales} عملية شراء</span>
              <span className="text-brand-cyan">متوفر الآن</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">{product.tagline}</p>
          </div>

          <div>
            <p className="label">اختر الباقة</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {product.packages.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPkgId(option.id)}
                  className={`relative rounded-xl border p-3 text-start transition ${
                    pkgId === option.id
                      ? 'border-brand bg-brand/15 shadow-glow'
                      : 'border-line/80 bg-panel2/50 hover:border-brand/40'
                  }`}
                >
                  {option.popular && (
                    <span className="absolute -top-2 end-2 rounded-full bg-brand px-1.5 py-0.5 text-[0.5rem] font-bold text-white">الأكثر طلباً</span>
                  )}
                  <span className="block text-xs font-bold">{option.label}</span>
                  <span className="mt-1 block text-[0.7rem] font-extrabold text-brand-cyan">
                    {format(option.price, currency)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="label">آي دي الحساب / البريد</span>
              <input
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                placeholder="أدخل آي دي اللاعب"
                className="input"
              />
            </label>
            <div>
              <span className="label">الكمية</span>
              <div className="flex h-[42px] items-center justify-between rounded-xl border border-line/80 bg-panel2/70 px-3">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-muted hover:text-ink">
                  <Icon name="minus" size={15} />
                </button>
                <span className="text-sm font-bold">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} className="text-muted hover:text-ink">
                  <Icon name="plus" size={15} />
                </button>
              </div>
            </div>
          </div>

          <div className="card-soft flex items-center justify-between p-3">
            <div>
              <p className="text-[0.62rem] text-muted">الإجمالي</p>
              <p className="font-display text-xl font-extrabold text-brand-cyan">
                {format(pkg.price * qty, currency)}
              </p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={addToCart} className="btn-ghost">
                <Icon name="cart" size={16} /> أضف للسلة
              </button>
              <button type="button" onClick={buyNow} className="btn-primary">
                شراء الآن
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="section-title"><Icon name="spark" size={18} className="text-brand-cyan" /> منتجات مشابهة</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
