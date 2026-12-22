import { existsSync } from "node:fs"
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

const run = (args, expectedText) => {
  const result = spawnSync(
    cli,
    ["check", ...args],
    {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    shell: process.platform === "win32",
    },
  )
  const output = `${result.stdout ?? ""}${result.stderr ?? ""}`
  process.stdout.write(output)

  if (result.status !== 0) {
    throw new Error(`tsci check ${args.join(" ")} failed with ${result.status}`)
  }
  if (expectedText && !output.includes(expectedText)) {
    throw new Error(
      `tsci check ${args.join(" ")} did not report: ${expectedText}`,
    )
  }
}

for (const name of boards) {
  const source = `boards/${name}.circuit.tsx`
  const output = `dist/boards/${name}`
  const requiredFiles = [
    source,
    `${output}/circuit.json`,
    `${output}/pcb.svg`,
    `${output}/schematic.svg`,
    `${output}/3d.png`,
    `${output}/kicad/${name}.kicad_pcb`,
    `${output}/kicad/${name}.kicad_sch`,
    `${output}/kicad/${name}.kicad_pro`,
  ]

  for (const file of requiredFiles) {
    if (!existsSync(file)) throw new Error(`Required design output is missing: ${file}`)
  }

  console.log(`\n===== ${name}: netlist =====`)
  run(["netlist", source], "Errors: 0\nWarnings: 0")
  console.log(`\n===== ${name}: placement =====`)
  run(["placement", source], "placement summary: no placement issues")
  console.log(`\n===== ${name}: shorts =====`)
  run(["shorts", source], "No shorts detected")
  console.log(`\n===== ${name}: PCB style =====`)
  run(["pcb-style", source], "No PCB style issues detected")
}

console.log(`\nAll ${boards.length} PCB projects passed the configured checks.`)
