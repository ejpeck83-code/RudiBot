
import Hero from "@/components/Hero";
import ChatInterface from "@/components/ChatInterface";
import About from "@/components/About";

export default function Home() {
  return (
    <main className="min-h-screen bg-[image:var(--gradient-dark)] text-foreground overflow-x-hidden selection:bg-blue-500/30">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      </div>

      <div className="relative z-10 font-sans">
        <Hero />
        <ChatInterface />
        <About />

        <footer className="py-10 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} ASOM Advising. Built with NotebookLM & Next.js.</p>
        </footer>
      </div>
    </main>
  );
}
