# MechDog 视觉积木

按图接线，micro:bit 转接板接机身 1 号口，ESP32-S3 摄像头接 2 号口。单张红、绿、蓝色卡分别触发点头、握手和鞠躬。拿走色卡后，再次出示可重新触发。

![实机接线](examples/wiring.jpg)

## 打开积木

在 [micro:bit MakeCode](https://makecode.microbit.org/) 首页选择「导入 → 导入文件」，打开 [颜色动作示例](examples/color-actions.hex)。该 HEX 带有可编辑积木和视觉扩展源码，编辑器会按项目配置加载厂商动作扩展。程序下载到 micro:bit，机身和摄像头分别使用下面的配套程序。

「更新颜色识别结果」读取一次。「检测到 [红色] 吗」使用最近一次读取结果。可以把判断块拖入「如果」，再接任意厂商动作块。0x53 配套固件同帧可以识别多个颜色，示例按红、绿、蓝的顺序选择一个动作。相同颜色持续出现只触发一次。

## 按顺序验证三块板

1. **micro:bit 与机身**。使用现有机身控制程序。把 [1 号口测试](examples/port1.hex) 下载到 micro:bit，打开机身电源。按 A 检查点头，按 B 查看厂商电压寄存器的原始读数。这一步独立于摄像头。
2. **ESP32-S3 摄像头**。若是已用下文 B 键诊断过的 0x52 摄像头，或已运行配套 ColorDetection，可直接测试。若仍是出厂图传固件，先解压 [厂商颜色识别工程](firmware/camera/ColorDetection.zip)，在 Arduino IDE 中打开 ColorDetection.ino，使用摄像头自己的 USB 接口，按官方第 4.5.2 节的开发板设置上传。已有自定义程序请先保留可恢复的副本。[官方教程](https://wiki.hiwonder.com/projects/MechDog/en/latest/docs/4.Python_Programming_Projects.html)
3. **MechDog 主控**。通过机身的 USB 连接厂商 Python 环境，先导出板上原有 main.py。停止当前程序。0x52 摄像头使用下文的 B 键诊断；0x53 摄像头可临时运行 [摄像头测试](firmware/mechdog/check_camera.py)，轮换色卡并移走，查看串口输出。确认后将 [视觉版 main.py](firmware/mechdog/main.py) 保存为机身启动程序并重启。它依赖厂商运行时的 HW_MechDog、Hiwonder 和 Hiwonder_IIC 模块。
4. **只显示颜色**。把 [颜色显示示例](examples/color-display.hex) 下载到 micro:bit。依次出示红、绿、蓝卡，点阵应显示 R、G、B。移开色卡应清屏。若上一步有正确读数而此处没有，检查机身是否运行视觉版启动程序，并复查第 1 步。
5. **颜色触发动作**。下载颜色动作示例。每张卡保持至动作完成，移走再放回应该再次触发。在关闭电源后断开摄像头再启动，点阵应保持空白。接回并重启后重新检查三色。

## 两段 I²C 通信

仓库根目录的 [B 键诊断程序](https://github.com/jamespgj/pxt-mechdog-vision/blob/main/main.py) 配合 connection-test.hex 使用。插拔对照已确认实测摄像头地址为 0x52。诊断版按厂商 MechDog 示例读取寄存器 0、1、2，每个读取 4 字节，串口依次打印三个原始结果。启动标记为 124，随后 B 键读数 1、2、4 分别表示对应寄存器的宽度大于零，多项同时有效则相加；8 表示三个宽度都是零，9 表示读取异常，0 表示等待读数。这台 0x52 摄像头的单卡实测为红卡 2（偶尔 3）、绿卡 5、蓝卡 1。正式机身程序按这个对照表转换为积木的红、绿、蓝；空白回传无色，未经标定的组合回传无效帧。

机身通过 IIC(1) 读取 2 号口摄像头。所附官方工程的 iic_data_send.cpp 使用 7 位地址 0x53，命令 0xC5 返回 7 字节，前 5 个位置依次对应红、黄、绿、蓝、紫。识别时对应位置为颜色编号，未识别为 255。尾部两个填充字节不参与判断。对这个 0x53 地址，机身使用厂商的 ESP32S3Cam.color_recognition() 读取并转换颜色。

micro:bit 从机身地址 0x32 的寄存器 0x0A 读取小端 16 位数据。正式机身程序发送小数值：红、绿、蓝分别占 1、2、4，无色为 8。新版颜色积木也能读取旧机身的 0x5600–0x5607。用 connection-test.hex 配正式机身程序，按 B 时空白、单张红、绿、蓝卡应依次显示 8、1、2、4。相机读取异常或超过 600 毫秒未更新时，主控回传 0，扩展清除已缓存的颜色。无效读数和无目标在两个面向学生的积木中都表现为未检测到颜色。

**兼容性**。这套视觉版机身程序复用了原厂超声波距离寄存器，厂商距离积木在此配置下不能用于测距。动作和电压沿用原接口。需要恢复测距时，将此前备份的机身 main.py 写回。micro:bit 的 HEX 和摄像头的 Arduino 工程分别用于各自的板。

## 验证状态

三个 HEX 使用 micro:bit target 7.0.61、PXT 11.1.14 和厂商 MechDog 扩展提交 4308dc46 编译，并由 PXT 反向提取检查了积木工程。实机已确认 0x52 摄像头的单卡读数及 A 键点头。旧机身请求写入 22016、22017 时，micro:bit 实际读到 500 或 65494。新版小数值协议和三色动作仍待实机验收。

[厂商 MakeCode 扩展](https://github.com/CuZnrobot/MechDog/tree/4308dc46f7efc7819fe73943442de28bf2183f5c) · [摄像头工程原始下载](https://wiki.hiwonder.com/projects/MechDog/en/latest/_static/source_code/ESP32-S3%20Color%20Recognition.zip)
