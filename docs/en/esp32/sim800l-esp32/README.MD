
<div align="center" markdown="1">
  <img src="../../../.github/LilyGo_logo.png" alt="LilyGo logo" width="100"/>
</div>

<h1 align = "center">🌟LilyGo T-Call SIM800L🌟</h1>

<div align="center">

<!-- [English](./README.MD) | [中文](../../../cn/esp32s3/a7608x-s3/README.MD) -->

</div>

## Overview

* This page introduces the hardware parameters related to `LilyGo T-Call SIM800L`

### Product

| SKU     | Product             | SOC            | Flash         | PSRAM         | Model   | GPS | Phone Call | SMS | Frequency band           |
| ------- | ------------------- | -------------- | ------------- | ------------- | ------- | --- | ---------- | --- | ------------------------ |
| Q103    | [T-Call SIM800L][1] | ESP32-WROVER-E | 4MB(Quad-SPI) | 8MB(Quad-SPI) | SIM800L | ❌   | ✅          | ✅   | GSM:850/900/1800/1900MHz |
| Q103-01 | [T-Call SIM800L][1] | ESP32-WROVER-E | 16MB(Quad-SPI) | 8MB(Quad-SPI) | SIM800L | ❌   | ✅          | ✅   | GSM:850/900/1800/1900MHz |

[1]: https://lilygo.cc/products/t-call-v1-4

### 📍 Pins Map

| Name               | GPIO NUM | Free |
| ------------------ | -------- | ---- |
| Modem PowerControl | 23       | ❌    |
| Modem TX           | 27       | ❌    |
| Modem RX           | 26       | ❌    |
| Modem PWRKEY       | 4        | ❌    |
| Modem RST          | 5        | ❌    |
| Modem DTR          | 32       | ❌    |
| Modem RING         | 33       | ❌    |
| Board LED          | 13       | ❌    |
| SDA                | 21       | ❌    |
| SCL                | 22       | ❌    |
| BATTERY ADC        | 35       | ❌    |

> [!TIP]
> The modem power control pin, GPIO23, must be set to HIGH when using the modem.

### ⚡ Electrical parameters

| Features                 | Details                                                  |
| ------------------------ | -------------------------------------------------------- |
| USB-C Input Voltage      | 5V                                                       |
| USB-C Charge Max Current | Max 2000mA                                               |
| Battery Voltage          | 3.7V                                                     |
| Battery Type             | Single-cell rechargeable Li-ion/LiPo (4.2 V full-charge) |
| **VIN** ( Pin header)    | 5V                                                       |
| **VBAT** ( Pin header)   | 4.2V                                                     |
