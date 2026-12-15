import { credentials, type PortfolioDocument } from "../data/portfolio";
import { Expand } from "lucide-react";
export function Credentials({
  onPreview,
}: {
  onPreview: (item: PortfolioDocument) => void;
}) {
  return (
    <section id="Credentials" className="bg-[#edf4ef]">
      <div className="wrap">
        <small>Credentials</small>
        <h2>Training &amp; leadership</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {credentials.map((item) => (
            <button
              key={item.url}
              className="group text-left rounded-xl bg-white p-4 flex flex-col gap-3 hover:shadow-lg"
              onClick={() => onPreview(item)}
            >
              <img
                loading="lazy"
                className="w-full aspect-[4/3] object-contain bg-stone-100 p-2 rounded"
                src={item.thumbnail}
                alt=""
              />
              <strong>{item.title}</strong>
              <p className="text-sm">{item.detail}</p>
              <b className="mt-auto flex gap-2 items-center">
                Preview certificate <Expand size={15} />
              </b>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
