# Impactful PCB Projects

Six open-hardware prototypes mapped to the OpenEDA challenge themes:

| Theme | Project | Purpose | Main interface |
| --- | --- | --- | --- |
| Intelligent Systems & IoT | [Air-quality sensor carrier](designs/air-quality-carrier/README.md) | Connect particulate and CO₂ sensor modules to a host | SPS30, SCD41 breakout, I²C |
| Sustainable & Environmental Electronics | [Water-quality module interface](designs/water-quality-interface/README.md) | Connect one external pH or conductivity module to a host | Atlas EZO circuit, I²C |
| Robotics & Autonomous Systems | [Robotics encoder and IMU hub](designs/robotics-encoder-imu-hub/README.md) | Connect dual wheel encoders and an IMU to a robot controller | Quadrature, I²C |
| Healthcare & Wearable Electronics | [Wearable health sensor carrier](designs/wearable-health-sensor-carrier/README.md) | Connect optical pulse and temperature sensor modules | MAX30102, TMP117, I²C |
| Energy & Power Electronics | [Solar DC current monitor](designs/solar-current-monitor/README.md) | Measure DC bus voltage and current with an external Kelvin shunt | INA226, I²C |
| Space Electronics | [Space payload bench monitor](designs/space-payload-monitor/README.md) | Measure payload-bus current and voltage with a thermistor input | INA226, external shunt, ADC |

These are carrier and measurement-interface boards, not complete systems. The projects require a host controller and the external modules or test components listed in their guides.

## Design files

- `boards/*.circuit.tsx` and `boards/routes/*.json` — editable tscircuit design and routed-copper sources; KiCad projects are generated for review and editing.
- `designs/*/kicad/` — generated KiCad schematics, boards, and project files.
- `designs/*/BOM.csv` — selected parts and external modules.
- `previews/` — generated PCB, schematic, and 3D previews.
- `fabrication/` — generated Gerber archives.

## Build and checks

Requires Node.js 24, npm, and Bun for the tscircuit command-line tool.

```sh
npm ci
npm run release-assets
```

`npm run release-assets` compiles all six designs, validates netlists and board layout, exports Gerber archives, and copies the KiCad projects and previews into `designs/` and `previews/`. The individual `build`, `check`, `export:gerbers`, and `sync-exports` scripts can also be run separately.

The designs were generated and checked with tscircuit 0.0.3383. The CLI is a development-only dependency. No board has been fabricated or physically tested. The generated pick-and-place rotation data is not independently verified. Open the KiCad exports, review footprints, pin-1 orientation, clearances, and manufacturer-specific assembly files before ordering or assembling any board.

## Safety and scope

- The solar board is for low-voltage DC bench prototypes only. It does not carry the measured load current; use an appropriately rated external four-terminal shunt.
- The air board has no voltage regulator or enclosure. The host must supply clean 5 V and 3.3 V rails with adequate current.
- The water board is not galvanically isolated and does not include probe circuitry. It only routes power and I²C to one external Atlas EZO module.
- The wearable carrier requires compatible external sensor modules and a host; it is not a medical device and has no clinical validation.
- The robotics hub carries only low-voltage sensor and logic signals; it is not a motor driver and must not carry motor current.
- The space payload board is for ground testing only. It is not radiation-tolerant, qualified, or flight hardware; keep the measured bus within the INA226 limits.
- None of the designs is certified, weatherproof, calibrated, or suitable for safety-critical use.

## License

Hardware design files are licensed under CERN-OHL-S v2.0. See [LICENSE](LICENSE).
