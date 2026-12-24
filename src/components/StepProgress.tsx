const steps = [
  "Select Parent",
  "Definition",
  "Taxonomy",
  "Synonyms",
  "Axioms",
  "Relationships",
  "Properties",
  "Data Mapping",
  "Review",
];

export default function StepProgress() {
  return (
    <div className="relative flex w-full justify-between py-8">

      {/* Horizontal connecting line */}
      <div className="absolute left-[5.5%] right-[5.5%] top-[54px] h-px bg-slate-400" />

      {steps.map((step, index) => (
        <div
          key={step}
          className="relative z-10 flex min-w-0 flex-1 flex-col items-center text-center"
        >
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-full border text-xl font-semibold ${
              index === 0
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-400 bg-white text-slate-900"
            }`}
          >
            {index + 1}
          </div>

          <span
            className={`mt-2 text-sm leading-tight ${
              index === 0
                ? "font-bold text-blue-600"
                : "text-slate-900"
            }`}
          >
            {step}
          </span>
        </div>
      ))}
    </div>
  );
}