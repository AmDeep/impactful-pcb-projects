import React from "react"
import pcbTracePaths from "./routes/solar-current-monitor.json"

export default () => (
  <board
    width="36mm"
    height="22mm"
    title="Solar DC Current Monitor"
    defaultTraceWidth="0.25mm"
    minTraceWidth="0.2mm"
  >
    <schematicsheet
      name="Main"
      displayName="Solar DC Current Monitor"
      sheetIndex={0}
    >
      <net name="3V3" isForPower />
      <net name="GND" isGround />
      <net name="SDA" />
      <net name="SCL" />
      <net name="ALERT" />
      <net name="SHUNT_HIGH" />
      <net name="BUS_LOW" />

      <chip
        name="U1"
        footprint="tssop10_w3mm_p0.5mm"
        manufacturerPartNumber="INA226AIDGSR"
        pinLabels={{
          pin1: "A1",
          pin2: "A0",
          pin3: "ALERT",
          pin4: "SDA",
          pin5: "SCL",
          pin6: "VS",
          pin7: "GND",
          pin8: "VBUS",
          pin9: "IN_MINUS",
          pin10: "IN_PLUS",
        }}
        pinAttributes={{
          A1: { mustBeConnected: true },
          A0: { mustBeConnected: true },
          ALERT: { mustBeConnected: true },
          SDA: { capabilities: ["i2c_sda"], mustBeConnected: true },
          SCL: { capabilities: ["i2c_scl"], mustBeConnected: true },
          VS: { requiresPower: true, shouldHaveDecouplingCapacitor: true },
          GND: { requiresGround: true },
          VBUS: { mustBeConnected: true },
          IN_MINUS: { mustBeConnected: true },
          IN_PLUS: { mustBeConnected: true },
        }}
        pcbX={0}
        pcbY={0}
        schX={0}
        schY={0}
      />
      <capacitor
        name="C1"
        capacitance="100nF"
        footprint="0603"
        manufacturerPartNumber="CL10B104KB8WPNC"
        supplierPartNumbers={{ jlcpcb: ["C307348"] }}
        pinAttributes={{
          pin1: { requiresPower: true },
          pin2: { requiresGround: true },
        }}
        pcbX={3.5}
        pcbY={-2.5}
        schX={3}
        schY={3}
      />
      <pinheader
        name="J1"
        pinCount={5}
        footprint="pinrow5"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-105-07-G-S"
        supplierPartNumbers={{ jlcpcb: ["C5993812"] }}
        pinLabels={["3V3", "GND", "SDA", "SCL", "ALERT"]}
        showSilkscreenPinLabels
        pcbX={-10.5}
        pcbY={0}
        schX={-7}
        schY={0}
      />
      <pinheader
        name="J2"
        pinCount={2}
        footprint="pinrow2"
        pitch="2.54mm"
        manufacturerPartNumber="PZ2.54-1*2"
        supplierPartNumbers={{ jlcpcb: ["C5360898"] }}
        pinLabels={["SHUNT_HIGH", "SHUNT_LOW"]}
        showSilkscreenPinLabels
        pcbX={10.5}
        pcbY={0}
        schX={7}
        schY={0}
      />

      <trace name="U1_A1_ADDRESS" from=".U1 > .pin1" to="net.GND" />
      <trace name="U1_A0_ADDRESS" from=".U1 > .pin2" to="net.GND" />
      <trace name="INA_ALERT" from=".U1 > .pin3" to=".J1 > .pin5" />
      <trace name="INA_SDA" from=".U1 > .pin4" to=".J1 > .pin3" />
      <trace name="INA_SCL" from=".U1 > .pin5" to=".J1 > .pin4" />
      <trace name="INA_VS" from=".U1 > .pin6" to=".J1 > .pin1" />
      <trace name="INA_GND" from=".U1 > .pin7" to=".J1 > .pin2" />
      <trace name="INA_VBUS" from=".U1 > .pin8" to="net.BUS_LOW" />
      <trace name="INA_IN_MINUS" from=".U1 > .pin9" to="net.BUS_LOW" />
      <trace name="INA_IN_PLUS" from=".U1 > .pin10" to="net.SHUNT_HIGH" />
      <trace name="C1_3V3" from=".C1 > .pin1" to=".J1 > .pin1" />
      <trace name="C1_GND" from=".C1 > .pin2" to=".J1 > .pin2" />
      <trace name="SHUNT_HIGH_INPUT" from=".J2 > .pin1" to="net.SHUNT_HIGH" />
      <trace name="SHUNT_LOW_INPUT" from=".J2 > .pin2" to="net.BUS_LOW" />
    </schematicsheet>
    <autoroutingphase pcbTracePaths={pcbTracePaths} />
  </board>
)
