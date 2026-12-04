// A 键测试点头，B 键显示原厂电压寄存器的读数。
MechDog.mechdog_init()
input.onButtonPressed(Button.A, function () {
    MechDog.run_default_action(MechDog.default_atcion_name.nodding_motion)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(MechDog.get_voltage())
})
