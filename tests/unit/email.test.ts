import { describe, expect, it } from "vitest";
import { SITE } from "../../src/config/site";
import { buildEmail } from "../../src/lib/email";

describe("buildEmail", () => {
  it("składa adres kontaktowy z konfiguracji", () => {
    expect(buildEmail(SITE.contactEmail)).toBe(["marcin", "zielonagora.it"].join("@"));
  });

  it("odrzuca części, które mogłyby wstrzyknąć coś do linku mailto", () => {
    expect(() => buildEmail({ user: "a?subject=x", domain: "b", tld: "c" })).toThrow();
    expect(() => buildEmail({ user: "a", domain: "b@evil", tld: "c" })).toThrow();
    expect(() => buildEmail({ user: "", domain: "b", tld: "c" })).toThrow();
  });
});
