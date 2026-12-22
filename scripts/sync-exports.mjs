import { cpSync, mkdirSync, existsSync } from "node:fs"

const boards = [
  "solar-current-monitor",
  "air-quality-carrier",
  "water-quality-interface",
  "wearable-health-sensor-carrier",
  "robotics-encoder-imu-hub",
  "space-payload-monitor",
]

mkdirSync("previews", { recursive: true })

for (const name of boards) {
  const source = `dist/boards/${name}`
  const kicadSource = `${source}/kicad`
  const destination = `designs/${name}/kicad`

  if (!existsSync(kicadSource)) {
    throw new Error(`Missing ${kicadSource}; run npm run build first.`)
  }

  mkdirSync(destination, { recursive: true })
  cpSync(kicadSource, destination, { recursive: true })
  cpSync(`${source}/pcb.svg`, `previews/${name}-pcb.svg`)
  cpSync(`${source}/schematic.svg`, `previews/${name}-schematic.svg`)
  cpSync(`${source}/3d.png`, `previews/${name}-3d.png`)
}

console.log(`Synced KiCad exports and previews for ${boards.length} boards.`)
