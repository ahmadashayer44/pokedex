import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache";

describe("Pokecache", () => {
  test("adds and gets an item", () => {
    const cache = new Cache(1000);
    cache.add("https://test.com", { data: "test" });
    const val = cache.get<{ data: string }>("https://test.com");
    expect(val?.data).toBe("test");
    cache.stopReapLoop();
  });

  test("reaps items after interval", async () => {
    const interval = 50;
    const cache = new Cache(interval);
    cache.add("key", "val");

    // Wait for the reaper to run at least twice
    await new Promise((resolve) => setTimeout(resolve, interval * 3));

    expect(cache.get("key")).toBeUndefined();
    cache.stopReapLoop();
  });
});
