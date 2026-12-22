# Robotics Encoder and IMU Hub

A low-voltage sensor-interface board for a differential-drive robot. It brings two quadrature encoder modules and one I²C inertial measurement module to a controller through separate, labeled connectors.

## Connections

| Connector | Pin order |
| --- | --- |
| J1 controller | 3.3 V, GND, SDA, SCL, IMU_INT |
| J2 controller encoder signals | LEFT_A, LEFT_B, RIGHT_A, RIGHT_B |
| J3 left encoder | 3.3 V, GND, ENC_A, ENC_B |
| J4 right encoder | 3.3 V, GND, ENC_A, ENC_B |
| J5 IMU module | 3.3 V, GND, SDA, SCL, INT |

R1–R4 provide 10 kΩ pull-ups for open-collector encoder outputs. R5 and R6 provide I²C pull-ups. Remove the relevant resistors if connected modules already provide pull-ups. The host supplies 3.3 V; check that the encoders and IMU module accept this voltage and use compatible logic levels.

This board carries sensor and logic signals only. It is not a motor driver and must not carry motor current. Use a separate, appropriately rated motor driver and power path. Keep encoder wiring away from motor leads where possible; this prototype has no input filtering, ESD protection, or safety certification.

## BOM

See [BOM.csv](BOM.csv). Encoders, IMU, controller, motors, and motor driver are external.
