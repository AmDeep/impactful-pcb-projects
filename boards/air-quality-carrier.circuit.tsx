import React from "react"
import pcbTracePaths from "./routes/air-quality-carrier.json"

export default () => (
  <board
    width="44mm"
    height="34mm"
    title="Air Quality Sensor Carrier"
    defaultTraceWidth="0.25mm"
    minTraceWidth="0.2mm"
  >
    <schematicsheet
      name="Main"
      displayName="Air Quality Sensor Carrier"
      sheetIndex={0}
    >
      <net name="VBUS_5V" isForPower />
      <net name="VDD_3V3" isForPower />
      <net name="GND" isGround />
      <net name="SDA" />
      <net name="SCL" />

      <pinheader
        name="J1"
        pinCount={5}
        footprint="pinrow5"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-105-07-G-S"
        supplierPartNumbers={{ jlcpcb: ["C5993812"] }}
        pinLabels={["5V", "3V3", "GND", "SDA", "SCL"]}
        showSilkscreenPinLabels
        pcbX={-14.5}
        pcbY={0}
        schX={-8}
        schY={0}
      />
      <pinheader
        name="J2"
        pinCount={5}
        footprint="pinrow5"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-105-07-G-S"
        supplierPartNumbers={{ jlcpcb: ["C5993812"] }}
        pinLabels={["5V", "SDA_RX", "SCL_TX", "SEL_GND", "GND"]}
        showSilkscreenPinLabels
        pcbX={13}
        pcbY={8}
        schX={8}
        schY={5}
      />
      <pinheader
        name="J3"
        pinCount={4}
        footprint="pinrow4"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-104-20-G-S"
        supplierPartNumbers={{ jlcpcb: ["C6561576"] }}
        pinLabels={["3V3", "GND", "SDA", "SCL"]}
        showSilkscreenPinLabels
        pcbX={13}
        pcbY={-8}
        schX={8}
        schY={-5}
      />
      <resistor
        name="R1"
        resistance="10k"
        footprint="0603"
        manufacturerPartNumber="ERJ3EKF1002V"
        supplierPartNumbers={{ jlcpcb: ["C191124"] }}
        pcbX={-1.5}
        pcbY={2}
        pcbRotation={180}
        schX={-1}
        schY={3}
      />
      <resistor
        name="R2"
        resistance="10k"
        footprint="0603"
        manufacturerPartNumber="ERJ3EKF1002V"
        supplierPartNumbers={{ jlcpcb: ["C191124"] }}
        pcbX={1.5}
        pcbY={2}
        schX={1}
        schY={3}
      />
      <capacitor
        name="C1"
        capacitance="10uF"
        footprint="1206"
        manufacturerPartNumber="CL31B106KOHVPNE"
        supplierPartNumbers={{ jlcpcb: ["C472847"] }}
        pcbX={4.5}
        pcbY={11}
        schX={6}
        schY={2}
      />
      <capacitor
        name="C2"
        capacitance="100nF"
        footprint="0603"
        manufacturerPartNumber="CL10B104KB8WPNC"
        supplierPartNumbers={{ jlcpcb: ["C307348"] }}
        pcbX={4.5}
        pcbY={-11}
        schX={6}
        schY={-2}
      />

      <trace name="HOST_5V" from=".J1 > .pin1" to="net.VBUS_5V" />
      <trace name="SPS30_5V" from=".J2 > .pin1" to="net.VBUS_5V" />
      <trace name="HOST_3V3" from=".J1 > .pin2" to="net.VDD_3V3" />
      <trace name="SCD41_3V3" from=".J3 > .pin1" to="net.VDD_3V3" />
      <trace name="HOST_GND" from=".J1 > .pin3" to="net.GND" />
      <trace name="SPS30_GND" from=".J2 > .pin5" to="net.GND" />
      <trace name="SPS30_I2C_SELECT" from=".J2 > .pin4" to="net.GND" />
      <trace name="SCD41_GND" from=".J3 > .pin2" to="net.GND" />
      <trace name="HOST_SDA" from=".J1 > .pin4" to="net.SDA" />
      <trace name="SPS30_SDA" from=".J2 > .pin2" to="net.SDA" />
      <trace name="SCD41_SDA" from=".J3 > .pin3" to="net.SDA" />
      <trace name="HOST_SCL" from=".J1 > .pin5" to="net.SCL" />
      <trace name="SPS30_SCL" from=".J2 > .pin3" to="net.SCL" />
      <trace name="SCD41_SCL" from=".J3 > .pin4" to="net.SCL" />
      <trace name="SDA_PULLUP" from=".R1 > .pin1" to="net.VDD_3V3" />
      <trace name="SDA_PULLUP_BUS" from=".R1 > .pin2" to="net.SDA" />
      <trace name="SCL_PULLUP" from=".R2 > .pin1" to="net.VDD_3V3" />
      <trace name="SCL_PULLUP_BUS" from=".R2 > .pin2" to="net.SCL" />
      <trace name="SPS30_BULK_CAP_5V" from=".C1 > .pin1" to="net.VBUS_5V" />
      <trace name="SPS30_BULK_CAP_GND" from=".C1 > .pin2" to="net.GND" />
      <trace name="SCD41_CAP_3V3" from=".C2 > .pin1" to="net.VDD_3V3" />
      <trace name="SCD41_CAP_GND" from=".C2 > .pin2" to="net.GND" />
    </schematicsheet>
    <autoroutingphase pcbTracePaths={pcbTracePaths} />
  </board>
)
