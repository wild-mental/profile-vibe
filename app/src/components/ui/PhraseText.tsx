type PhraseTextProps = { children: string };

/** A parenthetical preceded by a space, allowing one nested pair. */
const PARENTHETICAL = /(?<= )(\((?:[^()]|\([^()]*\))*\))/;

/**
 * Keeps each "(…)" note together: when it does not fit on the current line it
 * moves to the next one as a whole instead of breaking right after "(".
 */
export function PhraseText({ children }: PhraseTextProps) {
  return children.split(PARENTHETICAL).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="inline-block">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
