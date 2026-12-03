import { Link } from 'react-router-dom';
import { homeCategories } from '../../lib/catalog';
import Icon from '../ui/Icon';

export default function CategoriesGrid() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="section-title">
          <Icon name="grid" size={19} className="text-brand-cyan" /> الفئات الرئيسية
        </h2>
        <Link to="/store" className="text-xs font-bold text-brand-cyan hover:text-ink">
          عرض الكل
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {homeCategories.map((category) => (
          <Link
            key={category.id}
            to={category.to}
            className="group flex flex-col items-center gap-3 rounded-2xl border border-line/70 bg-panel/70 px-3 py-5 transition hover:border-brand/50 hover:bg-panel2/70"
          >
            <span
              className="grid h-12 w-12 place-items-center rounded-2xl transition group-hover:scale-105"
              style={{ backgroundColor: `${category.color}22`, color: category.color }}
            >
              <Icon name={category.icon} size={24} />
            </span>
            <span className="text-xs font-bold">{category.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
