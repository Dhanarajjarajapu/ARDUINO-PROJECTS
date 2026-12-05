const express = require("express");
const { SerialPort } = require("serialport");

const PORT_NAME = "COM5"; // Change to your Arduino Nano COM port
const WEB_PORT = 5000;
const app = express();
let currentAngle = 0;
const arduino = new SerialPort({
  path: PORT_NAME,
  baudRate: 9600,
});
arduino.on("open", () => {
  console.log(`Connected to Arduino Nano on ${PORT_NAME}`);
});
arduino.on("error", (err) => {
  console.error("Serial port error:", err.message);
});
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Nano Servo Control (JS)</title>
      <style>
        body { font-family: Arial, sans-serif; text-align: center; margin-top: 50px; }
        button { font-size: 20px; padding: 14px 28px; margin: 10px; cursor: pointer; }
      </style>
    </head>
    <body>
      <h2>Arduino Nano Servo Controller</h2>
      <p>Current Angle: <strong>${currentAngle}&deg;</strong></p>
      <a href="/move/90"><button>Turn 90&deg;</button></a>
      <a href="/move/0"><button>Reset 0&deg;</button></a>
    </body>
    </html>
  `);
});

app.get("/move/:angle", (req, res) => {
  const angle = parseInt(req.params.angle, 10);
  if (!Number.isNaN(angle) && angle >= 0 && angle <= 180) {
    currentAngle = angle;
    arduino.write(`${angle}\n`);
  }
  res.redirect("/");
});

app.listen(WEB_PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${WEB_PORT}`);
  console.log(`Open from another device on Wi-Fi using your laptop's IPv4 address on port ${WEB_PORT}`);
});