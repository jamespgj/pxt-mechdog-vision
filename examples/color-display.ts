basic.forever(function () {
    mechdogVision.update()
    if (mechdogVision.sees(mechdogVision.Color.Red)) {
        basic.showString("R")
    } else if (mechdogVision.sees(mechdogVision.Color.Green)) {
        basic.showString("G")
    } else if (mechdogVision.sees(mechdogVision.Color.Blue)) {
        basic.showString("B")
    } else {
        basic.clearScreen()
    }
    basic.pause(100)
})
