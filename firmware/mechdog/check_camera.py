# Run on the MechDog host with Hiwonder's Python runtime, outside the running main.py.
import Hiwonder_IIC
from time import sleep_ms

camera = Hiwonder_IIC.ESP32S3Cam(Hiwonder_IIC.IIC(1))
while True:
    colors = camera.color_recognition()
    # Raw C5 replies contain five color slots followed by two padding bytes.
    if len(colors) == 7:
      colors = colors[:5]
    print(colors, "R", camera.RED in colors, "G", camera.GREEN in colors,
          "B", camera.BLUE in colors)
    sleep_ms(250)
