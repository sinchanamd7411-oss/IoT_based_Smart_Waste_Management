# Arduino Code Examples

## Complete Arduino ESP8266 Example

```cpp
#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>
#include <ArduinoJson.h>

// WiFi credentials
const char* ssid = "Your_WiFi_SSID";
const char* password = "Your_WiFi_Password";

// Server configuration
// IMPORTANT: Replace with your computer's IP address
const char* serverUrl = "http://192.168.1.100:5000/api/data";

// API Key (Your User ID from registration) - acts as authentication
String apiKey = "REPLACE_WITH_YOUR_USER_ID";

// Sensor pins
const int moistureSensorPin = A0;
const int inductiveSensorPin = D1;
const int irSensorPin = D2;
const int loadCellDataPin = D5;
const int loadCellClockPin = D6;

void setup() {
  Serial.begin(115200);
  
  // Initialize sensor pins
  pinMode(inductiveSensorPin, INPUT);
  pinMode(irSensorPin, INPUT);
  
  // Connect to WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println();
  Serial.println("Connected to WiFi");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // Detect waste type
  String wasteType = detectWasteType();
  
  if (wasteType != "none") {
    // Read weight
    int weight = readWeight();
    
    if (weight > 0) {
      Serial.println("Waste detected!");
      Serial.println("Type: " + wasteType);
      Serial.println("Weight: " + String(weight) + "g");
      
      // Send data to server
      sendToServer(wasteType, weight);
      
      // Wait before next detection
      delay(3000);
    }
  }
  
  delay(100);
}

String detectWasteType() {
  int moistureValue = analogRead(moistureSensorPin);
  int metalDetected = digitalRead(inductiveSensorPin);
  int irDetected = digitalRead(irSensorPin);
  
  // Metal detection (inductive sensor)
  if (metalDetected == HIGH) {
    return "metal";
  }
  
  // Wet waste detection (moisture sensor)
  // Adjust threshold based on your sensor
  if (moistureValue > 500) {
    return "wet";
  }
  
  // Dry waste detection (IR sensor)
  if (irDetected == LOW) {
    return "dry";
  }
  
  return "none";
}

int readWeight() {
  // Simulate load cell reading
  // Replace with actual HX711 load cell code
  // Example: return scale.get_units(10);
  
  // For testing, return a random weight between 100-500g
  return random(100, 500);
}

void sendToServer(String wasteType, int weight) {
  if(WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    WiFiClient client;
    
    http.begin(client, serverUrl);
    http.addHeader("Content-Type", "application/json");
    http.addHeader("X-API-Key", apiKey);
    
    // Create JSON payload
    StaticJsonDocument<200> doc;
    doc["wasteType"] = wasteType;
    doc["weight"] = weight;
    
    String jsonData;
    serializeJson(doc, jsonData);
    
    Serial.println("Sending: " + jsonData);
    
    // Send POST request
    int httpResponseCode = http.POST(jsonData);
    
    if (httpResponseCode > 0) {
      String response = http.getString();
      Serial.println("Server Response Code: " + String(httpResponseCode));
      Serial.println("Response: " + response);
    } else {
      Serial.println("Error: " + String(httpResponseCode));
    }
    
    http.end();
  } else {
    Serial.println("WiFi Disconnected");
  }
}
```

## Arduino with HX711 Load Cell

```cpp
#include <HX711.h>

const int LOADCELL_DOUT_PIN = D5;
const int LOADCELL_SCK_PIN = D6;

HX711 scale;

void setup() {
  // Initialize load cell
  scale.begin(LOADCELL_DOUT_PIN, LOADCELL_SCK_PIN);
  scale.set_scale(2280.f);  // Calibration factor
  scale.tare();  // Reset to zero
}

int readWeight() {
  if (scale.is_ready()) {
    float weight = scale.get_units(10);  // Average of 10 readings
    return (int)weight;
  }
  return 0;
}
```

## Testing Without Arduino (Using Postman/cURL)

### Using cURL:
```bash
curl -X POST http://localhost:5000/api/data \
  -H "Content-Type: application/json" \
  -H "X-API-Key: YOUR_USER_ID" \
  -d '{
    "wasteType": "dry",
    "weight": 250
  }'
```

### Using Postman:
1. Method: POST
2. URL: `http://localhost:5000/api/data`
3. Headers: 
   - `Content-Type: application/json`
   - `X-API-Key: YOUR_USER_ID`
4. Body (raw JSON):
```json
{
  "wasteType": "dry",
  "weight": 250
}
```

## Required Arduino Libraries

Install these libraries via Arduino Library Manager:
1. **ESP8266WiFi** (for ESP8266)
2. **ESP8266HTTPClient** (for ESP8266)
3. **ArduinoJson** by Benoit Blanchon
4. **HX711** by Bogdan Necula (for load cell)

## Finding Your Computer's IP Address

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" under your network adapter.

**macOS/Linux:**
```bash
ifconfig
```
Look for "inet" address under your network interface.

Replace `localhost` in Arduino code with this IP address!
