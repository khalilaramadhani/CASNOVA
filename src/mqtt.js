
import mqtt from 'mqtt'

// =====================================
// CASNOVA MQTT CONFIGURATION
// =====================================

const MQTT_HOST = import.meta.env.VITE_MQTT_HOST
const MQTT_PORT = import.meta.env.VITE_MQTT_PORT
const MQTT_USERNAME = import.meta.env.VITE_MQTT_USERNAME
const MQTT_PASSWORD = import.meta.env.VITE_MQTT_PASSWORD

const MQTT_URL = `wss://${MQTT_HOST}:${MQTT_PORT}/mqtt`
const MQTT_TOPIC = 'casnova/sensor/data'

let client

// =====================================
// CONNECT TO MQTT BROKER
// =====================================

export function connectMQTT(onSensorData) {

  console.log('Connecting to CASNOVA MQTT Broker...')

  client = mqtt.connect(MQTT_URL, {
    username: MQTT_USERNAME,
    password: MQTT_PASSWORD,
    clientId: `casnova_web_${Math.random().toString(16).slice(2, 10)}`,
    clean: true,
    connectTimeout: 10000,
    reconnectPeriod: 5000
  })

  // =====================================
  // CONNECTION SUCCESS
  // =====================================

  client.on('connect', () => {

    console.log('CASNOVA MQTT Connected!')

    client.subscribe(MQTT_TOPIC, { qos: 0 }, (error) => {

      if (error) {
        console.error('Subscribe failed:', error)
        return
      }

      console.log('Subscribed to:', MQTT_TOPIC)

      // =====================================
      // TEMPORARY SENSOR SIMULATION
      // =====================================

      const testData = {
        temperature: 32.5,
        flow_rate: 1.8,
        pump_speed: 1200,
        thermal_resistance: 0.45
      }

      client.publish(
        MQTT_TOPIC,
        JSON.stringify(testData),
        { qos: 0 },
        (err) => {

          if (err) {
            console.error('Publish failed:', err)
          } else {
            console.log('Test sensor data published!')
          }

        }
      )

    })

  })

  // =====================================
  // RECEIVE SENSOR DATA
  // =====================================

  client.on('message', (topic, message) => {

    try {

      const data = JSON.parse(message.toString())

      console.log('MQTT Data Received:', data)

      onSensorData(data)

    } catch (error) {

      console.error('Invalid MQTT message:', error)

    }

  })

  // =====================================
  // ERROR HANDLING
  // =====================================

  client.on('error', (error) => {
    console.error('MQTT Error:', error)
  })

  client.on('reconnect', () => {
    console.log('Reconnecting to MQTT...')
  })

  client.on('offline', () => {
    console.log('MQTT Offline')
  })

  client.on('close', () => {
    console.log('MQTT Connection Closed')
  })

  return client
}
