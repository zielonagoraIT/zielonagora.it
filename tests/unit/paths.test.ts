import { describe, expect, it } from "vitest";
import { pagePath } from "../../src/lib/paths";

describe("pagePath", () => {
  it.each([
    ["/index.html", "/"],
    ["/", "/"],
    ["/hackathon.html", "/hackathon"],
    ["/hackathon", "/hackathon"],
    ["/hackathon/", "/hackathon"],
    ["/en/index.html", "/en"],
  ])("%s → %s", (input, expected) => {
    expect(pagePath(input)).toBe(expected);
  });
});
