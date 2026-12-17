import type { ReactNode } from "react";

export default function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-sm text-sec leading-relaxed">
          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-track shrink-0"></span>
          {item}
        </li>
      ))}
    </ul>
  );
}
