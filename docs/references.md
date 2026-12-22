# Design References

The following manufacturer documents support the pin assignments and operating limits stated in the project guides:

| Component | Source | Design details used |
| --- | --- | --- |
| INA226 | [TI datasheet, Rev. C](https://www.ti.com/lit/ds/symlink/ina226.pdf) | VSSOP-10 pin mapping, 2.7–5.5 V supply, 0–36 V bus range, ±81.92 mV shunt range, 0.1 µF bypass, Kelvin shunt routing |
| SPS30 | [Sensirion datasheet](https://sensirion.com/media/documents/8600FF88/64A3B8D6/Sensirion_PM_Sensors_Datasheet_SPS30.pdf) | JST ZH-5 pin order, 4.5–5.5 V supply, startup current, I²C selection and wiring guidance |
| SCD4x | [Sensirion datasheet](https://sensirion.com/media/documents/48C4B7FB/67FE0194/CD_DS_SCD4x_Datasheet_D1.pdf) | Supply voltage, I²C pins, and peak supply current |
| EZO-pH | [Atlas Scientific datasheet](https://files.atlas-scientific.com/pH_EZO_Datasheet.pdf) | 3.3–5.5 V supply, TX/SDA and RX/SCL mapping, default address 0x63, and 100–400 kHz I²C range |
| EZO-EC | [Atlas Scientific datasheet](https://files.atlas-scientific.com/EC_EZO_Datasheet.pdf) | 3.3–5.5 V supply, TX/SDA and RX/SCL mapping, default address 0x64, 100–400 kHz I²C range, and isolation guidance |

Supplier part numbers are listed in each project's BOM. Supplier stock and pricing can change; verify component availability, package drawings, and assembly requirements before procurement.
