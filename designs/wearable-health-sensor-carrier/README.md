# Wearable Health Sensor Carrier

A low-voltage carrier for connecting external optical pulse and temperature sensor modules to a small host controller. It shares a 3.3 V I²C bus and exposes the optical module's interrupt signal.

## Connections

| Connector | Pin order |
| --- | --- |
| J1 host | 3.3 V, GND, SDA, SCL, INT |
| J2 optical sensor module | 3.3 V, GND, SDA, SCL, INT |
| J3 temperature module | 3.3 V, GND, SDA, SCL |

Use breakout modules that accept 3.3 V power and logic. Module pin orders and onboard regulators vary; verify each module before connecting it. The host must provide I²C pull-ups. C1 provides local 3.3 V decoupling. The carrier does not include a microcontroller, regulator, battery charger, or sensor IC.

This is an educational prototype, not a medical device. It has no clinical validation and must not be used for diagnosis, treatment, or safety decisions. The board is not sealed and is not designed for direct skin contact or cleaning fluids.

## BOM

See [BOM.csv](BOM.csv). The optical and temperature sensor modules are external and are not included on this PCB.

## Sources

- [Analog Devices MAX30102 datasheet](https://www.analog.com/media/en/technical-documentation/data-sheets/MAX30102.pdf) — optical sensor module interface reference.
- [Texas Instruments TMP117 datasheet](https://www.ti.com/lit/ds/symlink/tmp117.pdf) — temperature sensor module interface reference.
