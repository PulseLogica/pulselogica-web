import { BOOK_STRATEGY_SESSION_URL } from "@/lib/constants";

export default function MobileStickyCta() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-navbg border-t border-line">
      <a
        href={BOOK_STRATEGY_SESSION_URL}
        className="btn-primary block text-center font-semibold text-sm py-3.5 rounded-lg"
      >
        Take the Pulse Check
      </a>
    </div>
  );
}
