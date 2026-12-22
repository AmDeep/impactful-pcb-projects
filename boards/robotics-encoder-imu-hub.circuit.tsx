import React from "react"
import pcbTracePaths from "./routes/robotics-encoder-imu-hub.json"

export default () => (
  <board
    width="54mm"
    height="38mm"
    title="Robotics Encoder and IMU Hub"
    defaultTraceWidth="0.25mm"
    minTraceWidth="0.2mm"
  >
    <schematicsheet
      name="Main"
      displayName="Robotics Encoder and IMU Hub"
      sheetIndex={0}
    >
      <net name="VDD_3V3" isForPower />
      <net name="GND" isGround />
      <net name="SDA" />
      <net name="SCL" />
      <net name="IMU_INT" />
      <net name="LEFT_A" />
      <net name="LEFT_B" />
      <net name="RIGHT_A" />
      <net name="RIGHT_B" />

      <pinheader
        name="J1"
        pinCount={5}
        footprint="pinrow5"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-105-07-G-S"
        supplierPartNumbers={{ jlcpcb: ["C5993812"] }}
        pinLabels={["3V3", "GND", "SDA", "SCL", "IMU_INT"]}
        showSilkscreenPinLabels
        pcbX={-19}
        pcbY={0}
        schX={-10}
        schY={0}
      />
      <pinheader
        name="J2"
        pinCount={4}
        footprint="pinrow4"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-104-20-G-S"
        supplierPartNumbers={{ jlcpcb: ["C6561576"] }}
        pinLabels={["LEFT_A", "LEFT_B", "RIGHT_A", "RIGHT_B"]}
        showSilkscreenPinLabels
        pcbX={-19}
        pcbY={10}
        schX={-10}
        schY={6}
      />
      <pinheader
        name="J3"
        pinCount={4}
        footprint="pinrow4"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-104-20-G-S"
        supplierPartNumbers={{ jlcpcb: ["C6561576"] }}
        pinLabels={["3V3", "GND", "ENC_A", "ENC_B"]}
        showSilkscreenPinLabels
        pcbX={19}
        pcbY={11}
        schX={10}
        schY={8}
      />
      <pinheader
        name="J4"
        pinCount={4}
        footprint="pinrow4"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-104-20-G-S"
        supplierPartNumbers={{ jlcpcb: ["C6561576"] }}
        pinLabels={["3V3", "GND", "ENC_A", "ENC_B"]}
        showSilkscreenPinLabels
        pcbX={19}
        pcbY={-11}
        schX={10}
        schY={-8}
      />
      <pinheader
        name="J5"
        pinCount={5}
        footprint="pinrow5"
        pitch="2.54mm"
        manufacturerPartNumber="TSW-105-07-G-S"
        supplierPartNumbers={{ jlcpcb: ["C5993812"] }}
        pinLabels={["3V3", "GND", "SDA", "SCL", "INT"]}
        showSilkscreenPinLabels
        pcbX={3}
        pcbY={14}
        schX={4}
        schY={0}
      />
      <resistor
        name="R1"
        resistance="10k"
        footprint="0603"
        manufacturerPartNumber="ERJ3EKF1002V"
        supplierPartNumbers={{ jlcpcb: ["C191124"] }}
        pcbX={-7}
        pcbY={-5}
        pcbRotation={180}
        schX={-5}
        schY={6}
      />
      <resistor
        name="R2"
        resistance="10k"
        footprint="0603"
        manufacturerPartNumber="ERJ3EKF1002V"
        supplierPartNumbers={{ jlcpcb: ["C191124"] }}
        pcbX={-4}
        pcbY={-5}
        pcbRotation={180}
        schX={-2}
        schY={6}
      />
      <resistor
        name="R3"
        resistance="10k"
        footprint="0603"
        manufacturerPartNumber="ERJ3EKF1002V"
        supplierPartNumbers={{ jlcpcb: ["C191124"] }}
        pcbX={-1}
        pcbY={-5}
        schX={1}
        schY={6}
      />
      <resistor
        name="R4"
        resistance="10k"
        footprint="0603"
        manufacturerPartNumber="ERJ3EKF1002V"
        supplierPartNumbers={{ jlcpcb: ["C191124"] }}
        pcbX={2}
        pcbY={-5}
        schX={4}
        schY={6}
      />
      <resistor
        name="R5"
        resistance="10k"
        footprint="0603"
        manufacturerPartNumber="ERJ3EKF1002V"
        supplierPartNumbers={{ jlcpcb: ["C191124"] }}
        pcbX={-7}
        pcbY={5}
        schX={-3}
        schY={-6}
      />
      <resistor
        name="R6"
        resistance="10k"
        footprint="0603"
        manufacturerPartNumber="ERJ3EKF1002V"
        supplierPartNumbers={{ jlcpcb: ["C191124"] }}
        pcbX={-4}
        pcbY={5}
        schX={0}
        schY={-6}
      />
      <capacitor
        name="C1"
        capacitance="10uF"
        footprint="1206"
        manufacturerPartNumber="CL31B106KOHVPNE"
        supplierPartNumbers={{ jlcpcb: ["C472847"] }}
        pcbX={6}
        pcbY={-5}
        schX={6}
        schY={5}
      />

      <trace name="HOST_3V3" from=".J1 > .pin1" to="net.VDD_3V3" />
      <trace name="LEFT_3V3" from=".J3 > .pin1" to="net.VDD_3V3" />
      <trace name="RIGHT_3V3" from=".J4 > .pin1" to="net.VDD_3V3" />
      <trace name="IMU_3V3" from=".J5 > .pin1" to="net.VDD_3V3" />
      <trace name="R1_3V3" from=".R1 > .pin1" to="net.VDD_3V3" />
      <trace name="R2_3V3" from=".R2 > .pin1" to="net.VDD_3V3" />
      <trace name="R3_3V3" from=".R3 > .pin1" to="net.VDD_3V3" />
      <trace name="R4_3V3" from=".R4 > .pin1" to="net.VDD_3V3" />
      <trace name="R5_3V3" from=".R5 > .pin1" to="net.VDD_3V3" />
      <trace name="R6_3V3" from=".R6 > .pin1" to="net.VDD_3V3" />
      <trace name="C1_3V3" from=".C1 > .pin1" to="net.VDD_3V3" />
      <trace name="HOST_GND" from=".J1 > .pin2" to="net.GND" />
      <trace name="LEFT_GND" from=".J3 > .pin2" to="net.GND" />
      <trace name="RIGHT_GND" from=".J4 > .pin2" to="net.GND" />
      <trace name="IMU_GND" from=".J5 > .pin2" to="net.GND" />
      <trace name="C1_GND" from=".C1 > .pin2" to="net.GND" />
      <trace name="HOST_SDA" from=".J1 > .pin3" to="net.SDA" />
      <trace name="IMU_SDA" from=".J5 > .pin3" to="net.SDA" />
      <trace name="SDA_PULLUP" from=".R5 > .pin2" to="net.SDA" />
      <trace name="HOST_SCL" from=".J1 > .pin4" to="net.SCL" />
      <trace name="IMU_SCL" from=".J5 > .pin4" to="net.SCL" />
      <trace name="SCL_PULLUP" from=".R6 > .pin2" to="net.SCL" />
      <trace name="HOST_IMU_INT" from=".J1 > .pin5" to="net.IMU_INT" />
      <trace name="IMU_INT" from=".J5 > .pin5" to="net.IMU_INT" />
      <trace name="LEFT_ENC_A" from=".J2 > .pin1" to="net.LEFT_A" />
      <trace name="LEFT_A_PULLUP" from=".R1 > .pin2" to="net.LEFT_A" />
      <trace name="LEFT_ENC_B" from=".J2 > .pin2" to="net.LEFT_B" />
      <trace name="LEFT_B_PULLUP" from=".R2 > .pin2" to="net.LEFT_B" />
      <trace name="RIGHT_ENC_A" from=".J2 > .pin3" to="net.RIGHT_A" />
      <trace name="RIGHT_A_PULLUP" from=".R3 > .pin2" to="net.RIGHT_A" />
      <trace name="RIGHT_ENC_B" from=".J2 > .pin4" to="net.RIGHT_B" />
      <trace name="RIGHT_B_PULLUP" from=".R4 > .pin2" to="net.RIGHT_B" />
      <trace name="LEFT_MODULE_A" from=".J3 > .pin3" to="net.LEFT_A" />
      <trace name="LEFT_MODULE_B" from=".J3 > .pin4" to="net.LEFT_B" />
      <trace name="RIGHT_MODULE_A" from=".J4 > .pin3" to="net.RIGHT_A" />
      <trace name="RIGHT_MODULE_B" from=".J4 > .pin4" to="net.RIGHT_B" />
    </schematicsheet>
    <autoroutingphase pcbTracePaths={pcbTracePaths} />
  </board>
)
