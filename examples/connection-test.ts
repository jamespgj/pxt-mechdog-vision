// A 键测试动作，B 键在按下时采样，显示机身回传的原始十进制数值。
MechDog.mechdog_init()
basic.showIcon(IconNames.Heart)
input.onButtonPressed(Button.A, function () {
    MechDog.run_default_action(MechDog.default_atcion_name.nodding_motion)
})
input.onButtonPressed(Button.B, function () {
    pins.i2cWriteNumber(0x32, 0x0a, NumberFormat.UInt8LE)
    let frame = pins.i2cReadNumber(0x32, NumberFormat.UInt16LE)
    basic.showNumber(frame)
})
