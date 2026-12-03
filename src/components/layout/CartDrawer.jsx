import { Link } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { format } from '../../lib/currency';
import Icon from '../ui/Icon';

export default function CartDrawer() {
  const { cartOpen, closeCart, items, setQty, remove, subtotal, currency, count } = useApp();

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" aria-label="إغلاق السلة" onClick={closeCart} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <aside className="absolute inset-y-0 start-0 flex w-full max-w-md flex-col border-e border-line/70 bg-panel shadow-panel animate-slide-in">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <h2 className="text-base font-extrabold">سلة الشراء</h2>
            <p className="text-[0.68rem] text-muted">{count} منتج في السلة</p>
          </div>
          <button type="button" onClick={closeCart} className="icon-btn h-9 w-9" aria-label="إغلاق">
            <Icon name="close" size={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-panel2 text-muted">
              <Icon name="cart" size={30} />
            </span>
            <p className="text-sm font-bold">سلتك فارغة</p>
            <p className="text-xs text-muted">تصفح المتجر واختر الباقة التي تناسبك.</p>
            <Link to="/store" onClick={closeCart} className="btn-primary mt-2">
              تصفح المتجر
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 rounded-2xl border border-line/70 bg-panel2/50 p-3">
                  <img src={item.image} alt="" className="h-16 w-14 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{item.gameTitle}</p>
                    <p className="text-[0.68rem] text-muted">{item.packageLabel}</p>
                    {item.account && <p className="text-[0.62rem] text-muted/80">ID: {item.account}</p>}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-lg border border-line/80">
                        <button type="button" onClick={() => setQty(item.id, item.qty - 1)} className="grid h-7 w-7 place-items-center text-muted hover:text-ink">
                          <Icon name="minus" size={13} />
                        </button>
                        <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                        <button type="button" onClick={() => setQty(item.id, item.qty + 1)} className="grid h-7 w-7 place-items-center text-muted hover:text-ink">
                          <Icon name="plus" size={13} />
                        </button>
                      </div>
                      <span className="text-xs font-extrabold text-brand-cyan">{format(item.price * item.qty, currency)}</span>
                    </div>
                  </div>
                  <button type="button" onClick={() => remove(item.id)} className="self-start text-muted transition hover:text-brand-red" aria-label="إزالة">
                    <Icon name="close" size={15} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">الإجمالي</span>
                <span className="font-display text-lg font-extrabold">{format(subtotal, currency)}</span>
              </div>
              <Link to="/checkout" onClick={closeCart} className="btn-primary mt-3 w-full">
                إتمام الشراء
              </Link>
              <button type="button" onClick={closeCart} className="mt-2 w-full text-center text-xs font-semibold text-muted hover:text-ink">
                متابعة التسوق
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
