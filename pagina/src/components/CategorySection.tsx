import { LucideIcon } from "lucide-react";

interface CategorySectionProps {
  icon: string;
  title: string;
  items: string[];
}

export function CategorySection({ icon, title, items }: CategorySectionProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-start gap-3 mb-4">
        <span className="text-2xl">{icon}</span>
        <h3 className="text-slate-900 flex-1">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="text-slate-600 text-sm flex items-start">
            <span className="text-blue-600 mr-2">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
