/** Body widths as a share of the photo height, before and after, in JOURNEY_PROFILES order. Used to stand people side by side. */
const WIDTHS = [
  [0.71, 0.71],
  [0.63, 0.65],
  [0.68, 0.64],
  [0.69, 0.54],
  [0.97, 0.8],
];
const STUDENT = 0.84;

/** Must match the media query in journey.css that puts the headline on both sides of the building. */
const WIDE = '(min-width: 1000px) and (min-aspect-ratio: 11/10)';

// Shares of the scroll. Everyone goes in, is out of sight for a moment, and comes out changed.
const GAP = 0.155;
const IN = 0.075;
const INSIDE = 0.02;
const OUT = 0.078;
const FINALE = 0.82; // the SkillFort student joins the team last
const DOOR_SCALE = 0.6; // how small someone looks when they reach the door

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const smooth = (value: number) => value * value * (3 - 2 * value);

/** A place to stand: the centre of the body in pixels, its scale, and how high above the street it is. */
interface Spot { x: number; scale: number; lift: number }
interface Measured {
  key: string;
  size: number;
  middle: number;
  start: Spot[];
  end: Spot[];
  student: Spot;
  /** With two rows only two people fit beside the door, so the others arrive as places come free. */
  queued: boolean;
  people: HTMLElement[];
  studentElement: HTMLElement | null;
  moving: HTMLElement[];
  door: HTMLElement | null;
  burst: HTMLElement | null;
}
const cache = new WeakMap<HTMLElement, Measured>();

/** Centres a row of bodies on `middle` and shares the spare width between them. */
function row(widths: number[], middle: number, width: number) {
  const total = widths.reduce((sum, next) => sum + next, 0);
  const gap = Math.max(0, Math.min(width * 0.03, (width - total) / (widths.length + 1)));
  let left = middle - (total + gap * (widths.length - 1)) / 2;
  return widths.map((next) => {
    const centre = left + next / 2;
    left += next + gap;
    return centre;
  });
}

/** Reads the layout once per stage size, so that scrolling never forces a new layout. */
function measure(stage: HTMLElement): Measured {
  const { clientWidth: width, clientHeight: height } = stage;
  const copy = stage.querySelector<HTMLElement>('.journey__copy')?.offsetHeight ?? 0;
  const wall = stage.querySelector<HTMLElement>('.journey__wall')?.offsetHeight ?? 0;
  const room = height - copy - wall;
  const middle = width / 2;
  const before = WIDTHS.map(([body]) => body);
  const after = WIDTHS.map(([, body]) => body);
  const wide = matchMedia(WIDE).matches;
  const twoRows = !wide && room > width * 0.55;

  let size: number;
  let start: Spot[];
  let end: Spot[];
  let student: Spot;
  if (twoRows) {
    // Three stand on the balcony above the entrance and two beside the student on the street.
    const inner = Math.min(width * 0.97, 760);
    size = Math.min(inner / 2.24, (room - Math.max(54, room * 0.19)) / 2.1);
    const side = middle - size * 0.25;
    start = before.map((body, index) => {
      const scale = Math.min(1, (side - 6) / (body * size));
      return { x: index % 2 ? width - side / 2 : side / 2, scale, lift: 0 };
    });
    const up = row(after.slice(0, 3).map((body) => body * size), middle, inner);
    const down = row([after[4] * size, STUDENT * size, after[3] * size], middle, inner);
    end = [...up.map((x) => ({ x, scale: 1, lift: size * 1.05 })), { x: down[2], scale: 1, lift: 0 }, { x: down[0], scale: 1, lift: 0 }];
    student = { x: down[1], scale: 1, lift: 0 };
  } else {
    // Three wait on the left and two on the right, a little further away the closer they are to the door.
    const depth = [1, 0.94, 0.88, 0.94, 1];
    const inner = Math.min(width * 0.97, 1720);
    size = Math.min(room - 12, inner / 4.45);
    const door = size * 0.3;
    const half = inner / 2 - door;
    const place = (from: number, to: number, centre: number) => row(before.slice(from, to).map((body, index) => body * depth[from + index] * size), centre, half);
    const spots = [...place(0, 3, middle - door - half / 2), ...place(3, 5, middle + door + half / 2)];
    start = spots.map((x, index) => ({ x, scale: depth[index], lift: 0 }));
    const line = row([after[0], after[1], after[2], STUDENT, after[3], after[4]].map((body) => body * size), middle, inner);
    const [centre] = line.splice(3, 1);
    end = line.map((x) => ({ x, scale: 1, lift: 0 }));
    student = { x: centre, scale: 1, lift: 0 };
  }

  stage.style.setProperty('--size', `${size.toFixed(1)}px`);
  stage.style.setProperty('--room', `${room.toFixed(1)}px`);
  stage.dataset.rows = twoRows ? '2' : '1';
  return {
    key: `${innerWidth}x${innerHeight}`,
    size, middle, start, end, student, queued: twoRows,
    people: [...stage.querySelectorAll<HTMLElement>('.person')],
    studentElement: stage.querySelector<HTMLElement>('.story__student'),
    moving: [...stage.querySelectorAll<HTMLElement>('[data-scroll]')],
    door: stage.querySelector<HTMLElement>('.door'),
    burst: stage.querySelector<HTMLElement>('.burst'),
  };
}

const written = new WeakMap<HTMLElement, Record<string, string>>();

/**
 * Writes a style only when it differs from the last one written, so people who stand still cost nothing.
 * The values are remembered here because the browser rewrites them (0.00deg becomes 0deg).
 */
function setVar(element: HTMLElement, name: string, value: string) {
  let last = written.get(element);
  if (!last) written.set(element, (last = {}));
  if (last[name] === value) return;
  last[name] = value;
  element.style.setProperty(name, value);
}
function setData(element: HTMLElement, name: string, value: string) {
  if (element.dataset[name] !== value) element.dataset[name] = value;
}

/** Forgets the measured layout, for when text has changed height (a web font arriving, for example). */
export function resetJourney(stage: HTMLElement) {
  cache.delete(stage);
}

/** Places everyone for a scroll position and reports how many people have set off and come out as professionals. */
export function drawJourney(stage: HTMLElement, progress: number) {
  let scene = cache.get(stage);
  if (scene?.key !== `${innerWidth}x${innerHeight}`) {
    scene = measure(stage);
    cache.set(stage, scene);
  }
  const { size, middle, start, end, queued } = scene;
  for (const part of scene.moving) setVar(part, '--p', progress.toFixed(4));

  let started = 1;
  let passed = 0;
  let open = 0;

  /** Someone at a spot between `from` and `to`, with a walking bob while they are under way. */
  const put = (element: HTMLElement, from: Spot, to: Spot, amount: number, opacity: number, moving: boolean) => {
    const x = mix(from.x, to.x, amount);
    // People cross the street in front of those who wait, and turn towards the door (or away from it) close by.
    const depth = to.scale < from.scale ? amount ** 3 : 1 - (1 - amount) ** 3;
    const scale = mix(from.scale, to.scale, depth);
    const stride = (amount * Math.max(Math.abs(to.x - from.x), size * 0.7)) / (size * 0.17);
    const pace = moving ? Math.min(1, amount * 8, (1 - amount) * 8) : 0;
    const y = -mix(from.lift, to.lift, amount) - Math.abs(Math.sin(stride)) * size * 0.018 * pace;
    const turn = Math.sign(to.x - from.x) * 13 * pace;
    const lean = Math.sin(stride) * pace;
    setVar(element, 'transform', `translate3d(${(x - size / 2).toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) perspective(900px) rotateY(${turn.toFixed(2)}deg) rotateZ(${lean.toFixed(2)}deg)`);
    setVar(element, 'opacity', opacity.toFixed(3));
    setVar(element, 'visibility', opacity > 0 ? 'visible' : 'hidden');
    setVar(element, 'z-index', String(to.lift > 0 ? 2 : Math.round(scale * 10) + (pace > 0 && scale > 0.8 ? 3 : 0)));
  };

  const doorway: Spot = { x: middle, scale: DOOR_SCALE, lift: 0 };
  scene.people.forEach((person, index) => {
    const time = progress - 0.02 - index * GAP;
    const going = clamp(time / IN);
    const coming = clamp((time - IN - INSIDE) / OUT);
    const changed = time > IN + INSIDE / 2;

    if (!changed) {
      let from = start[index];
      let here = 1;
      if (queued && index > 1) {
        // Steps in from the edge while the person before them on that side is inside.
        const arriving = smooth(clamp((time + GAP * 0.95) / (GAP * 0.55)));
        const edge = from.x < middle ? -size / 2 : middle * 2 + size / 2;
        from = { ...from, x: mix(edge, from.x, arriving) };
        here = arriving > 0 ? 1 : 0;
      }
      put(person, from, doorway, smooth(going), here - clamp((going - 0.86) / 0.14), going > 0);
    } else if (end[index].lift > 0) {
      // The balcony is reached from inside, so people appear there from behind the glass.
      const spot = end[index];
      put(person, { ...spot, lift: spot.lift - size * 0.05 }, spot, smooth(coming), clamp(coming * 2.2), false);
    } else {
      put(person, doorway, end[index], smooth(coming), clamp(coming / 0.14), true);
    }
    setData(person, 'floor', end[index].lift > 0 && changed ? '2' : '1');
    setData(person, 'state', changed ? 'after' : 'before');
    setData(person, 'arrived', String(coming > 0.97));

    if (time > 0) started = index + 1;
    if (changed) passed = index + 1;
    open = Math.max(open, clamp((going - 0.35) * 3) * (1 - clamp((coming - 0.35) * 3)));
  });

  const finale = clamp((progress - FINALE) / 0.12);
  if (scene.studentElement) put(scene.studentElement, doorway, scene.student, smooth(finale), clamp(finale / 0.14), true);
  if (progress > FINALE - 0.03) open = Math.max(open, clamp((progress - FINALE + 0.03) / 0.03));

  if (scene.door) setVar(scene.door, '--open', open.toFixed(3));
  if (scene.burst) {
    // The light peaks at the moment of change.
    const flash = scene.people.reduce((most, _, index) => Math.max(most, 1 - Math.abs(progress - 0.02 - index * GAP - IN - INSIDE / 2) / 0.032), 0);
    setVar(scene.burst, 'opacity', (0.25 * open + 0.75 * smooth(clamp(flash))).toFixed(3));
  }
  return { started, passed };
}
