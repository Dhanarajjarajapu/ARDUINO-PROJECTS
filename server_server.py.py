from flask import Flask, redirect
import serial
import time

# Replace 'COM3' with your Arduino Nano's COM port
arduino = serial.Serial('COM5', 9600, timeout=1) # my Arduino Nano's COM port is COM5
time.sleep(2)  # Wait for Arduino Nano auto-reset on serial connection

app = Flask(__name__)
current_angle = 0

@app.route("/")
def index():
    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Nano Servo Control</title>
        <style>
            body {{ font-family: Arial, sans-serif; text-align: center; margin-top: 50px; }}
            button {{ font-size: 20px; padding: 14px 28px; margin: 10px; cursor: pointer; }}
        </style>
    </head>
    <body>
        <h2>Arduino Nano Servo Controller</h2>
        <p>Current Angle: <strong>{current_angle}&deg;</strong></p>
        <a href="/move/90"><button>Turn 90&deg;</button></a>
        <a href="/move/0"><button>Reset 0&deg;</button></a>
    </body>
    </html>
    """

@app.route("/move/<int:angle>")
def move(angle):
    global current_angle
    if 0 <= angle <= 180:
        current_angle = angle
        arduino.write(f"{angle}\n".encode())
    return redirect("/")

if __name__ == "__main__":
    # host="0.0.0.0" makes it accessible over Wi-Fi to other devices on your network
    app.run(host="0.0.0.0", port=5000)
