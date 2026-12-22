import React from "react"
import pcbTracePaths from "./routes/water-quality-interface.json"

export default () => (
  <board
    width="32mm"
    height="22mm"
    title="Water Quality Module Interface"
    defaultTraceWidth="0.25mm"
    minTraceWidth="0.2mm"
  >
    <schematicsheet
      name="Main"
      displayName="Water Quality Module Interface"
      sheetIndex={0}
    >
      <net name="VDD_3V3" isForPower />
      <net name="GND" isGround />
      <net name="SDA" />
      <net name="SCL" />

      <pinheader
        name="J1"
        pinCount={4}
        footprint="pinrow4"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-104-20-G-S"
        supplierPartNumbers={{ jlcpcb: ["C6561576"] }}
        pinLabels={["3V3", "GND", "SDA", "SCL"]}
        showSilkscreenPinLabels
        pcbX={-9}
        pcbY={0}
        schX={-6}
        schY={0}
      />
      <pinheader
        name="J2"
        pinCount={4}
        footprint="pinrow4"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-104-20-G-S"
        supplierPartNumbers={{ jlcpcb: ["C6561576"] }}
        pinLabels={["3V3", "GND", "SDA", "SCL"]}
        showSilkscreenPinLabels
        pcbX={9}
        pcbY={0}
        schX={6}
        schY={0}
      />
      <resistor
        name="R1"
        resistance="10k"
        footprint="0603"
        manufacturerPartNumber="ERJ3EKF1002V"
        supplierPartNumbers={{ jlcpcb: ["C191124"] }}
        pcbX={-1.5}
        pcbY={3}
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
        pcbY={3}
        schX={1}
        schY={3}
      />

      <trace name="HOST_3V3" from=".J1 > .pin1" to="net.VDD_3V3" />
      <trace name="MODULE_3V3" from=".J2 > .pin1" to="net.VDD_3V3" />
      <trace name="HOST_GND" from=".J1 > .pin2" to="net.GND" />
      <trace name="MODULE_GND" from=".J2 > .pin2" to="net.GND" />
      <trace name="HOST_SDA" from=".J1 > .pin3" to="net.SDA" />
      <trace name="MODULE_SDA" from=".J2 > .pin3" to="net.SDA" />
      <trace name="HOST_SCL" from=".J1 > .pin4" to="net.SCL" />
      <trace name="MODULE_SCL" from=".J2 > .pin4" to="net.SCL" />
      <trace name="SDA_PULLUP" from=".R1 > .pin1" to="net.VDD_3V3" />
      <trace name="SDA_PULLUP_BUS" from=".R1 > .pin2" to="net.SDA" />
      <trace name="SCL_PULLUP" from=".R2 > .pin1" to="net.VDD_3V3" />
      <trace name="SCL_PULLUP_BUS" from=".R2 > .pin2" to="net.SCL" />
    </schematicsheet>
    <autoroutingphase pcbTracePaths={pcbTracePaths} />
  </board>
)
