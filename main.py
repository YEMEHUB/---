사람 = 0
밝기 = 0
온도 = 0
가스 = 0

def on_forever():
    global 사람, 밝기, 온도, 가스
    # PIR 센서로 사람 존재 감지 (P4)
    사람 = pins.digital_read_pin(DigitalPin.P4)
    # OLED 출력 기능 (확장 설치 시 사용 가능)
    # OLED.clear();
    # OLED.writeStringNewLine("Temp: " + 온도 + "C");
    # OLED.writeStringNewLine("Light: " + 밝기);
    # OLED.writeStringNewLine("Gas: " + 가스);
    if 사람 == 1:
        # 조도 센서 (P1)
        밝기 = pins.analog_read_pin(AnalogPin.P1)
        if 밝기 < 300:
            # 경고 LED ON
            pins.digital_write_pin(DigitalPin.P5, 1)
        else:
            # 경고 LED OFF
            pins.digital_write_pin(DigitalPin.P5, 0)
        # TMP36 온도 센서 (P2)
        온도 = (pins.analog_read_pin(AnalogPin.P2) - 500) / 10
        if 온도 >= 27:
            # 송풍기 ON
            pins.digital_write_pin(DigitalPin.P8, 1)
        else:
            # 송풍기 OFF
            pins.digital_write_pin(DigitalPin.P8, 0)
        # MQ3 가스 센서 (P3)
        가스 = pins.analog_read_pin(AnalogPin.P3)
        if 가스 > 400:
            # 경고 LED ON
            pins.digital_write_pin(DigitalPin.P5, 1)
            # 송풍기 ON
            pins.digital_write_pin(DigitalPin.P8, 1)
    else:
        # 사람이 없을 때 모든 장치 OFF
        pins.digital_write_pin(DigitalPin.P5, 0)
        pins.digital_write_pin(DigitalPin.P8, 0)
    basic.pause(500)
basic.forever(on_forever)
