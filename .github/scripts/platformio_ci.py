"""Select and compile the PlatformIO examples used by GitHub Actions."""

import argparse
import configparser
import json
import os
from pathlib import Path
import subprocess


# These examples exercise serial, modem setup and the network stack on each family.
COMMON_EXAMPLES = ["ATdebug", "Network", "HttpClient"]

# A7670X runs the broader suite. Other boards add examples for their hardware.
REPRESENTATIVE_EXAMPLES = {
    "T-A7670X": [
        "Blynk_Console",
        "DeepSleep",
        "ExternalGPS_A7670G_Only",
        "GPS_Acceleration",
        "GPS_BuiltIn",
        "GPS_BuiltInEx",
        "GPS_NMEA_Output",
        "GPS_NMEA_Parse",
        "HP303BSensor",
        "HttpsBuiltlnGet",
        "HttpsBuiltlnPost",
        "HttpsClient",
        "HttpsOTAUpgrade",
        "LBSExample",
        "ModemPowerOff",
        "ModemSleep",
        "MqttClient",
        "MqttsBuiltlnAWS",
        "MqttsBuiltlnAuth",
        "MqttsBuiltlnEMQX",
        "MqttsBuiltlnHivemq",
        "MqttsBuiltlnNoSSL",
        "MqttsBuiltlnSSL",
        "PowerMonitoring",
        "ReadBattery",
        "ReadSMS",
        "SDCard",
        "SPIExample",
        "SendLocationFromSMS",
        "SendLocationFromSMS_Use_TinyGPS",
        "SendSMS",
        "SerialRS485",
        "TextToSpeech",
        "VoiceCalls",
    ],
    "T-A7608X-S3": ["GPS_Acceleration"],
    "T-Call-A7670X-V1-0": ["DeepSleep"],
    "T-SIM7000G": ["SIM7000G_LoraShield/LoRaWAN"],
    "T-SIM7670G": ["GPS_BuiltIn", "SIM7670G_LoraShield/LoRaReceive"],
    "T-SIM7080G-S3-Standard": [
        "CameraCaptureToSDCard",
        "CameraWebServer",
        "CameraWebServer_SoftAP",
        "DeviceTracker",
        "ModemGpsStream",
    ],
    "T-SIM7600X-S3-Standard": [
        "ModemAudioKitAllInOne",
        "ModemPlayMusicFromSD",
        "ModemRecordPlayback",
    ],
    "T-PCIE-A7670X": [],
    "T-ETH-ELITE-A7670X": [],
    "T-InternetCOM-A7670X": [],
}


def plan():
    config = configparser.ConfigParser(interpolation=None)
    with Path("platformio.ini").open(encoding="utf-8") as project_config:
        config.read_file(project_config)

    audit_environment = os.environ.get("PIO_AUDIT_ENVIRONMENT", "").strip()
    if audit_environment:
        examples = sorted({path.parent.as_posix() for path in Path("examples").rglob("*.ino")})
        selections = {audit_environment: examples}
    else:
        selections = {
            environment: [f"examples/{name}" for name in COMMON_EXAMPLES + names]
            for environment, names in REPRESENTATIVE_EXAMPLES.items()
        }

    jobs = []
    for environment, examples in selections.items():
        section_name = f"env:{environment}"
        if section_name not in config:
            raise SystemExit(f"Unknown PlatformIO environment: {environment}")

        section = config[section_name]
        base = config.get(section.get("extends", "env"), "board", fallback="default")
        board = section.get("board", base)
        if not examples:
            raise SystemExit(f"No examples selected for {environment}")
        for example in examples:
            if not any(Path(example).glob("*.ino")):
                raise SystemExit(f"Missing sketch in {example}")

        jobs.append({"environment": environment, "board": board, "examples": examples})

    output = "matrix=" + json.dumps({"include": jobs})
    output_path = os.environ.get("GITHUB_OUTPUT")
    if output_path:
        with Path(output_path).open("a", encoding="utf-8") as github_output:
            print(output, file=github_output)
    else:
        print(output)


def build():
    environment = os.environ["PIO_ENVIRONMENT"]
    examples = json.loads(os.environ["PIO_EXAMPLES"])
    subprocess.run(
        ["pio", "project", "config", "--json-output"],
        stdout=subprocess.DEVNULL,
        check=True,
    )

    failed = []
    for example in examples:
        print(f"::group::{environment} / {example}", flush=True)
        result = subprocess.run(
            ["pio", "run", "--silent", "--environment", environment],
            env={**os.environ, "PLATFORMIO_SRC_DIR": example},
            check=False,
        )
        print(f"{'FAIL' if result.returncode else 'PASS'} {example}", flush=True)
        print("::endgroup::", flush=True)
        if result.returncode:
            failed.append(example)

    summary = [
        f"### {environment}",
        "",
        f"{len(examples) - len(failed)} of {len(examples)} examples compiled.",
    ]
    if failed:
        summary.extend(["", "Failed examples", ""])
        summary.extend(f"- {example}" for example in failed)

    report = "\n".join(summary) + "\n"
    print(report)
    summary_path = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary_path:
        with Path(summary_path).open("a", encoding="utf-8") as github_summary:
            github_summary.write(report)

    return int(bool(failed))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("plan", "build"))
    if parser.parse_args().command == "plan":
        plan()
    else:
        raise SystemExit(build())
