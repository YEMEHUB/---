let 사람 = 0
let 밝기 = 0
let 온도 = 0
let 가스 = 0
basic.forever(function on_forever() {
    
    //  PIR 센서로 사람 존재 감지 (P4)
    사람 = pins.digitalReadPin(DigitalPin.P4)
    //  OLED 출력 기능 (확장 설치 시 사용 가능)
    //  OLED.clear();
    //  OLED.writeStringNewLine("Temp: " + 온도 + "C");
    //  OLED.writeStringNewLine("Light: " + 밝기);
    //  OLED.writeStringNewLine("Gas: " + 가스);
    if (사람 == 1) {
        //  조도 센서 (P1)
        밝기 = pins.analogReadPin(AnalogPin.P1)
        if (밝기 < 300) {
            //  경고 LED ON
            pins.digitalWritePin(DigitalPin.P5, 1)
        } else {
            //  경고 LED OFF
            pins.digitalWritePin(DigitalPin.P5, 0)
        }
        
        //  TMP36 온도 센서 (P2)
        온도 = (pins.analogReadPin(AnalogPin.P2) - 500) / 10
        if (온도 >= 27) {
            //  송풍기 ON
            pins.digitalWritePin(DigitalPin.P8, 1)
        } else {
            //  송풍기 OFF
            pins.digitalWritePin(DigitalPin.P8, 0)
        }
        
        //  MQ3 가스 센서 (P3)
        가스 = pins.analogReadPin(AnalogPin.P3)
        if (가스 > 400) {
            //  경고 LED ON
            pins.digitalWritePin(DigitalPin.P5, 1)
            //  송풍기 ON
            pins.digitalWritePin(DigitalPin.P8, 1)
        }
        
    } else {
        //  사람이 없을 때 모든 장치 OFF
        pins.digitalWritePin(DigitalPin.P5, 0)
        pins.digitalWritePin(DigitalPin.P8, 0)
    }
    
    basic.pause(500)
})
