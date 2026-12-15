import { useEffect, useRef, useState } from "react";
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
} from "pdfjs-dist/legacy/build/pdf.mjs";
import worker from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import { ChevronLeft, ChevronRight } from "lucide-react";
GlobalWorkerOptions.workerSrc = worker;
export default function PDFViewer({ url }: { url: string }) {
  const [doc, setDoc] = useState<PDFDocumentProxy>(),
    [page, setPage] = useState(1),
    [width, setWidth] = useState(0),
    [status, setStatus] = useState("Loading…");
  const area = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const task = getDocument(url);
    let alive = true;
    task.promise
      .then((d) => {
        if (alive) setDoc(d);
      })
      .catch((error) => {
        console.error(error);
        if (alive)
          setStatus("Preview unavailable. Use Download to open this PDF.");
      });
    const ro = new ResizeObserver(([e]) =>
      setWidth(Math.floor(e.contentRect.width)),
    );
    ro.observe(area.current!);
    return () => {
      alive = false;
      ro.disconnect();
      void task.destroy();
    };
  }, [url]);
  useEffect(() => {
    if (!doc || !width) return;
    let alive = true,
      cancel = () => {};
    const box = area.current!;
    box.replaceChildren();
    setStatus("Rendering…");
    doc
      .getPage(page)
      .then(async (p) => {
        if (!alive) return;
        const c = document.createElement("canvas"),
          v = p.getViewport({
            scale:
              (Math.min(width - 20, 1000) * 2) /
              p.getViewport({ scale: 1 }).width,
          });
        c.width = v.width;
        c.height = v.height;
        c.style.width = v.width / 2 + "px";
        c.className = "mx-auto shadow-lg";
        c.setAttribute("aria-label", "Page " + page);
        const t = p.render({ canvas: c, viewport: v });
        cancel = () => t.cancel();
        await t.promise;
        if (alive) {
          box.replaceChildren(c);
          box.scrollTop = 0;
          setStatus("");
        }
      })
      .catch((error) => {
        console.error(error);
        if (alive) setStatus("Unable to render page. Please download the PDF.");
      });
    return () => {
      alive = false;
      cancel();
    };
  }, [page, width, doc]);
  const count = doc?.numPages || 1;
  return (
    <>
      <div className="relative flex-1 min-h-0 bg-slate-200">
        {status && (
          <p role="status" className="absolute inset-5 text-center">
            {status}
          </p>
        )}
        <div ref={area} className="h-full overflow-auto py-3" />
      </div>
      <form
        className="flex items-center justify-center gap-3 py-2"
        onSubmit={(e) => {
          e.preventDefault();
          setPage(Number(new FormData(e.currentTarget).get("page")));
        }}
      >
        <button
          type="button"
          aria-label="Previous page"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          <ChevronLeft />
        </button>
        <input
          key={page}
          type="number"
          required
          name="page"
          aria-label="Page number"
          min={1}
          max={count}
          defaultValue={page}
          className="border rounded w-14 p-2"
        />{" "}
        / {count}
        <button>Go</button>
        <button
          type="button"
          aria-label="Next page"
          disabled={page === count}
          onClick={() => setPage(page + 1)}
        >
          <ChevronRight />
        </button>
      </form>
    </>
  );
}
