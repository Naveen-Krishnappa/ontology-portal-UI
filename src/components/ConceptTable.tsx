import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import type { Concept } from "../data/mockConcepts";

import { getConceptStyle } from "../constants/conceptIcons";

interface ConceptTableProps {
  selectedConcept: Concept | null;
  onSelect: (concept: Concept) => void;
}


export default function ConceptTable({
  selectedConcept,
  onSelect,
}: ConceptTableProps) {
  const [search, setSearch] = useState("");
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch concepts from FastAPI
 useEffect(() => {
  const controller = new AbortController();

  async function loadConcepts() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://127.0.0.1:8000/api/parent-concepts",
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error(`API failed: ${response.status}`);
      }

      const data = await response.json();

      if (!controller.signal.aborted) {
        setConcepts(data);
      }
    } catch (error) {
      // Ignore intentionally cancelled requests
      if (controller.signal.aborted) {
        return;
      }

      console.error("Failed to load concepts:", error);
      setError("Unable to load ontology concepts.");
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  loadConcepts();

  return () => {
    controller.abort();
  };
}, []);

  // Filter concepts locally
  const filteredConcepts = concepts.filter((concept) =>
    `${concept.name} ${concept.id} ${concept.layer}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return (
    <div className="w-full">

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search
          size={25}
          strokeWidth={2.5}
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-900"
        />

        <input
          type="search"
          placeholder="Search concepts..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full rounded-xl border border-blue-200 py-3 pl-14 pr-5 text-lg outline-none focus:border-blue-600"
        />
      </div>

      {/* Concept Table */}
      <div className="overflow-hidden rounded-xl border border-blue-200">

        <table className="w-full border-collapse text-left">

          {/* Table Header */}
          <thead className="bg-blue-50">
            <tr>
              <th className="px-5 py-4 font-bold">
                Concept
              </th>

              <th className="px-4 py-4 font-bold">
                ID
              </th>

              <th className="px-4 py-4 font-bold">
                layer
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {filteredConcepts.map((concept) => {
              const selected =
                selectedConcept?.id === concept.id;

              const {
                icon: Icon,
                color,
              } = getConceptStyle(concept.name);

              return (
                <tr
                  key={concept.id}
                  onClick={() => onSelect(concept)}
                  aria-selected={selected}
                  className={`
                    cursor-pointer
                    border-t border-blue-100
                    transition-colors
                    ${
                      selected
                        ? "bg-blue-200"
                        : "bg-white hover:bg-blue-50"
                    }
                  `}
                >
                  {/* Concept Name and Icon */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">

                      <span
                        className={`
                          flex h-9 w-9 shrink-0
                          items-center justify-center
                          rounded-lg text-white
                          ${color}
                        `}
                      >
                        <Icon
                          size={22}
                          strokeWidth={2.2}
                        />
                      </span>

                      <span className="font-semibold text-slate-950">
                        {concept.name}
                      </span>

                    </div>
                  </td>

                  {/* Concept ID */}
                  <td className="px-4 py-4 text-slate-900">
                    {concept.id}
                  </td>

                  {/* layer */}
                  <td className="px-4 py-4 text-slate-900">
                    {concept.layer || "-"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Loading */}
        {loading && (
          <div className="p-6 text-center text-slate-500">
            Loading concepts...
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="p-6 text-center text-red-600">
            {error}
          </div>
        )}

        {/* No Search Results */}
        {!loading && !error && filteredConcepts.length === 0 && (
          <div className="p-6 text-center text-slate-500">
            No concepts found.
          </div>
        )}

      </div>
    </div>
  );
}