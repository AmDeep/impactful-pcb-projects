# Solar DC Current Monitor

An INA226-based measurement interface for low-voltage solar and battery experiments. The board measures bus voltage and the differential voltage across an external shunt, then exposes the readings over I²C.

## Connections

| Connector | Pin | Signal |
| --- | ---: | --- |
| J1 host | 1 | 3.3 V |
| J1 host | 2 | GND |
| J1 host | 3 | SDA |
| J1 host | 4 | SCL |
| J1 host | 5 | ALERT, open-drain |
| J2 shunt sense | 1 | SHUNT_HIGH, source side |
| J2 shunt sense | 2 | SHUNT_LOW, load side |

Address pins A1 and A0 are tied to GND, selecting the INA226 default 0x40 address. VBUS and IN_MINUS share the load-side shunt sense node. The board carries only sense current; route the solar/load current through an external shunt, not through J2 or the PCB.

## Example shunt sizing

For a 5 mΩ four-terminal shunt at 10 A:

- Differential voltage: `10 A × 0.005 Ω = 50 mV`.
- Shunt dissipation: `10² × 0.005 = 0.5 W`.

The 50 mV measurement is below the INA226's ±81.92 mV shunt range. Select a shunt with adequate power and thermal margin, use Kelvin leads, and verify its temperature under the intended load. The IC supports a 0–36 V bus; this prototype guide recommends staying at or below 30 V to leave margin for transients. The board has no transient suppressor or galvanic isolation.

## BOM

See [BOM.csv](BOM.csv). The shunt is external and is not fitted to this PCB.

## Source

The pinout, voltage range, shunt range, and bypass guidance come from the [TI INA226 datasheet, Rev. C](https://www.ti.com/lit/ds/symlink/ina226.pdf).
