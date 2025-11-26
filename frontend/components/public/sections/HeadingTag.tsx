import React from "react";

type AnimatedHeadlineProps = {
  text?: string;
  as?: "h1" | "h2" | "h3" | "div";
  /** Délai avant de commencer (ms) */
  initialDelay?: number;
  /** Intervalle entre lettres (ms) */
  letterInterval?: number;
  /** Pause entre deux mots (ms) */
  wordGap?: number;
  /** Ajouter des classes pour styler le conteneur */
  className?: string;
  /** Déclencher à l'apparition dans la viewport */
  triggerOnVisible?: boolean;
};

export const AnimatedHeadline = (props: AnimatedHeadlineProps) => {
  const {
    text = "Repérez. Postulez. Collaborez.",
    as = "h1",
    initialDelay = 150,
    letterInterval = 40,
    wordGap = 250,
    className,
    triggerOnVisible = true,
  } = props;
  const HeadingTag = as as any;
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = React.useState(!triggerOnVisible);
  const timeoutsRef = React.useRef<number[]>([]);

  // Découpe : on garde les espaces comme tokens séparés
  const tokens = React.useMemo(() => text.split(/(\s+)/), [text]);

  // Map tokenIdx -> wordIdx (les espaces n'ont pas de wordIdx)
  const { wordTokens, tokenToWordIdx } = React.useMemo(() => {
    const tokenToWordIdx: (number | null)[] = [];
    const wordTokens: string[] = [];
    let w = -1;
    for (const tok of tokens) {
      if (/^\s+$/.test(tok)) {
        tokenToWordIdx.push(null);
      } else {
        w += 1;
        tokenToWordIdx.push(w);
        wordTokens.push(tok);
      }
    }
    return { wordTokens, tokenToWordIdx };
  }, [tokens]);

  // Lettres par mot (support Unicode: é, etc.)
  const lettersPerWord = React.useMemo(() => wordTokens.map((w) => Array.from(w)), [wordTokens]);

  // Matrice visible: [wordIdx][letterIdx] -> bool
  const [visible, setVisible] = React.useState<boolean[][]>(() =>
    lettersPerWord.map((letters) => letters.map(() => false)),
  );

  // Réinitialise si le texte change
  React.useEffect(() => {
    setVisible(lettersPerWord.map((letters) => letters.map(() => false)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  // IntersectionObserver pour lancer l'anim quand visible
  React.useEffect(() => {
    if (!triggerOnVisible) return;
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (e.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [triggerOnVisible]);

  // Planifie l'apparition lettre par lettre, mot par mot
  React.useEffect(() => {
    // cleanup timeouts
    timeoutsRef.current.forEach((id) => {
      window.clearTimeout(id);
    });
    timeoutsRef.current = [];

    if (!started) return;
    let base = initialDelay;

    lettersPerWord.forEach((letters, wi) => {
      letters.forEach((_ch, li) => {
        const t = base + li * letterInterval;
        const id = window.setTimeout(() => {
          setVisible((prev) => {
            // immutability fine ici vu la petite taille
            const next = prev.map((row) => row.slice());
            next[wi][li] = true;
            return next;
          });
        }, t) as unknown as number;
        timeoutsRef.current.push(id);
      });
      base += letters.length * letterInterval + wordGap;
    });

    return () => {
      timeoutsRef.current.forEach((id) => {
        window.clearTimeout(id);
      });
      timeoutsRef.current = [];
    };
  }, [started, lettersPerWord, initialDelay, letterInterval, wordGap]);

  // Styles inline : chaque lettre est un <div> opaque/transparent
  const letterStyle = (isOn: boolean): React.CSSProperties => ({
    display: "inline-block",
    opacity: isOn ? 1 : 0,
    transform: isOn ? "translateY(0)" : "translateY(0.3em)",
    transition: "opacity 420ms ease, transform 420ms cubic-bezier(.2,.7,0,1)",
    willChange: "opacity, transform",
  });

  const spaceStyle: React.CSSProperties = {
    display: "inline-block",
    width: "0.4em",
  };

  return (
    <HeadingTag
      className={className}
      aria-label={text}
      style={{ lineHeight: 1.15, fontWeight: 700 }}
    >
      <div
        ref={containerRef}
        // On masque le contenu fragmenté aux SR, on utilise aria-label pour la lecture
        aria-hidden="true"
        style={{ display: "inline" }}
      >
        {tokens.map((_tok, ti) => {
          const wi = tokenToWordIdx[ti];
          if (wi == null) {
            // espace
            return <div key={`space-${ti}`} style={spaceStyle} />;
          }
          const letters = lettersPerWord[wi];
          return (
            <div
              key={`w-${ti}`}
              style={{
                display: "inline-flex",
                alignItems: "baseline",
              }}
            >
              {letters.map((ch, li) => (
                <div key={`w-${ti}-l-${li}`} style={letterStyle(visible[wi][li])}>
                  {ch}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </HeadingTag>
  );
};
