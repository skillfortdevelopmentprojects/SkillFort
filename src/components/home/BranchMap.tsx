import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Maximize, Minus, Plus } from 'lucide-react';
import { useEffect, useRef, useState, type RefObject } from 'react';
import mark from '../../assets/mark.webp';
import { CAMPUSES } from '../../data/site';
import { animateBranches } from './animateBranches';

const BOUNDS = L.latLngBounds(CAMPUSES.map(({ lat, lng }) => [lat, lng]));
const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const STREET_ZOOM = 16;
const PIN_SPACE = 58;
const isCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Props {
  section: RefObject<HTMLElement | null>;
  selected: string | null;
  onSelect: (id: string) => void;
  onReset: () => void;
}

/** A pin whose foot marks the true position. When pins would cover each other, only the head moves aside. */
function pinIcon(index: number, name: string) {
  return L.divIcon({
    className: 'branch-pin',
    iconSize: [0, 0],
    html: `<svg class="branch-pin__stem" aria-hidden="true"><line x1="0" y1="0" /></svg>
      <span class="branch-pin__dot"></span>
      <span class="branch-pin__lift"><span class="branch-pin__drop" style="--order:${index}"><span class="branch-pin__float">
        <svg viewBox="0 0 48 62" aria-hidden="true"><path d="M24 61C20 51 2 40 2 24a22 22 0 1 1 44 0c0 16-18 27-22 37Z" /><circle cx="24" cy="24" r="16.5" /></svg>
        <img src="${mark}" alt="" width="96" height="96" />
        <span class="branch-pin__name">${name}</span>
      </span></span></span>`,
  });
}

/** Moves the heads of pins apart where the branches are too close together to show at this zoom. */
function spreadPins(map: L.Map, markers: Map<string, L.Marker>) {
  const pins = [...markers.values()].map((marker) => ({ element: marker.getElement(), at: map.latLngToLayerPoint(marker.getLatLng()) }));
  const groups: (typeof pins)[] = [];
  for (const pin of pins) {
    const group = groups.find((others) => others.some(({ at }) => at.distanceTo(pin.at) < PIN_SPACE));
    if (group) group.push(pin);
    else groups.push([pin]);
  }
  for (const group of groups) {
    group.sort((a, b) => a.at.x - b.at.x || a.at.y - b.at.y);
    group.forEach(({ element }, index) => {
      if (!element) return;
      const side = index - (group.length - 1) / 2;
      const x = side * PIN_SPACE;
      const y = group.length > 1 ? -26 - (side === 0 ? 16 : 0) : 0;
      element.style.setProperty('--dx', `${x}px`);
      element.style.setProperty('--dy', `${y}px`);
      const line = element.querySelector('line');
      line?.setAttribute('x2', String(x));
      line?.setAttribute('y2', String(y));
    });
  }
}

/** Room around the four pins. The right side also has the buttons, and pins that lean over the sea. */
const overview = (width: number): L.FitBoundsOptions => ({ paddingTopLeft: [width < 640 ? 44 : 70, width < 640 ? 215 : 120], paddingBottomRight: [width < 640 ? 100 : 130, width < 640 ? 34 : 50], maxZoom: 9 });

/** Fetches the streets at the end of a flight while it is still under way. */
function preload(map: L.Map, centre: L.LatLng, zoom: number) {
  const half = map.getSize().divideBy(2);
  const middle = map.project(centre, zoom);
  const from = middle.subtract(half).divideBy(256).floor();
  const to = middle.add(half).divideBy(256).floor();
  for (let x = from.x; x <= to.x; x++) {
    for (let y = from.y; y <= to.y; y++) new Image().src = L.Util.template(TILES, { x, y, z: zoom });
  }
}

/** The interactive map. Loaded on demand, so Leaflet and GSAP stay out of the first page load. */
export default function BranchMap({ section, selected, onSelect, onReset }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map>(null);
  const markers = useRef(new Map<string, L.Marker>());
  const select = useRef(onSelect);
  const chosen = useRef(selected);
  const [hint, setHint] = useState('');
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    select.current = onSelect;
    chosen.current = selected;
  });

  /** Shows the chosen branch at street level, beside the card, or all four branches. */
  const focus = (animate: boolean) => {
    const view = map.current;
    if (!view) return;
    const branch = CAMPUSES.find(({ id }) => id === chosen.current);
    // From this width the card lies over the left of the map (see branches.css).
    const beside = matchMedia('(min-width: 700px)').matches;
    const options = { animate: animate && !isCalm(), duration: 1.5 };
    if (!branch) {
      view.flyToBounds(BOUNDS, { ...options, ...overview(view.getSize().x) });
      return;
    }
    const card = beside ? 186 : 0;
    const centre = view.unproject(view.project([branch.lat, branch.lng], STREET_ZOOM).subtract([card, 34]), STREET_ZOOM);
    preload(view, centre, STREET_ZOOM);
    view.flyTo(centre, STREET_ZOOM, options);
  };

  useEffect(() => {
    const element = box.current!;
    const all = markers.current;
    const view = L.map(element, {
      zoomControl: false,
      // One finger and the mouse wheel keep scrolling the page. Two fingers or Ctrl move the map.
      dragging: !matchMedia('(pointer: coarse)').matches,
      scrollWheelZoom: false,
      minZoom: 5,
      maxZoom: 18,
      worldCopyJump: false,
    });
    map.current = view;
    view.attributionControl.setPrefix(false);
    let failed = 0;
    L.tileLayer(TILES, {
      // Skips the streets a flight only passes over. The ones at its end are fetched ahead by preload().
      updateWhenZooming: false,
      updateWhenIdle: true,
      keepBuffer: 3,
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
    })
      .on('tileerror', () => setOffline(++failed > 5))
      .on('tileload', () => {
        failed = 0;
        setOffline(false);
      })
      .addTo(view);
    view.fitBounds(BOUNDS, { ...overview(element.clientWidth), animate: false });

    CAMPUSES.forEach(({ id, name, lat, lng }, index) => {
      const marker = L.marker([lat, lng], { icon: pinIcon(index, name), keyboard: true, riseOnHover: true }).addTo(view);
      marker.on('click', () => select.current(id));
      const pin = marker.getElement()!;
      pin.setAttribute('aria-label', `${name}, show details`);
      pin.dataset.branch = id;
      // Leaflet makes pins focusable but only opens its own popups from the keyboard.
      pin.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        select.current(id);
      });
      all.set(id, marker);
    });
    spreadPins(view, all);
    view.on('zoomend', () => spreadPins(view, all));

    let timer = 0;
    const tell = (text: string) => {
      setHint(text);
      clearTimeout(timer);
      timer = window.setTimeout(() => setHint(''), 1400);
    };
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return tell('Hold Ctrl and scroll to zoom the map');
      event.preventDefault();
      const now = performance.now();
      if (now - lastZoom < 180) return;
      lastZoom = now;
      view.setZoomAround(view.mouseEventToContainerPoint(event), view.getZoom() + (event.deltaY < 0 ? 1 : -1));
    };
    let lastZoom = 0;
    const onTouch = (event: TouchEvent) => {
      if (event.touches.length === 1) tell('Use two fingers to move the map');
      else setHint('');
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    element.addEventListener('touchmove', onTouch, { passive: true });

    let width = element.clientWidth;
    const resize = new ResizeObserver(() => {
      view.invalidateSize({ animate: false });
      // A new screen shape gets a fresh view, a change in height alone does not.
      if (element.clientWidth !== width) focus(false);
      width = element.clientWidth;
    });
    resize.observe(element);

    return () => {
      clearTimeout(timer);
      resize.disconnect();
      element.removeEventListener('wheel', onWheel);
      element.removeEventListener('touchmove', onTouch);
      all.clear();
      view.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => (section.current ? animateBranches(section.current) : undefined), [section]);

  const first = useRef(true);
  useEffect(() => {
    for (const [id, marker] of markers.current) {
      const pin = marker.getElement()!;
      pin.dataset.selected = String(id === selected);
      pin.setAttribute('aria-pressed', String(id === selected));
      marker.setZIndexOffset(id === selected ? 1000 : 0);
    }
    // Whoever picks a branch before the entrance has ended still needs to see its pin.
    if (selected) box.current?.closest<HTMLElement>('.branches__frame')?.setAttribute('data-landed', 'true');
    if (first.current && !selected) first.current = false;
    else focus(true);
  }, [selected]);

  return (
    <>
      <div className="branches__map" ref={box} role="region" aria-label="Map of the four SkillFort branches" />
      <div className="branches__tint" />
      <div className="branches__controls">
        <button type="button" onClick={() => map.current?.zoomIn()} aria-label="Zoom in"><Plus size={20} aria-hidden="true" /></button>
        <button type="button" onClick={() => map.current?.zoomOut()} aria-label="Zoom out"><Minus size={20} aria-hidden="true" /></button>
        <button
          type="button"
          onClick={() => {
            chosen.current = null;
            if (selected) onReset();
            else focus(true);
          }}
          aria-label="Show all four branches"
        >
          <Maximize size={18} aria-hidden="true" />
        </button>
      </div>
      <p className="branches__hint" data-shown={Boolean(hint)} aria-hidden="true">{hint}</p>
      {offline && <p className="branches__offline" role="status">The map picture could not load. Get Directions still works for every branch.</p>}
    </>
  );
}
