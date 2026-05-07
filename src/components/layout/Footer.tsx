import { FiGithub, FiInstagram, FiLinkedin, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h2 className="text-2xl font-black tracking-tighter dark:text-white">FAUZAN<span className="text-blue-600">.</span></h2>
          <p className="text-sm text-slate-500 mt-2">© 2026 Fauzan Raka. All rights reserved.</p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all">
            <FiGithub size={18} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all">
            <FiLinkedin size={18} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all">
            <FiInstagram size={18} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all">
            <FiTwitter size={18} />
          </a>
        </div>

        <div className="text-sm text-slate-500 font-medium">
          Designed with ❤️ using React & Tailwind
        </div>
      </div>
    </footer>
  );
};

export default Footer;
