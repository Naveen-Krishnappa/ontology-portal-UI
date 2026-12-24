export interface Concept {
  id: string;
  name: string;
  layer: string;
}

export const mockConcepts: Concept[] = [
  { id: "C-000145", name: "Case", layer: "Core" },
  { id: "C-000231", name: "Customer", layer: "Core" },
  { id: "C-000178", name: "Account", layer: "Core" },
  { id: "C-000190", name: "Product", layer: "Core" },
  { id: "C-000204", name: "Payment", layer: "Core" },
  { id: "C-000167", name: "Event", layer: "Core" },
];