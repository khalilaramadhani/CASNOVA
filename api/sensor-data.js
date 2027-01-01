
export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed'
    })
  }

  try {
    // Verify secret from EMQX
    const secret = req.headers['x-casnova-secret']

    if (
      !process.env.CASANOVA_INGEST_SECRET ||
      secret !== process.env.CASANOVA_INGEST_SECRET
    ) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized'
      })
    }

    // Receive sensor data
    const data = req.body

    if (!data || typeof data !== 'object') {
      return res.status(400).json({
        success: false,
        message: 'Invalid sensor data'
      })
    }

    console.log('CASNOVA Sensor Data:', data)

    return res.status(200).json({
      success: true,
      message: 'Sensor data received successfully',
      data: data
    })

  } catch (error) {
    console.error('API Error:', error)

    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
}
