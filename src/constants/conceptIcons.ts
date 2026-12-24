import {
  Box,
  UserRound,
  FileText,
  Package,
  CreditCard,
  CalendarDays,
  CircleHelp,
  type LucideIcon,
} from "lucide-react";

export interface ConceptStyle {
  icon: LucideIcon;
  color: string;
}

export const CONCEPT_STYLES: Record<string, ConceptStyle> = {
  case: {
    icon: Box,
    color: "bg-blue-600",
  },
  customer: {
    icon: UserRound,
    color: "bg-green-600",
  },
  account: {
    icon: FileText,
    color: "bg-amber-600",
  },
  product: {
    icon: Package,
    color: "bg-orange-500",
  },
  payment: {
    icon: CreditCard,
    color: "bg-purple-700",
  },
  event: {
    icon: CalendarDays,
    color: "bg-red-600",
  },
};

export const DEFAULT_CONCEPT_STYLE: ConceptStyle = {
  icon: CircleHelp,
  color: "bg-slate-600",
};

export function getConceptStyle(name: string): ConceptStyle {
  return (
    CONCEPT_STYLES[name.trim().toLowerCase()] ??
    DEFAULT_CONCEPT_STYLE
  );
}