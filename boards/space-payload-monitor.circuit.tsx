import React from "react"
import pcbTracePaths from "./routes/space-payload-monitor.json"

export default () => (
  <board
    width="46mm"
    height="30mm"
    title="Space Payload Bench Monitor"
    defaultTraceWidth="0.25mm"
    minTraceWidth="0.2mm"
  >
    <schematicsheet
      name="Main"
      displayName="Space Payload Bench Monitor"
      sheetIndex={0}
    >
      <net name="3V3" isForPower />
      <net name="GND" isGround />
      <net name="SDA" />
      <net name="SCL" />
      <net name="ALERT" />
      <net name="SHUNT_HIGH" />
      <net name="PAYLOAD_BUS" />
      <net name="TEMP_ADC" />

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
        pinCount={6}
        footprint="pinrow6"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-106-07-G-S"
        pinLabels={["3V3", "GND", "SDA", "SCL", "ALERT", "TEMP_ADC"]}
        showSilkscreenPinLabels
        pcbX={-13}
        pcbY={0}
        schX={-8}
        schY={0}
      />
      <pinheader
        name="J2"
        pinCount={2}
        footprint="pinrow2"
        pitch="2.54mm"
        manufacturerPartNumber="PZ2.54-1*2"
        supplierPartNumbers={{ jlcpcb: ["C5360898"] }}
        pinLabels={["SHUNT_HIGH", "PAYLOAD_BUS"]}
        showSilkscreenPinLabels
        pcbX={14}
        pcbY={7}
        schX={8}
        schY={4}
      />
      <pinheader
        name="J3"
        pinCount={2}
        footprint="pinrow2"
        pitch="2.54mm"
        manufacturerPartNumber="PZ2.54-1*2"
        supplierPartNumbers={{ jlcpcb: ["C5360898"] }}
        pinLabels={["PAYLOAD_BUS", "GND"]}
        showSilkscreenPinLabels
        pcbX={14}
        pcbY={-7}
        schX={8}
        schY={-4}
      />
      <pinheader
        name="J4"
        pinCount={2}
        footprint="pinrow2"
        pitch="2.54mm"
        manufacturerPartNumber="PZ2.54-1*2"
        supplierPartNumbers={{ jlcpcb: ["C5360898"] }}
        pinLabels={["TEMP_ADC", "GND"]}
        showSilkscreenPinLabels
        pcbX={0}
        pcbY={10}
        schX={4}
        schY={-7}
      />
      <resistor
        name="R1"
        resistance="10k"
        footprint="0603"
        manufacturerPartNumber="ERJ3EKF1002V"
        supplierPartNumbers={{ jlcpcb: ["C191124"] }}
        pcbX={6}
        pcbY={10}
        schX={1}
        schY={-7}
      />

      <trace name="U1_A1_ADDRESS" from=".U1 > .pin1" to="net.GND" />
      <trace name="U1_A0_ADDRESS" from=".U1 > .pin2" to="net.GND" />
      <trace name="INA_ALERT" from=".U1 > .pin3" to=".J1 > .pin5" />
      <trace name="INA_SDA" from=".U1 > .pin4" to=".J1 > .pin3" />
      <trace name="INA_SCL" from=".U1 > .pin5" to=".J1 > .pin4" />
      <trace name="INA_VS" from=".U1 > .pin6" to=".J1 > .pin1" />
      <trace name="INA_GND" from=".U1 > .pin7" to="net.GND" />
      <trace name="INA_VBUS" from=".U1 > .pin8" to="net.PAYLOAD_BUS" />
      <trace name="INA_IN_MINUS" from=".U1 > .pin9" to="net.PAYLOAD_BUS" />
      <trace name="INA_IN_PLUS" from=".U1 > .pin10" to="net.SHUNT_HIGH" />
      <trace name="C1_3V3" from=".C1 > .pin1" to=".J1 > .pin1" />
      <trace name="C1_GND" from=".C1 > .pin2" to="net.GND" />
      <trace name="HOST_GND" from=".J1 > .pin2" to="net.GND" />
      <trace name="SHUNT_HIGH_INPUT" from=".J2 > .pin1" to="net.SHUNT_HIGH" />
      <trace name="SHUNT_LOW_INPUT" from=".J2 > .pin2" to="net.PAYLOAD_BUS" />
      <trace name="PAYLOAD_VBUS" from=".J3 > .pin1" to="net.PAYLOAD_BUS" />
      <trace name="PAYLOAD_GND" from=".J3 > .pin2" to="net.GND" />
      <trace name="HOST_TEMP_ADC" from=".J1 > .pin6" to="net.TEMP_ADC" />
      <trace name="NTC_INPUT" from=".J4 > .pin1" to="net.TEMP_ADC" />
      <trace name="NTC_GND" from=".J4 > .pin2" to="net.GND" />
      <trace name="TEMP_PULLUP" from=".R1 > .pin1" to=".J1 > .pin1" />
      <trace name="TEMP_ADC_PULLUP" from=".R1 > .pin2" to="net.TEMP_ADC" />
    </schematicsheet>
    <autoroutingphase pcbTracePaths={pcbTracePaths} />
  </board>
)
