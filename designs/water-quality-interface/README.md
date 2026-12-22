# Water-Quality Module Interface

A small I²C carrier for one external Atlas EZO pH or EZO EC circuit. It provides a 3.3 V, ground, SDA, and SCL path between a host and the selected module.

## Connections

| Connector | Pin order |
| --- | --- |
| J1 host | 3.3 V, GND, SDA, SCL |
| J2 module | 3.3 V, GND, SDA/TX, SCL/RX |

Use one EZO module at a time: pH defaults to I²C address 0x63 and EC to 0x64. Both support 3.3–5.5 V and 100–400 kHz I²C; this carrier uses a 3.3 V bus. A 4-wire cable or adapter is needed between the 2.54 mm header and the EZO circuit. The probe connects to the EZO circuit, not this carrier.

R1 and R2 provide 10 kΩ I²C pull-ups. Remove them if the host or module already provides suitable pull-ups. The board has no regulator, probe front-end, or galvanic isolation. Atlas Scientific recommends isolation for measurements alongside other sensors; treat this design as a bench prototype and assess isolation before combining sensors or using it in a deployed system.

## BOM

See [BOM.csv](BOM.csv). Select either an EZO-pH or EZO-EC circuit; neither module is included on this PCB.

## Sources

- [Atlas EZO-pH datasheet](https://files.atlas-scientific.com/pH_EZO_Datasheet.pdf) — supply, I²C address and speed, and module-interface guidance.
- [Atlas EZO-EC datasheet](https://files.atlas-scientific.com/EC_EZO_Datasheet.pdf) — supply, I²C address and speed, and module-interface guidance.
