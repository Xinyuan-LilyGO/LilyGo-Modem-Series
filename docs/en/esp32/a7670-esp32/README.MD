<div align="center" markdown="1">
  <img src="../../../../.github/LilyGo_logo.png" alt="LilyGo logo" width="100"/>
</div>

<h1 align = "center">🌟LilyGo A7670X ESP32 Version🌟</h1>

<div align="center">

[English](./README.MD) | [中文](../../../cn/esp32/a7670-esp32/README.MD)

</div>

## Overview

* This page introduces the hardware parameters related to `LilyGo A7670X ESP32 Version`

### Product

| Product              | SOC            | Flash         | PSRAM         |
| -------------------- | -------------- | ------------- | ------------- |
| [T-A7670E ESP32][1]  | ESP32-WROVER-E | 4MB(Quad-SPI) | 8MB(Quad-SPI) |
| [T-A7670SA ESP32][1] | ESP32-WROVER-E | 4MB(Quad-SPI) | 8MB(Quad-SPI) |
| [T-A7670G ESP32][1]  | ESP32-WROVER-E | 4MB(Quad-SPI) | 8MB(Quad-SPI) |

[1]: https://lilygo.cc/products/t-sim-a7670e?_pos=1&_sid=01b963136&_ss=r&variant=42534734495925

### Modem differences

| SKU  | Model           | Built-in GPS | External GPS      | Phone Call | SMS | Frequency band                                                                              | Note                 |
| ---- | --------------- | ------------ | ----------------- | ---------- | --- | ------------------------------------------------------------------------------------------- |------ |
| Q334 | A7670E-FASE     | ✅          | ❌                 | ✅          | ✅   | LTE-FDD:B1/B3/B5/B7/B8/B20  GSM:900/1800                                                    | GPS Version          |
| Q195 | A7670E-LASE     | ❌          | ❌                 | ✅          | ✅   | LTE-FDD:B1/B3/B5/B7/B8/B20  GSM:900/1800                                                    | With out GPS version |
| Q335 | A7670SA-FASE    | ✅          | ❌                 | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B28/B66  GSM:850/900/1800/1900                                 | GPS Version          |
| Q196 | A7670SA-LASE    | ❌          | ❌                 | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B28/B66  GSM:850/900/1800/1900                                 | With out GPS version |
| Q380 | A7670G-LLSE     | ❌          | ❌                 | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B12/B13/B18/B19/B20/B25/B26/B28/B66  LTE-TDD:B34/B38/B39/B40/B41 GSM:850/900/1800/1900 | With out GPS version |
| Q425 | A7670G-LLSE     | ❌          | [Quectel L76K][2]   | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B12/B13/B18/B19/B20/B25/B26/B28/B66  LTE-TDD:B34/B38/B39/B40/B41 GSM:850/900/1800/1900 | With out GPS version |
| Q436 | A7670E-LNXY-UBL | ❌          | ❌                 | ❌          | ❌   | LTE-FDD:B1/B3/B5/B7/B8/B20                                                                  | Only 4G Version      |

<!-- | A7670E-LNMV     | ❌   | ❌          | ❌   | LTE-FDD:B1/B3/B5/B7/B8/B20                                                                                         | -->
<!-- | A7670G-LABE     | ❌   | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B12/B13/B18/B19/B20/B25/B26/B28/B66 LTE-TDD:B34/B38/B39/B40/B41 GSM:850/900/1800/1900 | -->
<!-- | A7670SA-LASC    | ❌   | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B28/B66  GSM:850/900/1800/1900                                                        | -->

> [!IMPORTANT]
> How to check the specific model version of the modem? Sending AT+SIMCOMATI can return the firmware version and hardware version used.
>
> Please note that whether the GNSS IPEX antenna connector is on the PCB or not depends on the actual modem version. The A7670G modem does not have internal GPS functionality, regardless of whether GPS is included in your order. If you purchased the A7670G with GPS, you will need to use an external GPS module.
> A7670G+GPS(Q425) orders use an external GPS module and can only use [ExternalGPS_A7670G_Only Example](../../../../examples/ExternalGPS_A7670G_Only/ExternalGPS_A7670G_Only.ino). Other GPS examples cannot be used.
> 
> The image below clearly shows that if a GPS module is included on the side, then it's a version with an external GPS module.

<img src="../../../../images/product/png/Q425-T-A7670G-GPS-ESP32.png" alt="T-A7670X-ESP32" width="300" style="border: 0;"/>

[2]: https://www.quectel.com.cn/product/gnss-l76k "L76K"

### PlatformIO Quick Start

1. Install the **CH9102 USB bridge** driver for the first time.
   * [Windows](https://www.wch-ic.com/downloads/CH343SER_ZIP.html)
   * [Mac OS](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)
2. Install [Visual Studio Code](https://code.visualstudio.com/) and [Python](https://www.python.org/)
3. Search for the `PlatformIO` plugin in the `Visual Studio Code` extension and install it.
4. After the installation is complete, you need to restart `Visual Studio Code`
5. After restarting `Visual Studio Code`, select `File` in the upper left corner of `Visual Studio Code` -> `Open Folder` -> select the `LilyGo-Modem-Series` directory
6. Wait for the installation of third-party dependent libraries to complete
7. Click on the `platformio.ini` file, and in the `platformio` column
8. Cancel the `;` symbol in front of the line `default_envs = T-A7670X` and use `T-A7670X` as the default environment
9. Uncomment one of the lines `src_dir = xxxx` to ensure that only one line is valid. For example, to enable `src_dir = examples/ATdebug`, remove the leading `;` symbol and save the file. The ATDebug example will now be compiled.
10. Click the (✔) symbol in the lower left corner to compile
11. Connect the board to the computer USB-C , Micro-USB is used for module firmware upgrade
12. Click (→) to upload firmware
13. Click (plug symbol) to monitor serial output
14. If it cannot be written, or the USB device keeps flashing, please check the **FAQ** below

### Arduino IDE quick start

1. Install the **CH9102 USB bridge** driver for the first time.
   * [Windows](https://www.wch-ic.com/downloads/CH343SER_ZIP.html)
   * [Mac OS](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)
2. Install [Arduino IDE](https://www.arduino.cc/en/software)
3. Install [Arduino ESP32](https://docs.espressif.com/projects/arduino-esp32/en/latest/)
4. Copy all folders in the `lib` directory to the `Sketchbook location` directory. How to find the location of your own libraries, [please see here](https://support.arduino.cc/hc/en-us/articles/4415103213714-Find-sketches-libraries-board-cores-and-other-files-on-your-computer)
    * Windows: `C:\Users\%USERNAME%\Documents\Arduino\libraries`
    * MacOS: `$HOME/Documents/Arduino/libraries`
    * Linux: `$HOME/Arduino/libraries`
5. Open the corresponding example
    * Open the downloaded `LilyGo-Modem-Series`
    * Open `examples`
    * Select the sample file and open the file ending with `ino`
6. In Arduino IDE, select the corresponding board in the tool project and click on the corresponding option in the list below to select

    | Name                                 | Value                                |
    | ------------------------------------ | ------------------------------------ |
    | Board                                | **ESP32 Dev Module**                 |
    | Port                                 | Your port                            |
    | CPU Frequency                        | 240MHZ(WiFi/BT)                      |
    | Core Debug Level                     | None                                 |
    | Erase All Flash Before Sketch Upload | Disable                              |
    | Events Run On                        | Core1                                |
    | Flash Frequency                      | 80MHZ                                |
    | Flash Mode                           | QIO                                  |
    | Flash Size                           | **4MB(32Mb)**                        |
    | JTAG Adapter                         | Disabled                             |
    | Arduino Runs On                      | Core1                                |
    | Partition Scheme                     | **Huge APP (3MB No OTA/1MB SPIFFS)** |
    | PSRAM                                | **Enable**                           |
    | Upload Speed                         | 921600                               |
    | Programmer                           | **Esptool**                          |

     * `Partition Scheme` Please select according to the actual application. For example, select **Huge APP (3MB No OTA/1MB SPIFFS)** , For more partitioning schemes, please see [here](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-guides/partition-tables.html)

7. In the open sketch, select the `utilities.h` file and uncomment the line `// #define LILYGO_T_A7670X`. Delete the `//` and save the file to use this board as the default configuration.

   ![board_select](../../../static/board_select.jpg)

8. Upload sketch

> [!IMPORTANT]
>
> 1. Do not use USB-C to USB-C to power the motherboard. Please use USB-A to USB-C to power the motherboard. The USB-C port on the Apple computer cannot directly power the motherboard.
> 2. Unable to upload any code? Please see the FAQ below
> 3. When opening the Arduino IDE, you will be prompted that there are new libraries that can be updated. Please do not click update. There is no guarantee that it can be compiled, run, etc. after the update. Make sure that the board is running normally before deciding whether to update. You have to Know that problems may occur after updating due to library differences, or the default configuration (such as TinyGSM) will be overwritten.
> 4. If it runs abnormally after the update, please follow Article 4 of the Arduino Quick Start to delete the directory in libraries, and drag the folder in lib into the libraries directory again.

### 📍 Pins Map

| Name                                 | GPIO NUM | Free |
| ------------------------------------ | -------- | ---- |
| Peripheral power control             | 12       | ❌    |
| Modem TX                             | 26       | ❌    |
| Modem RX                             | 27       | ❌    |
| Modem PWR                            | 4        | ❌    |
| Modem RESET                          | 5        | ❌    |
| Modem RING                           | 33       | ❌    |
| Modem DTR                            | 25       | ❌    |
| SD SCK                               | 14       | ❌    |
| SD MISO                              | 2        | ❌    |
| SD MOSI                              | 15       | ❌    |
| SD CS                                | 13       | ❌    |
| Battery ADC Pin                      | 35       | ❌    |
| Solar ADC Pin                        | 36       | ❌    |
| Default SDA                          | 21       | ✅️    |
| Default SCL                          | 22       | ✅️    |
| GNSS Tx    (A7670G-GPS Version Only) | 21       | ❌    |
| GNSS Rx    (A7670G-GPS Version Only) | 22       | ❌    |
| GNSS PPS   (A7670G-GPS Version Only) | 23       | ❌    |
| GNSS WakeUp(A7670G-GPS Version Only) | 19       | ❌    |

* Peripheral power control pin. When using SD or modem, this GPIO must be set to high level, otherwise these functions cannot be used.
* ESP32 models GPIO33 and above can only be set as input, not output
* The A7670G-GPS version 21/22 is already in use and cannot be used as SDA/SCL. It is recommended to use other GPIOs as alternatives.
* **GNSS WakeUp** : Low level enters Standby mode, high level enters operating mode.
* **GNSS PPS**: 1 pulse per second

> [!IMPORTANT]
> ESP32 version Since the SD card uses IO2 as CS, you cannot upload software in the Arduino IDE when you insert the SD card, so you must remove the SD card when uploading new code
>
> GPIO4(PWRKEY),GPIO26(TX),GPIO27(RX), is exposed on the header pins. Do not connect any wires to the GPIO4 position on the header pins; keep it unconnected.
>
> GPIO5 (Modem RST) is exposed on the header. Do not connect any wires to the GPIO5 position on the header; keep it disconnected.
>

### ⚡ Electrical parameters

| Features                        | Details                                                  |
| ------------------------------- | -------------------------------------------------------- |
| USB-C Input Voltage            | 5V                                                       |
| ⚡Solar Input Voltage            | 5~6V                                                     |
| ⚡USB-C/Solar Charge Max Current | 500mA                                                    |
| 🔋Battery Voltage                | 3.7V                                                     |
| 🔋Battery Type                   | Single-cell rechargeable Li-ion/LiPo (4.2 V full-charge) |
| 📍**VBUS** ( Pin header)         | 5V                                                       |
| 📍**VBAT** ( Pin header)         | 4.2V                                                     |

> [!IMPORTANT]
>
> Do not use or charge LiFePO4 batteries, or any battery with a full-charge voltage other than 4.2 V, in this device. This device supports only single-cell rechargeable Li-ion/LiPo batteries with a 4.2 V full-charge voltage.
>
> The Solar interface and the USB-C port can both be present; the motherboard will prioritize the USB connection for power supply.
>

> [!TIP]
>
> 1. The onboard JST2.0 interface is only used to connect the solar panel to charge the battery, and cannot provide power to the board from this interface
> 2. It is recommended to use a solar panel with an output voltage of 6V or 5V and a power of about 5-10W. Solar energy can only charge the battery. Without the battery, the panel cannot supply power.
> Please note that this is only a suggestion. It is not necessary to use a 5-10W solar panel. 1W is also acceptable.
> The size of the solar panel determines the current and speed of solar charging. Please note that depending on the environment,
> the sunshine time may not exceed one hour per day. At this time, if the solar panel is too small and the light is not sufficient, it cannot be charged.
> 3. Connect the VBUS pin to the USB-C power supply. If USB-C is present, the VBUS voltage is equal to the USB-C voltage. If USB-C is not present, there is no voltage on VBUS.
> 4. Connect the VBAT pin to the positive terminal of the battery. This pin can be used to connect an external battery directly to the VBAT pin. When using an external battery, it is best not to connect the battery to the development board's 18650 battery holder unless the battery's parameters are similar to the external battery. Batteries connected to the VBAT pin can be charged using the onboard charge management.
> 5. The VBUS pin is the only interface besides the battery that supplies power to the board; there is no other way.
> 6. The USB/VBUS pin input must be capable of providing a peak current of at least 2A, and the voltage must not drop below 5V, otherwise it will trigger a low-voltage automatic shutdown.

### ⚡Battery Protector Description

| Features                | Details    |
| ----------------------- | ---------- |
| Over-Voltage Threshold  | 4.30V      |
| Under-Voltage Threshold | 2.4V       |
| Over-Discharge Current  | 3A         |
| ChipName                | [DW06D][2] |

> [!IMPORTANT]
>
> The board may reset and restart the device when switching between USB and battery. This is normal, as the board does not have a seamless power switching solution.
>
> This behavior cannot be affected by software settings.
>

### Button Description

| Button              | Function                            |
| ------------------- | ----------------------------------- |
| IO0(Close to esp)   | Customizable function/Download mode |
| RST                 | Reset devices button                |
| BOT(Close to modem) | Modem Upgrade mode                  |

* Press and hold the IO0 button before powering on. The board is now in waiting mode for downloading.
* Before powering on, keep the BOT button pressed to put the modem into firmware update mode.
* The above naming method is subject to the board silk screen printing

### Antenna Description

|      | Function                     |
| ---- | ---------------------------- |
| SIM  | LTE Main antenna interface   |
| GNSS | GPS active antenna interface |

* The above naming method is subject to the board silk screen printing

### LED Description

| FUNCTION            | COLOR                           |
| ------------------- | ------------------------------- |
| MODEM STATUS        | RED   (Near the modem)          |
| MODEM NETWORK STATE | RED   (Near the modem)          |
| CHARGE LED          | BLUE  (Near the battery switch) |
| CHARGE DONE LED     | BLUE  (Near the battery switch) |

* Modem Status light and network status led cannot be turned off

### Resource

* [GPS Antenna](../../../../datasheet/GPS%20Antenna%20Specifications.pdf)
* [LTE Antenna](../../../../datasheet/LTE%20Antenna%20Specifications.pdf)
* [T-A7670X Schematic](../../../../schematic/esp32/T-A7670X-V1.4.pdf)
* [L76K GPS Module Schematic](../../../../schematic/shield/Extern-GPS-Module.pdf)
* [SIMCOM official A7670X All Datasheet](https://cn.simcom.com/product/A7670X.html)
* [For A7670X series documentation, please visit the datasheet directory.](../../../../datasheet/A7670X/)
* [Board dimensions](../../../../dimensions/esp32/T-A760X-ESP32.dxf)
* [Case](../../../../dimensions/esp32/T-A7670X-Shell+GPS.7z)
* [L76K GPS Module datasheet](../../../../datasheet/GPS/)

### FAQ

* **ESP32 (V1.x) version T-A7670X  known issue**
  1. When using battery power mode, BOARD_POWERON_PIN (IO12) must be set to a high level after ESP32 starts, otherwise a reset will occur.
  2. Modem cannot be put into sleep mode when powered by USB-C. For a solution, see [here](https://github.com/Xinyuan-LilyGO/LilyGO-T-A76XX/blob/main/examples/ModemSleep/README.MD)

* **If the above method still fails to upload the sketch, please follow the method below to test whether the USB2TTL communication is normal.**
  1. Connect USB-C to PC
  2. Open the serial monitor and adjust the baud rate to 115200
  3. Press the RST button on the board to restart
  4. If you can see the startup information, it means that the USB2TTL communication is normal. If nothing is displayed in the serial monitor, it may be that the USB2TTL bridge is damaged

* **Upgrade modem firmware**
  1. [T-A76XX Upgrade docs](../../../../docs/update_fw.md) / [Video](https://youtu.be/AZkm-Z7mKn8)

* **Unable to detect SIMCard?**
   1. Need to insert the SIMCard into the board first and then power on to detect the SIM card. If the order is reversed, it will report that the SIMCard cannot be detected.

* **Can't upload any sketch，Please enter the upload mode manually.**
   1. Connect the board via the USB cable
   2. Press and hold the **IO0** button , While still pressing the **IO0** button
   3. Press **RST** button
   4. Release the **RST** button
   5. Release the **IO0** button
   6. Upload sketch

* **What the onboard switch does**
  1. When using the internal battery pack, the switch will work normally to power/power down the board. However, if an external battery pack is used and connected to the VBAT pin, the switch will be bypassed, meaning the only way to shut down is to disconnect the battery.
  2. The switch is only for battery power and has no effect when plugged into USB

* **About VBUS Pin**
  1. VBUS Pin and USB-C are on the same line. Only when USB-C is connected, VBUS has voltage
  2. When only the battery is connected, VBUS has no voltage output
  3. If you want to connect an external power supply without connecting USB-C, VBUS Pin is the only voltage input pin. Please note that the maximum input of VBUS Pin is 5V, do not exceed 5V

* **How to use voice call example?**
  1. Voice calls require external welding of the condenser microphone and speaker. Generally, the board silk screen is marked SPK. The speaker needs to be welded, and the MIC silk screen position needs to weld the condenser microphone. , **T-A7670** the microphone and speaker connections are located [issue/130](https://github.com/Xinyuan-LilyGO/LilyGO-T-A76XX/issues/130)

* Can other GPS antennas be used?
  1. The external GPS antenna must be an active GPS antenna with a 3.3V power supply. For example, the [MK-76](https://www.rfmw.com/datasheets/sanav/mk-76.pdf) supports 2.5-5.5V and is compatible. Most active GPS antennas support 2.5-5.5V power. Please refer to the GPS antenna datasheet for details.

* **How to use the LoRa expansion board with the T-A7670?**
  1. The [Lora expansion](https://lilygo.cc/products/ttgo-accessories-shield-lora-868-915-mhz) board cannot be used simultaneously with the T-A7670G+L76K GPS; other versions can.
  1. To use with the T-A7670, the RST resistor on the modem needs to be removed,See [issue/160](https://github.com/Xinyuan-LilyGO/LilyGo-Modem-Series/issues/160)

[2]: https://item.szlcsc.com/datasheet/DW06D%252FJ/83278.html?spm=sc.it.pdf.fd___sc.gbn.xh1.zy.n&lcsc_vid=QgRWVldWE1dZAwECQFUMVgYHFFRdXlxWRlELVFQFTgMxVlNTT1hdUldfQ1JeXjsOAxUeFF5JWBYZEEoEHg8JSQcJGk4%3D
