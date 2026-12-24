export interface OntologyItem {
  id: number;
  name: string;
  description: string | null;
}

export async function fetchOntologyItems(): Promise<OntologyItem[]> {
  const response = await fetch("/api/ontology-items");

  if (!response.ok) {
    throw new Error("Failed to fetch ontology items");
  }

  return response.json();
}