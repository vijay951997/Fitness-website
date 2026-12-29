import Link from "next/link";
import { cx } from "../ui";

/** Shown under the calculators wherever they appear. */
export function CalculatorDisclaimer({ className }: { className?: string }) {
  return (
    <p
      className={cx(
        "max-w-3xl text-xs leading-relaxed text-bone-500",
        className,
      )}
    >
      These calculations provide estimates for general informational purposes
      and are not medical advice. Individual requirements vary with body
      composition, metabolism, medication and health conditions. Speak to a
      doctor or dietitian before making significant changes, and{" "}
      <Link
        href="/#contact"
        className="text-bone-300 underline decoration-lime-400/50 underline-offset-4 transition-colors hover:text-lime-400"
      >
        book a consultation
      </Link>{" "}
      for a plan built around you.
    </p>
  );
}
