import { cx } from "./ui";

/** Medical disclaimer. `**text**` in the source string is shown in bold. */
export function Disclaimer({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <p
      className={cx(
        "border-l-2 border-bone-50/20 pl-3 text-xs leading-relaxed text-bone-400",
        className,
      )}
    >
      {text.split(/\*\*(.+?)\*\*/).map((part, idx) =>
        idx % 2 === 1 ? (
          <strong key={idx} className="text-bone-200">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </p>
  );
}
