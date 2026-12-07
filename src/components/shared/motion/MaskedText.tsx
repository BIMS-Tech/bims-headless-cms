import type { CSSProperties } from 'react';

/**
 * Text whose words rise into place from behind a line. `play` runs it as soon
 * as the page paints (heroes); otherwise a surrounding <Reveal variant="mask">
 * runs it when it scrolls into view. Put it inside the heading element: screen
 * readers and search engines still get the plain sentence.
 */
export function MaskedText({
  text,
  className,
  play = false,
  delay = 0,
  wordClassName,
}: {
  text: string;
  className?: string;
  play?: boolean;
  /** Milliseconds */
  delay?: number;
  /** Styles single words, e.g. an accent colour on the last few. */
  wordClassName?: (word: string, index: number) => string | undefined;
}) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <span
      className={['masked-text', play && 'masked-text--play', className].filter(Boolean).join(' ')}
      style={{ '--mask-delay': `${delay}ms` } as CSSProperties}
    >
      {words.map((word, i) => (
        // The words of one sentence, in order: the index is a stable key.
        // eslint-disable-next-line react/no-array-index-key
        <span key={i}>
          <span className="masked-word">
            <span className={wordClassName?.(word, i)} style={{ '--i': i } as CSSProperties}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
