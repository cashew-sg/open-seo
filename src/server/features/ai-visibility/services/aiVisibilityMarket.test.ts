import { expect, it } from "vitest";
import { promptResearchMarket } from "./aiVisibilityMarket";

it("researches prompts in US English where ChatGPT can't be collected", () => {
  const hongKong = { locationCode: 2344, languageCode: "en" };
  expect(promptResearchMarket(hongKong)).toEqual({
    locationCode: 2840,
    languageCode: "en",
  });
});
