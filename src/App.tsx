import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Background } from "./components/Background";
import { Research } from "./components/Research";
import { Credentials } from "./components/Credentials";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { PreviewDialog } from "./components/PreviewDialog";
import { Download } from "lucide-react";
import { type PortfolioDocument } from "./data/portfolio";
import { lazy, Suspense, useState } from "react";
const PDFViewer = lazy(() => import("./components/PDFViewer"));
export function App() {
  const [selected, setDocument] = useState<PortfolioDocument | null>(null);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Background />
        <Research onPreview={setDocument} />
        <Credentials onPreview={setDocument} />
        <Gallery />
        <Contact />
      </main>
      {selected && (
        <PreviewDialog
          title={selected.title}
          onClose={() => setDocument(null)}
          actions={
            <a
              aria-label="Download PDF"
              download={selected.title + ".pdf"}
              href={selected.url}
            >
              <Download />
            </a>
          }
        >
          <Suspense fallback="Loading…">
            <PDFViewer key={selected.url} url={selected.url} />
          </Suspense>
        </PreviewDialog>
      )}
    </>
  );
}
