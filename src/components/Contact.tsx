import { ArrowUpRight } from "lucide-react";
import { email } from "../data/portfolio";
export function Contact() {
  return (
    <section id="Contact" className="bg-[#073635] text-white">
      <div className="wrap">
        <small className="label">Contact</small>
        <h2>Get in touch</h2>
        <p className="text-white/80!">
          For research collaborations or professional enquiries, email me.
        </p>
        <a
          className="inline-flex items-center gap-2 mt-6 text-base sm:text-2xl underline underline-offset-8"
          href={"mailto:" + email}
        >
          {email}
          <ArrowUpRight />
        </a>
        <footer className="flex justify-between border-t border-white/20 mt-14 pt-6 text-sm">
          © {new Date().getFullYear()} Mehedi Hasan
          <a href="#Home">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
