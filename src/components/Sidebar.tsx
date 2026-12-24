import {
  House,
  Search,
  Compass,
  CirclePlus,
  FileText,
  ClipboardCheck,
  Layers,
  Database,
  CircleHelp,
} from "lucide-react";

interface SidebarProps {
  activePage?: string;
}

const menuItems = [
  { label: "Home", icon: House },
  { label: "Search", icon: Search },
  { label: "Ontology Explorer", icon: Compass },
  { label: "Create Concept", icon: CirclePlus },
  { label: "My Requests", icon: FileText },
  { label: "Approvals", icon: ClipboardCheck },
  { label: "Releases", icon: Layers },
  { label: "Data Catalog", icon: Database },
  { label: "Documentation", icon: FileText },
  { label: "Help & Support", icon: CircleHelp },
];

export default function Sidebar({
  activePage = "Create Concept",
}: SidebarProps) {
  return (
    <aside className="w-60 shrink-0 rounded-tl-3xl bg-[#002344] px-4 py-8 text-white">

      <h2 className="mb-8 px-2 text-3xl font-bold">
        Interstellar
      </h2>

      <nav className="space-y-2">
        {menuItems.map(({ label, icon: Icon }) => {
          const isActive = activePage === label;

          return (
            <div
              key={label}
              aria-current={isActive ? "page" : undefined}
              className={`
                flex items-center gap-4
                rounded-lg px-3 py-3
                text-base transition-colors
                ${
                  isActive
                    ? "bg-blue-600 font-semibold text-white shadow-sm"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                }
              `}
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 2}
                className="shrink-0"
              />

              <span>{label}</span>
            </div>
          );
        })}
      </nav>

    </aside>
  );
}