import React from "react"
import pcbTracePaths from "./routes/wearable-health-sensor-carrier.json"

export default () => (
  <board
    width="44mm"
    height="32mm"
    title="Wearable Health Sensor Carrier"
    defaultTraceWidth="0.25mm"
    minTraceWidth="0.2mm"
  >
    <schematicsheet
      name="Main"
      displayName="Wearable Health Sensor Carrier"
      sheetIndex={0}
    >
      <net name="VDD_3V3" isForPower />
      <net name="GND" isGround />
      <net name="SDA" />
      <net name="SCL" />
      <net name="INT" />

      <pinheader
        name="J1"
        pinCount={5}
        footprint="pinrow5"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-105-07-G-S"
        supplierPartNumbers={{ jlcpcb: ["C5993812"] }}
        pinLabels={["3V3", "GND", "SDA", "SCL", "INT"]}
        showSilkscreenPinLabels
        pcbX={-14}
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
        pinLabels={["3V3", "GND", "SDA", "SCL", "INT"]}
        showSilkscreenPinLabels
        pcbX={14}
        pcbY={6}
        schX={8}
        schY={4}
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
        pcbX={14}
        pcbY={-6}
        schX={8}
        schY={-4}
      />
      <capacitor
        name="C1"
        capacitance="10uF"
        footprint="1206"
        manufacturerPartNumber="CL31B106KOHVPNE"
        supplierPartNumbers={{ jlcpcb: ["C472847"] }}
        pcbX={0}
        pcbY={0}
        schX={0}
        schY={4}
      />

      <trace name="HOST_3V3" from=".J1 > .pin1" to="net.VDD_3V3" />
      <trace name="PPG_3V3" from=".J2 > .pin1" to="net.VDD_3V3" />
      <trace name="TEMP_3V3" from=".J3 > .pin1" to="net.VDD_3V3" />
      <trace name="C1_3V3" from=".C1 > .pin1" to="net.VDD_3V3" />
      <trace name="HOST_GND" from=".J1 > .pin2" to="net.GND" />
      <trace name="PPG_GND" from=".J2 > .pin2" to="net.GND" />
      <trace name="TEMP_GND" from=".J3 > .pin2" to="net.GND" />
      <trace name="C1_GND" from=".C1 > .pin2" to="net.GND" />
      <trace name="HOST_SDA" from=".J1 > .pin3" to="net.SDA" />
      <trace name="PPG_SDA" from=".J2 > .pin3" to="net.SDA" />
      <trace name="TEMP_SDA" from=".J3 > .pin3" to="net.SDA" />
      <trace name="HOST_SCL" from=".J1 > .pin4" to="net.SCL" />
      <trace name="PPG_SCL" from=".J2 > .pin4" to="net.SCL" />
      <trace name="TEMP_SCL" from=".J3 > .pin4" to="net.SCL" />
      <trace name="HOST_INT" from=".J1 > .pin5" to="net.INT" />
      <trace name="PPG_INT" from=".J2 > .pin5" to="net.INT" />
    </schematicsheet>
    <autoroutingphase pcbTracePaths={pcbTracePaths} />
  </board>
)
