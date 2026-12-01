import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import {
  decodeIcs,
  fetchLumaEvents,
  lumaIcsUrl,
  parseIcs,
  pastEvents,
  upcomingEvents,
} from "../../src/lib/luma";

const fixtureBytes = new Uint8Array(readFileSync(new URL("../fixtures/luma.ics", import.meta.url)));
const events = parseIcs(decodeIcs(fixtureBytes));

describe("decodeIcs", () => {
  it("skleja zawinięte linie", () => {
    expect(decodeIcs(new TextEncoder().encode("SUMMARY:ab\r\n cd\r\n"))).toBe("SUMMARY:abcd\r\n");
  });

  it("skleja linię przeciętą w środku polskiej litery (bajty UTF-8)", () => {
    // „ó” to dwa bajty: 0xC3 0xB3. Luma potrafi zawinąć linię między nimi.
    const bytes = new Uint8Array([
      ...new TextEncoder().encode("LOCATION:G"),
      0xc3,
      0x0d,
      0x0a,
      0x20,
      0xb3,
      ...new TextEncoder().encode("ra"),
    ]);
    expect(decodeIcs(bytes)).toBe("LOCATION:Góra");
  });
});

describe("parseIcs", () => {
  it("czyta tytuł, daty, miejsce i link do zapisów", () => {
    expect(events[0]).toEqual({
      uid: "evt-gIxrHoRgzMLeSuZ@events.lu.ma",
      title: 'zielonagora.IT #0: "Morning loop, czyli jak nauczyłem agenta pracować za mnie."',
      start: new Date("2026-10-07T16:00:00Z"),
      end: new Date("2026-10-07T18:00:00Z"),
      location: "Miasto food & friends, al. Niepodległości 25, 65-048 Zielona Góra, Poland",
      url: "https://luma.com/c6t4nrz8",
    });
  });

  it("odwraca escapowanie przecinków", () => {
    expect(events[1]?.title).toBe(
      "zielonagora.IT #1: AI, produkt i design bez „to zależy” (Breslau Edition)",
    );
    expect(events[1]?.location).toBe("Miasto food & friends, Zielona Góra");
  });

  it("pomija odwołane wydarzenia i te bez linku do zapisów", () => {
    expect(events.map((e) => e.uid)).toEqual([
      "evt-gIxrHoRgzMLeSuZ@events.lu.ma",
      "evt-JnVqH9G9VoHGkLm@events.lu.ma",
    ]);
  });

  it("zwraca pustą listę dla pustego kalendarza", () => {
    expect(parseIcs("BEGIN:VCALENDAR\nEND:VCALENDAR")).toEqual([]);
  });
});

describe("upcomingEvents", () => {
  it("pomija zakończone, sortuje od najbliższego", () => {
    const reversed = [...events].reverse();
    expect(
      upcomingEvents(reversed, new Date("2026-10-01")).map((e) => e.title.slice(0, 17)),
    ).toEqual(["zielonagora.IT #0", "zielonagora.IT #1"]);
    expect(upcomingEvents(events, new Date("2026-12-01"))).toEqual([]);
  });

  it("wydarzenie trwające nadal jest „nadchodzące”", () => {
    expect(upcomingEvents(events, new Date("2026-10-07T17:00:00Z"))).toHaveLength(2);
  });
});

describe("pastEvents", () => {
  it("tylko zakończone, od najnowszego", () => {
    expect(pastEvents(events, new Date("2026-12-01")).map((e) => e.title.slice(0, 17))).toEqual([
      "zielonagora.IT #1",
      "zielonagora.IT #0",
    ]);
  });

  it("wydarzenie trwające nadal nie jest „poprzednie”", () => {
    expect(pastEvents(events, new Date("2026-10-07T17:00:00Z"))).toEqual([]);
  });
});

describe("fetchLumaEvents", () => {
  it("pobiera i parsuje kanał iCal", async () => {
    const fetchMock = vi.fn(async () => new Response(fixtureBytes));
    const result = await fetchLumaEvents("cal-test", fetchMock);
    expect(fetchMock).toHaveBeenCalledWith(lumaIcsUrl("cal-test"), expect.anything());
    expect(result).toHaveLength(2);
  });

  it("gdy Luma nie odpowiada: zwraca null zamiast przerywać build", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const failing = vi.fn(async () => {
      throw new Error("brak sieci");
    });
    expect(await fetchLumaEvents("cal-test", failing)).toBeNull();
  });

  it("gdy Luma zwraca błąd HTTP lub nie-iCal: zwraca null", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const notFound = vi.fn(async () => new Response("nie ma", { status: 404 }));
    const html = vi.fn(async () => new Response("<html>oops</html>"));
    expect(await fetchLumaEvents("cal-test", notFound)).toBeNull();
    expect(await fetchLumaEvents("cal-test", html)).toBeNull();
  });
});
