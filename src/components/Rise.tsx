"use client";

import type { ReactNode } from "react";
import AnimatedContent from "./reactbits/AnimatedContent";
import SplitText from "./reactbits/SplitText";

/** Rises 34px into place once, each item 90ms after the last. */
export function Rise({ i = 0, className, children }: { i?: number; className?: string; children: ReactNode }) {
  return (
    <AnimatedContent distance={34} duration={0.9} ease="power3.out" threshold={0.08} delay={i * 0.09} className={className}>
      {children}
    </AnimatedContent>
  );
}

/** Section heading: words rise in once. */
export function Heading({ text, className }: { text: string; className?: string }) {
  return (
    <SplitText tag="h2" text={text} splitType="words" effect="wave" ease="power3.out" duration={0.9} delay={70} threshold={0.08} rootMargin="0px" textAlign="left" className={`whitespace-pre-line! font-light text-white ${className}`} />
  );
}
