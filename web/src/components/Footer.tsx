export default function Footer() {
  return (
    <footer className="border-t border-black/10 py-10 text-sm dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 text-zinc-600 dark:text-zinc-400">
        <p className="font-medium text-zinc-800 dark:text-zinc-200">Verdant Steps</p>
        <p>Original organic shoes. Ethically made. Planet-first.</p>
        <div className="mt-4 flex gap-6">
          <a href="#" className="hover:underline">Sustainability</a>
          <a href="#" className="hover:underline">Care Guide</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
        <p className="mt-6 text-xs">? {new Date().getFullYear()} Verdant Steps. All rights reserved.</p>
      </div>
    </footer>
  );
}
