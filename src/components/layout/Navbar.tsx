import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="border-b border-slate-200 dark:border-slate-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">PortofolioKu</Link>
        <ul className="flex space-x-6">
          <li><Link to="/" className="hover:text-blue-500 transition">Home</Link></li>
          <li><Link to="/about" className="hover:text-blue-500 transition">About</Link></li>
          <li><Link to="/projects" className="hover:text-blue-500 transition">Projects</Link></li>
          <li><Link to="/contact" className="hover:text-blue-500 transition">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
