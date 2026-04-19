#include <DHTesp.h>
#include <WiFi.h>
#include <PubSubClient.h>
#include <time.h>

#define DHT_PIN 15
#define PIR_PIN 18
#define LDR_PIN 2
#define GAS_PIN 4

// WiFi
const char* ssid = "Wokwi-GUEST";
const char* password = "";

// MQTT
const char* mqtt_server = "3.230.155.255";
const int mqtt_port = 1883;
const char* mqtt_topic = "fatec";

// NTP
const char* ntpServer = "pool.ntp.org";
const long gmtOffset_sec = -3 * 3600;
const int daylightOffset_sec = 0;

WiFiClient espClient;
PubSubClient client(espClient);
DHTesp dht;

void connectWiFi() {
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) delay(500);
}

void connectMQTT() {
  Serial.print("Conectando MQTT ");
  while (!client.connected()) {
    client.connect("ESP32_Publisher");
    Serial.print(".");
    delay(500);
  }
  Serial.println("\nConectado!");
}

String getTimestamp() {
  struct tm timeinfo;
  if (!getLocalTime(&timeinfo)) return "0";
  char buffer[20];
  strftime(buffer, sizeof(buffer), "%Y%m%d%H%M%S", &timeinfo);
  return String(buffer);
}

String buildJson(float t, float h, int gas) {
  String json = "{";
  json += "\"temperatura\":" + String(t,2) + ",";
  json += "\"umidade\":" + String(h,2) + ",";
  json += "\"qualidade_ar\":" + String(gas) + ",";
  json += "\"timestamp\":\"" + getTimestamp() + "\"";
  json += "}";
  return json;
}

void publishData() {
  TempAndHumidity data = dht.getTempAndHumidity();

  int gas = analogRead(GAS_PIN);

  String json = buildJson(data.temperature, data.humidity, gas);
  client.publish(mqtt_topic, json.c_str());
  Serial.println(json);
}

void setup() {
  Serial.begin(115200);

  dht.setup(DHT_PIN, DHTesp::DHT22);
  pinMode(PIR_PIN, INPUT);

  connectWiFi();
  client.setServer(mqtt_server, mqtt_port);
  configTime(gmtOffset_sec, daylightOffset_sec, ntpServer);
}

void loop() {
  if (!client.connected()) connectMQTT();
  client.loop();

  publishData();
  delay(5000);
}