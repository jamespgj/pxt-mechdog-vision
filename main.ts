//% color=#14796A icon="\uf06e" block="MechDog 视觉"
namespace mechdogVision {
    export enum Color {
        //% block="红色"
        Red = 1,
        //% block="绿色"
        Green = 2,
        //% block="蓝色"
        Blue = 4
    }

    let detected = 0

    /** 从机身读取一次。随后的颜色判断都使用本次结果。 */
    //% blockId=mechdog_vision_update block="更新颜色识别结果" weight=100
    export function update(): void {
        pins.i2cWriteNumber(0x32, 0x0a, NumberFormat.UInt8LE)
        const frame = pins.i2cReadNumber(0x32, NumberFormat.UInt16LE)
        // Compact frames use 1..7 for RGB, 8 for no target and 0 for errors.
        // Also accept tagged frames from older vision hosts.
        if (frame >= 1 && frame <= 7) {
            detected = frame
        } else if ((frame & 0xfff8) == 0x5600) {
            detected = frame & 7
        } else {
            detected = 0
        }
    }

    /** 判断最近一次读取时是否看到了选定颜色。 */
    //% blockId=mechdog_vision_sees block="检测到 %color 吗" weight=90
    export function sees(color: Color): boolean {
        return (detected & color) != 0
    }
}
