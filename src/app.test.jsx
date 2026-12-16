import { render, screen } from "@testing-library/preact"
import { expect, test } from "vitest"
import { App } from "./app"

test("Portal renders its children into document.body", () => {
  render(<App />)
  expect(screen.getByText("in portal").parentElement).toBe(document.body)
})
