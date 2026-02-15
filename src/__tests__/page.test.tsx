import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Page from "@/app/page";

describe("Page", () => {
  it("renders successfully", () => {
    render(<Page />);
    expect(document.querySelector("main")).toBeInTheDocument();
  });
});
