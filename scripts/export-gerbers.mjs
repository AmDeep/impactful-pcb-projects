import { mkdirSync, existsSync } from "node:fs"
import { resolve } from "node:path"
import { spawnSync } from "node:child_process"

const boards = [
  "solar-current-monitor",
  "air-quality-carrier",
  "water-quality-interface",
  "wearable-health-sensor-carrier",
  "robotics-encoder-imu-hub",
  "space-payload-monitor",
]
const cli = process.platform === "win32"
  ? "node_modules/.bin/tsci.cmd"
  : "./node_modules/.bin/tsci"
mkdirSync("fabrication", { recursive: true })

for (const name of boards) {
  const input = `dist/boards/${name}/circuit.json`
  const output = resolve(`fabrication/${name}-gerbers.zip`)
  if (!existsSync(input)) {
    throw new Error(`Missing ${input}; run npm run build first.`)
  }

  const result = spawnSync(
    cli,
    [
      "export",
      input,
      "--format",
      "gerbers",
      "--output",
      output,
      "--disable-parts-engine",
    ],
    { encoding: "utf8", stdio: "inherit", shell: process.platform === "win32" },
  )

  if (result.status !== 0) {
    throw new Error(`Gerber export failed for ${name} with ${result.status}`)
  }
}
