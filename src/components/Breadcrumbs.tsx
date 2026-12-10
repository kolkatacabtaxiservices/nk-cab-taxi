import Link from 'next/link';
import { Home } from 'lucide-react';

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  /** Light variant for use over dark hero banners */
  light?: boolean;
}

export default function Breadcrumbs({ items, light = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-2.5 nk-mono text-[11px] uppercase tracking-wider">
      <ol
        className={`inline-flex flex-wrap items-center gap-1.5 ${
          light
            ? 'text-white/85 bg-black/25 border border-white/15 backdrop-blur-[4px] px-3 py-1 rounded-full'
            : 'text-[#14202b]/65'
        }`}
      >
        <li>
          <Link href="/" className={`flex items-center gap-1.5 transition-colors ${light ? 'hover:text-[#fcd34d]' : 'hover:text-[#881337]'}`}>
            <Home size={12} />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <span className={light ? 'text-white/45' : 'text-[#14202b]/35'}>/</span>
            {i === items.length - 1 ? (
              <span className={light ? 'text-[#fcd34d] font-semibold' : 'text-[#101c24] font-semibold'}>{item.name}</span>
            ) : (
              <Link href={item.href} className={`transition-colors ${light ? 'hover:text-[#fcd34d]' : 'hover:text-[#881337]'}`}>
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}