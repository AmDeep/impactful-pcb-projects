# Air-Quality Sensor Carrier

A low-voltage carrier for a Sensirion SPS30 particulate-matter sensor and an SCD41 breakout module. It brings their I²C signals to a host header and provides the module supply rails.

## Connections

| Connector | Pin order |
| --- | --- |
| J1 host | 5 V, 3.3 V, GND, SDA, SCL |
| J2 SPS30 adapter | 5 V, SDA/RX, SCL/TX, SEL-to-GND, GND |
| J3 SCD41 breakout | 3.3 V, GND, SDA, SCL |

The SPS30 uses a JST ZH-5 connector. J2 is a 2.54 mm header, so a separate cable adapter is required; it is not a direct mating connector. SEL is tied to GND to select I²C mode. Use short or shielded I²C wiring as Sensirion recommends.

J3 is for an SCD41 breakout with the stated 4-pin order, not the bare SCD41 package. The host must provide both rails: the SPS30 requires 4.5–5.5 V and can draw up to 80 mA during fan startup; the SCD4x datasheet specifies peak supply current up to 205 mA at 3.3 V. Leave headroom in the host supply. The board has no regulator.

R1 and R2 provide 10 kΩ pull-ups to 3.3 V. Check the host and breakout for existing pull-ups; remove or alter one set if the resulting bus resistance is too low. C1 is local 5 V bulk capacitance near the SPS30 header. C2 bypasses the 3.3 V rail near the breakout connector.

## BOM

See [BOM.csv](BOM.csv). Sensor modules and the SPS30 cable adapter are external.

## Sources

- [Sensirion SPS30 datasheet](https://sensirion.com/media/documents/8600FF88/64A3B8D6/Sensirion_PM_Sensors_Datasheet_SPS30.pdf) — connector pinout, supply range, I²C selection, and current.
- [Sensirion SCD4x datasheet](https://sensirion.com/media/documents/48C4B7FB/67FE0194/CD_DS_SCD4x_Datasheet_D1.pdf) — supply, I²C, and peak-current guidance.
