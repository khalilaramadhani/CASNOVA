import './style.css'
import { connectMQTT } from './mqtt.js'

const pages = {
  overview: {
    title: 'Overview',
    subtitle: 'Ringkasan kondisi sistem pendingin CASNOVA.',
    content: `
      <div class="welcome">
        <div>
          <p class="eyebrow">CASNOVA MONITORING SYSTEM</p>
          <h2>Liquid Cooling Dashboard</h2>
          <p>Monitor your cooling system and experiment performance in real time.</p>
        </div>
        <div class="welcome-icon">❄</div>
      </div>

      <div class="section">
        <div class="section-heading">
          <div><h2>System Overview</h2><p>Current sensor readings</p></div>
          <span class="live-label">● LIVE DATA</span>
        </div>
        <div class="sensor-grid">
          ${sensorCard('Temperature', '--', '°C')}
          ${sensorCard('Flow Rate', '--', 'L/min')}
          ${sensorCard('Pump Speed', '--', 'RPM')}
          ${sensorCard('Thermal Resistance', '--', '°C/W')}
        </div>
      </div>

      <div class="section">
        <div class="section-heading">
          <div><h2>Experiment Summary</h2><p>Experiment information</p></div>
        </div>
        <div class="summary-grid">
          ${summaryCard('Active Experiment', 'Not Started')}
          ${summaryCard('Fluid Type', 'Not Selected')}
          ${summaryCard('Data Records', '0')}
        </div>
      </div>
    `
  },

  monitoring: {
    title: 'Sensor Monitoring',
    subtitle: 'Pantau data sensor dari sistem liquid cooling.',
    content: `
      <div class="section">
        <div class="section-heading">
          <div><h2>Sensor Readings</h2><p>Data pengukuran sistem</p></div>
          <span class="live-label">● WAITING FOR MQTT</span>
        </div>
        <div class="sensor-grid">
          ${sensorCard('Temperature', '--', '°C')}
          ${sensorCard('Flow Rate', '--', 'L/min')}
          ${sensorCard('Pump Speed', '--', 'RPM')}
          ${sensorCard('Thermal Resistance', '--', '°C/W')}
        </div>
      </div>
      <div class="summary-card">
        <h3>Sensor Connection</h3>
        <p>Data sensor akan ditampilkan di sini setelah ESP32 terhubung melalui MQTT.</p>
      </div>
    `
  },

  experiment: {
    title: 'Experiment',
    subtitle: 'Kelola informasi dan pengujian fluida pendingin.',
    content: `
      <div class="section">
        <div class="section-heading">
          <div><h2>Experiment Management</h2><p>Informasi eksperimen CASNOVA</p></div>
        </div>
        <div class="summary-grid">
          ${summaryCard('Experiment Status', 'Not Started')}
          ${summaryCard('Fluid Type', 'Not Selected')}
          ${summaryCard('Concentration', 'Not Set')}
        </div>
      </div>
      <div class="summary-card">
        <h3>Experiment Configuration</h3>
        <p>Pengaturan jenis fluida, konsentrasi nanofluid, dan daya pemanas akan dikembangkan di bagian ini.</p>
      </div>
    `
  },

  analytics: {
    title: 'Analytics',
    subtitle: 'Analisis performa sistem pendingin.',
    content: `
      <div class="section">
        <div class="section-heading">
          <div><h2>Performance Analytics</h2><p>Analisis hasil pengukuran eksperimen</p></div>
        </div>
        <div class="summary-grid">
          ${summaryCard('Average Temperature', '-- °C')}
          ${summaryCard('Average Flow Rate', '-- L/min')}
          ${summaryCard('Thermal Resistance', '-- °C/W')}
        </div>
      </div>
      <div class="summary-card">
        <h3>Performance Charts</h3>
        <p>Grafik analisis suhu, flow rate, dan thermal resistance akan ditampilkan di sini.</p>
      </div>
    `
  },

  history: {
    title: 'History & Reports',
    subtitle: 'Riwayat pengukuran dan laporan eksperimen.',
    content: `
      <div class="section">
        <div class="section-heading">
          <div><h2>Experiment History</h2><p>Daftar rekaman eksperimen</p></div>
        </div>
        <div class="summary-card">
          <h3>No Records Yet</h3>
          <p>Riwayat eksperimen akan muncul setelah data pengukuran disimpan.</p>
        </div>
      </div>
    `
  }
}

function sensorCard(name, value, unit) {
  const sensorKeys = {
    'Temperature': 'temperature',
    'Flow Rate': 'flow_rate',
    'Pump Speed': 'pump_speed',
    'Thermal Resistance': 'thermal_resistance'
  }

  const key = sensorKeys[name]

  return `
    <article class="sensor-card">
      <p class="sensor-name">${name}</p>
      <div class="sensor-value" data-sensor-value="${key}">
        ${value} <span>${unit}</span>
      </div>
      <p class="sensor-note">Waiting for sensor data</p>
    </article>
  `
}

function summaryCard(name, value) {
  return `
    <article class="summary-card">
      <p>${name}</p>
      <h3>${value}</h3>
    </article>
  `
}

document.querySelector('#app').innerHTML = `
  <div class="dashboard">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-icon">C</div>
        <div>
          <h2>CASNOVA</h2>
          <p>SMART COOLING SYSTEM</p>
        </div>
      </div>

      <nav class="navigation">
        <p class="nav-label">MENU UTAMA</p>
        <a href="#" class="nav-link active" data-page="overview">▦ Overview</a>
        <a href="#" class="nav-link" data-page="monitoring">◉ Sensor Monitoring</a>
        <a href="#" class="nav-link" data-page="experiment">◷ Experiment</a>
        <a href="#" class="nav-link" data-page="analytics">▥ Analytics</a>
        <a href="#" class="nav-link" data-page="history">▤ History & Reports</a>
      </nav>

      <div class="sidebar-footer">
        <span class="status-dot"></span>
        System Ready
      </div>
    </aside>

    <main class="main-content">
      <header class="topbar">
        <div>
          <p class="breadcrumb">Dashboard / <span id="breadcrumb-title">Overview</span></p>
          <h1 id="page-title">Overview</h1>
        </div>
        <div class="topbar-actions">
  <button id="theme-toggle" class="theme-toggle" type="button">
    ☀ Light Mode
  </button>

  <div class="system-status">
    <span class="status-dot"></span>
    System Online
  </div>
</div>
      </header>

      <div id="page-content"></div>

      <footer class="footer">
        CASNOVA © 2026 · Smart Liquid Cooling Monitoring System
      </footer>
    </main>
  </div>
`


let latestSensorData = {}

function updateSensorCards(data) {
  latestSensorData = {
    ...latestSensorData,
    ...data
  }

  Object.entries(latestSensorData).forEach(([key, value]) => {
    const element = document.querySelector(
      `[data-sensor-value="${key}"]`
    )

    if (element && Number.isFinite(Number(value))) {
      element.innerHTML =
        `${Number(value).toFixed(2)} <span>${getUnit(key)}</span>`

      const note = element
        .closest('.sensor-card')
        ?.querySelector('.sensor-note')

      if (note) {
        note.textContent = 'Live MQTT data'
      }
    }
  })
}

function getUnit(key) {
  const units = {
    temperature: '°C',
    flow_rate: 'L/min',
    pump_speed: 'RPM',
    thermal_resistance: '°C/W'
  }

  return units[key] || ''
}


function showPage(pageName) {
  const page = pages[pageName]
  if (!page) return

  document.querySelector('#page-title').textContent = page.title
  document.querySelector('#breadcrumb-title').textContent = page.title
  document.querySelector('#page-content').innerHTML = page.content
  updateSensorCards({})

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageName)
  })
}

document.querySelector('.navigation').addEventListener('click', event => {
  const link = event.target.closest('.nav-link')
  if (!link) return

  event.preventDefault()
  showPage(link.dataset.page)
})

showPage('overview')
// Mengatur tema berdasarkan pilihan yang tersimpan
const themeToggle = document.querySelector('#theme-toggle')

function setTheme(theme) {
  document.documentElement.dataset.theme = theme

  themeToggle.textContent =
    theme === 'dark' ? '☀ Light Mode' : '☾ Dark Mode'

  localStorage.setItem('casnova-theme', theme)
}

// Mengambil tema yang tersimpan
const savedTheme = localStorage.getItem('casnova-theme') || 'dark'
setTheme(savedTheme)

// Mengganti tema saat tombol diklik
themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.dataset.theme
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark'

  setTheme(newTheme)
})

// MQTT CONNECTION
connectMQTT((data) => {
  console.log('Sensor data received:', data)
  updateSensorCards(data)
})