import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { hints, site, type PlaceId } from "./content";
import { GuideCompanion, ListView, MobileDock, SiteHeader, Welcome, Cargando } from "./components/SiteChrome";
import { MapStage } from "./components/MapStage";
import { PlacePanel } from "./components/PlacePanel";
import { useClocky } from "./components/useClocky";
import { islaLayout, TOP } from "./components/isla/config";
import { doorOf, routeTo, walkMs } from "./components/isla/route";

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.about.name,
  alternateName: site.brand.wordmark,
  jobTitle: "Periodista investigadora, diseñadora, dibujante y programadora",
  description: site.meta.description,
  ...(site.contact.email ? { email: `mailto:${site.contact.email}` } : {}),
  sameAs: site.contact.links.filter((link) => Boolean(link.url)).map((link) => link.url),
});



function usePortrait() {
  const [portrait, setPortrait] = useState(() => window.innerWidth < window.innerHeight);
  useEffect(() => {
    const onResize = () => setPortrait(window.innerWidth < window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return portrait;
}

export default function App() {
  const [activeId, setActiveId] = useState<PlaceId | null>(null);
  const [hoverId, setHoverId] = useState<PlaceId | null>(null);
  const [idleIndex, setIdleIndex] = useState(0);
  const clocky = useClocky();
  const [visited, setVisited] = useState<PlaceId[]>([]);
  const [secrets, setSecrets] = useState<string[]>(() => {
    // para volver a ver los secretos sin encontrar: agregar #reiniciar-secretos al final del link y recargar
    try { if (window.location.hash === "#reiniciar-secretos") { window.localStorage.removeItem("milicenda-secretos"); return []; } } catch { /* sin almacenamiento */ }
    try { const v = JSON.parse(window.localStorage.getItem("milicenda-secretos") || "[]"); return Array.isArray(v) ? v.filter((x) => typeof x === "string") : []; } catch { return []; }
  });
  const [secretFlash, setSecretFlash] = useState(false);
  const pokes = useRef(0);
  const [clockyAt, setClockyAt] = useState<PlaceId | null>(null);
  const [walking, setWalking] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [listo, setListo] = useState(false);
  const [cargaViva, setCargaViva] = useState(true);
  useEffect(() => {
    const t0 = performance.now();
    let t: number | undefined;
    const fin = () => { window.clearTimeout(t); t = window.setTimeout(() => setListo(true), Math.max(0, 700 - (performance.now() - t0))); };
    window.addEventListener("milicenda-listo", fin);
    const tope = window.setTimeout(() => setListo(true), 8000); // si algo tarda de más, el mapa se muestra igual
    return () => { window.removeEventListener("milicenda-listo", fin); window.clearTimeout(tope); window.clearTimeout(t); };
  }, []);
  useEffect(() => {
    if (!listo) return;
    const t = window.setTimeout(() => setCargaViva(false), 600);
    return () => window.clearTimeout(t);
  }, [listo]);
  const [welcome, setWelcome] = useState(() => {
    try { return window.sessionStorage.getItem("milicenda-bienvenida") !== "1"; } catch { return true; }
  });
  const closeWelcome = useCallback(() => {
    setWelcome(false);
    try { window.sessionStorage.setItem("milicenda-bienvenida", "1"); } catch { /* sin almacenamiento */ }
  }, []);
  const [casitaTab, setCasitaTab] = useState<"sobre" | "contacto">("sobre");
  const [preset, setPreset] = useState<string | null>(null);
  const portrait = usePortrait();
  const walkTimer = useRef<number | null>(null);

  const mapPlaces = useMemo(
    () => {
      // Las casitas viven sobre la isla: su lugar sale de la grilla isométrica (src/components/isla/config.ts).
      const layout = islaLayout(portrait);
      return site.map.places.map((place) => ({ ...place, x: layout.places[place.id].x, y: layout.places[place.id].y }));
    },
    [portrait],
  );

  /** Abre un lugar. Si todavía no hay página abierta, Clocky camina primero. */
  const openPlace = useCallback(
    (id: PlaceId) => {
      setListOpen(false);
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      // Si Clocky todavía camina, tocar de nuevo salta el paseo y abre directo.
      const skip = walkTimer.current !== null;
      if (walkTimer.current !== null) { window.clearTimeout(walkTimer.current); walkTimer.current = null; }
      if (skip) {
        setWalking(false);
        setClockyAt(id);
        setActiveId(id);
        return;
      }
      if (activeId !== null || reduce || clockyAt === id) {
        setClockyAt(id);
        setActiveId(id);
        return;
      }
      const D = TOP[portrait ? "v" : "h"];
      const from = clockyAt ? doorOf(portrait, clockyAt) : { x: D.rest[0], y: D.rest[1] };
      setClockyAt(id);
      setWalking(true);
      walkTimer.current = window.setTimeout(() => {
        walkTimer.current = null;
        setWalking(false);
        setActiveId(id);
      }, walkMs(routeTo(portrait, from, id).len));
    },
    [activeId, clockyAt, portrait],
  );

  const openContact = useCallback(
    (presetId?: string) => {
      setPreset(presetId ?? null);
      setCasitaTab("contacto");
      openPlace("casita");
    },
    [openPlace],
  );

  // Enlace directo: #dibujo abre ese lugar al entrar, y el hash sigue al lugar abierto.
  useEffect(() => {
    try {
      const id = window.location.hash.replace("#", "");
      if (site.map.places.some((place) => place.id === id)) {
        setClockyAt(id as PlaceId);
        setActiveId(id as PlaceId);
      }
    } catch {
      /* sin hash, no pasa nada */
    }
  }, []);

  useEffect(() => {
    try {
      if (activeId) window.history.replaceState(null, "", `#${activeId}`);
      else if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch {
      /* algunos entornos no dejan cambiar la dirección */
    }
  }, [activeId]);

  useEffect(() => {
    if (activeId) {
      setVisited((list) => (list.includes(activeId) ? list : [...list, activeId]));
    }
  }, [activeId]);

  const places = site.map.places;

  /** Secretos: frutal, flor, estanque, tronco, puerta del jueguito y tocar 5 veces a Clocky. */
  const SECRET_TOTAL = 6;
  const foundSecret = useCallback((id: string) => {
    setSecrets((list) => {
      if (list.includes(id)) return list;
      const next = [...list, id];
      try { window.localStorage.setItem("milicenda-secretos", JSON.stringify(next)); } catch { /* sin almacenamiento */ }
      setSecretFlash(true);
      window.setTimeout(() => setSecretFlash(false), 2600);
      return next;
    });
  }, []);
  useEffect(() => {
    const onSecret = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (id) foundSecret(id);
    };
    window.addEventListener("milicenda-secreto", onSecret);
    return () => window.removeEventListener("milicenda-secreto", onSecret);
  }, [foundSecret]);
  const pokeClocky = useCallback(() => {
    clocky.poke();
    pokes.current += 1;
    if (pokes.current === 5) foundSecret("clocky");
  }, [clocky, foundSecret]);
  const idleLines = useMemo(() => [site.mascot.greeting, ...site.mascot.idle], []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIdleIndex((index) => (index + 1) % idleLines.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [idleLines.length]);

  // Number keys open a place, matching the menu order.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (event.key === "Escape" && listOpen) {
        setListOpen(false);
        return;
      }
      const index = Number.parseInt(event.key, 10);
      if (!Number.isNaN(index) && index >= 1 && index <= places.length) {
        openPlace(places[index - 1].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [places, openPlace, listOpen]);

  const speakingPlace = hoverId ?? clockyAt;
  const placeOrIdle =
    (hoverId || walking || activeId) && speakingPlace
      ? site.mascot.lines[speakingPlace]
      : idleLines[idleIndex % idleLines.length];
  // Las animaciones de Clocky no se narran: el globo solo dice cosas, nunca describe acciones.
  const line = placeOrIdle;

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />

      <MapStage
        places={mapPlaces}
        activeId={activeId}
        onOpen={openPlace}
        onHover={setHoverId}
        portrait={portrait}
        clockyAt={clockyAt}
        clockyState={clocky.state}
        walking={walking}
        visited={visited}
        found={secrets}
        onPokeClocky={pokeClocky}
      />

      <SiteHeader
        activeId={activeId}
        onOpen={openPlace}
        onList={() => setListOpen(true)}
        onWrite={() => openContact()}
      />

      <GuideCompanion line={line} dimmed={activeId !== null} onPoke={pokeClocky} />

      <div className="pointer-events-none absolute right-3 top-[76px] z-20 flex flex-col items-end gap-1.5" aria-live="polite">
        <p className="hidden rounded-full border-2 border-ink/20 bg-chalk/90 px-3 py-1 font-display text-[12px] font-bold text-ink-soft sm:block">
          {visited.length === places.length
            ? hints.allDiscovered
            : hints.discovered(visited.length, places.length)}
        </p>
        <p
          className={`rounded-full border-2 px-3 py-1 font-display text-[12px] font-bold transition-colors ${
            secretFlash ? "border-ink bg-orange-deep text-chalk" : "border-ink/20 bg-chalk/90 text-ink-soft"
          }`}
        >
          {secretFlash && secrets.length < SECRET_TOTAL ? `${hints.newSecret} ` : ""}
          {secrets.length >= SECRET_TOTAL ? hints.allSecrets : hints.secrets(secrets.length, SECRET_TOTAL)}
        </p>
      </div>

      <MobileDock activeId={activeId} onOpen={openPlace} />

      {cargaViva && <Cargando listo={listo} />}

      {welcome && <Welcome onMap={closeWelcome} onList={() => { closeWelcome(); setListOpen(true); }} />}

      {listOpen && <ListView onPick={openPlace} onClose={() => setListOpen(false)} onWrite={() => openContact()} />}

      {activeId && (
        <PlacePanel
          placeId={activeId}
          onClose={() => setActiveId(null)}
          onNavigate={openPlace}
          casitaTab={casitaTab}
          onCasitaTab={setCasitaTab}
          preset={preset}
          onContact={openContact}
        />
      )}
    </main>
  );
}
