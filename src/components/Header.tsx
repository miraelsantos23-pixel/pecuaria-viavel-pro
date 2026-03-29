'use client';

export default function Header({ title = 'PecuáriaViável PRO' }: { title?: string }) {
  return (
    <header className="bg-[#f8f9fa] flex items-center justify-between px-6 py-4 w-full top-0 z-50 sticky">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center overflow-hidden">
          <span className="material-symbols-outlined text-primary">agriculture</span>
        </div>
        <h1 className="font-['Manrope'] font-extrabold text-primary tracking-tight text-lg">{title}</h1>
      </div>
      <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#e1e3e4] transition-colors active:scale-95 duration-200">
        <span className="material-symbols-outlined text-primary">notifications</span>
      </button>
    </header>
  );
}
