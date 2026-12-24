import { useState } from "react";

import Sidebar from "../components/Sidebar";
import StepProgress from "../components/StepProgress";
import ConceptTable from "../components/ConceptTable";
import HierarchyPreview from "../components/HierarchyPreview";

import {
  mockConcepts,
  type Concept,
} from "../data/mockConcepts";

export default function CreateConceptPage() {
  const [selectedConcept, setSelectedConcept] =
    useState<Concept | null>(mockConcepts[0]);

  return (
    <div className="min-h-screen bg-white p-2">
      <div className="mx-auto max-w-8xl overflow-hidden rounded-3xl border border-blue-300">

        

        <div className="flex min-h-[800px]">
          <Sidebar activePage="Create Concept" />

          <main className="min-w-0 flex-1 p-8">
            <StepProgress />

            <h2 className="mb-5 text-2xl font-bold">
              Select the parent concept
            </h2>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <ConceptTable
                selectedConcept={selectedConcept}
                onSelect={setSelectedConcept}
              />

              <HierarchyPreview
                selectedConcept={selectedConcept}
              />
            </div>

            <div className="mt-10 flex justify-end gap-5">
              <button
                type="button"
                className="rounded-xl border border-blue-300 px-10 py-3 text-lg font-semibold"
              >
                Cancel
              </button>

              <button
                type="button"
                className="rounded-xl bg-blue-600 px-12 py-3 text-lg font-semibold text-white"
              >
                Next →
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}