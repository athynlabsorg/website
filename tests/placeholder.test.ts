import { describe, expect, it } from "vitest";
import { collectPlaceholders, isPh, ph, placeholderGuard, val } from "@/lib/placeholder";
import { firms } from "@/content/firms";
import { home } from "@/content/home";
import { software } from "@/content/software";

describe("ph / val / isPh", () => {
  it("wraps a value and unwraps it", () => {
    const f = ph("x");
    expect(isPh(f)).toBe(true);
    expect(val(f)).toBe("x");
  });
  it("passes real values through", () => {
    expect(isPh("real")).toBe(false);
    expect(val("real")).toBe("real");
  });
  it("supports a null placeholder (missing photo)", () => {
    expect(val(ph<string | null>(null))).toBeNull();
  });
});

describe("collectPlaceholders", () => {
  it("finds placeholders nested in objects and arrays by dotted path", () => {
    const tree = { a: ph("x"), b: [{ c: "real" }, { c: ph("y") }] };
    expect(collectPlaceholders(tree)).toEqual(["a", "b.1.c"]);
  });
  it("returns nothing for fully real content", () => {
    expect(collectPlaceholders({ a: "x", b: [1, { c: null }] })).toEqual([]);
  });
  it("real content has no placeholders (production served them unlabelled on 2026-12-14)", () => {
    expect(collectPlaceholders(home)).toEqual([]);
  });
  it("door pages have no placeholders or [LATER] lines (2026-12-18 copy: leave LATER items out entirely)", () => {
    expect(collectPlaceholders({ software, firms })).toEqual([]);
    expect(JSON.stringify({ home, software, firms })).not.toMatch(/LATER|TODO|TBD/);
  });
  it("does not flag the true 'CA / incorporated' credential", () => {
    const paths = collectPlaceholders(home);
    expect(paths).not.toContain("about.credentials.2.figure");
    expect(paths).not.toContain("about.credentials.2.label");
  });
});

describe("placeholderGuard", () => {
  it("fails a Vercel production build when placeholders remain, naming each", () => {
    const r = placeholderGuard("production", ["site.email", "work.cases.1.metric"]);
    expect(r.ok).toBe(false);
    expect(r.message).toContain("site.email");
    expect(r.message).toContain("work.cases.1.metric");
  });
  it("lets preview builds through", () => {
    expect(placeholderGuard("preview", ["a"]).ok).toBe(true);
  });
  it("lets local builds through", () => {
    expect(placeholderGuard(undefined, ["a"]).ok).toBe(true);
  });
  it("passes production once nothing is left", () => {
    expect(placeholderGuard("production", []).ok).toBe(true);
  });
});
