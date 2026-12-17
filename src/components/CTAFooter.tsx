import { BOOK_STRATEGY_SESSION_URL } from "@/lib/constants";
import Footer from "@/components/Footer";

export default function CTAFooter() {
  return (
    <>
      <section id="book" className="py-28 px-6 bg-alt">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-tight">
            The call is free. So is the clarity it gives you.
            <br />
            <span className="emph">No pitch. No script. Just where to start.</span>
          </h2>

          <div className="mt-14 flex flex-col items-center gap-4">
            <a
              href={BOOK_STRATEGY_SESSION_URL}
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 text-[17px] font-semibold px-7 py-4 rounded-xl"
            >
              Take the 2-minute Pulse Check
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
