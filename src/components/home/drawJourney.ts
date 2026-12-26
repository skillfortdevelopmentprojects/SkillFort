/** Where each person ends up: x is a share of the stage width, scale a share of the walking size. */
interface Spot { x: number; scale: number }
interface Layout { enter: number; gate: number; size: (width: number, height: number) => number; spots: Spot[] }

// The first three people form the back row, the last two stand in front.
const WIDE: Layout = {
  enter: -0.14,
  gate: 0.455,
  size: (width, height) => Math.min(height * 0.435, width * 0.32),
  spots: [
    { x: 0.915, scale: 1.08 },
    { x: 0.765, scale: 1.1 },
    { x: 0.625, scale: 1.08 },
    { x: 0.7, scale: 0.98 },
    { x: 0.565, scale: 0.98 },
  ],
};
const NARROW: Layout = {
  enter: -0.3,
  gate: 0.31,
  size: (width, height) => Math.min(height * 0.44, width * 0.74),
  spots: [
    { x: 0.85, scale: 0.8 },
    { x: 0.68, scale: 0.82 },
    { x: 0.49, scale: 0.8 },
    { x: 0.77, scale: 0.7 },
    { x: 0.55, scale: 0.7 },
  ],
};

const WALK = 0.34; // share of the scroll each person walks for
const GAP = 0.165; // share of the scroll between one person and the next
const HEAD_START = 0.085; // the first person is already on the way when the page opens

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

interface Measured { key: string; layout: Layout; width: number; size: number; grow: number; gate: number; people: HTMLElement[]; progress: HTMLElement[]; light: HTMLElement | null }
const cache = new WeakMap<HTMLElement, Measured>();

/** Reads the layout once per stage size, so that scrolling never forces a new layout. */
function measure(stage: HTMLElement): Measured {
  const key = `${innerWidth}x${innerHeight}`;
  const known = cache.get(stage);
  if (known?.key === key) return known;

  const { clientWidth: width, clientHeight: height } = stage;
  const layout = width < 900 ? NARROW : WIDE;
  // People walk in below the buttons, so they are only as tall as the space there. On wide
  // screens they then grow to full size as they step out from under the text.
  const copy = stage.querySelector<HTMLElement>('.journey__copy')?.offsetHeight ?? 0;
  const wall = stage.querySelector<HTMLElement>('.journey__wall')?.offsetHeight ?? 0;
  const team = layout.size(width, height);
  const room = height - copy - wall;
  // The gate is a little taller than a person. On small laptops and very wide screens it stands
  // under the buttons, so its near post, which perspective enlarges, has to fit there too.
  const gateHeight = (width >= 900 && width < 1240) || width > 1700 ? 1.3 : 1.07;
  const size = Math.min(team, Math.max(room / gateHeight - 6, height * 0.24));
  const grow = layout === WIDE ? Math.min(1.5, team / size) : 1;
  const gate = layout.gate * width;
  stage.style.setProperty('--size', `${size.toFixed(1)}px`);
  stage.style.setProperty('--team', `${(size * grow).toFixed(1)}px`);
  stage.style.setProperty('--room', `${room.toFixed(1)}px`);
  stage.style.setProperty('--gate', `${gate.toFixed(1)}px`);
  const measured = {
    key, layout, width, size, grow, gate,
    people: [...stage.querySelectorAll<HTMLElement>('.person')],
    progress: [...stage.querySelectorAll<HTMLElement>('.tower, .story__skyline, .journey__progress')],
    light: stage.querySelector<HTMLElement>('.gate__light'),
  };
  cache.set(stage, measured);
  return measured;
}

/** Writes a style or data value only when it differs from the last one written. */
function setVar(element: HTMLElement, name: string, value: string) {
  if (element.style.getPropertyValue(name) !== value) element.style.setProperty(name, value);
}
function setData(element: HTMLElement, name: string, value: string) {
  if (element.dataset[name] !== value) element.dataset[name] = value;
}

/** Places everyone for a scroll position and reports how many people have set off and arrived. */
export function drawJourney(stage: HTMLElement, progress: number) {
  const { layout, width, size, grow, gate, people, progress: progressParts, light } = measure(stage);
  for (const part of progressParts) setVar(part, '--p', progress.toFixed(4));

  let started = 0;
  let passed = 0;
  let glow = 0;
  people.forEach((person, index) => {
    const spot = layout.spots[index];
    const walked = clamp((progress - index * GAP + HEAD_START) / WALK);
    // A steady pace, slowing down over the last steps.
    const eased = walked < 0.7 ? walked * 1.12 : 1 - (1 - walked) ** 2 * 2.4;
    const x = mix(layout.enter, spot.x, clamp(eased)) * width;
    const scale = mix(1, spot.scale * grow, clamp((x - gate) / (spot.x * width - gate)));
    const pace = Math.min(1, (1 - walked) * 6);
    const stride = x / (size * 0.17);
    const bob = -Math.abs(Math.sin(stride)) * size * 0.02 * pace;
    const sway = Math.sin(stride) * 1.1 * pace;
    const throughGate = Math.max(0, 1 - Math.abs(x - gate) / (size * 0.45));
    // Everything right of the gate is already the professional.
    const left = x - (size * scale) / 2;
    const atLine = clamp((gate - left) / (size * scale)) * clamp((1 - walked) * 8);
    // An outstretched arm must not appear beyond the gate before its owner reaches it.
    const notYet = clamp((gate - x) / (size * 0.28));
    const cut = Math.max(atLine, notYet) * 100;
    const isThrough = x >= gate;

    setVar(person, 'transform', `translate3d(${(x - size / 2).toFixed(1)}px, ${bob.toFixed(1)}px, 0px) scale(${scale.toFixed(4)}) perspective(900px) rotateY(${(throughGate * -16).toFixed(2)}deg) rotateZ(${sway.toFixed(2)}deg)`);
    setVar(person, '--cut', `${cut.toFixed(1)}%`);
    setVar(person, 'visibility', walked > 0 ? 'visible' : 'hidden');
    setData(person, 'state', isThrough ? 'after' : 'before');
    setData(person, 'arrived', String(walked > 0.96));

    if (walked > 0.12) started = index + 1;
    if (isThrough) passed = index + 1;
    glow = Math.max(glow, throughGate);
  });
  if (light) setVar(light, 'opacity', (0.35 + glow * 0.65).toFixed(2));
  return { started, passed };
}
