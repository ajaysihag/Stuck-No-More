import type { LucideIcon } from "lucide-react";

interface SidebarItem {
  title: string;
  description: string;
}

interface SidebarFooterItem {
  icon: LucideIcon;
  text: string;
}

interface SidebarCardProps {
  title: string;
  items: SidebarItem[];
  footerItems: SidebarFooterItem[];
}

export function SidebarCard({ title, items, footerItems }: SidebarCardProps) {
  return (
    <div className="p-6 rounded-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm border border-zinc-200/80 dark:border-zinc-700/80 shadow-sm">
      <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-5">
        {title}
      </h3>
      <ul className="space-y-5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3">
            <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center text-sm font-bold">
              {i + 1}
            </span>
            <div>
              <p className="font-medium text-zinc-800 dark:text-zinc-200">{item.title}</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 pt-6 border-t border-zinc-200/80 dark:border-zinc-700/80 space-y-4">
        {footerItems.map((footer, i) => (
          <div key={i} className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            <footer.icon className="w-4 h-4 text-teal-500" />
            <span>{footer.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
