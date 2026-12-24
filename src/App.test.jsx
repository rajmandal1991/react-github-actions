// @vitest-environment jsdom

import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import "@testing-library/jest-dom/vitest";
import App from "./App";

afterEach(() => {
  cleanup();
});

test("renders Raj Mandal", () => {
  render(<App />);

  const element = screen.getByText(/Raj Mandal/i);

  expect(element).toBeInTheDocument();
});
