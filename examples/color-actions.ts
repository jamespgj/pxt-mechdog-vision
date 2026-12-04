// MakeCode 中添加 MechDog 和 MechDog 视觉两个扩展。
MechDog.mechdog_init()
let previous = 0
basic.forever(function () {
    mechdogVision.update()
    let current = 0
    if (mechdogVision.sees(mechdogVision.Color.Red)) {
        current = 1
    } else if (mechdogVision.sees(mechdogVision.Color.Green)) {
        current = 2
    } else if (mechdogVision.sees(mechdogVision.Color.Blue)) {
        current = 3
    }
    if (current != previous) {
        previous = current
        if (current == 1) {
            basic.showString("R")
            MechDog.run_default_action(MechDog.default_atcion_name.nodding_motion)
        } else if (current == 2) {
            basic.showString("G")
            MechDog.run_default_action(MechDog.default_atcion_name.handshake)
        } else if (current == 3) {
            basic.showString("B")
            MechDog.run_default_action(MechDog.default_atcion_name.scrape_a_bow)
        } else {
            basic.clearScreen()
        }
    }
    basic.pause(100)
})
