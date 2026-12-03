import { Link } from 'react-router-dom';
import { useCart } from '../lib/cart';
import { format } from '../lib/currency';

export default function CartDrawer() {
  const { items, isOpen, closeCart, setQty, remove, total, currency, count } = useCart();
  const empty = items.length === 0;

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? '' : 'pointer-events-none'}`} aria-hidden={!isOpen}>
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-basalt/45 backdrop-blur-[2px] transition-opacity duration-500 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        className={`glass absolute inset-y-0 left-0 flex w-full max-w-[460px] flex-col border-e border-basalt/10 shadow-soft transition-transform duration-500 ease-silk ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="سلة المشتريات"
      >
        <div className="flex items-center justify-between border-b border-basalt/10 px-6 py-5">
          <div>
            <p className="eyebrow">اختياراتك</p>
            <h2 className="mt-1 font-display text-xl font-semibold">السلة ({count})</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center border border-basalt/15 transition-colors hover:border-gold"
            aria-label="إغلاق السلة"
          >
            ×
          </button>
        </div>

        {empty ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sand text-3xl text-clay">
              ✦
            </div>
            <p className="font-display text-lg">سلتك فارغة بعد</p>
            <p className="text-sm text-basalt/60">
              اختر لعبتك، حدّد الباقة، وسنوصلها إليك خلال دقائق.
            </p>
            <Link to="/store" onClick={closeCart} className="btn-gold mt-2">
              تصفح المتجر
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="divide-y divide-basalt/10">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-5">
                    <img
                      src={item.image}
                      alt={item.gameTitle}
                      className="h-24 w-20 shrink-0 object-cover shadow-plinth"
                    />
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-display text-sm font-semibold">{item.gameTitle}</p>
                          <p className="mt-0.5 text-xs text-basalt/60">{item.packageLabel}</p>
                          {item.account && (
                            <p className="mt-1 text-[0.7rem] text-basalt/45">
                              الحساب: {item.account}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(item.id)}
                          className="text-xs text-basalt/40 transition-colors hover:text-basalt"
                          aria-label="حذف العنصر"
                        >
                          حذف
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center border border-basalt/15">
                          <button
                            type="button"
                            onClick={() => setQty(item.id, item.qty - 1)}
                            className="h-8 w-8 text-basalt/70 transition-colors hover:text-gold"
                            aria-label="تقليل الكمية"
                          >
                            −
                          </button>
                          <span key={item.qty} className="animate-digit w-7 text-center text-sm">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(item.id, item.qty + 1)}
                            className="h-8 w-8 text-basalt/70 transition-colors hover:text-gold"
                            aria-label="زيادة الكمية"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-sm font-semibold">
                          {format(item.price * item.qty, currency)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-basalt/10 bg-alabaster/70 px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-basalt/60">الإجمالي</span>
                <span className="font-display text-xl font-semibold">{format(total, currency)}</span>
              </div>
              <p className="mt-1 text-[0.7rem] text-basalt/45">التوصيل الرقمي مجاني — فوري.</p>
              <Link to="/checkout" onClick={closeCart} className="btn-dark mt-4 w-full">
                إتمام الشراء
              </Link>
              <button
                type="button"
                onClick={closeCart}
                className="mt-2 w-full py-2 text-xs text-basalt/50 transition-colors hover:text-basalt"
              >
                متابعة التسوق
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
