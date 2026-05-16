const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Dummy Database
let reports = []

// Home Route
app.get('/', (req, res) => {
  res.json({
    message: 'Vi-Notes Server Running',
  })
})

/*
=========================================
ANALYZE WRITING AUTHENTICITY
=========================================
*/

app.post('/api/report/analyze', (req, res) => {
  try {
    const { text } = req.body

    if (!text) {
      return res.status(400).json({
        success: false,
        message: 'Text is required',
      })
    }

    // Basic Analysis
    const wordCount = text.trim().split(/\s+/).length
    const charCount = text.length

    // Fake AI authenticity logic
    let authenticityScore = 0

    if (wordCount > 100) {
      authenticityScore = 92
    } else if (wordCount > 50) {
      authenticityScore = 80
    } else {
      authenticityScore = 60
    }

    // Typing Metrics
    const typingSpeed = Math.floor(Math.random() * 40) + 40
    const pauseRate = Math.floor(Math.random() * 20)

    // Final Report
    const report = {
      id: reports.length + 1,
      text,
      wordCount,
      charCount,
      authenticityScore,
      typingSpeed,
      pauseRate,
      createdAt: new Date(),
    }

    // Save Report
    reports.push(report)

    // Response
    res.status(200).json({
      success: true,
      report,
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      success: false,
      message: 'Server Error',
    })
  }
})

/*
=========================================
GET ALL REPORTS
=========================================
*/

app.get('/api/reports', (req, res) => {
  res.status(200).json({
    success: true,
    total: reports.length,
    reports,
  })
})

/*
=========================================
GET SINGLE REPORT
=========================================
*/

app.get('/api/reports/:id', (req, res) => {
  const id = Number(req.params.id)

  const report = reports.find((item) => item.id === id)

  if (!report) {
    return res.status(404).json({
      success: false,
      message: 'Report not found',
    })
  }

  res.status(200).json({
    success: true,
    report,
  })
})

/*
=========================================
DELETE REPORT
=========================================
*/

app.delete('/api/reports/:id', (req, res) => {
  const id = Number(req.params.id)

  reports = reports.filter((item) => item.id !== id)

  res.status(200).json({
    success: true,
    message: 'Report deleted successfully',
  })
})

/*
=========================================
SERVER
=========================================
*/

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`)
})