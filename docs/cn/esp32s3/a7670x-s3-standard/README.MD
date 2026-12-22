<div align="center">

[English](../../../en/esp32s3/a7670x-s3-standard/README.MD) | [中文](./README.MD)

</div>

<div align="center" markdown="1">
  <img src="../../../../.github/LilyGo_logo.png" alt="LilyGo logo" width="100"/>
</div>

<h1 align = "center">🌟LilyGo T-A7670X-S3-Standard🌟</h1>

## 概述

* 本页介绍 `LilyGo T-A7670X-S3-Standard` 相关的硬件参数

### 产品

| 产品                   | SOC              | Flash          | PSRAM         |
| ------------------------- | ---------------- | -------------- | ------------- |
| [T-A7670X-S3-Standard][1] | ESP32-S3-WROOM-1 | 16MB(Quad-SPI) | 2MB(Quad-SPI) |

[1]: https://lilygo.cc/products/t-sim-t-a-series-standard-edition?variant=52513685471413


### 模块差异

| 型号           | GPS | 电话 | SMS | 频段                                                                                                     |
| --------------- | --- | ---------- | --- | ------------------------------------------------------------------------------------------------------------------ |
| A7670E-FASE     | ✅   | ✅          | ✅   | LTE-FDD:B1/B3/B5/B7/B8/B20  GSM:900/1800                                                                           |
| A7670SA-FASE    | ✅   | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B28/B66  GSM:850/900/1800/1900                                                        |
| A7670E-LNXY-UBL | ❌   | ❌          | ❌   | LTE-FDD:B1/B3/B5/B7/B8/B20                                                                                         |
| A7670E-LNMV     | ❌   | ❌          | ❌   | LTE-FDD:B1/B3/B5/B7/B8/B20                                                                                         |
| A7670SA-LASE    | ❌   | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B28/B66  GSM:850/900/1800/1900                                                        |
| A7670SA-LASC    | ❌   | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B28/B66  GSM:850/900/1800/1900                                                        |
| A7670G-LLSE     | ❌   | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B12/B13/B18/B19/B20/B25/B26/B28/B66  LTE-TDD:B34/B38/B39/B40/B41 GSM:850/900/1800/1900 |
| A7670G-LABE     | ❌   | ✅          | ✅   | LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B12/B13/B18/B19/B20/B25/B26/B28/B66 LTE-TDD:B34/B38/B39/B40/B41 GSM:850/900/1800/1900 |
| A7670E-LASE     | ❌   | ✅          | ✅   | LTE-FDD:B1/B3/B5/B7/B8/B20  GSM:900/1800                                                                           |

> [!IMPORTANT]
> 如何检查模块的具体型号版本？发送 AT+SIMCOMATI 可以返回使用的固件版本和硬件版本。
>
> 请注意，GNSS IPEX 天线连接器是否在 PCB 上取决于实际的模块版本。 A7670G 调制解调器没有内置 GPS 功能，无论订单是否包含 GPS。如果购买带 GPS 的 A7670G，则需要使用外置 GPS 模块。
> A7670G+GPS 订单使用外置 GPS 模块，只能使用 [S3_StandardSeries_External_GPS_Shield示例](../../../../examples/S3_StandardSeries_External_GPS_Shield/S3_StandardSeries_External_GPS_Shield.ino).，其他 GPS 示例无法使用。
> 
> 下图清楚显示，如果侧面包含 GPS 模块，则该版本使用外置 GPS 模块。

<img src="../../../../images/product/png/H799-01-T-A7670X-S3-Standard-GPS.png" alt="T-A7670X-S3-Standard-GPS" width="320" style="border: 0;"/>


### PlatformIO 快速入门

1. 安装 [Visual Studio Code](https://code.visualstudio.com/) 和 [Python](https://www.python.org/)
2. 在 `Visual Studio Code` 扩展中搜索 `PlatformIO` 插件并安装。
3. 安装完成后，需要重启 `Visual Studio Code`
4. 重启 `Visual Studio Code` 后，选择左上角的 `文件` -> `打开文件夹` -> 选择 `LilyGo-Modem-Series` 目录
5. 等待第三方依赖库安装完成
6. 点击 `platformio.ini` 文件，在 `platformio` 栏中
7. 删除以下行前的 `;` 符号 `default_envs = T-A7670X-S3-Standard`，并使用 `T-A7670X-S3-Standard` 作为默认环境
8. 取消注释 `src_dir = xxxx` 中的一行，确保只有一行有效。例如，要启用 `src_dir = examples/ATdebug`，删除前面的 `;` 符号并保存文件。现在将编译 ATDebug 示例。
9. 点击左下角的 (✔) 符号进行编译
10. 通过 `ESP-USB` 将开发板连接到电脑，`Modem-USB` 用于模块固件升级
11. 点击 (→) 上传固件
12. 点击（插头符号）监控串口输出
13. 如果无法写入，或 USB 设备持续闪烁，请查看下方的 **常见问题**

### Arduino IDE 快速入门

1. 安装 [Arduino IDE](https://www.arduino.cc/en/software)
2. 安装 [Arduino ESP32](https://docs.espressif.com/projects/arduino-esp32/en/latest/)
3. 将 `lib` 目录中的所有文件夹复制到 `草图簿位置` 目录。如何找到您自己的库位置，[请查看这里](https://support.arduino.cc/hc/en-us/articles/4415103213714-Find-sketches-libraries-board-cores-and-other-files-on-your-computer)
    * Windows: `C:\Users\%USERNAME%\Documents\Arduino\libraries`
    * MacOS: `$HOME/Documents/Arduino/libraries`
    * Linux: `$HOME/Arduino/libraries`
4. 打开相应的示例
    * 打开下载的 `LilyGo-Modem-Series`
    * 打开 `examples`
    * 选择示例文件并打开以 `ino` 结尾的文件
5. 在 Arduino IDE 中，在工具项目中选择相应的开发板，点击下方列表中的相应选项进行选择

    | 名称                                 | 值                               |
    | ------------------------------------ | ----------------------------------- |
    | 开发板                                | **ESP32S3 Dev Module**              |
    | 端口                                 | 您的端口                           |
    | 启动时启用 USB CDC                      | 启用                              |
    | CPU 频率                        | 240MHZ(WiFi)                        |
    | 核心调试级别                     | 无                                |
    | 启动时启用 USB DFU                      | 禁用                             |
    | 上传草图前擦除全部 Flash | 禁用                             |
    | Flash 模式                           | QIO 80Mhz                           |
    | Flash 大小                           | **16MB(128Mb)**                     |
    | Arduino 运行于                      | Core1                               |
    | 启动时启用 USB 固件 MSC             | 禁用                             |
    | 分区方案                     | **16M Flash (3MB APP/9.9MB FATFS)** |
    | PSRAM                                | **QSPI PSRAM**                      |
    | 上传速度                         | 921600                              |
    | 编程器                           | **Esptool**                         |

     * `分区方案` 请根据实际应用选择。例如选择 **16M Flash (3MB APP/9.9MB FATFS)** , 更多分区方案请查看[这里](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-guides/partition-tables.html)

6. 在打开的草图中选择 `utilities.h` 文件，取消以下行的注释 `// #define LILYGO_A7670X_S3_STAN`. 删除 `//` 并保存文件，将此开发板设为默认配置。

   ![board_select](../../../static/board_select.jpg)

7. 上传 sketch

> [!IMPORTANT]
>
> 1. 无法上传任何代码？请查看下方的常见问题
> 2. 打开 Arduino IDE 时，会提示有新的库可以更新。请点击不更新。更新后无法保证能够编译、运行等。请确保开发板正常运行后再决定是否更新。要知道由于库的差异，更新后可能会出现问题，或者默认配置（如 TinyGSM）将被覆盖。
> 3. 如果更新后运行异常，请按照 Arduino 快速入门第 3 条删除 libraries 中的目录，并将 lib 中的文件夹重新拖入 libraries 目录。

### 📍 引脚图

| 名称              | GPIO 编号             | 可用 |
| ----------------- | -------------------- | ---- |
| 调制解调器 TX          | 4                    | ❌    |
| 调制解调器 RX          | 5                    | ❌    |
| 调制解调器 RING        | 6                    | ❌    |
| 调制解调器 DTR         | 7                    | ❌    |
| 调制解调器 PWRKEY      | 46                   | ❌    |
| GPS RX            | 48                   | ❌    |
| GPS TX            | 45                   | ❌    |
| 调制解调器 RTS*        | 48                   | ❌    |
| 调制解调器 CTS*        | 45                   | ❌    |
| GPS PPS           | 17                   | ❌    |
| GPS Shield Wakeup | 0                    | ❌    |
| 电池 ADC 引脚   | 8                    | ❌    |
| 太阳能 ADC 引脚     | 18                   | ❌    |
| SD SCK            | 12                   | ❌    |
| SD MISO           | 13                   | ❌    |
| SD MOSI           | 11                   | ❌    |
| SD CS             | 10                   | ❌    |
| 省电模式   | 42                   | ❌    |
| 摄像头 XCLK       | 21                   | ❌    |
| 摄像头 SIOD       | 1  (默认上拉) | ❌    |
| 摄像头 SIOC       | 41 (默认上拉) | ❌    |
| 摄像头 VSYNC      | 9                    | ❌    |
| 摄像头 HREF       | 14                   | ❌    |
| 摄像头 PCLK       | 37                   | ❌    |
| 摄像头 Y9         | 40                   | ❌    |
| 摄像头 Y8         | 39                   | ❌    |
| 摄像头 Y7         | 38                   | ❌    |
| 摄像头 Y6         | 36                   | ❌    |
| 摄像头 Y5         | 16                   | ❌    |
| 摄像头 Y4         | 47                   | ❌    |
| 摄像头 Y3         | 15                   | ❌    |
| 摄像头 Y2         | 35                   | ❌    |
| 摄像头 RESET      | 见下方提示   | ❌    |
| 摄像头 PWD        | 见下方提示   | ❌    |
| 默认 SDA       | 3                    | ✅️    |
| 默认 SCL       | 2                    | ✅️    |

> [!TIP]
>
> [ESP32-S3 引脚总览](https://documentation.espressif.com/esp32-s3_datasheet_en.pdf)
>
> 输入/输出：未列出的 GPIO 均可用作输入或输出。
>
> ADC 引脚：仅允许引脚 1 至 21 作为 ADC 输入。
>
> IO0/IO3/IO45/IO46 是启动配置引脚，使用受限。详情请参阅[在线文档](https://documentation.espressif.com/esp32-s3_datasheet_en.pdf)中的 **启动配置引脚** 部分。
>

| A7670G + L76K GPS 版本引脚图   | GPIO |
| ------------------------------------ | ---- |
| GNSS 唤醒（仅 A7670G-GPS 版本） | 0    |
| GPS RX                               | 48   |
| GPS TX                               | 45   |
| GPS PPS                              | 17   |

* A7670G 不具备 GNSS 功能。购买带 GPS 功能的版本时，该版本使用外置 GPS 模块。GPS 引脚与调制解调器 GNSS 引脚相同，另外还提供一个唤醒引脚。
* **GNSS 唤醒**：低电平进入待机模式，高电平进入工作模式。
* **GNSS PPS**：每秒 1 个脉冲

### 模块引脚

| 名称                         | GPIO 编号 | 使能电平 | AT 命令                     |
| ---------------------------- | -------- | ------------ | ------------------------------ |
| GPS 天线电源 启用         | 1        | 高电平         | `AT+CGDRT=1,1 ; AT+CGSETV=1,1` |
| 音频功率放大器启用 | 3        | 高电平         | `AT+CGDRT=3,1 ; AT+CGSETV=3,1` |

> [!IMPORTANT]
> 🚨 **使用 GPS/GNSS 前必须先开启有源天线供电！** A7670X Standard 使用模块 GPIO1 控制天线电源；请先发送 `AT+CGDRT=1,1; AT+CGSETV=1,1` 开启供电，否则将无法定位或无法获得 GPS fix。不使用 GPS/GNSS 时，可发送 `AT+CGDRT=1,1; AT+CGSETV=1,0` 关闭天线供电以降低功耗。

* `省电模式` 引脚用于设置电源供电能力。设置为 HIGH 时输出最大功率，设置为 LOW 时可降低电流消耗。
* 如果外接摄像头，将没有空闲 GPIO。未使用摄像头时，摄像头 GPIO 可用于其他用途。
* `SDA`、`SCL` 只能用作 I2C 功能，不能用作其他功能
* 仅在连接外置 GPS 模块时使用 `GPS Shield Wakeup Pin`，否则该引脚空闲。不建议使用此 GPIO。 仅使用 `A7670G + L76K GPS` 时连接此 IO，否则不连接
* 必须为摄像头供电才能检测到摄像头，否则无法使用。开启方法请参阅摄像头示例。
* 调制解调器 RTS/CTS 默认未连接。它们默认连接到调制解调器的 GPS RX/TX。如需使用 RTS/CTS，需要短接 PCB 背面的 RTS/CTS 短接焊盘，然后分离 GPS TX 和 RX 焊盘。
* `摄像头 RESET`：为最大化利用 GPIO，未为摄像头复位引脚分配 GPIO，因此通过断电再上电来复位摄像头。
上电顺序为：开启所有摄像头 -> 关闭所有摄像头 -> 延时 300 毫秒 -> 开启所有摄像头 -> 延时 100 毫秒。
* `摄像头 PWD`：为最大化利用 GPIO，未为摄像头 PWD 引脚分配 GPIO。不使用摄像头时，只需关闭摄像头电源即可完全切断供电。
* `摄像头引脚`：不使用摄像头时，默认分配给摄像头的所有引脚都可以自由分配和使用，不受限制
* `音频功率放大器启用`: 播放音频或拨打电话时，必须发送 `AT+CGDRT=3,1; AT+CGSETV=3,1` 将调制解调器 GPIO1 设置为高电平。不使用时，可发送 `AT+CGDRT=3,1; AT+CGSETV=3,0` 关闭功率放大器以节省电量。

### ⚡ 电气参数

| 特性                        | 详情   |
| ------------------------------- | --------- |
| USB-C 输入电压范围      | 4.5V~5.5V |
| VBUS 引脚输入电压范围   | 4.5V~5.5V |
| ⚡太阳能输入电压            | 5 ~ 6V    |
| ⚡USB-C/太阳能充电最大电流 | 500mA     |
| 🔋电池电压                | 3.7V      |
| 🔋电池类型                | 仅限单节可充电锂离子/锂聚合物（Li-ion/LiPo）电池（充满电压 4.2 V） |
| 🔋电池座电压范围   | 3.4~4.3V  |
| 📍**VBUS** ( 排针)         | 5V        |
| 📍**VBAT** ( 排针)         | 4.2V      |

> [!IMPORTANT]
>
> 请勿在本设备中使用或充电磷酸铁锂（LiFePO4）电池，或任何充满电压不是 4.2 V 的电池；本设备仅支持充满电压为 4.2 V 的单节可充电锂离子/锂聚合物电池。
>

* 电池供电的最低电压取决于电池的放电能力。使用稳压器测试的最低供电电压可低至 2.7V（由于稳压器的低压稳定性）
* VBUS 引脚与 USB-C 端口在同一条线上。连接 USB-C 时，VBUS 引脚也会有电压。VBUS 引脚只能用于外部电源输入，不会向外供电。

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

### ⚡电池保护器说明

| 特性                | 详情  |
| ----------------------- | -------- |
| 过压阈值  | 4.30V    |
| 欠压阈值 | 2.4V     |
| 过充电流     | 3.6A     |
| 过放电流  | 4.6A     |
| 短路电流   | 2 × 4.6A |

> [!IMPORTANT]
> 请注意，连接 18650 电池时开发板不会开机。要激活电池供电，可以使用以下方法激活 BMS。
>
> 方法：插入标记为 ESP-USB 的 USB-C 端口。请注意，Modem-USB 端口不会为开发板供电或充电。
>
> 请注意，即使电源开关关闭，您仍需要按照上述方法激活 BMS 才能为开发板供电。
> 如果您短暂关闭电源开关，重新打开也会重新连接电池电源，无需重新连接 USB 端口来激活 BMS。
>
> 船运模式的退出条件是插入USB-C或者太阳能输入接口达到可充电电压就能够让芯片退出船运模式
>

### 连接器说明

| 按钮                     | 功能                      | 位置   |
| -------------------------- | ----------------------------- | ---------- |
| JST 1.0mm `SPEK`           | 连接扬声器              | PCB 底部 |
| JST 1.0mm `MIC`            | 连接驻极体麦克风  | PCB 底部 |
| JST 1.0mm `RTC`            | 连接 3~3.3V 纽扣电池 | PCB 底部 |
| JST 2.0mm `Solar`          | 连接 5~6V 太阳能板 | PCB 顶部    |
| 24 针 0.5mm FPC Connector | 连接 OV2640/OV5640 摄像头  | PCB 顶部    |
| QWIIC                      | I2C 接口                 | PCB 底部 |
| QWUART 或 QWIIC            | UART 或 I2C 接口         | PCB 底部 |

* 摄像头型号支持 esp32 平台支持的摄像头
* `QWIIC I2C` : 固定为 I2C 接口，不能改作其他功能，示例请参见 [QWIIC_I2C_Scan.ino](../../../../examples/QWIIC_I2C_Scan/QWIIC_I2C_Scan.ino)
* `QWIIC UART` : 默认为 ESP 串口输出，也可以改为第二路 I2C 接口，I2C 示例请参见 [QWIIC_I2C_Scan.ino](../../../../examples/QWIIC_I2C_Scan/QWIIC_I2C_Scan.ino)，串口示例请参见 [QWIIC_UART_loopback.ino](../../../../examples/QWIIC_UART_loopback/QWIIC_UART_loopback.ino)
* `JST 2.0mm Solar` : 这是太阳能板电压输入接口，仅用于太阳能或外部电源充电。取下电池后，不能使用该接口为主板供电。
* `JST 1.0mm SPEK`：外部扬声器接口，最大输出为 8 欧姆 1 W
* `JST 1.0mm MIC`：通话用外部驻极体麦克风接口。驻极体麦克风直接连接到调制解调器，只能使用驻极体麦克风，不能使用数字麦克风。
* `JST 1.0mm RTC`：GPS 备用电池接口。不连接电池时，GPS 没有热启动功能。连接电池后即可启用 GPS 热启动功能。

### 按钮说明

| 按钮               | 功能                            | 位置   |
| -------------------- | ----------------------------------- | ---------- |
| BOOT  (ESP32S3 back) | 可自定义功能/下载模式 | PCB 底部 |
| RST   (ESP32S3 back) | 复位设备按钮                | PCB 底部 |
| SBOOT（靠近调制解调器） | 模块升级模式                  | PCB 底部 |

* **RST** 和 **BOOT** 位于 ESP32 模块底部
* **SBOOT** 位于背面调制解调器模块附近
* 上电前按住 `BOOT` 按钮，开发板将进入等待下载模式。
* 上电前按住 `SBOOT` 按钮，使调制解调器进入固件更新模式。
* 以上命名方式以开发板丝印为准

### 天线说明

| 名称 | 功能                     |
| ---- | ---------------------------- |
| LTE  | LTE 主天线接口   |
| GNSS | GPS 有源天线接口 |

* 使用时，只需将佩戴的 LTE 天线连接到 LTE IPEX 第一代接口。AUX 天线不需要连接。
* 以上命名方式以开发板丝印为准

### LED 说明

| 功能        | 颜色                            | 状态                                                                  |
| --------------- | -------------------------------- | ---------------------------------------------------------------------- |
| 模块状态     | 红色   (靠近调制解调器)           | 启动：开启                                                             |
| 模块网络       | 红色   (靠近调制解调器)           | 网络状态指示灯                                               |
| GPS PPS 指示灯     | 红色  (靠近调制解调器)            | 启动中：开启，启动完成：关闭，定位成功：每秒闪烁一次 |
| 充电 LED      | 红色  (靠近电池开关)   | 充电中：开启，充电完成：关闭                                     |
| 充电完成 LED | 绿色  (靠近电池开关) | 充电中：关闭，充电完成：开启                                     |

* 未连接电池时 `充电完成 LED` 保持常亮
* 模块状态灯和网络状态灯无法关闭

### eSIM

<img src="../../../../images/product/png/eSIM-Chip.png" alt="eSIM" width="480" style="border: 0;"/>

<img src="../../../../images/product/png/eSIM.png" alt="eSIM" width="480" style="border: 0;"/>

* eSIM 采用 QFN5*6-8 封装，支持 1.8V/3.3V。默认不安装，需要焊接。

### 资源

* [GPS 天线](../../../../datasheet/GPS%20Antenna%20Specifications.pdf)
* [LTE 天线](../../../../datasheet/LTE%20Antenna%20Specifications.pdf)
* [T-A7670X-S3-Standard 原理图](../../../../schematic/standard/T-A7670X-S3-Standard_Rev1.0.pdf)
* [SIMCOM 官方 A7670X 全部数据手册](https://cn.simcom.com/product/A7670X.html)
* [A7670X 系列文档请访问数据手册目录。](../../../../datasheet/A7670X/)
* [L76K GPS 模块数据手册](../../../../datasheet/GPS/)
* [3D 模型](../../../../dimensions/Standard/T-A7670X-S3-Standard.7z)
* [尺寸 svg](../../../../dimensions/Standard/T-SIM7060G%20and%20A7670-S3-Standard.svg)

### 常见问题

* **升级模块固件**
  1. [T-A76XX 升级文档](../../../../docs/update_fw.md) / [Video](https://youtu.be/AZkm-Z7mKn8)

* **无法检测到 SIM 卡？**
   1. 需要先将 SIM 卡插入开发板，然后再开机检测 SIM 卡。如果顺序颠倒，将报告无法检测到 SIM 卡。

* **无法上传任何 sketch，请手动进入上传模式。**
   1. 通过 USB 线连接开发板
   2. 按住 **BOOT** 按钮
   3. 按下 **RST** 按钮
   4. 松开 **RST** 按钮
   5. 松开 **BOOT** 按钮
   6. 上传 sketch

* **板载开关的作用**
  1. 使用内部电池组时，开关将正常工作以控制开发板的电源开/关。但是，如果使用外部电池组并连接到 VBAT 引脚，开关将被旁路，这意味着唯一的关机方式是断开电池。
  2. 开关仅用于电池供电，插入 USB 时无效
  3. 要激活电池供电，请查看上方的 `电池保护说明`。

* **关于 VBUS 引脚**
  1. VBUS 引脚和 USB-C 在同一条线上。只有连接 USB-C 时，VBUS 才有电压
  2. 仅连接电池时，VBUS 没有电压输出
  3. 如果想连接外部电源而不连接 USB-C，VBUS 引脚是唯一的电压输入引脚。请注意，VBUS 引脚的最大输入为 5V，不要超过 5V

* 可以使用其他 GPS 天线吗？
  1. 外部 GPS 天线必须是 3.3V 供电的有源 GPS 天线。 例如，[MK-76](https://www.rfmw.com/datasheets/sanav/mk-76.pdf) 支持 2.5-5.5V，兼容。大多数有源 GPS 天线支持 2.5-5.5V 供电。详情请参考 GPS 天线数据手册。
