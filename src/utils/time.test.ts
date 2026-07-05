import { describe, expect, it } from "vitest";
import { formatClock, formatTime } from "./time";

describe("formatTime", () => {
  it("格式化為 mm:ss", () => {
    expect(formatTime(0)).toBe("00:00");
    expect(formatTime(5)).toBe("00:05");
    expect(formatTime(75)).toBe("01:15");
    expect(formatTime(600)).toBe("10:00");
  });

  it("負數視為 0", () => {
    expect(formatTime(-5)).toBe("00:00");
  });

  it("小數無條件捨去", () => {
    expect(formatTime(61.9)).toBe("01:01");
  });

  it("超過一小時以分鐘累計", () => {
    expect(formatTime(3661)).toBe("61:01");
  });
});

describe("formatClock", () => {
  it("格式化為 HH:MM 並補零", () => {
    const d = new Date();
    d.setHours(9, 5, 0, 0);
    expect(formatClock(d.getTime())).toBe("09:05");
  });
});
