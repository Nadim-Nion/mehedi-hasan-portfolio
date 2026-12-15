import { publications, type PortfolioDocument } from "../data/portfolio";
import { FileText } from "lucide-react";
export function Research({
  onPreview,
}: {
  onPreview: (item: PortfolioDocument) => void;
}) {
  return (
    <section id="Research" className="wrap">
      <small>Research</small>
      <h2>Publications &amp; thesis</h2>
      {publications.map((item) => (
        <article
          key={item.url}
          className="grid md:grid-cols-[1fr_3fr_auto] items-center gap-5"
        >
          <div>
            <b>{item.label}</b>
            <p className="text-sm">{item.detail}</p>
          </div>
          <div>
            <h3>{item.title}</h3>
            {item.journal && <p className="mt-2">{item.journal}</p>}
          </div>
          <button className="btn" onClick={() => onPreview(item)}>
            <FileText size={16} />
            View PDF
          </button>
        </article>
      ))}
    </section>
  );
}
