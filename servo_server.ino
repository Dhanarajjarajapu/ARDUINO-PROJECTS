#include <Servo.h>
Servo myServo;
const int SERVO_PIN = 9;
void setup() {
  Serial.begin(9600);
  myServo.attach(SERVO_PIN);
  myServo.write(0); 
}
void loop() {
  if (Serial.available() > 0) {
    int angle = Serial.parseInt(); 
    if (angle >= 0 && angle <= 180) {
      myServo.write(angle);
    }
    while (Serial.available() > 0) {
      Serial.read();
    }
  }
}