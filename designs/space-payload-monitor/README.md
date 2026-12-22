# Space Payload Bench Monitor

A ground-test telemetry interface for a space-electronics payload prototype. An INA226 measures bus voltage and differential voltage across an external high-side Kelvin shunt. A 10 kΩ pull-up and J4 allow a host ADC to read an external 10 kΩ NTC thermistor.

## Connections

| Connector | Pin order |
| --- | --- |
| J1 host | 3.3 V, GND, SDA, SCL, ALERT, TEMP_ADC |
| J2 Kelvin sense | SHUNT_HIGH, PAYLOAD_BUS |
| J3 payload bus sense | PAYLOAD_BUS, GND |
| J4 thermistor | TEMP_ADC, GND |

The shunt must be installed in the payload's positive supply path. J2 carries only Kelvin sense wires; it does not carry payload current. Connect J3 across the load-side bus and return so the INA226 can measure bus voltage. Keep the bus within the INA226's 0–36 V operating range and select the shunt to remain within its ±81.92 mV shunt-measurement range. ALERT is open-drain and needs a suitable pull-up at the host if used.

J4 expects a nominal 10 kΩ NTC thermistor at 25 °C. The host reads TEMP_ADC with an analog input and must apply the selected thermistor's resistance curve for temperature conversion. The board has no input protection, isolation, radiation tolerance, or thermal qualification.

This board is for low-voltage ground testing only. It is not space-rated or flight hardware and must not be installed in a spacecraft. The PCB does not carry payload current; verify the external shunt's current, power, temperature, and Kelvin wiring before use.

## BOM

See [BOM.csv](BOM.csv). The Kelvin shunt and thermistor are external.

## Sources

- [Texas Instruments INA226 datasheet, Rev. C](https://www.ti.com/lit/ds/symlink/ina226.pdf) — bus and shunt ranges, I²C interface, and bypass guidance.
