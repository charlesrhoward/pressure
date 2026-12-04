import { describe, expect, test } from "bun:test";
import { calculateProcessViewportRows, calculateResponsiveLayout } from "../src/ui/App.ts";

describe("process explorer viewport rows", () => {
  test("reserves panel chrome and the search row before listing processes", () => {
    expect(calculateProcessViewportRows(12)).toBe(7);
  });

  test("keeps at least one process row for short panels", () => {
    expect(calculateProcessViewportRows(5)).toBe(1);
    expect(calculateProcessViewportRows(0)).toBe(1);
  });
});

describe("responsive terminal layout", () => {
  test("keeps all panels when at least eight body rows fit", () => {
    expect(calculateResponsiveLayout(36)).toEqual({
      bodyHeight: 8,
      showBreakdown: true,
      showEventLog: true,
    });
  });

  test("hides the event log before compressing the body below eight rows", () => {
    expect(calculateResponsiveLayout(35)).toEqual({
      bodyHeight: 14,
      showBreakdown: true,
      showEventLog: false,
    });
    expect(calculateResponsiveLayout(29).bodyHeight).toBe(8);
  });

  test("hides both secondary panels in a standard short terminal", () => {
    expect(calculateResponsiveLayout(24)).toEqual({
      bodyHeight: 14,
      showBreakdown: false,
      showEventLog: false,
    });
  });
});
