const boards = [
  { id:'h799', sku:'H799', name:'T-A7670G-S3 Standard', modem:'A7670G-LLSE + L76K', platform:'ESP32-S3 / N16R2', series:'Standard Series', image:'../images/product/png/H799-01-T-A7670X-S3-Standard.png', voice:true, gnss:true, catm:false, global:true, qwiic:true, esim:true, camera:true, pps:true, tags:['LTE Cat 1/GSM','GNSS PPS'], note:'Global LTE-TDD/FDD with an external L76K GNSS module. Best when you need voice, location and the full Standard Series expansion set.', doc:'../en/esp32s3/a7670x-s3-standard/README.MD' },
  { id:'h799-01', sku:'H799-01', name:'T-A7670G-S3 Standard', modem:'A7670G-LLSE', platform:'ESP32-S3 / N16R2', series:'Standard Series', image:'../images/product/png/H799-01-T-A7670X-S3-Standard.png', voice:true, gnss:false, catm:false, global:true, qwiic:true, esim:true, camera:true, pps:false, tags:['LTE Cat 1/GSM','Global bands'], note:'The leaner A7670G Standard option without the external L76K GNSS module.', doc:'../en/esp32s3/a7670x-s3-standard/README.MD' },
  { id:'h800', sku:'H800', name:'T-A7670E-S3 Standard', modem:'A7670E-FASE', platform:'ESP32-S3 / N16R2', series:'Standard Series', image:'../images/product/png/H799-01-T-A7670X-S3-Standard.png', voice:true, gnss:true, catm:false, global:false, qwiic:true, esim:true, camera:true, pps:true, tags:['Europe / MENA','Voice'], note:'A7670E regional variant with built-in GNSS and voice support for Europe, Middle East, Africa, Korea and Thailand.', doc:'../en/esp32s3/a7670x-s3-standard/README.MD' },
  { id:'h800-01', sku:'H800-01', name:'T-A7670E-S3 Standard', modem:'A7670E-LASE', platform:'ESP32-S3 / N16R2', series:'Standard Series', image:'../images/product/png/H799-01-T-A7670X-S3-Standard.png', voice:true, gnss:false, catm:false, global:false, qwiic:true, esim:true, camera:true, pps:false, tags:['Europe / MENA','LTE Cat 1/GSM'], note:'Regional A7670E variant without GNSS, keeping the full Standard Series board interface.', doc:'../en/esp32s3/a7670x-s3-standard/README.MD' },
  { id:'h801', sku:'H801', name:'T-A7670SA-S3 Standard', modem:'A7670SA-FASE', platform:'ESP32-S3 / N16R2', series:'Standard Series', image:'../images/product/png/H799-01-T-A7670X-S3-Standard.png', voice:true, gnss:true, catm:false, global:false, qwiic:true, esim:true, camera:true, pps:true, tags:['South America','Voice'], note:'SA regional variant for South America, New Zealand and Australia, with built-in GNSS.', doc:'../en/esp32s3/a7670x-s3-standard/README.MD' },
  { id:'h801-01', sku:'H801-01', name:'T-A7670SA-S3 Standard', modem:'A7670SA-LASE', platform:'ESP32-S3 / N16R2', series:'Standard Series', image:'../images/product/png/H799-01-T-A7670X-S3-Standard.png', voice:true, gnss:false, catm:false, global:false, qwiic:true, esim:true, camera:true, pps:false, tags:['South America','LTE Cat 1/GSM'], note:'SA regional variant without GNSS.', doc:'../en/esp32s3/a7670x-s3-standard/README.MD' },
  { id:'h802', sku:'H802', name:'T-SIM7670G-S3 Standard', modem:'SIM7670G-MNGV', platform:'ESP32-S3 / N16R2', series:'Standard Series', image:'../images/product/png/H802-T-SIM7670G-S3-Standard.png', voice:false, gnss:true, catm:false, global:true, qwiic:true, esim:true, camera:true, pps:true, tags:['LTE Cat 1','Wide band'], note:'The widest LTE FDD/TDD band coverage in the Standard Series. A strong global data and GNSS choice.', doc:'../en/esp32s3/sim7670g-s3-standard/README.MD' },
  { id:'h803', sku:'H803', name:'T-SIM7600G-S3 Standard', modem:'SIM7600G-H', platform:'ESP32-S3 / N16R2', series:'Standard Series', image:'../images/product/png/H803-T-SIM7600G-S3-Standard.png', voice:true, gnss:true, catm:false, global:true, qwiic:true, esim:true, camera:true, pps:false, tags:['LTE Cat 4','WCDMA / GSM'], note:'A mature global LTE option with voice, SMS, WCDMA and GSM fallback. Audio expansion kit available.', doc:'../en/esp32s3/sim7600g-s3-standard/README.MD' },
  { id:'h794', sku:'H794', name:'T-SIM7000G-S3 Standard', modem:'SIM7000G', platform:'ESP32-S3 / N16R2', series:'Standard Series', image:'../images/product/png/H794-T-SIM7000G-S3-Standard.png', voice:false, gnss:true, catm:true, global:true, qwiic:true, esim:true, camera:true, pps:false, tags:['NB-IOT Cat-M'], note:'Low-power Cat-M and NB-IoT connectivity with GSM fallback for sensor and telemetry products.', doc:'../en/esp32s3/sim7000g-s3-standard/README.MD' },
  { id:'h795', sku:'H795', name:'T-SIM7080G-S3 Standard', modem:'SIM7080G', platform:'ESP32-S3 / N16R2', series:'Standard Series', image:'../images/product/png/H795T-SIM7080G-S3-Standard.png', voice:false, gnss:true, catm:true, global:true, qwiic:true, esim:true, camera:true, pps:false, tags:['NB-IOT Cat-M'], note:'Ultra-low-power Cat-M and NB-IoT board for long-lived connected devices.', doc:'../en/esp32s3/sim7080-s3-standard/README.MD' },
  { id:'h606', sku:'H606', name:'T-SIM7080G-PMU', modem:'SIM7080G', platform:'ESP32-S3 / N16R8', series:'ESP32-S3', image:'../images/product/png/H606-T-SIM7080G-PMU.png', voice:false, gnss:true, catm:true, global:true, qwiic:false, esim:false, camera:true, pps:false, tags:['Integrated PMU','Solar charging'], note:'PMU-managed Cat-M/NB-IoT board with camera, battery and solar charging support.', doc:'https://github.com/Xinyuan-LilyGO/LilyGo-T-SIM7080G' },
  { id:'h707', sku:'H707', name:'T-SIM7670G-S3', modem:'SIM7670G-MNGV', platform:'ESP32-S3 / N16R8', series:'ESP32-S3', image:'../images/product/png/H707-T-SIM7670G-ESP32S3.png', voice:false, gnss:true, catm:false, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 1','8 MB PSRAM'], note:'A compact legacy S3 board with 8 MB PSRAM and broad LTE band coverage.', doc:'../en/esp32s3/sim7670g-s3/README.MD' },
  { id:'h694', sku:'H694', name:'T-A7608E-H-S3', modem:'A7608E-H GPS', platform:'ESP32-S3 / N16R8', series:'ESP32-S3', image:'../images/product/png/H694-T-A7608-S3.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','Voice'], note:'ESP32-S3 platform with A7608E-H cellular module, voice and GPS.', doc:'../en/esp32s3/a7608x-s3/README.MD' },
  { id:'h657', sku:'H657', name:'T-A7608SA-H-S3', modem:'A7608SA-H GPS', platform:'ESP32-S3 / N16R8', series:'ESP32-S3', image:'../images/product/png/H694-T-A7608-S3.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','South America'], note:'SA regional A7608 variant with GPS and voice support.', doc:'../en/esp32s3/a7608x-s3/README.MD' },
  { id:'q334', sku:'Q334', name:'T-A7670E', modem:'A7670E-FASE', platform:'ESP32-WROVER-B / N4R8', series:'Classic ESP32', image:'../images/product/png/Q334-T-A7670E-ESP32.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['ESP32','4 MB flash'], note:'The original ESP32 form factor with A7670E voice and GNSS connectivity.', doc:'../en/esp32/a7670-esp32/README.MD' },
  { id:'q335', sku:'Q335', name:'T-A7670SA', modem:'A7670SA-FASE', platform:'ESP32-WROVER-B / N4R8', series:'Classic ESP32', image:'../images/product/png/Q335-T-A7670SA-ESP32.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['ESP32','South America'], note:'SA regional A7670X board with voice and GNSS.', doc:'../en/esp32/a7670-esp32/README.MD' },
  { id:'q380', sku:'Q380', name:'T-A7670G', modem:'A7670G-LLSE', platform:'ESP32-WROVER-B / N4R8', series:'Classic ESP32', image:'../images/product/png/Q380-T-A7670G-ESP32.png', voice:true, gnss:false, catm:false, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['ESP32','Global bands'], note:'Global A7670G version for projects that need voice and a classic ESP32 base.', doc:'../en/esp32/a7670-esp32/README.MD' },
  { id:'q425', sku:'Q425', name:'T-A7670G', modem:'A7670G-LLSE + L76K', platform:'ESP32-WROVER-B / N4R8', series:'Classic ESP32', image:'../images/product/png/Q425-T-A7670G-GPS-ESP32.png', voice:true, gnss:true, catm:false, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['ESP32','External GNSS'], note:'Global A7670G with an external L76K GNSS module included.', doc:'../en/esp32/a7670-esp32/README.MD' },
  { id:'q436', sku:'Q436', name:'T-A7670E', modem:'A7670E-LNXY-UBL', platform:'ESP32-WROVER-B / N4R8', series:'Classic ESP32', image:'../images/product/png/Q334-T-A7670E-ESP32.png', voice:false, gnss:false, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['ESP32','Only 4G'], note:'Classic ESP32 A7670E LTE-only version without GNSS, voice or SMS.', doc:'../en/esp32/a7670-esp32/README.MD' },
  { id:'q343', sku:'Q343', name:'T-A7608SA', modem:'A7608SA-H GPS', platform:'ESP32-WROVER-B / N4R8', series:'Classic ESP32', image:'../images/product/png/Q344-T-A7608-ESP32.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['ESP32','GPS'], note:'Classic ESP32 A7608SA-H with voice and GPS.', doc:'../en/esp32/a7608-esp32/README.MD' },
  { id:'q347', sku:'Q347', name:'T-A7608SA', modem:'A7608SA-H no GPS', platform:'ESP32-WROVER-B / N4R8', series:'Classic ESP32', image:'../images/product/png/Q344-T-A7608-ESP32.png', voice:true, gnss:false, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['ESP32','Voice'], note:'Classic ESP32 A7608SA-H version without GPS.', doc:'../en/esp32/a7608-esp32/README.MD' }
  ,{ id:'q141', sku:'Q141', name:'T-SIM7000G', modem:'SIM7000G', platform:'ESP32-WROVER-B / N4R8', series:'Classic ESP32', image:'../images/product/png/Q141-SIM7000G-ESP32.png', voice:false, gnss:true, catm:true, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['Cat-M / NB-IoT','GSM fallback'], note:'Classic ESP32 Cat-M/NB-IoT board with GSM fallback for telemetry products.', doc:'../en/esp32/sim7000-esp32/README.MD' }
  ,{ id:'q323', sku:'Q323', name:'T-SIM7070G', modem:'SIM7070G', platform:'ESP32-WROVER-B / N4R8', series:'Classic ESP32', image:'../images/product/png/Q323-T-SIM7070G-ESP32.png', voice:false, gnss:true, catm:true, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['Cat-M / NB-IoT','North America'], note:'Wider Cat-M/NB-IoT band coverage for North American deployments.', doc:'../en/esp32/sim7070-esp32/README.MD' }
  ,{ id:'q210', sku:'Q210', name:'T-SIM7600E-H ESP32', modem:'SIM7600E-H', platform:'ESP32-WROVER-E / N4R8', series:'Classic ESP32', image:'../images/product/png/Q342-T-SIM7600E-H-ESP32.png', voice:false, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','4 MB Flash'], note:'European SIM7600E-H version without the onboard audio codec.', doc:'../en/esp32/sim7600-esp32/README.MD' }
  ,{ id:'q342', sku:'Q342', name:'T-SIM7600E-H ESP32', modem:'SIM7600E-H', platform:'ESP32-WROVER-E / N4R8', series:'Classic ESP32', image:'../images/product/png/Q342-T-SIM7600E-H-ESP32.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','Audio codec'], note:'European SIM7600E-H version with onboard audio codec.', doc:'../en/esp32/sim7600-esp32/README.MD' }
  ,{ id:'q190', sku:'Q190', name:'T-SIM7600G-H R2 ESP32', modem:'SIM7600G-H R2', platform:'ESP32-WROVER-E / N4R8', series:'Classic ESP32', image:'../images/product/png/H503-T-SIM7600G-ESP32.png', voice:false, gnss:true, catm:false, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','4 MB Flash'], note:'Global SIM7600G-H R2 version without the onboard audio codec.', doc:'../en/esp32/sim7600-esp32/README.MD' }
  ,{ id:'q387', sku:'Q387', name:'T-SIM7600G-H R2 ESP32', modem:'SIM7600G-H R2', platform:'ESP32-WROVER-E / N16R8', series:'Classic ESP32', image:'../images/product/png/H503-T-SIM7600G-ESP32.png', voice:false, gnss:true, catm:false, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','16 MB Flash'], note:'Global SIM7600G-H R2 with 16 MB Flash and no onboard audio codec.', doc:'../en/esp32/sim7600-esp32/README.MD' }
  ,{ id:'q427', sku:'Q427', name:'T-SIM7600G-H R2 ESP32 Audio', modem:'SIM7600G-H R2', platform:'ESP32-WROVER-E / N16R8', series:'Classic ESP32', image:'../images/product/png/H503-T-SIM7600G-ESP32.png', voice:true, gnss:true, catm:false, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','Audio codec'], note:'Global SIM7600G-H R2 with 16 MB Flash and onboard audio codec.', doc:'../en/esp32/sim7600-esp32/README.MD' }
  ,{ id:'q197', sku:'Q197', name:'T-SIM7600E-L1 ESP32', modem:'SIM7600E-L1', platform:'ESP32-WROVER-E / N4R8', series:'Classic ESP32', image:'../images/product/png/Q197-T-SIM7600E-L1-ESP32.png', voice:false, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','4 MB Flash'], note:'European SIM7600E-L1 version without the onboard audio codec.', doc:'../en/esp32/sim7600-esp32/README.MD' }
  ,{ id:'h700', sku:'H700', name:'T-Call A7670E ESP32', modem:'A7670E-FASE', platform:'ESP32-WROVER-E / N4R8', series:'Classic ESP32', image:'../images/product/png/H700-T-Call-A7670-ESP32.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['Voice','Europe'], note:'Compact fixed-power A7670E voice board with direct microphone and 1 W speaker connections.', doc:'../en/esp32/t-call-a7670x/README.MD' }
  ,{ id:'h700-a', sku:'H700-A', name:'T-Call A7670SA ESP32', modem:'A7670SA-FASE', platform:'ESP32-WROVER-E / N4R8', series:'Classic ESP32', image:'../images/product/png/H700-A-T-Call-A7670SA-ESP32.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['Voice','South America'], note:'Compact fixed-power A7670SA voice and GNSS board for South America, Australia and New Zealand.', doc:'../en/esp32/t-call-a7670x/README.MD' }
  ,{ id:'q103', sku:'Q103', name:'T-Call SIM800L', modem:'SIM800L', platform:'ESP32-WROVER-E / N4R8', series:'Classic ESP32', image:'../images/product/png/Q103-T-Call-SIM800L.png', voice:true, gnss:false, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['4 MB Flash'], note:'Quad-band 2G GSM/GPRS board with voice, SMS, battery power and IP5306 charging.', doc:'../en/esp32/sim800l-esp32/README.MD' }
  ,{ id:'q103-01', sku:'Q103-01', name:'T-Call SIM800L', modem:'SIM800L', platform:'ESP32-WROVER-E / N16R8', series:'Classic ESP32', image:'../images/product/png/Q103-T-Call-SIM800L.png', voice:true, gnss:false, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['16 MB Flash'], note:'The 16 MB Flash version of the quad-band 2G GSM/GPRS board with voice, SMS and IP5306 power management.', doc:'../en/esp32/sim800l-esp32/README.MD' }
  ,{ id:'q415', sku:'Q415', name:'T-PCIE Series', modem:'Replaceable PCIe modem', platform:'ESP32-WROVER / N4R8', series:'ESP32 modular', image:'../images/product/png/Q415-PCIE-ESP32.png', voice:true, gnss:true, catm:true, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['Replaceable modem','PMIC'], note:'Replace the PCIe modem to move between Cat 1, Cat 4 and Cat-M/NB-IoT designs.', doc:'../en/esp32/pcie-series-esp32/README.MD' }
  ,{ id:'q329', sku:'Q329', name:'T-Internet-COM', modem:'Replaceable PCIe modem', platform:'ESP32-WROVER / N4R8', series:'ESP32 modular', image:'../images/product/png/Q329-T-Internet-COM.png', voice:false, gnss:false, catm:false, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['5-12 V DC input','SD'], note:'Modular cellular mainboard with USB-C and 5-12 V DC input for fixed installations.', doc:'../en/esp32/t-internet-com-esp32/README.MD' }
  ,{ id:'h744', sku:'H744', name:'T-Eth-Elite', modem:'Replaceable PCIe modem', platform:'ESP32-S3 / N16R8', series:'ESP32-S3', image:'../images/product/png/H744-T-ETH-Elite.png', voice:false, gnss:true, catm:false, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['PoE Ethernet','SX1302 LoRaWAN'], note:'PoE Ethernet gateway platform with replaceable LTE or optional SX1302 LoRaWAN operation.', doc:'../en/esp32s3/t-eth-elite-s3/README.MD' }
  ,{ id:'h441', sku:'H441', name:'T-PCIE SIM7000G', modem:'SIM7000G', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H441-T-PCIE-SIM7000G.png', voice:false, gnss:true, catm:true, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['Cat-M / NB-IoT','GSM fallback'], note:'Global Cat-M/NB-IoT PCIe modem with GSM fallback.', doc:'../en/pcie/README.MD' }
  ,{ id:'h441-06', sku:'H441-06', name:'T-PCIE SIM7600JC-H', modem:'SIM7600JC-H', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H441-06-T-PCIE-SIM7600JC-H.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','Japan'], note:'Japan-focused LTE Cat 4 PCIe modem.', doc:'../en/pcie/README.MD' }
  ,{ id:'h441-07', sku:'H441-07', name:'T-PCIE SIM7070G', modem:'SIM7070G', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H441-07-T-PCIE-SIM7070G.png', voice:false, gnss:true, catm:true, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['Cat-M / NB-IoT','Wide bands'], note:'Wide-band Cat-M/NB-IoT PCIe modem.', doc:'../en/pcie/README.MD' }
  ,{ id:'h441-08', sku:'H441-08', name:'T-PCIE SIM7600G-H', modem:'SIM7600G-H', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H441-08-T-PCIE-SIM7600G-H.png', voice:true, gnss:true, catm:false, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','Global bands'], note:'Global LTE Cat 4 PCIe modem with WCDMA and GSM fallback.', doc:'../en/pcie/README.MD' }
  ,{ id:'h517', sku:'H517', name:'T-PCIE SIM7080G', modem:'SIM7080G', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H517-T-PCIE-SIM7080G.png', voice:false, gnss:true, catm:true, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['Cat-M / NB-IoT','No GSM'], note:'Cat-M/NB-IoT PCIe modem without GSM fallback.', doc:'../en/pcie/README.MD' }
  ,{ id:'h518', sku:'H518', name:'T-PCIE SIM7020G', modem:'SIM7020G', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H518-T-PCIE-SIM7020G.png', voice:false, gnss:false, catm:true, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['NB-IoT','No GNSS'], note:'NB-IoT-only PCIe modem for low-throughput deployments.', doc:'../en/pcie/README.MD' }
  ,{ id:'h542', sku:'H542', name:'T-PCIE A7670E-FASE', modem:'A7670E-FASE', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H542-T-PCIE-A7670E-FASE.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 1','Europe'], note:'European LTE Cat 1 PCIe modem with GNSS, voice and SMS.', doc:'../en/pcie/README.MD' }
  ,{ id:'h543', sku:'H543', name:'T-PCIE A7670E-LASE', modem:'A7670E-LASE', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H543-T-PCIE-A7670E-LASE.png', voice:true, gnss:false, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 1','Europe'], note:'European LTE Cat 1 PCIe modem without GNSS.', doc:'../en/pcie/README.MD' }
  ,{ id:'h526', sku:'H526', name:'T-PCIE SIM7600NA', modem:'SIM7600NA', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H526-T-PCIE-SIM7600NA.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','North America'], note:'North American LTE Cat 4 PCIe modem.', doc:'../en/pcie/README.MD' }
  ,{ id:'h544', sku:'H544', name:'T-PCIE A7608SA-H', modem:'A7608SA-H', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H544-T-PCIE-A7608SA-H.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','South America'], note:'South America-focused LTE Cat 4 PCIe modem.', doc:'../en/pcie/README.MD' }
  ,{ id:'h524', sku:'H524', name:'T-PCIE SIM7000A', modem:'SIM7000A', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H524-T-PCIE-SIM7000A.png', voice:false, gnss:true, catm:true, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['Cat-M / NB-IoT','North America'], note:'North American Cat-M/NB-IoT PCIe modem with GSM fallback.', doc:'../en/pcie/README.MD' }
  ,{ id:'h529', sku:'H529', name:'T-PCIE SIM7600E-H', modem:'SIM7600E-H', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H529-T-PCIE-SIM7600E-H.png', voice:true, gnss:true, catm:false, global:false, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 4','Europe'], note:'European LTE Cat 4 PCIe modem with WCDMA and GSM fallback.', doc:'../en/pcie/README.MD' }
  ,{ id:'h797', sku:'H797', name:'T-PCIE SIM7670G', modem:'SIM7670G', platform:'PCIe modem card', series:'PCIe modem', image:'../images/product/png/H797-T-PCIE-SIM7670G.png', voice:false, gnss:true, catm:false, global:true, qwiic:false, esim:false, camera:false, pps:false, tags:['LTE Cat 1','Global bands'], note:'Global LTE Cat 1 PCIe modem without GSM fallback.', doc:'../en/pcie/README.MD' }
];

const boardDetails = {
  h799: { gpio:'27 without camera / 13 with camera', sleep:'TBD', seamless:true, pitch:'Global LTE with voice, GNSS PPS and the full Standard interface set.', caution:'External L76K GNSS variant; reserve camera GPIO when a camera is installed.' },
  'h799-01': { gpio:'27 without camera / 13 with camera', sleep:'TBD', seamless:true, pitch:'Global voice board with the full Standard interface set.', caution:'This SKU does not include the external L76K GNSS module.' },
  h800: { gpio:'27 without camera / 13 with camera', sleep:'TBD', seamless:true, pitch:'Regional A7670E voice and GNSS option for Europe, MENA and Africa.', caution:'Confirm local bands and camera GPIO allocation before production.' },
  'h800-01': { gpio:'27 without camera / 13 with camera', sleep:'TBD', seamless:true, pitch:'Regional A7670E voice option with the complete Standard interface set.', caution:'This SKU does not include GNSS.' },
  h801: { gpio:'27 without camera / 13 with camera', sleep:'TBD', seamless:true, pitch:'Regional A7670SA voice and GNSS option for South America, Australia and New Zealand.', caution:'Confirm local carrier bands before volume deployment.' },
  'h801-01': { gpio:'27 without camera / 13 with camera', sleep:'TBD', seamless:true, pitch:'Regional A7670SA voice option with the complete Standard interface set.', caution:'This SKU does not include GNSS.' },
  h802: { gpio:'27 without camera / 13 with camera', sleep:'TBD', seamless:true, pitch:'Wide-band LTE data and GNSS PPS for global connected products.', caution:'No voice; SMS depends on modem firmware and carrier SMS Over SGS support.' },
  h803: { gpio:'28 without camera / 14 with camera', sleep:'TBD', seamless:true, pitch:'Global Cat 4 with WCDMA/GSM fallback and an upgrade path to audio.', caution:'N322 is required for voice; camera and GPS/RTS routing must be planned.' },
  h794: { gpio:'29 without camera / 15 with camera', sleep:'TBD', seamless:true, pitch:'Cat-M/NB-IoT plus GSM fallback for long-life telemetry.', caution:'No voice or PPS; enable GNSS antenna power from the modem firmware.' },
  h795: { gpio:'29 without camera / 15 with camera', sleep:'TBD', seamless:true, pitch:'Low-power Cat-M/NB-IoT for battery-operated deployments.', caution:'No GSM fallback, SMS or voice; GNSS and cellular data are mutually exclusive.' },
  h606: { gpio:'17 exposed without camera / 2 with camera', sleep:'TBD', seamless:true, inputVoltage:'USB-C: 5 V; solar: 4.4-6 V; battery: 3.5-4.2 V', battery:'Supported; single-cell Li-ion / flat-top 18650', charging:'Supported; up to 1 A from USB, 500 mA from solar', pitch:'PMU-managed Cat-M/NB-IoT board with battery, solar and camera support.', caution:'Disable PMU TS-pin detection before charging. GNSS and cellular data cannot operate simultaneously; solar input only charges the battery.' },
  h707: { gpio:'32 available', sleep:'TBD', seamless:false, pitch:'Compact S3 LTE Cat 1 data board with broad band coverage.', caution:'No voice; GNSS antenna power is controlled by the modem.' },
  h694: { gpio:'33 available', sleep:'TBD', seamless:false, pitch:'ESP32-S3 performance with Cat 4, 3G fallback, voice and GNSS.', caution:'No seamless USB/battery power switching and no Standard peripheral ecosystem.' },
  h657: { gpio:'33 available', sleep:'TBD', seamless:false, pitch:'South America focused S3 Cat 4 voice and GNSS board.', caution:'No seamless USB/battery power switching; confirm regional bands.' },
  q334: { gpio:'11 available', sleep:'TBD', seamless:false, pitch:'Classic ESP32 A7670E voice and GNSS board for cost-sensitive products.', caution:'No seamless USB/battery power switching; SD uses fixed SPI pins.' },
  q335: { gpio:'11 available', sleep:'TBD', seamless:false, pitch:'Classic ESP32 A7670SA voice and GNSS board for South America.', caution:'No seamless USB/battery power switching; confirm regional bands.' },
  q380: { gpio:'11 available', sleep:'TBD', seamless:false, pitch:'Global A7670G voice board on the classic ESP32 platform.', caution:'No seamless USB/battery power switching; GNSS is not included.' },
  q425: { gpio:'9 available', sleep:'TBD', seamless:false, pitch:'Global A7670G voice board with external L76K GNSS.', caution:'No seamless USB/battery power switching; external GNSS uses additional GPIO.' },
  q436: { gpio:'11 available', sleep:'TBD', seamless:false, pitch:'Classic ESP32 LTE-only A7670E board for data applications.', caution:'No seamless USB/battery power switching; this SKU has no GNSS, voice or SMS support.' },
  q343: { gpio:'12 available', sleep:'TBD', seamless:false, pitch:'Classic ESP32 A7608SA Cat 4 voice and GNSS board.', caution:'No seamless USB/battery power switching; use the production firmware procedure for A7608.' },
  q347: { gpio:'12 available', sleep:'TBD', seamless:false, pitch:'Classic ESP32 A7608SA Cat 4 voice board without GNSS.', caution:'No seamless USB/battery power switching; this SKU does not include GNSS.' }
  ,q141: { gpio:'13 available', sleep:'TBD', seamless:false, pitch:'Classic ESP32 Cat-M/NB-IoT telemetry board with GSM fallback.', caution:'No seamless USB/battery power switching; SMS is limited to GSM.' }
  ,q323: { gpio:'13 available', sleep:'TBD', seamless:false, pitch:'Classic ESP32 Cat-M/NB-IoT board with wider North American bands.', caution:'No seamless USB/battery power switching; GNSS and cellular positioning require modem configuration.' }
  ,q210: { gpio:'10 available', sleep:'TBD', seamless:false, pitch:'European Cat 4 board with GNSS and USB Modem mode.', caution:'No audio codec; voice calling is not available on this SKU.' }
  ,q342: { gpio:'10 available', sleep:'TBD', seamless:false, pitch:'European Cat 4 board with GNSS, audio codec and USB Modem mode.', caution:'No seamless USB/battery power switching.' }
  ,q190: { gpio:'10 available', sleep:'TBD', seamless:false, pitch:'Global Cat 4 board with GNSS and USB Modem mode.', caution:'4 MB Flash and no audio codec.' }
  ,q387: { gpio:'10 available', sleep:'TBD', seamless:false, pitch:'Global Cat 4 board with GNSS, 16 MB Flash and USB Modem mode.', caution:'No audio codec; voice calling is not available on this SKU.' }
  ,q427: { gpio:'10 available', sleep:'TBD', seamless:false, pitch:'Global Cat 4 board with GNSS, 16 MB Flash and audio codec.', caution:'No seamless USB/battery power switching.' }
  ,q197: { gpio:'10 available', sleep:'TBD', seamless:false, pitch:'European Cat 4 board with SIM7600E-L1 and GNSS.', caution:'4 MB Flash and no audio codec.' }
  ,h700: { gpio:'17 available', sleep:'TBD', seamless:false, pitch:'Compact A7670E voice board for fixed-power products.', caution:'No battery, charger or solar input; V1.0 and V1.1 use different pin maps.' }
  ,'h700-a': { gpio:'17 available', sleep:'TBD', seamless:false, pitch:'Compact A7670SA voice and GNSS board for fixed-power products.', caution:'No battery, charger or solar input; V1.0 and V1.1 use different pin maps.' }
  ,q103: { gpio:'11 available', sleep:'TBD', seamless:false, pitch:'Quad-band 2G voice and SMS board with 4 MB Flash and IP5306 battery management.', caution:'Requires local 2G GSM service; press reset to start when powering the IP5306 version from battery.' }
  ,'q103-01': { gpio:'11 available', sleep:'TBD', seamless:false, pitch:'Quad-band 2G voice and SMS board with 16 MB Flash and IP5306 battery management.', caution:'Requires local 2G GSM service; press reset to start when powering the IP5306 version from battery.' }
  ,q415: { gpio:'16 available', sleep:'TBD', seamless:false, pitch:'Replaceable PCIe modem platform for product validation and migration.', caution:'No seamless USB/battery power switching; PMIC I2C pins are fixed and modem sleep requires hardware changes.' }
  ,q329: { gpio:'18 available', sleep:'TBD', seamless:false, pitch:'Modular cellular board for fixed 5-12 V DC installations.', caution:'No seamless USB/battery power switching; modem DTR/RING are not connected and sleep requires VBUS hardware changes.' }
  ,h744: { gpio:'26 available', sleep:'TBD', seamless:false, pitch:'PoE Ethernet gateway platform with selectable LTE or SX1302 LoRaWAN.', caution:'LTE and SX1302 LoRaWAN are mutually exclusive. Configure the DIP switches for the selected module.' }
};

const regionProfiles = {
  global: { key:'global', countries:['global','china','us','canada','europe','south-korea','thailand','japan','australia','new-zealand','south-america'] },
  gsm: { key:'gsm', countries:['gsm-coverage'] },
  e: { key:'e', countries:['europe','south-korea','thailand'] },
  sa: { key:'sa', countries:['south-america','australia','new-zealand'] },
  na: { key:'na', countries:['us','canada'] },
  jp: { key:'jp', countries:['japan'] }
};
const networkProfiles = {
  gsm: 'GSM/GPRS 2G',
  cat1gsm: 'LTE Cat 1/GSM',
  cat1: 'LTE Cat 1',
  catm: 'NB-IOT Cat-M',
  cat4: 'LTE Cat 4',
  modular: 'Modular / PCIe'
};
const bandProfiles = {
  sim800l:'GSM:850/900/1800/1900MHz',
  a7670e:'LTE-FDD:B1/B3/B5/B7/B8/B20; GSM:900/1800MHz',
  a7670eLte:'LTE-FDD:B1/B3/B5/B7/B8/B20',
  a7670sa:'LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B28/B66; GSM:850/900/1800/1900MHz',
  a7670g:'LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B20/B28/B66; LTE-TDD:B34/B38/B39/B40/B41; GSM:850/900/1800/1900MHz',
  a7608e:'LTE-FDD:B1/B3/B5/B7/B8/B20; LTE-TDD:B38/B40/B41; WCDMA:B1/B8; GSM:900/1800MHz',
  a7608sa:'LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B20/B28/B66; LTE-TDD:B38/B40/B41; WCDMA:B1/B2/B5/B8; GSM:850/900/1800/1900MHz',
  sim7000g:'Cat-M:B1/B2/B3/B4/B5/B8/B12/B13/B18/B19/B20/B26/B28/B39; Cat-NB:B1/B2/B3/B5/B8/B12/B13/B17/B18/B19/B20/B26/B28; GSM:850/900/1800/1900MHz',
  sim7000a:'Cat-M:B2/B4/B12/B13; Cat-NB:B2/B4/B12/B13; GSM:850/1900MHz',
  sim7020g:'Cat-NB:B1/B2/B3/B4/B5/B8/B12/B13/B17/B18/B19/B20/B25/B26/B28/B66',
  sim7070g:'Cat-M:B1/B2/B3/B4/B5/B8/B12/B13/B14/B18/B19/B20/B25/B26/B27/B28/B66/B85; Cat-NB:B1/B2/B3/B4/B5/B8/B12/B13/B18/B19/B20/B25/B26/B28/B66/B71/B85; GSM:850/900/1800/1900MHz',
  sim7080g:'Cat-M:B1/B2/B3/B4/B5/B8/B12/B13/B14/B18/B19/B20/B25/B26/B27/B28/B66/B85; Cat-NB:B1/B2/B3/B4/B5/B8/B12/B13/B18/B19/B20/B25/B26/B28/B66/B71/B85',
  sim7600g:'LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B12/B13/B18/B19/B20/B25/B26/B28/B66; LTE-TDD:B34/B38/B39/B40/B41; WCDMA:B1/B2/B4/B5/B6/B8/B19; GSM:850/900/1800/1900MHz',
  sim7600e:'LTE-FDD:B1/B3/B5/B7/B8/B20; LTE-TDD:B38/B40/B41; WCDMA:B1/B5/B8; GSM:900/1800MHz',
  sim7600jc:'LTE-FDD:B1/B3/B8/B18/B19/B26',
  sim7600na:'LTE-FDD:B2/B4/B5/B12/B13/B14/B25/B26/B66/B71; LTE-TDD:B41',
  sim7670g:'LTE-FDD:B1/B2/B3/B4/B5/B7/B8/B12/B13/B18/B19/B20/B25/B26/B28/B66; LTE-TDD:B34/B38/B39/B40/B41',
  modular:'Depends on installed PCIe modem'
};
function bandsForModem(modem) {
  if (/Replaceable PCIe/.test(modem)) return bandProfiles.modular;
  if (/SIM800L/.test(modem)) return bandProfiles.sim800l;
  if (/A7670G/.test(modem)) return bandProfiles.a7670g;
  if (/A7670SA/.test(modem)) return bandProfiles.a7670sa;
  if (/A7670E-LNXY-UBL/.test(modem)) return bandProfiles.a7670eLte;
  if (/A7670E/.test(modem)) return bandProfiles.a7670e;
  if (/A7608SA/.test(modem)) return bandProfiles.a7608sa;
  if (/A7608E/.test(modem)) return bandProfiles.a7608e;
  if (/SIM7000A/.test(modem)) return bandProfiles.sim7000a;
  if (/SIM7000G/.test(modem)) return bandProfiles.sim7000g;
  if (/SIM7020G/.test(modem)) return bandProfiles.sim7020g;
  if (/SIM7070G/.test(modem)) return bandProfiles.sim7070g;
  if (/SIM7080G/.test(modem)) return bandProfiles.sim7080g;
  if (/SIM7600JC/.test(modem)) return bandProfiles.sim7600jc;
  if (/SIM7600NA/.test(modem)) return bandProfiles.sim7600na;
  if (/SIM7600E/.test(modem)) return bandProfiles.sim7600e;
  if (/SIM7600G/.test(modem)) return bandProfiles.sim7600g;
  if (/SIM7670G/.test(modem)) return bandProfiles.sim7670g;
  return 'TBD';
}
boards.forEach(board => {
  const standardPower = { inputVoltage:'USB-C: 4.5-5.5 V; solar: 5-6 V; battery: 3.4-4.3 V', battery:'Supported; single-cell Li-ion / LiPo', charging:'Supported; 500 mA' };
  const legacyPower = { inputVoltage:'USB-C: 5 V; solar: 5-6 V; battery: 3.7 V nominal', battery:'Supported; single-cell Li-ion / LiPo', charging:'Supported; 500 mA' };
  const power = board.series === 'Standard Series' ? standardPower : legacyPower;
  Object.assign(board, { gpio:'TBD', sleep:'TBD', seamless:'TBD', pitch:'', caution:'', ...power }, boardDetails[board.id]);
  if (board.id === 'h700' || board.id === 'h700-a') Object.assign(board, { inputVoltage:'USB-C: 5 V', battery:'Not supported', charging:'Not supported' });
  if (board.id === 'q103' || board.id === 'q103-01') Object.assign(board, { inputVoltage:'USB-C/VIN: 5 V; VBAT: up to 4.2 V; battery: 3.7 V nominal', battery:'Supported; single-cell Li-ion / LiPo', charging:'Supported; up to 2 A' });
  if (board.id === 'q415') Object.assign(board, { inputVoltage:'USB-C: 5 V; battery: 3.7 V nominal', battery:'Supported; single-cell Li-ion / LiPo', charging:'Supported; PMIC adjustable up to 1 A' });
  if (board.id === 'q329') Object.assign(board, { inputVoltage:'USB-C: 5 V; DC input: 5-12 V', battery:'TBD', charging:'TBD' });
  if (board.id === 'h744') Object.assign(board, { inputVoltage:'USB-C: 5 V; PoE: 36-57 V', battery:'TBD', charging:'TBD' });
  if (board.series === 'PCIe modem') Object.assign(board, { gpio:'N/A', sleep:'TBD', seamless:'TBD', inputVoltage:'4.2 V', battery:'N/A', charging:'Depends on mainboard', pitch:board.note, caution:'Use a regulated 4.2 V supply and confirm host-board DIP settings before power-up.' });
  board.sms = /A7670E-LNXY-UBL/.test(board.modem) ? 'no'
    : /SIM800L/.test(board.modem) ? 'yes'
    : /SIM7670G/.test(board.modem) ? 'conditional'
    : /SIM7000G|SIM7000A/.test(board.modem) ? 'gsmOnly'
    : /SIM7020G|SIM7070G|SIM7080G/.test(board.modem) ? 'no'
    : /SIM7600|A7670|A7608/.test(board.modem) ? 'yes'
    : 'modemDependent';
  const bmsProfiles = {
    h606:'pmu', h707:'dw01v', h694:'dw06d', h657:'dw06d', q334:'dw06d', q335:'dw06d', q380:'dw06d', q425:'dw06d', q436:'dw06d',
    q343:'dw06d', q347:'dw06d', q141:'dw01v', q323:'dw01v', q210:'dw01v', q342:'dw01v', q190:'dw01v', q387:'dw01v', q427:'dw01v', q197:'dw01v', h700:'none', 'h700-a':'none', q103:'ip5306', 'q103-01':'ip5306', q415:'pmic', q329:'tbd', h744:'tbd'
  };
  board.bms = board.series === 'Standard Series' ? 'integrated' : board.series === 'PCIe modem' ? 'mainboard' : bmsProfiles[board.id] || 'tbd';
  let region = 'global';
  if (/A7670E|A7608E|SIM7600E/.test(board.modem)) region = 'e';
  if (/A7670SA|A7608SA/.test(board.modem)) region = 'sa';
  if (/SIM7600NA|SIM7000A/.test(board.modem)) region = 'na';
  if (/SIM7600JC/.test(board.modem)) region = 'jp';
  if (/SIM800L/.test(board.modem)) region = 'gsm';
  board.region = regionProfiles[region];
  let network = 'cat1gsm';
  if (/SIM800L/.test(board.modem)) network = 'gsm';
  if (/SIM7670G/.test(board.modem)) network = 'cat1';
  if (/A7670E-LNXY-UBL/.test(board.modem)) network = 'cat1';
  if (/SIM7000|SIM7020|SIM7070|SIM7080/.test(board.modem)) network = 'catm';
  if (/SIM7600|A7608/.test(board.modem)) network = 'cat4';
  if (/Replaceable PCIe/.test(board.modem)) network = 'modular';
  board.network = networkProfiles[network];
  board.bands = bandsForModem(board.modem);
  board.amplifier = board.series === 'Standard Series' && /^A7670/.test(board.modem);
  board.gnssCellularExclusive = /SIM7070G|SIM7080G/.test(board.modem);
  const secondaryTags = board.tags.filter(tag => !/LTE Cat|4G LTE|Cat-M|NB-IoT/.test(tag));
  const priorityTag = board.amplifier ? 'onboardAmp' : board.gnssCellularExclusive ? 'gnssCellularExclusive' : secondaryTags[0];
  board.tags = [board.network, priorityTag].filter(Boolean);
});

const translations = {
  en: {
    openGithub:'Open GitHub', heroEyebrow:'LilyGo modem series', heroTitle:'Find the board', heroEmphasis:'that fits your build.', heroIntro:'Compare cellular modules, ESP32 platforms and field-ready features in one place. Start with what your project needs.', boards:'boards', modemFamilies:'modem families', mcuPlatforms:'MCU platforms', stepFilter:'01 / Narrow it down', buildBrief:'Build your brief', clearAll:'Clear all', series:'Series', countryRegion:'Country / region', cellularNeed:'Cellular need', networkProfile:'Network speed / profile', onboardFeatures:'On-board features', regionNotice:'Regional fit follows the module band profile. Confirm local carrier bands before ordering.', stepShortlist:'02 / Your shortlist', boardsMatch:'boards match', sortBy:'Sort by', recommended:'Recommended', boardName:'Board name', modemFamily:'Modem family', noMatch:'No boards match those requirements.', noMatchHint:'Try removing one filter or broadening your search.', resetFilters:'Reset filters', selectedCompare:'selected for comparison', clear:'Clear', compareBoards:'Compare boards', dataSource:"Specifications are sourced from this repository's documentation and schematics.", viewDocs:'View documentation', searchPlaceholder:'Search board or modem', compare:'Compare', network:'Network', voice:'Voice', details:'Details', yes:'Yes', no:'No', supported:'Supported', notSupported:'Not supported', builtIn:'Built-in', notIncluded:'Not included', available:'Available', notAvailable:'Not available', tbd:'TBD', fullSet:'Full set', legacyLayout:'Legacy layout', compatibleRegions:'Compatible countries / regions', productionDetails:'Production selection details', networkProfileLabel:'Network profile', mcuPlatform:'MCU platform', voiceCalls:'Voice calls', gnss:'GNSS', gnssPps:'GNSS PPS', sleepCurrent:'Sleep current', seamlessPower:'Seamless power switching', standardFeatures:'Standard features', inputVoltage:'Allowed input voltage', batteryPower:'Battery power', batteryCharging:'Battery charging', openBoardDocs:'Open board documentation', sideBySide:'03 / Side by side', compareShortlist:'Compare your shortlist', compareIntro:'Line up production-relevant details before selecting a board.', specification:'Specification', region:'Region', catm:'Cat-M / NB-IoT', cameraInterface:'Camera interface', remove:'Remove', search:'Search', useDark:'Use dark mode', useLight:'Use light mode', sms:'SMS', smsYes:'Supported', smsNo:'Not supported', smsGsmOnly:'GSM 2G only', smsConditional:'Firmware + carrier dependent', smsModemDependent:'Depends on installed modem', bmsProtection:'BMS / protection', bmsIntegrated:'Integrated BMS', bmsDw06d:'DW06D protection', bmsDw01v:'DW01V protection', bmsPmu:'PMU short-circuit / overload protection', bmsPmic:'PMIC present; protection scope TBD', bmsNone:'None', bmsTbd:'TBD'
  },
  zh: {
    openGithub:'打开 GitHub', heroEyebrow:'LilyGo 蜂窝通信系列', heroTitle:'选择适合项目的', heroEmphasis:'蜂窝通信开发板. ', heroIntro:'集中对比蜂窝模组、ESP32 平台及量产相关功能, 从项目需求开始筛选. ', boards:'款开发板', modemFamilies:'类模组', mcuPlatforms:'种 MCU 平台', stepFilter:'01 / 筛选条件', buildBrief:'定义项目需求', clearAll:'全部清除', series:'产品系列', countryRegion:'国家 / 地区', cellularNeed:'蜂窝功能', networkProfile:'网络制式 / 速率', onboardFeatures:'板载功能', regionNotice:'适用地区取决于模组频段. 订购前请确认当地运营商频段. ', stepShortlist:'02 / 筛选结果', boardsMatch:'款开发板符合', sortBy:'排序', recommended:'推荐顺序', boardName:'开发板名称', modemFamily:'模组系列', noMatch:'没有符合当前条件的开发板. ', noMatchHint:'请移除部分筛选条件或扩大搜索范围. ', resetFilters:'重置筛选', selectedCompare:'款已选择对比', clear:'清除', compareBoards:'对比开发板', dataSource:'规格数据来自本仓库的产品文档与原理图. ', viewDocs:'查看文档', searchPlaceholder:'搜索开发板或模组', compare:'对比', network:'网络', voice:'语音', details:'详情', yes:'是', no:'否', supported:'支持', notSupported:'不支持', builtIn:'内置', notIncluded:'未配备', available:'可用', notAvailable:'不可用', tbd:'待确认', fullSet:'完整功能', legacyLayout:'传统布局', compatibleRegions:'适用国家 / 地区', productionDetails:'量产选型信息', networkProfileLabel:'网络制式', mcuPlatform:'MCU 平台', voiceCalls:'语音通话', gnss:'GNSS', gnssPps:'GNSS PPS', sleepCurrent:'睡眠电流', seamlessPower:'电源无缝切换', standardFeatures:'标准系列功能', inputVoltage:'允许输入电压', batteryPower:'电池供电', batteryCharging:'电池充电', openBoardDocs:'打开开发板文档', sideBySide:'03 / 参数对比', compareShortlist:'对比候选开发板', compareIntro:'并排查看量产相关参数, 辅助最终选型. ', specification:'规格', region:'地区', catm:'Cat-M / NB-IoT', cameraInterface:'摄像头接口', remove:'移除', search:'搜索', useDark:'切换到暗色模式', useLight:'切换到亮色模式', sms:'短信 SMS', smsYes:'支持', smsNo:'不支持', smsGsmOnly:'仅 GSM 2G', smsConditional:'取决于固件及运营商', smsModemDependent:'取决于所装模组', bmsProtection:'BMS / 电池保护', bmsIntegrated:'集成 BMS', bmsDw06d:'DW06D 保护', bmsDw01v:'DW01V 保护', bmsPmu:'PMU 短路 / 过载保护', bmsPmic:'已配 PMIC;保护范围待确认', bmsNone:'无', bmsTbd:'待确认'
  },
  ja: {
    openGithub:'GitHub を開く', heroEyebrow:'LilyGo セルラーシリーズ', heroTitle:'プロジェクトに合う', heroEmphasis:'ボードを選択. ', heroIntro:'セルラーモジュール、ESP32 プラットフォーム、量産向け機能を一か所で比較できます. ', boards:'ボード', modemFamilies:'モジュール系統', mcuPlatforms:'MCU プラットフォーム', stepFilter:'01 / 条件を絞る', buildBrief:'要件を指定', clearAll:'すべて解除', series:'シリーズ', countryRegion:'国 / 地域', cellularNeed:'セルラー要件', networkProfile:'ネットワーク / 速度', onboardFeatures:'オンボード機能', regionNotice:'対応地域はモジュールのバンド構成に依存します. 注文前に現地キャリアの周波数帯をご確認ください. ', stepShortlist:'02 / 候補', boardsMatch:'ボードが該当', sortBy:'並び順', recommended:'おすすめ', boardName:'ボード名', modemFamily:'モジュール系統', noMatch:'条件に一致するボードがありません. ', noMatchHint:'フィルターを減らすか、検索範囲を広げてください. ', resetFilters:'フィルターをリセット', selectedCompare:'件を比較対象に選択', clear:'解除', compareBoards:'ボードを比較', dataSource:'仕様は本リポジトリの製品資料と回路図に基づいています. ', viewDocs:'資料を見る', searchPlaceholder:'ボードまたはモジュールを検索', compare:'比較', network:'ネットワーク', voice:'音声', details:'詳細', yes:'はい', no:'いいえ', supported:'対応', notSupported:'非対応', builtIn:'内蔵', notIncluded:'なし', available:'利用可能', notAvailable:'利用不可', tbd:'確認中', fullSet:'フルセット', legacyLayout:'従来レイアウト', compatibleRegions:'対応する国 / 地域', productionDetails:'量産選定情報', networkProfileLabel:'ネットワーク構成', mcuPlatform:'MCU プラットフォーム', voiceCalls:'音声通話', gnss:'GNSS', gnssPps:'GNSS PPS', sleepCurrent:'スリープ電流', seamlessPower:'シームレス電源切替', standardFeatures:'Standard 機能', inputVoltage:'許容入力電圧', batteryPower:'バッテリー駆動', batteryCharging:'バッテリー充電', openBoardDocs:'ボード資料を開く', sideBySide:'03 / 比較', compareShortlist:'候補を比較', compareIntro:'量産に関係する仕様を並べて選定できます. ', specification:'仕様', region:'地域', catm:'Cat-M / NB-IoT', cameraInterface:'カメラインターフェース', remove:'削除', search:'検索', useDark:'ダークモードに切替', useLight:'ライトモードに切替', sms:'SMS', smsYes:'対応', smsNo:'非対応', smsGsmOnly:'GSM 2G のみ', smsConditional:'ファームウェアとキャリアに依存', smsModemDependent:'搭載モジュールに依存', bmsProtection:'BMS / バッテリー保護', bmsIntegrated:'BMS 内蔵', bmsDw06d:'DW06D 保護', bmsDw01v:'DW01V 保護', bmsPmu:'PMU 短絡 / 過負荷保護', bmsPmic:'PMIC 搭載、保護範囲は確認中', bmsNone:'なし', bmsTbd:'確認中'
  }
};
const countryLabels = {
  en:{ global:'Global coverage', china:'China', us:'United States', canada:'Canada', europe:'Europe', 'south-korea':'South Korea', thailand:'Thailand', australia:'Australia', 'new-zealand':'New Zealand', 'south-america':'South America' },
  zh:{ global:'全球覆盖', china:'中国', us:'美国', canada:'加拿大', europe:'欧洲', 'south-korea':'韩国', thailand:'泰国', australia:'澳大利亚', 'new-zealand':'新西兰', 'south-america':'南美洲' },
  ja:{ global:'グローバル', china:'中国', us:'米国', canada:'カナダ', europe:'欧州', 'south-korea':'韓国', thailand:'タイ', australia:'オーストラリア', 'new-zealand':'ニュージーランド', 'south-america':'南米' }
};
const regionLabels = {
  en:{ global:['Global coverage','Global / multi-region'], e:['E region: Europe / MENA / Africa','Europe, Middle East, Africa, South Korea and Thailand'], sa:['SA region: South America / AU / NZ','South America, Australia and New Zealand'] },
  zh:{ global:['全球覆盖','全球 / 多地区'], e:['E 区：欧洲 / 中东 / 非洲','欧洲、中东、非洲、韩国及泰国'], sa:['SA 区：南美 / 澳大利亚 / 新西兰','南美洲、澳大利亚及新西兰'] },
  ja:{ global:['グローバル対応','グローバル / 複数地域'], e:['E 地域：欧州 / 中東 / アフリカ','欧州、中東、アフリカ、韓国、タイ'], sa:['SA 地域：南米 / 豪州 / NZ','南米、オーストラリア、ニュージーランド'] }
};
const filterLabels = {
  en:{'Standard Series':'Standard Series','Classic ESP32':'Classic ESP32','ESP32-S3':'ESP32-S3','ESP32 modular':'ESP32 modular',global:'Global coverage',china:'China',us:'United States',canada:'Canada',europe:'Europe','south-korea':'South Korea',thailand:'Thailand',australia:'Australia','new-zealand':'New Zealand','south-america':'South America',voice:'Voice calls',gnss:'Built-in GNSS',catm:'Cat-M / NB-IoT','LTE Cat 1/GSM':'LTE Cat 1 / GSM','LTE Cat 1':'LTE Cat 1','NB-IOT Cat-M':'NB-IoT / Cat-M','LTE Cat 4':'LTE Cat 4','Modular / PCIe':'Modular / PCIe',qwiic:'QWIIC interface',esim:'eSIM pad',camera:'Camera interface'},
  zh:{'Standard Series':'Standard 系列','Classic ESP32':'经典 ESP32 系列','ESP32-S3':'ESP32-S3 系列','ESP32 modular':'ESP32 模组化系列',global:'全球覆盖',china:'中国',us:'美国',canada:'加拿大',europe:'欧洲','south-korea':'韩国',thailand:'泰国',australia:'澳大利亚','new-zealand':'新西兰','south-america':'南美洲',voice:'语音通话',gnss:'内置 GNSS',catm:'Cat-M / NB-IoT','LTE Cat 1/GSM':'LTE Cat 1 / GSM','LTE Cat 1':'LTE Cat 1','NB-IOT Cat-M':'NB-IoT / Cat-M','LTE Cat 4':'LTE Cat 4','Modular / PCIe':'模组化 / PCIe',qwiic:'QWIIC 接口',esim:'eSIM 焊盘',camera:'摄像头接口'},
  ja:{'Standard Series':'Standard シリーズ','Classic ESP32':'従来 ESP32 シリーズ','ESP32-S3':'ESP32-S3 シリーズ','ESP32 modular':'ESP32 モジュラー',global:'グローバル',china:'中国',us:'米国',canada:'カナダ',europe:'欧州','south-korea':'韓国',thailand:'タイ',australia:'オーストラリア','new-zealand':'ニュージーランド','south-america':'南米',voice:'音声通話',gnss:'GNSS 内蔵',catm:'Cat-M / NB-IoT','LTE Cat 1/GSM':'LTE Cat 1 / GSM','LTE Cat 1':'LTE Cat 1','NB-IOT Cat-M':'NB-IoT / Cat-M','LTE Cat 4':'LTE Cat 4','Modular / PCIe':'モジュラー / PCIe',qwiic:'QWIIC インターフェース',esim:'eSIM パッド',camera:'カメラインターフェース'}
};

Object.assign(translations.en, {
  mcuPlatforms:'platform types', productionDetails:'Selection details', bands:'Bands', bmsMainboard:'Depends on host mainboard', bmsIp5306:'IP5306 power management / battery protection', operatingVoltage:'Operating voltage', esimPad:'eSIM pad', onboardAmp:'Onboard 1 W amplifier', pinCompatibility:'Pin compatibility', standardCompatible:'Standard Series compatible', gnssCellularExclusive:'GNSS / cellular exclusive'
});
Object.assign(translations.zh, {
  mcuPlatforms:'种平台类型', productionDetails:'选型信息', bands:'频段', bmsMainboard:'取决于主板', bmsIp5306:'IP5306 电源管理 / 电池保护', operatingVoltage:'工作电压', esimPad:'eSIM 焊盘', onboardAmp:'板载 1 W 功放', pinCompatibility:'引脚兼容', standardCompatible:'Standard 系列兼容', gnssCellularExclusive:'GNSS / 蜂窝互斥'
});
Object.assign(translations.ja, {
  mcuPlatforms:'プラットフォーム種別', productionDetails:'選定情報', bands:'対応バンド', bmsMainboard:'ホスト基板に依存', bmsIp5306:'IP5306 電源管理 / バッテリー保護', operatingVoltage:'動作電圧', esimPad:'eSIM パッド', onboardAmp:'オンボード 1 W アンプ', pinCompatibility:'ピン互換性', standardCompatible:'Standard シリーズ互換', gnssCellularExclusive:'GNSS / セルラー排他'
});
Object.assign(translations.en, {
  a7670gLlseRegionalWarning:'A7670G-LLSE does not support some Japan and South Korea bands. Check local carrier bands before ordering.'
});
Object.assign(translations.zh, {
  a7670gLlseRegionalWarning:'A7670G-LLSE 不支持日本和韩国的部分频段，订购前请确认当地运营商频段。'
});
Object.assign(translations.ja, {
  a7670gLlseRegionalWarning:'A7670G-LLSE は日本と韓国の一部周波数帯に対応していません。購入前に現地キャリアの周波数帯を確認してください。'
});
Object.assign(countryLabels.en, { japan:'Japan' });
Object.assign(countryLabels.zh, { japan:'日本' });
Object.assign(countryLabels.ja, { japan:'日本' });
Object.assign(countryLabels.en, { 'gsm-coverage':'Check local 2G service' });
Object.assign(countryLabels.zh, { 'gsm-coverage':'请确认当地 2G 服务' });
Object.assign(countryLabels.ja, { 'gsm-coverage':'現地の 2G サービスを確認' });
Object.assign(regionLabels.en, {
  na:['North America','United States and Canada'], jp:['Japan','Japan'], gsm:['2G GSM coverage required','Regions where local carriers still operate 2G GSM service']
});
Object.assign(regionLabels.zh, {
  na:['北美','美国及加拿大'], jp:['日本','日本'], gsm:['需当地支持 2G GSM','仍由当地运营商提供 2G GSM 服务的地区']
});
Object.assign(regionLabels.ja, {
  na:['北米','米国、カナダ'], jp:['日本','日本'], gsm:['2G GSM エリアが必要','現地キャリアが 2G GSM サービスを提供している地域']
});
Object.assign(filterLabels.en, { 'PCIe modem':'PCIe modem cards', 'GSM/GPRS 2G':'GSM/GPRS 2G', japan:'Japan' });
Object.assign(filterLabels.zh, { 'PCIe modem':'PCIe 模组卡', 'GSM/GPRS 2G':'GSM/GPRS 2G', japan:'日本' });
Object.assign(filterLabels.ja, { 'PCIe modem':'PCIe モデムカード', 'GSM/GPRS 2G':'GSM/GPRS 2G', japan:'日本' });

const state = { search:'', series:new Set(), country:new Set(), network:new Set(), need:new Set(), feature:new Set(), sort:'recommended', compare:[], language:localStorage.getItem('board-selector-language') || 'en' };
const grid = document.querySelector('#board-grid');

function t(key) { return translations[state.language][key] || translations.en[key] || key; }
function regionalWarning(board) { return /A7670G-LLSE/.test(board.modem) ? t('a7670gLlseRegionalWarning') : ''; }
function regionText(board, index=0) { return regionLabels[state.language][board.region.key][index]; }
function countryText(key) { return countryLabels[state.language][key] || key; }
function smsText(board) { return t(`sms${board.sms[0].toUpperCase()}${board.sms.slice(1)}`); }
function bmsText(board) { return t(`bms${board.bms[0].toUpperCase()}${board.bms.slice(1)}`); }
function translatePower(value) {
  if (state.language === 'en') return value;
  const exactTranslations = {
    zh: {
      'Via compatible PCIe mainboard':'通过兼容的 PCIe 主板供电',
      'Depends on mainboard':'取决于主板'
    },
    ja: {
      'Via compatible PCIe mainboard':'対応する PCIe ホスト基板から給電',
      'Depends on mainboard':'ホスト基板に依存'
    }
  };
  if (exactTranslations[state.language][value]) return exactTranslations[state.language][value];
  const replacements = state.language === 'zh'
    ? [['Not supported','不支持'],['Supported','支持'],['exposed without camera','未接摄像头可用'],['without camera','未接摄像头'],['with camera','接摄像头'],['available','可用'],['single-cell','单节'],['flat-top','平头'],['from USB','USB 输入'],['from solar','太阳能输入'],['adjustable up to','最高可调至'],['up to','最高'],['battery','电池'],['solar','太阳能'],['nominal','标称'],['DC input','DC 输入']]
    : [['Not supported','非対応'],['Supported','対応'],['exposed without camera','カメラ未使用時'],['without camera','カメラ未使用時'],['with camera','カメラ使用時'],['available','利用可能'],['single-cell','単セル'],['flat-top','フラットトップ'],['from USB','USB 入力'],['from solar','ソーラー入力'],['adjustable up to','最大'],['up to','最大'],['battery','バッテリー'],['solar','ソーラー'],['nominal','公称'],['DC input','DC 入力']];
  return replacements.reduce((text,[from,to]) => text.replaceAll(from,to), value).replaceAll('TBD', t('tbd'));
}
function localPitch(board) {
  if (state.language === 'en') return board.pitch;
  if (board.id === 'h606') return state.language === 'zh' ? '集成 PMU, 支持 Cat-M/NB-IoT、电池、太阳能充电与摄像头. ' : 'PMU を内蔵し、Cat-M/NB-IoT、バッテリー、ソーラー充電、カメラに対応. ';
  return state.language === 'zh' ? `${board.network} 开发板, 基于 ${board.platform}, 适合对应地区的蜂窝通信产品. ` : `${board.platform} ベースの ${board.network} ボード. 対象地域のセルラー製品に適しています. `;
}
function localCaution(board) {
  const regionalWarningText = regionalWarning(board);
  if (state.language === 'en') {
    const exclusiveWarning = 'GNSS and cellular data cannot be enabled at the same time.';
    const caution = board.gnssCellularExclusive && !/cannot.*simultaneously|mutually exclusive/i.test(board.caution) ? `${board.caution} ${exclusiveWarning}` : board.caution;
    return [caution, regionalWarningText].filter(Boolean).join(' ');
  }
  if (board.id === 'h606') return state.language === 'zh' ? '充电前需关闭 PMU TS 引脚检测. GNSS 与蜂窝数据不能同时工作;太阳能输入只能为电池充电. ' : '充電前に PMU の TS ピン検出を無効化してください. GNSS とセルラーデータは同時動作できず、ソーラー入力はバッテリー充電専用です. ';
  if (board.id === 'h700') return state.language === 'zh' ? '不支持电池、充电及太阳能输入;V1.0 与 V1.1 的引脚定义不同. ' : 'バッテリー、充電、ソーラー入力は非対応. V1.0 と V1.1 ではピン配置が異なります. ';
  if (board.id === 'q103' || board.id === 'q103-01') return state.language === 'zh' ? '仅适用于当地仍提供 2G GSM 服务的运营商;使用电池为 IP5306 版本供电时需按复位键启动. ' : '現地キャリアの 2G GSM サービスが必要です. IP5306 版をバッテリーで起動する場合はリセットボタンを押してください. ';
  if (board.id === 'h744') return state.language === 'zh' ? 'LTE 与 SX1302 LoRaWAN 只能二选一, 请根据所选模块配置 DIP 开关. ' : 'LTE と SX1302 LoRaWAN は排他利用です. 選択したモジュールに合わせて DIP スイッチを設定してください. ';
  const powerWarning = board.seamless === false ? (state.language === 'zh' ? '不支持 USB 与电池无缝切换. ' : 'USB とバッテリーのシームレス切替には対応していません. ') : '';
  const exclusiveWarning = board.gnssCellularExclusive
    ? (state.language === 'zh' ? 'GNSS 与蜂窝数据不能同时启用. ' : 'GNSS とセルラーデータは同時に有効化できません. ')
    : '';
  return `${powerWarning}${exclusiveWarning}${regionalWarningText}`;
}
function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char])); }

function matchBoard(board) {
  const query = state.search.toLowerCase();
  const searchable = `${board.name} ${board.modem} ${board.sku} ${board.platform} ${board.network} ${board.bands}`.toLowerCase();
  if (query && !searchable.includes(query)) return false;
  if (state.series.size && !state.series.has(board.series)) return false;
  if (state.country.size && ![...state.country].some(country => board.region.countries.includes(country))) return false;
  if (state.network.size && !state.network.has(board.network)) return false;
  for (const key of state.need) if (!board[key]) return false;
  for (const key of state.feature) if (!board[key]) return false;
  return true;
}
function visibleBoards() {
  const list = boards.filter(matchBoard);
  if (state.sort === 'name') list.sort((a,b) => a.name.localeCompare(b.name) || a.sku.localeCompare(b.sku));
  if (state.sort === 'modem') list.sort((a,b) => a.modem.localeCompare(b.modem));
  return list;
}
function boolValue(value) { return value ? `<span class="yes">${t('yes')}</span>` : t('no'); }
function seriesCode(series) {
  return { 'Standard Series':'STANDARD', 'Classic ESP32':'ESP32', 'ESP32 modular':'MODULAR', 'PCIe modem':'PCIE' }[series] || 'S3';
}
function gpioCardValue(value) {
  if (value === 'N/A') return value;
  return value.match(/\d+/)?.[0] || t('tbd');
}
function updateCatalogStats() {
  const familyPattern = /^(A7670|A7608|SIM7000|SIM7020|SIM7070|SIM7080|SIM7600|SIM7670)/;
  const families = new Set(boards.map(board => board.modem.match(familyPattern)?.[1] || 'Replaceable'));
  const platforms = new Set(boards.map(board => board.platform.startsWith('ESP32-S3') ? 'ESP32-S3' : board.platform.startsWith('ESP32-') ? 'ESP32' : 'PCIe'));
  document.querySelector('#modem-family-count').textContent = families.size;
  document.querySelector('#platform-count').textContent = platforms.size;
  const seriesIds = { 'Standard Series':'standard', 'Classic ESP32':'classic', 'ESP32-S3':'s3', 'ESP32 modular':'modular', 'PCIe modem':'pcie' };
  Object.entries(seriesIds).forEach(([series, id]) => {
    document.querySelector(`#series-count-${id}`).textContent = boards.filter(board => board.series === series).length;
  });
}
function renderCards() {
  const visible = visibleBoards();
  visible.forEach(board => {
    if (board.amplifier) board.tags[1] = t('onboardAmp');
    if (board.gnssCellularExclusive) board.tags[1] = t('gnssCellularExclusive');
  });
  document.querySelector('#result-count').textContent = visible.length;
  document.querySelector('#hero-count').textContent = boards.length;
  updateCatalogStats();
  grid.innerHTML = visible.map(board => `<article class="board-card ${state.compare.includes(board.id) ? 'selected' : ''} ${board.series === 'PCIe modem' ? 'pcie-card' : ''}" data-id="${board.id}">
    <div class="card-image"><span class="card-series">${board.sku} / ${seriesCode(board.series)}</span><label class="compare-check">${t('compare')} <input type="checkbox" data-compare="${board.id}" ${state.compare.includes(board.id) ? 'checked' : ''} aria-label="${t('compare')} ${board.name} ${board.sku}"></label><img src="${board.image}" alt="${board.name}"></div>
    <div class="card-body"><p class="card-kicker">${board.sku}</p><h3 class="card-title">${board.name}</h3><p class="card-modem">${board.modem}</p><p class="card-network"><span>${t('network').toUpperCase()}</span>${board.network}</p><p class="card-region"><span aria-hidden="true">●</span>${regionText(board)}</p><p class="card-bands" title="${escapeHtml(board.bands)}"><span>${t('bands')}</span>${escapeHtml(board.bands)}</p>${regionalWarning(board) ? `<p class="card-note">${escapeHtml(regionalWarning(board))}</p>` : ''}<div class="card-specs"><div class="spec spec-wide"><span class="spec-label">MCU</span><span class="spec-value">${board.platform}</span></div><div class="spec"><span class="spec-label">GNSS</span><span class="spec-value">${boolValue(board.gnss)}</span></div><div class="spec"><span class="spec-label">${t('voice')}</span><span class="spec-value">${boolValue(board.voice)}</span></div><div class="spec"><span class="spec-label">${t('sms')}</span><span class="spec-value" title="${smsText(board)}">${smsText(board)}</span></div><div class="spec"><span class="spec-label">GPIO</span><span class="spec-value">${gpioCardValue(board.gpio)}</span></div></div><div class="card-footer"><div class="tag-row">${board.tags.slice(0,2).map(tag => `<span class="tag">${tag}</span>`).join('')}</div><button class="detail-link" data-detail="${board.id}" type="button">${t('details')} <span>→</span></button></div></div></article>`).join('');
  document.querySelector('#empty-state').hidden = visible.length !== 0;
  grid.hidden = visible.length === 0;
  renderActiveFilters(); renderCompareTray();
}
function renderActiveFilters() {
  const root = document.querySelector('#active-filters'); const pills = [];
  const names = filterLabels[state.language];
  state.series.forEach(value => pills.push({ key:'series', value, text:names[value] })); state.country.forEach(value => pills.push({ key:'country', value, text:countryText(value) })); state.network.forEach(value => pills.push({ key:'network', value, text:names[value] || value })); state.need.forEach(value => pills.push({ key:'need', value, text:names[value] })); state.feature.forEach(value => pills.push({ key:'feature', value, text:names[value] }));
  if (state.search) pills.push({ key:'search', value:state.search, text:`${t('search')}: ${state.search}` });
  root.innerHTML = pills.map(pill => `<span class="filter-pill">${escapeHtml(pill.text)}<button type="button" data-remove-filter="${pill.key}" data-remove-value="${escapeHtml(pill.value)}" aria-label="${t('remove')} ${escapeHtml(pill.text)}">×</button></span>`).join('');
}
function renderCompareTray() {
  const tray = document.querySelector('#compare-tray'); tray.hidden = state.compare.length === 0; document.querySelector('#compare-count').textContent = state.compare.length; document.querySelector('#compare-button').disabled = state.compare.length < 2;
  document.querySelector('#compare-items').innerHTML = state.compare.map(id => { const b=boards.find(item=>item.id===id); return `<div class="compare-item"><img src="${b.image}" alt=""><span>${b.sku} / ${b.modem}</span><button type="button" data-remove-compare="${b.id}" aria-label="${t('remove')} ${b.sku}">×</button></div>`; }).join('');
}
function resetFilters() { state.search=''; state.series.clear(); state.country.clear(); state.network.clear(); state.need.clear(); state.feature.clear(); document.querySelector('#search-input').value=''; document.querySelectorAll('.check-row input').forEach(input=>input.checked=false); renderCards(); }
function getBoard(id) { return boards.find(board => board.id === id); }
function openDetail(id) {
  const b=getBoard(id);
  const external = b.doc.startsWith('http') ? ' target="_blank" rel="noreferrer"' : '';
  document.querySelector('#detail-content').innerHTML = `<div class="detail-hero"><div class="detail-image"><img src="${b.image}" alt="${b.name}"></div><div class="detail-info"><p class="eyebrow">${b.sku} / ${b.series}</p><h2 id="detail-title">${b.name}</h2><p>${b.modem}</p><p class="detail-network-line"><span>${t('network').toUpperCase()}</span>${b.network}</p><p class="detail-region-line"><span aria-hidden="true">●</span>${regionText(b)}</p></div></div><div class="detail-body"><div class="region-block"><h3>${t('compatibleRegions')}</h3><p>${regionText(b,1)}</p><div class="country-chips">${b.region.countries.map(country => `<span>${countryText(country)}</span>`).join('')}</div></div><h3>${t('productionDetails')}</h3><div class="detail-grid"><div class="detail-cell"><span>${t('networkProfileLabel')}</span><strong>${b.network}</strong></div><div class="detail-cell"><span>${t('mcuPlatform')}</span><strong>${b.platform}</strong></div><div class="detail-cell"><span>${t('voiceCalls')}</span><strong>${b.voice ? t('supported') : t('notSupported')}</strong></div><div class="detail-cell"><span>${t('sms')}</span><strong>${smsText(b)}</strong></div><div class="detail-cell"><span>${t('gnss')}</span><strong>${b.gnss ? t('builtIn') : t('notIncluded')}</strong></div><div class="detail-cell"><span>${t('gnssPps')}</span><strong>${b.pps ? t('available') : t('notAvailable')}</strong></div><div class="detail-cell"><span>GPIO</span><strong>${translatePower(b.gpio)}</strong></div><div class="detail-cell"><span>${t('inputVoltage')}</span><strong>${translatePower(b.inputVoltage)}</strong></div><div class="detail-cell"><span>${t('batteryPower')}</span><strong>${translatePower(b.battery)}</strong></div><div class="detail-cell"><span>${t('batteryCharging')}</span><strong>${translatePower(b.charging)}</strong></div><div class="detail-cell"><span>${t('bmsProtection')}</span><strong>${bmsText(b)}</strong></div><div class="detail-cell"><span>${t('sleepCurrent')}</span><strong>${t('tbd')}</strong></div><div class="detail-cell"><span>${t('seamlessPower')}</span><strong>${b.seamless === true ? t('supported') : b.seamless === false ? t('notSupported') : t('tbd')}</strong></div><div class="detail-cell"><span>${t('standardFeatures')}</span><strong>${b.qwiic ? t('fullSet') : t('legacyLayout')}</strong></div></div><p class="detail-note"><strong>${localPitch(b)}</strong><br>${localCaution(b)}</p><a class="doc-link" href="${b.doc}"${external}>${t('openBoardDocs')} ↗</a></div>`;
  const detailCells = [...document.querySelectorAll('#detail-content .detail-cell')];
  const detailCellByLabel = label => detailCells.find(cell => cell.querySelector('span').textContent === label);
  const standardCell = detailCellByLabel(t('standardFeatures'));
  if (b.series === 'Standard Series') {
    standardCell.querySelector('span').textContent = t('pinCompatibility');
    standardCell.querySelector('strong').textContent = t('standardCompatible');
  } else {
    standardCell.remove();
  }
  if (b.charging === 'Not supported') {
    [t('bmsProtection'), t('sleepCurrent'), t('seamlessPower')].forEach(label => detailCellByLabel(label)?.remove());
  }
  if (b.series === 'PCIe modem') {
    const hiddenLabels = new Set(['GPIO', t('batteryPower'), t('batteryCharging'), t('bmsProtection'), t('sleepCurrent'), t('seamlessPower')]);
    document.querySelectorAll('#detail-content .detail-cell').forEach(cell => {
      const label = cell.querySelector('span');
      if (hiddenLabels.has(label.textContent)) cell.remove();
      if (label.textContent === t('inputVoltage')) label.textContent = t('operatingVoltage');
    });
  }
  document.querySelector('#detail-content .detail-grid').insertAdjacentHTML('afterbegin', `<div class="detail-cell detail-cell-wide"><span>${t('bands')}</span><strong>${escapeHtml(b.bands)}</strong></div>`);
  document.querySelector('#detail-modal').hidden=false;
  document.body.classList.add('modal-open');
}
function openComparison() {
  const selected=state.compare.map(getBoard);
  const rows=[['Modem', b=>b.modem],[t('networkProfileLabel'), b=>b.network],[t('region'), b=>regionText(b)],[t('mcuPlatform'), b=>b.platform],[t('voiceCalls'), b=>b.voice?t('yes'):t('no')],[t('sms'), b=>smsText(b)],[t('gnss'), b=>b.gnss?t('yes'):t('no')],[t('gnssPps'), b=>b.pps?t('yes'):t('no')],['GPIO', b=>translatePower(b.gpio)],[t('inputVoltage'), b=>translatePower(b.inputVoltage)],[t('batteryPower'), b=>translatePower(b.battery)],[t('batteryCharging'), b=>translatePower(b.charging)],[t('bmsProtection'), b=>bmsText(b)],[t('sleepCurrent'), ()=>t('tbd')],[t('seamlessPower'), b=>b.seamless === true ? t('yes') : b.seamless === false ? t('no') : t('tbd')],[t('catm'), b=>b.catm?t('yes'):t('no')],['QWIIC', b=>b.qwiic?t('yes'):t('no')],['eSIM', b=>b.esim?t('yes'):t('no')],[t('cameraInterface'), b=>b.camera?t('yes'):t('no')]];
  rows.splice(3, 0, [t('bands'), b=>escapeHtml(b.bands)]);
  const esimRow = rows.find(([label]) => label === 'eSIM');
  if (esimRow) esimRow[0] = t('esimPad');
  if (selected.some(board => board.series === 'Standard Series')) {
    rows.push([t('pinCompatibility'), board => board.series === 'Standard Series' ? t('standardCompatible') : '—']);
  }
  const noChargeLabels = new Set([t('bmsProtection'), t('sleepCurrent'), t('seamlessPower')]);
  rows.forEach(row => {
    if (!noChargeLabels.has(row[0])) return;
    const getValue = row[1];
    row[1] = board => board.charging === 'Not supported' ? '—' : getValue(board);
  });
  if (selected.every(board => board.charging === 'Not supported')) {
    for (let index = rows.length - 1; index >= 0; index -= 1) if (noChargeLabels.has(rows[index][0])) rows.splice(index, 1);
  }
  const pcieHiddenLabels = new Set(['GPIO', t('batteryPower'), t('batteryCharging'), t('bmsProtection'), t('sleepCurrent'), t('seamlessPower')]);
  rows.forEach(row => {
    if (!pcieHiddenLabels.has(row[0])) return;
    const getValue = row[1];
    row[1] = board => board.series === 'PCIe modem' ? '—' : getValue(board);
  });
  if (selected.every(board => board.series === 'PCIe modem')) {
    for (let index = rows.length - 1; index >= 0; index -= 1) if (pcieHiddenLabels.has(rows[index][0])) rows.splice(index, 1);
    const voltageRow = rows.find(([label]) => label === t('inputVoltage'));
    if (voltageRow) voltageRow[0] = t('operatingVoltage');
  }
  document.querySelector('#compare-content').innerHTML = `<p class="eyebrow">${t('sideBySide')}</p><h2 id="compare-title">${t('compareShortlist')}</h2><p>${t('compareIntro')}</p><table class="comparison-table"><thead><tr><th>${t('specification')}</th>${selected.map(b=>`<th>${b.sku}<br><small>${b.name.replace('T-','')}</small></th>`).join('')}</tr></thead><tbody>${rows.map(([label,get])=>`<tr><th>${label}</th>${selected.map(b=>`<td>${get(b)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  document.querySelector('#compare-modal').hidden=false;
  document.body.classList.add('modal-open');
}

function applyLanguage() {
  document.documentElement.lang = state.language === 'zh' ? 'zh-CN' : state.language;
  document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = t(element.dataset.i18n); });
  document.querySelector('#search-input').placeholder = t('searchPlaceholder');
  document.querySelectorAll('.check-row input').forEach(input => {
    const label = input.parentElement.querySelector('.fake-check + span');
    const translated = filterLabels[state.language][input.value];
    if (label && translated) label.textContent = translated;
  });
  document.querySelectorAll('[data-language]').forEach(button => button.classList.toggle('active', button.dataset.language === state.language));
  renderCards();
}
function setTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem('board-selector-theme', theme);
  const toggle = document.querySelector('#theme-toggle');
  const dark = theme === 'dark';
  toggle.querySelector('span').textContent = dark ? '☀' : '☾';
  toggle.setAttribute('aria-label', dark ? t('useLight') : t('useDark'));
  toggle.title = dark ? t('useLight') : t('useDark');
}

document.addEventListener('change', event => { const input=event.target; if(input.id==='search-input'){state.search=input.value.trim();renderCards();} if(input.name==='series'){input.checked?state.series.add(input.value):state.series.delete(input.value);renderCards();} if(input.name==='country'){input.checked?state.country.add(input.value):state.country.delete(input.value);renderCards();} if(input.name==='network'){input.checked?state.network.add(input.value):state.network.delete(input.value);renderCards();} if(input.name==='need'){input.checked?state.need.add(input.value):state.need.delete(input.value);renderCards();} if(input.name==='feature'){input.checked?state.feature.add(input.value):state.feature.delete(input.value);renderCards();} if(input.id==='sort-select'){state.sort=input.value;renderCards();} if(input.dataset.compare){const id=input.dataset.compare;if(input.checked){if(state.compare.length<3)state.compare.push(id);else input.checked=false;}else state.compare=state.compare.filter(item=>item!==id);renderCards();} });
document.addEventListener('click', event => { const language=event.target.closest('[data-language]'); if(language){state.language=language.dataset.language;localStorage.setItem('board-selector-language',state.language);document.querySelectorAll('.modal-backdrop').forEach(modal=>modal.hidden=true);document.body.classList.remove('modal-open');applyLanguage();setTheme(document.body.dataset.theme || 'light');} const detail=event.target.closest('[data-detail]'); if(detail) openDetail(detail.dataset.detail); const remove=event.target.closest('[data-remove-compare]'); if(remove){state.compare=state.compare.filter(id=>id!==remove.dataset.removeCompare);renderCards();} const filter=event.target.closest('[data-remove-filter]'); if(filter){const {removeFilter:key,removeValue:value}=filter.dataset;if(key==='search'){state.search='';document.querySelector('#search-input').value='';}else state[key].delete(value);document.querySelectorAll('.check-row input').forEach(input=>{if(input.value===value)input.checked=false;});renderCards();} });
document.querySelector('#clear-filters').addEventListener('click', resetFilters); document.querySelector('#empty-clear').addEventListener('click', resetFilters); document.querySelector('#clear-compare').addEventListener('click',()=>{state.compare=[];renderCards();}); document.querySelector('#compare-button').addEventListener('click',openComparison);
document.querySelector('#theme-toggle').addEventListener('click',()=>setTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark'));
document.querySelectorAll('.modal-backdrop').forEach(backdrop=>backdrop.addEventListener('click',event=>{if(event.target===backdrop){backdrop.hidden=true;document.body.classList.remove('modal-open');}})); document.querySelector('#detail-close').addEventListener('click',()=>{document.querySelector('#detail-modal').hidden=true;document.body.classList.remove('modal-open');}); document.querySelector('#compare-close').addEventListener('click',()=>{document.querySelector('#compare-modal').hidden=true;document.body.classList.remove('modal-open');}); document.addEventListener('keydown',event=>{if(event.key==='Escape')document.querySelectorAll('.modal-backdrop').forEach(modal=>{modal.hidden=true;document.body.classList.remove('modal-open');});});
const initialTheme = localStorage.getItem('board-selector-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyLanguage();
setTheme(initialTheme);


