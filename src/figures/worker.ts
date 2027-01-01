import { type FigureKind, type FigureMessage, createRunner } from "./runner";

type Start = { type: "start"; canvas: OffscreenCanvas; kind: FigureKind; still: boolean; lite: boolean };
let send: ReturnType<typeof createRunner> = null;

self.onmessage = (e: MessageEvent<Start | FigureMessage>) => {
  const m = e.data;
  if (m.type === "start") send = createRunner(m.canvas, m.kind, m.still, m.lite, event => self.postMessage(event));
  else send?.(m);
};
