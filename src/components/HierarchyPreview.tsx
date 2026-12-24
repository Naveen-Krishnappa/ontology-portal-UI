import { Bell, Check, MoveDown  } from "lucide-react";
import type { Concept } from "../data/mockConcepts";

interface Props {
  selectedConcept: Concept | null;
}

export default function HierarchyPreview({
  selectedConcept,
}: Props) {
  return (
    <div className="h-full rounded-xl border border-blue-200 bg-slate-50 p-5">
      <h2 className="mb-6 text-2xl font-bold text-slate-950">
        Hierarchy Preview
      </h2>

      {selectedConcept ? (
        <div className="flex flex-col items-center">

          {/* Parent Concept */}
          <div className="flex w-[82%] items-center gap-4 rounded-xl border border-blue-200 bg-blue-100 px-5 py-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
              <Bell size={25} strokeWidth={2.5} />
            </div>

            <div>
              <p className="text-lg font-bold text-slate-950">
                {selectedConcept.name} ({selectedConcept.id})
              </p>

              <p className="text-base text-slate-900">
                {selectedConcept.layer} Concept
              </p>
            </div>
          </div>

          {/* Connecting Arrow */}
          <div className="relative h-10 w-[82%]">
            <MoveDown 
              size={35}
              strokeWidth={2.5}
              className="absolute left-[15%] top-0 text-purple-800"
            />
          </div>

          {/* New Concept */}
          <div className="flex w-[92%] items-center gap-4 rounded-xl border border-purple-200 bg-purple-100 px-5 py-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-purple-700 text-white">
              <Bell size={25} strokeWidth={2.5} />
            </div>

            <div>
              <p className="text-lg font-bold text-slate-950">
                Fraud Investigation Case
              </p>

              <p className="text-base text-slate-900">
                New Concept (Domain)
              </p>
            </div>
          </div>

          {/* Information Panel */}
          <div className="mt-8 w-full rounded-xl bg-green-100 p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                <Check size={23} strokeWidth={3} />
              </div>

              <div>
                <p className="text-base font-medium">
                  Definitions will be based on the selected parent.
                </p>

                <p className="mt-3 text-base">
                  Rule: Start with “A {selectedConcept.name} that...”
                </p>
              </div>
            </div>
          </div>

        </div>
      ) : (
        <p className="text-slate-500">
          Select a parent concept to preview its hierarchy.
        </p>
      )}
    </div>
  );
}