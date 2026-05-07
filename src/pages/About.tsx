export default function About() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 py-10">
      <section className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200/50 dark:border-slate-700/50 p-10 rounded-3xl shadow-xl">
        <h2 className="text-3xl font-bold mb-6 text-slate-800 dark:text-white">About Me</h2>
        <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
          <p>
            Halo! Saya <strong>Fauzan Raka</strong>, seorang Web Developer yang antusias dalam membangun 
            antarmuka pengguna yang modern, cepat, dan responsif.
          </p>
          <p>
            Saya memiliki pengalaman dalam mengembangkan aplikasi web menggunakan ekosistem <strong>React</strong> 
            (termasuk Vite dan TypeScript) untuk sisi frontend, serta <strong>Laravel</strong> untuk backend.
          </p>
          <p>
            Fokus utama saya adalah memberikan pengalaman pengguna yang mulus tanpa mengorbankan performa website.
            Saya percaya pada prinsip "keep it simple" dan menghindari over-engineering.
          </p>
        </div>
      </section>
    </div>
  );
}
