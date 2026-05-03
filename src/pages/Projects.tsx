export default function Projects() {
  return (
    <div className="space-y-8">
      <section className="border border-slate-200 dark:border-slate-800 p-10 rounded-xl">
        <h2 className="text-2xl font-bold mb-6">[List Project]</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="h-48 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 transition hover:shadow-lg">
              <span className="text-slate-500 font-medium">Project {item}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
