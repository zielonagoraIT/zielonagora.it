/**
 * Wydarzenia z publicznego kanału iCal kalendarza Luma (darmowy, bez klucza API).
 * Pobierane przy buildzie strony. Decyzja i jej konsekwencje: docs/adr/0003-strategia-luma.md
 */

export interface LumaEvent {
  uid: string;
  title: string;
  start: Date;
  end: Date;
  location: string;
  /** Strona wydarzenia na luma.com (zapisy). */
  url: string;
}

export function lumaIcsUrl(calendarId: string): string {
  return `https://api.lu.ma/ics/get?entity=calendar&id=${encodeURIComponent(calendarId)}`;
}

export function lumaEmbedUrl(calendarId: string): string {
  return `https://luma.com/embed/calendar/${encodeURIComponent(calendarId)}/events`;
}

/**
 * Dekoduje plik iCal. Zawinięte linie (RFC 5545, 3.1) skleja na poziomie bajtów,
 * bo zawinięcie może przeciąć wielobajtowy znak UTF-8 (np. „ó”) na pół.
 */
export function decodeIcs(bytes: Uint8Array): string {
  const out: number[] = [];
  for (let i = 0; i < bytes.length; i++) {
    const crlfFold = bytes[i] === 0x0d && bytes[i + 1] === 0x0a && isFoldSpace(bytes[i + 2]);
    const lfFold = bytes[i] === 0x0a && isFoldSpace(bytes[i + 1]);
    if (crlfFold) i += 2;
    else if (lfFold) i += 1;
    else out.push(bytes[i] as number);
  }
  return new TextDecoder("utf-8").decode(new Uint8Array(out));
}

function isFoldSpace(byte: number | undefined): boolean {
  return byte === 0x20 || byte === 0x09;
}

/** Odwraca escapowanie tekstu iCal: \n, \, \; \\ */
function unescapeText(value: string): string {
  return value.replace(/\\([nN,;\\])/g, (_, ch: string) => (ch.toLowerCase() === "n" ? "\n" : ch));
}

/** Data w formacie 20261007T160000Z (UTC) albo 20261007 (cały dzień). */
function parseIcsDate(value: string): Date | null {
  const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/.exec(value);
  if (!m) return null;
  const [, y, mo, d, h = "0", mi = "0", s = "0"] = m;
  return new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d), Number(h), Number(mi), Number(s)));
}

/** Parsuje VEVENT-y. Pomija odwołane i niekompletne wydarzenia. */
export function parseIcs(text: string): LumaEvent[] {
  const events: LumaEvent[] = [];
  let current: Map<string, string> | null = null;

  for (const line of text.split(/\r?\n/)) {
    if (line === "BEGIN:VEVENT") {
      current = new Map();
    } else if (line === "END:VEVENT" && current) {
      const event = toEvent(current);
      if (event) events.push(event);
      current = null;
    } else if (current) {
      const colon = line.indexOf(":");
      if (colon === -1) continue;
      // Nazwa właściwości bez parametrów, np. „DTSTART;TZID=…” → „DTSTART”
      const name = line.slice(0, colon).split(";")[0]?.toUpperCase() ?? "";
      current.set(name, line.slice(colon + 1));
    }
  }
  return events;
}

function toEvent(props: Map<string, string>): LumaEvent | null {
  if (props.get("STATUS") === "CANCELLED") return null;
  const start = parseIcsDate(props.get("DTSTART") ?? "");
  const end = parseIcsDate(props.get("DTEND") ?? "") ?? start;
  const uid = props.get("UID");
  const title = unescapeText(props.get("SUMMARY") ?? "").trim();
  const description = unescapeText(props.get("DESCRIPTION") ?? "");
  const url = props.get("URL") ?? /https:\/\/(?:luma\.com|lu\.ma)\/[\w-]+/.exec(description)?.[0];
  if (!start || !end || !uid || !title || !url) return null;
  return {
    uid,
    title,
    start,
    end,
    location: unescapeText(props.get("LOCATION") ?? "").trim(),
    url,
  };
}

/** Wydarzenia, które jeszcze się nie skończyły, od najbliższego. */
export function upcomingEvents(events: LumaEvent[], now: Date): LumaEvent[] {
  return events
    .filter((event) => event.end.getTime() >= now.getTime())
    .sort((a, b) => a.start.getTime() - b.start.getTime());
}

/** Wydarzenia zakończone, od najnowszego. */
export function pastEvents(events: LumaEvent[], now: Date): LumaEvent[] {
  return events
    .filter((event) => event.end.getTime() < now.getTime())
    .sort((a, b) => b.start.getTime() - a.start.getTime());
}

/**
 * Pobiera wszystkie wydarzenia z kalendarza. Nigdy nie rzuca błędem:
 * gdy Luma nie odpowiada, zwraca null, a strona pokazuje link do kalendarza.
 */
export async function fetchLumaEvents(
  calendarId: string,
  fetchImpl: typeof fetch = fetch,
): Promise<LumaEvent[] | null> {
  try {
    const response = await fetchImpl(lumaIcsUrl(calendarId), {
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = decodeIcs(new Uint8Array(await response.arrayBuffer()));
    if (!text.includes("BEGIN:VCALENDAR")) throw new Error("To nie jest plik iCal");
    return parseIcs(text);
  } catch (error) {
    console.warn(`[luma] Nie udało się pobrać wydarzeń, pokazuję sam link: ${String(error)}`);
    return null;
  }
}
