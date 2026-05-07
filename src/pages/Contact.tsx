export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <section className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200/50 dark:border-slate-700/50 p-10 rounded-3xl shadow-xl">
        <h2 className="text-2xl font-bold mb-6">Contact Me</h2>
        <p className="text-slate-500 mb-6">Hubungi saya untuk diskusi project, kolaborasi, atau sekadar menyapa.</p>
        
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input 
              type="text" 
              className="w-full p-3 border rounded-lg dark:bg-slate-900 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition" 
              placeholder="Your Name" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input 
              type="email" 
              className="w-full p-3 border rounded-lg dark:bg-slate-900 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition" 
              placeholder="your@email.com" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea 
              className="w-full p-3 border rounded-lg dark:bg-slate-900 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition" 
              rows={4} 
              placeholder="Your message..."
            ></textarea>
          </div>
          <button className="w-full bg-blue-600 text-white font-semibold px-4 py-3 rounded-lg hover:bg-blue-700 transition">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
