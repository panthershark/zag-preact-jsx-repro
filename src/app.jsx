import { Portal } from "@zag-js/preact"

export function App() {
  return (
    <div>
      <p>app</p>
      <Portal>
        <p>in portal</p>
      </Portal>
    </div>
  )
}
