export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 p-6 mt-12">
      <div className="container mx-auto text-center text-slate-500">
        <p>&copy; {new Date().getFullYear()} PortofolioKu. All rights reserved.</p>
      </div>
    </footer>
  );
}
