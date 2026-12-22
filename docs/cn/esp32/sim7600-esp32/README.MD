<div align="center">

[English](../../../en/esp32/sim7600-esp32/README.MD) | [中文](./README.MD)

</div>

<div align="center" markdown="1">
  <img src="../../../../.github/LilyGo_logo.png" alt="LilyGo logo" width="100"/>
</div>

<h1 align = "center">🌟LilyGo SIM7600X ESP32 版本🌟</h1>

## 概述

* 本页介绍 `LilyGo SIM7600X ESP32 版本`

### 产品

| 产品               | SOC            | Flash         | PSRAM         |
| --------------------- | -------------- | ------------- | ------------- |
| [T-SIM7600X ESP32][1] | ESP32-WROVER-E | 4MB(Quad-SPI) | 8MB(Quad-SPI) |

[1]: https://lilygo.cc/products/t-SIM7600

### 模块差异

| 型号         | GPS | 电话 | SMS | 频段                                                                                                                                     |
| ------------- | --- | ---------- | --- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| SIM7600G-H R2 | ✅   | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B12/B13/B18/B19/B20/B25/B26/B28/B66 LTE-TDD:B34/B38/B39/B40/B41 WCDMA:B1/B2/B4/B5/B6/B8/B19  GSM:850/900/1800/1900MHz |

* 语音通话版本需要购买带音频解码器的版本，否则无法进行语音通话。

> [!IMPORTANT]
> 如何检查模块的具体型号版本？发送 AT+SIMCOMATI 可以返回使用的固件版本和硬件版本。
>

### PlatformIO 快速入门

1. 首次使用需安装 **CH9102 USB 桥接** 驱动。
   * [Windows](https://www.wch-ic.com/downloads/CH343SER_ZIP.html)
   * [Mac OS](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)
2. 安装 [Visual Studio Code](https://code.visualstudio.com/) 和 [Python](https://www.python.org/)
3. 在 `Visual Studio Code` 扩展中搜索 `PlatformIO` 插件并安装。
4. 安装完成后，需要重启 `Visual Studio Code`
5. 重启 `Visual Studio Code` 后，选择左上角的 `文件` -> `打开文件夹` -> 选择 `LilyGo-Modem-Series` 目录
6. 等待第三方依赖库安装完成
7. 点击 `platformio.ini` 文件，在 `platformio` 栏中
8. 删除以下行前的 `;` 符号 `default_envs = T-SIM7600X`，并使用 `T-SIM7600X` 作为默认环境
9. 取消注释 `src_dir = xxxx` 中的一行，确保只有一行有效。例如，要启用 `src_dir = examples/ATdebug`，删除前面的 `;` 符号并保存文件。现在将编译 ATDebug 示例。
10. 点击左下角的 (✔) 符号进行编译
11. 通过 USB-C 将开发板连接到电脑
12. 点击 (→) 上传固件
13. 点击（插头符号）监控串口输出
14. 如果无法写入，或 USB 设备持续闪烁，请查看下方的 **常见问题**

### Arduino IDE 快速入门

1. 首次使用需安装 **CH9102 USB 桥接** 驱动。
   * [Windows](https://www.wch-ic.com/downloads/CH343SER_ZIP.html)
   * [Mac OS](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)
2. 安装 [Arduino IDE](https://www.arduino.cc/en/software)
3. 安装 [Arduino ESP32](https://docs.espressif.com/projects/arduino-esp32/en/latest/)
4. 将 `lib` 目录中的所有文件夹复制到 `草图簿位置` 目录。如何找到您自己的库位置，[请查看这里](https://support.arduino.cc/hc/en-us/articles/4415103213714-Find-sketches-libraries-board-cores-and-other-files-on-your-computer)
    * Windows: `C:\Users\%USERNAME%\Documents\Arduino\libraries`
    * MacOS: `$HOME/Documents/Arduino/libraries`
    * Linux: `$HOME/Arduino/libraries`
5. 打开相应的示例
    * 打开下载的 `LilyGo-Modem-Series`
    * 打开 `examples`
    * 选择示例文件并打开以 `ino` 结尾的文件
6. 在 Arduino IDE 中，在工具项目中选择相应的开发板，点击下方列表中的相应选项进行选择

    | 名称                                 | 值                                |
    | ------------------------------------ | ------------------------------------ |
    | 开发板                                | **ESP32 Dev Module**                 |
    | 端口                                 | 您的端口                            |
    | CPU 频率                        | 240MHZ(WiFi/BT)                      |
    | 核心调试级别                     | 无                                 |
    | 上传草图前擦除全部 Flash | 禁用                              |
    | 事件运行于                        | Core1                                |
    | Flash 频率                      | 80MHZ                                |
    | Flash 模式                           | QIO                                  |
    | Flash 大小                           | **4MB(32Mb)**                        |
    | JTAG 适配器                         | 禁用d                             |
    | Arduino 运行于                      | Core1                                |
    | 分区方案                     | **Huge APP (3MB No OTA/1MB SPIFFS)** |
    | PSRAM                                | **启用**                           |
    | 上传速度                         | 921600                               |
    | 编程器                           | **Esptool**                          |

     * `分区方案` 请根据实际应用选择。例如选择 **Huge APP (3MB No OTA/1MB SPIFFS)** , 更多分区方案请查看[这里](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-guides/partition-tables.html)

7. 在打开的草图中选择 `utilities.h` 文件，取消以下行的注释 `// #define LILYGO_T_SIM7600X`. 删除 `//` 并保存文件，将此开发板设为默认配置。

   ![board_select](../../../static/board_select.jpg)

8. 上传 sketch

> [!IMPORTANT]
>
> 1. 请勿使用 USB-C 转 USB-C 为主板供电。请使用 USB-A 转 USB-C 为主板供电。Apple 电脑的 USB-C 端口无法直接为主板供电。
> 2. 无法上传任何代码？请查看下方的常见问题
> 3. 打开 Arduino IDE 时，会提示有新的库可以更新。请点击不更新。更新后无法保证能够编译、运行等。请确保开发板正常运行后再决定是否更新。要知道由于库的差异，更新后可能会出现问题，或者默认配置（如 TinyGSM）将被覆盖。
> 4. 如果更新后运行异常，请按照 Arduino 快速入门第 4 条删除 libraries 中的目录，并将 lib 中的文件夹重新拖入 libraries 目录。

### DIP 拨码开关

<img src="../../../en/esp32/sim7600-esp32/images/DIP-SWITCH.png" alt="ESP 编程模式" width="480" style="border: 0;"/>

### DIP 拨码开关原理图

<img src="../../../en/esp32/sim7600-esp32/images/DIP.png" alt="ESP 编程模式" width="480" style="border: 0;"/>

| 名称  | GPIO 编号 | ON                         | OFF                 |
| ----- | -------- | -------------------------- | ------------------- |
| Pin 1 | 27       | 连接到 ESP             | 断开与 ESP 的连接 |
| Pin 2 | 26       | 连接到 ESP             | 断开与 ESP 的连接 |
| Pin 3 | NC       | 未连接                 | 未连接          |
| Pin 4 | PWRKEY   | 由 ESP 控制上电 | 上电启动      |

#### ESP 编程模式

<img src="../../../en/esp32/sim7600-esp32/images/TTL.png" alt="ESP 编程模式" width="240" style="border: 0;"/>

* 将 P1~P2 切换到 ON，并将调制解调器的 RX/TX 连接到 ESP。
* 将 P4 切换到 OFF，使 ESP 控制调制解调器。

#### USB 调制解调器模式

<img src="../../../en/esp32/sim7600-esp32/images/USB.png" alt="USB 调制解调器模式" width="240" style="border: 0;"/>

* 将 P1~P2 切换到 OFF，断开调制解调器 RX/TX 与 ESP 的连接。
* 将 P4 切换到 ON，使调制解调器上电自动启动，无需 ESP 控制其上电。

* USB 调制解调器模式用于将调制解调器连接到电脑，以更新固件或使用拨号上网。

### 📍 引脚图

| 名称            | GPIO 编号     | 可用 |
| --------------- | ------------ | ---- |
| 调制解调器 TX        | 27           | ❌    |
| 调制解调器 RX        | 26           | ❌    |
| 调制解调器 PWRKEY    | 4            | ❌    |
| 调制解调器 RING      | 33           | ❌    |
| 调制解调器 DTR       | 32           | ❌    |
| 调制解调器飞行模式    | 25           | ❌    |
| 调制解调器状态    | 34           | ❌    |
| 开发板 LED       | 12           | ❌    |
| SD SCK          | 14           | ❌    |
| SD MISO         | 2            | ❌    |
| SD MOSI         | 15           | ❌    |
| SD CS           | 13           | ❌    |
| 电池 ADC 引脚 | 35           | ❌    |
| 太阳能 ADC 引脚   | 36           | ❌    |
| GPS 使能     | 调制解调器 AUXVDD | ❌    |
| 默认 SDA     | 21           | ✅️    |
| 默认 SCL     | 22           | ✅️    |

* 连接网络时必须将 调制解调器飞行模式 引脚设置为高电平，否则将处于离线模式，无法连接蜂窝网络。
* 外设电源控制引脚。使用 SD 或 调制解调器时，必须将此 GPIO 设置为高电平，否则这些功能无法使用。
* ESP32 型号 GPIO33 及以上只能设置为输入，不能设置为输出

> [!IMPORTANT]
> ESP32 版本由于 SD 卡使用 IO2 作为 CS，插入 SD 卡时无法在 Arduino IDE 中上传软件，因此上传新代码时必须取出 SD 卡
>
> GPIO4(PWRKEY)、GPIO26(TX)、GPIO27(RX) 已引出到排针。请勿在排针 GPIO4 位置连接导线，保持未连接。
>
> GPIO25（调制解调器飞行模式）已引出到排针。请勿在排针 GPIO25 位置连接导线，保持断开。
>
> GPIO32（调制解调器 DTR）已引出到排针。请勿在排针 GPIO32 位置连接导线，保持断开。
>
> GPIO33（调制解调器 RI）已引出到排针。请勿在排针 GPIO33 位置连接导线，保持断开。

### ⚡ 电气参数

| 特性                        | 详情 |
| ------------------------------- | ------- |
| USB-C 输入电压            | 5V      |
| ⚡太阳能输入电压            | 5~6V    |
| ⚡USB-C/太阳能充电最大电流 | 500mA   |
| 🔋电池电压                | 3.7V    |
| 🔋电池类型                | 仅限单节可充电锂离子/锂聚合物（Li-ion/LiPo）电池（充满电压 4.2 V） |
| 📍**VBUS** ( 排针)         | 5V      |
| 📍**VBAT** ( 排针)         | 4.2V    |

> [!IMPORTANT]
>
> 请勿在本设备中使用或充电磷酸铁锂（LiFePO4）电池，或任何充满电压不是 4.2 V 的电池；本设备仅支持充满电压为 4.2 V 的单节可充电锂离子/锂聚合物电池。
>
> Solar接口和USB-C两者可以同时存在.主板会优先选择USB端供电
>

> [!TIP]
>
> 1. 板载 JST2.0 接口仅用于连接太阳能板为电池充电，不能通过此接口为开发板供电
> 2. 建议使用输出电压为 6V 或 5V、功率约 5-10W 的太阳能板。太阳能只能为电池充电。没有电池时，太阳能板无法供电。
> 请注意，这只是一个建议。不一定要使用 5-10W 的太阳能板。1W 也可以使用。
> 太阳能板的大小决定了太阳能充电的电流和速度。请注意，根据环境不同，
> 每天的日照时间可能不超过一小时。此时，如果太阳能板太小且光线不足，则无法充电。
> 3. 将 VBUS 引脚连接到 USB-C 电源。如果 USB-C 存在，VBUS 电压等于 USB-C 电压。如果 USB-C 不存在，VBUS 上没有电压。
> 4. 将 VBAT 引脚连接到电池正极。此引脚可用于直接将外部电池连接到 VBAT 引脚。使用外部电池时，除非电池参数与外部电池相似，否则最好不要将电池连接到开发板的 18650 电池座。连接到 VBAT 引脚的电池可以使用板载充电管理进行充电。
> 5. VBUS 引脚是除电池外唯一为开发板供电的接口；没有其他方式。
> 6. USB/VBUS 引脚输入必须能够提供至少 2A 的峰值电流，且电压不得低于 5V，否则将触发低压自动关机。

### ⚡电池保护

| 特性                | 详情    |
| ----------------------- | ---------- |
| 过压阈值  | 4.30V      |
| 欠压阈值 | 2.5V       |
| 过放电流  | 3A         |
| 芯片名称                | [DW01V][2] |

> [!IMPORTANT]
>
> 在 USB 和电池之间切换时，开发板可能会重置并重启设备。这是正常的，因为开发板没有无缝电源切换解决方案。
>
> 此行为不受软件设置的影响。
>

### 按钮说明

| 按钮              | 功能                                                                             |
| ------------------- | ------------------------------------------------------------------------------------ |
| RST（靠近调制解调器） | 复位设备按钮                                                                 |
| PWR（靠近调制解调器） | 首次连接电池时，按下 PWR 以启用电池供电。 |

* 以上命名方式以开发板丝印为准

### 天线说明

|      | 功能                     |
| ---- | ---------------------------- |
| MAIN | LTE 主天线接口   |
| AUX  | LTE 分集天线接口 |
| GPS  | GPS 有源天线接口 |

* 使用时，只需将 LTE 天线连接到 MAIN IPEX 第一代接口，无需连接 AUX 天线。
* 以上命名方式以开发板丝印为准

### LED 说明

| 功能            | 颜色                            |
| ------------------- | -------------------------------- |
| 模块状态        | 红色   (靠近调制解调器)           |
| 模块网络状态 | 红色   (靠近调制解调器)           |
| 充电 LED          | 红色  (靠近电池开关)   |
| 充电完成 LED     | Green  (靠近电池开关) |
| 板载 LED        | 蓝色  (靠近 ESP 模块)      |

* 模块状态灯和网络状态灯无法关闭

### 资源

* [GPS 天线](../../../../datasheet/GPS%20Antenna%20Specifications.pdf)
* [LTE 天线](../../../../datasheet/LTE%20Antenna%20Specifications.pdf)
* [T-SIM7600X 原理图](../../../../schematic/esp32/T-SIM7600X-V1.3.pdf)
* [SIMCOM 官方 SIM7600X 全部数据手册](https://cn.simcom.com/product/SIM7600X.html)
* [SIM7600 系列文档请访问数据手册目录。](../../../../datasheet/SIM7600X/)
* [开发板尺寸](../../../../dimensions/esp32/T-SIM7600-ESP32.dxf)
* [开发板3D](../../../../dimensions/esp32/T-SIM7600-开发板-3D.stp)
* [外壳](../../../../dimensions/esp32/T-SIM7600-ESP32-Case.zip)

### 常见问题

* **如果以上方法仍然无法上传 sketch，请按照以下方法测试 USB2TTL 通信是否正常。**
  1. 将 USB-C 连接到 PC
  2. 打开串口监视器，将波特率调整为 115200
  3. 按下开发板上的 RST 按钮重启
  4. 如果能看到启动信息，说明 USB2TTL 通信正常。如果串口监视器中没有任何显示，可能是 USB2TTL 桥接损坏

* **升级模块固件**
  1. [T-SIM7600X 升级文档](./upgrade/sim7600_upgrade.md)

* **无法检测到 SIM 卡？**
   1. 需要先将 SIM 卡插入开发板，然后再开机检测 SIM 卡。如果顺序颠倒，将报告无法检测到 SIM 卡。

* **无法上传任何 sketch，请手动进入上传模式。**
   1. 通过 USB 线连接开发板
   2. 使用导线将 GND 与 IO0 连接在一起
   3. 按下 RST 按钮
   4. 松开 RST 按钮
   5. 断开 IO0 与 GND 的连接
   6. 上传 sketch

* **板载开关的作用**
  1. 使用内部电池组时，开关将正常工作以控制开发板的电源开/关。但是，如果使用外部电池组并连接到 VBAT 引脚，开关将被旁路，这意味着唯一的关机方式是断开电池。
  2. 开关仅用于电池供电，插入 USB 时无效

* **关于 VBUS 引脚**
  1. VBUS 引脚和 USB-C 在同一条线上。只有连接 USB-C 时，VBUS 才有电压
  2. 仅连接电池时，VBUS 没有电压输出
  3. 如果想连接外部电源而不连接 USB-C，VBUS 引脚是唯一的电压输入引脚。请注意，VBUS 引脚的最大输入为 5V，不要超过 5V

* **如何判断是否支持语音功能？**
  1. 如需语音通话，请购买带音频解码器的 SIM7600G，可查看下图红框位置。若此处没有芯片，则为无解码器版本，无法使用语音通话功能。
  2. 下图为无解码器版本。若此处有芯片，可将麦克风焊接到 MIC+、MIC- 焊盘，将扬声器焊接到 SPK 焊盘。

    <img src="../../../en/esp32/sim7600-esp32/images/decoder.jpg" alt="ESP 编程模式" width="480" style="border: 0;"/>

  * 兼容驻极体麦克风和扬声器，但不兼容数字麦克风；仅兼容驻极体麦克风。

  <img src="../../../../docs/static/microphone.png" alt="microphone" width="240" style="border: 0;"/>
  <img src="../../../../docs/static/speaker.png" alt="speaker" width="240" style="border: 0;"/>


* 可以使用其他 GPS 天线吗？
  1. 外部 GPS 天线必须是 3.3V 供电的有源 GPS 天线。 例如，[MK-76](https://www.rfmw.com/datasheets/sanav/mk-76.pdf) 支持 2.5-5.5V，兼容。大多数有源 GPS 天线支持 2.5-5.5V 供电。详情请参考 GPS 天线数据手册。

[2]: https://item.szlcsc.com/datasheet/DW01V/140050.html?spm=sc.it.pdf.fd&lcsc_vid=QgRWVldWE1dZAwECQFUMVgYHFFRdXlxWRlELVFQFTgMxVlNTT1hdUldfQ1JeXjsOAxUeFF5JWBYZEEoEHg8JSQcJGk4%3D
