/**
 * Device Stress Test Dashboard
 * Real-time monitoring with dual themes (Modern + Terminal)
 */

// ============================================
// Configuration
// ============================================
const CONFIG = {
  pollInterval: 5000,
  jsonPath: '../stress_test_results/current_run.json',
  demoMode: true, // Set to false when using real data
  memoryThreshold: 800,
  temperatureWarning: 38,
  temperatureCritical: 42,
};

// ============================================
// State Management
// ============================================
let state = {
  isLive: true,
  currentTheme: 'terminal',
  data: null,
  charts: {},
  pollTimer: null,
};

// ============================================
// Theme Management
// ============================================
function setTheme(theme) {
  state.currentTheme = theme;
  document.body.className = `theme-${theme}`;

  // Update theme buttons
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });

  // Update charts with new theme colors
  updateChartColors();

  // Save preference
  localStorage.setItem('dashboard-theme', theme);
}

function getThemeColors() {
  const isTerminal = state.currentTheme === 'terminal';
  return {
    memory: isTerminal ? '#22c55e' : '#0ea5e9',
    battery: isTerminal ? '#22c55e' : '#22c55e',
    temperature: isTerminal ? '#ef4444' : '#f97316',
    stability: isTerminal ? '#06b6d4' : '#8b5cf6',
    threshold: '#ef4444',
    grid: isTerminal ? 'rgba(34, 197, 94, 0.15)' : 'rgba(148, 163, 184, 0.1)',
    text: isTerminal ? '#22c55e' : '#94a3b8',
    tooltipBg: isTerminal ? 'rgba(0, 0, 0, 0.95)' : 'rgba(30, 41, 59, 0.95)',
  };
}

function updateChartColors() {
  const colors = getThemeColors();

  Object.values(state.charts).forEach(chart => {
    if (!chart) return;

    // Update grid color
    if (chart.options.scales?.x) {
      chart.options.scales.x.grid.color = colors.grid;
      chart.options.scales.x.ticks.color = colors.text;
    }
    if (chart.options.scales?.y) {
      chart.options.scales.y.grid.color = colors.grid;
      chart.options.scales.y.ticks.color = colors.text;
    }
    if (chart.options.scales?.y1) {
      chart.options.scales.y1.ticks.color = colors.text;
    }

    chart.update('none');
  });
}

// ============================================
// Demo Data Generator
// ============================================
function generateDemoData() {
  const now = new Date();
  const timePoints = 20;

  // Generate memory samples
  const memorySamples = [];
  for (let i = 0; i < timePoints; i++) {
    const time = new Date(now.getTime() - (timePoints - i) * 3 * 60000);
    memorySamples.push({
      time_s: i * 180,
      memory_mb: 400 + Math.random() * 350 + Math.sin(i / 3) * 100
    });
  }

  // Generate battery/temp samples
  const batterySamples = [];
  let batteryLevel = 100;
  for (let i = 0; i < timePoints; i++) {
    batteryLevel -= (0.5 + Math.random() * 1.5);
    batterySamples.push({
      time_s: i * 180,
      level: Math.max(20, batteryLevel),
      temperature_c: 28 + Math.random() * 8 + Math.sin(i / 4) * 3
    });
  }

  // Test results
  const tests = [
    {
      test_name: 'Memory Leak Detection',
      status: Math.random() > 0.2 ? 'PASS' : 'FAIL',
      duration_seconds: 3600 + Math.random() * 3600,
      metrics: {
        peak_memory_mb: 500 + Math.random() * 250,
        growth_rate_mb_per_hour: -5 + Math.random() * 20,
        memory_samples: memorySamples
      },
      summary: 'Memory stable: 480MB → 510MB, growth rate 2.1MB/hr'
    },
    {
      test_name: 'Battery Drain Analysis',
      status: Math.random() > 0.3 ? 'PASS' : 'RUNNING',
      duration_seconds: 7200 + Math.random() * 3600,
      metrics: {
        drain_rate_percent_per_hour: 2 + Math.random() * 3,
        start_level: 100,
        end_level: batteryLevel,
        battery_samples: batterySamples
      },
      summary: `Battery drain: ${(2 + Math.random() * 3).toFixed(1)}%/hr`
    },
    {
      test_name: 'App Stability',
      status: Math.random() > 0.15 ? 'PASS' : 'FAIL',
      duration_seconds: 10800,
      metrics: {
        uptime_percent: 98 + Math.random() * 2,
        crashes: Math.floor(Math.random() * 2),
        anrs: Math.floor(Math.random() * 3),
        restarts: Math.floor(Math.random() * 2)
      },
      summary: `Uptime: ${(98 + Math.random() * 2).toFixed(1)}%, 0 crashes`
    },
    {
      test_name: 'Network Resilience',
      status: Math.random() > 0.4 ? 'PASS' : 'PENDING',
      duration_seconds: 1800,
      metrics: {
        interruptions_handled: 45 + Math.floor(Math.random() * 30),
        avg_recovery_time_ms: 800 + Math.random() * 600,
        failed_recoveries: Math.floor(Math.random() * 3)
      },
      summary: '52 interruptions handled, avg recovery 1.1s'
    },
    {
      test_name: 'UI Stress',
      status: Math.random() > 0.35 ? 'PASS' : 'RUNNING',
      duration_seconds: 2700,
      metrics: {
        actions_performed: 15000 + Math.floor(Math.random() * 5000),
        avg_response_time_ms: 80 + Math.random() * 40,
        ui_hangs: Math.floor(Math.random() * 5)
      },
      summary: '18,234 UI actions, avg response 95ms'
    },
    {
      test_name: 'Thermal Stress',
      status: Math.random() > 0.25 ? 'PASS' : 'FAIL',
      duration_seconds: 5400,
      metrics: {
        peak_temperature_c: 35 + Math.random() * 8,
        avg_temperature_c: 32 + Math.random() * 5,
        throttle_events: Math.floor(Math.random() * 3),
        temperature_samples: batterySamples.map(s => ({
          time_s: s.time_s,
          temperature_c: s.temperature_c
        }))
      },
      summary: `Peak temp: ${(35 + Math.random() * 8).toFixed(1)}°C`
    }
  ];

  const passed = tests.filter(t => t.status === 'PASS').length;
  const failed = tests.filter(t => t.status === 'FAIL').length;
  const running = tests.filter(t => t.status === 'RUNNING').length;

  let overallStatus = 'PASS';
  if (running > 0) overallStatus = 'RUNNING';
  else if (failed > 0 && passed > 0) overallStatus = 'PARTIAL';
  else if (failed > 0) overallStatus = 'FAIL';

  const healthScore = Math.max(0, Math.min(100,
    (passed / tests.length) * 100 - (failed * 5)
  ));

  return {
    device_model: 'Samsung Galaxy Tab S8',
    device_id: 'SM-X706B-' + Math.random().toString(36).substr(2, 8).toUpperCase(),
    app_package: 'com.lingraphica.app',
    start_time: new Date(now.getTime() - 8 * 3600000).toISOString(),
    end_time: overallStatus === 'RUNNING' ? null : now.toISOString(),
    duration_hours: 8 + Math.random() * 2,
    tests_run: tests.length,
    tests_passed: passed,
    tests_failed: failed,
    overall_status: overallStatus,
    overall_health_score: healthScore,
    test_results: tests,
    recommendations: generateRecommendations(tests),
    // Extra data for charts
    _memory_timeline: memorySamples,
    _battery_timeline: batterySamples
  };
}

function generateRecommendations(tests) {
  const recs = [];

  const memTest = tests.find(t => t.test_name === 'Memory Leak Detection');
  if (memTest?.metrics?.peak_memory_mb > 600) {
    recs.push('[MEMORY] Consider reviewing memory-intensive operations. Peak usage approaching threshold.');
  }

  const batteryTest = tests.find(t => t.test_name === 'Battery Drain Analysis');
  if (batteryTest?.metrics?.drain_rate_percent_per_hour > 4) {
    recs.push('[BATTERY] High drain rate detected. Review background tasks and wake locks.');
  }

  const thermalTest = tests.find(t => t.test_name === 'Thermal Stress');
  if (thermalTest?.metrics?.peak_temperature_c > 40) {
    recs.push('[THERMAL] Device running hot. Consider implementing thermal throttling.');
  }

  const stabilityTest = tests.find(t => t.test_name === 'App Stability');
  if (stabilityTest?.metrics?.crashes > 0) {
    recs.push('[STABILITY] Crashes detected. Review crash logs and implement better error handling.');
  }

  if (recs.length === 0) {
    recs.push('[OK] All tests within acceptable parameters. Consider running extended duration tests.');
  }

  return recs;
}

// Generate mock logs
function generateLogs() {
  const messages = [
    { level: 'info', msg: 'Memory allocation successful: 245MB reserved' },
    { level: 'info', msg: 'Battery drain test initiated at 100% capacity' },
    { level: 'debug', msg: 'Network interruption simulated: recovery time 1.2s' },
    { level: 'info', msg: 'UI stress test: processing 1247 actions/min' },
    { level: 'info', msg: 'Temperature monitor: current reading 32.4°C' },
    { level: 'debug', msg: 'Memory leak detection: no anomalies found' },
    { level: 'warn', msg: 'Background process cleanup completed' },
    { level: 'debug', msg: 'Storage optimization: freed 128MB' },
    { level: 'debug', msg: 'Accessibility service check: responsive' },
    { level: 'debug', msg: 'Screen cycling test: 500 iterations complete' },
    { level: 'error', msg: 'Network timeout detected - retrying connection' },
    { level: 'warn', msg: 'Memory usage spike detected: 650MB' },
  ];

  return Array.from({ length: 25 }, (_, i) => {
    const item = messages[Math.floor(Math.random() * messages.length)];
    const time = new Date(Date.now() - (24 - i) * 10000);
    return {
      timestamp: time.toLocaleTimeString(),
      level: item.level,
      message: item.msg
    };
  });
}

// Generate mock metrics table data
function generateMetrics() {
  const metrics = [
    { test: 'Memory', metric: 'Peak Usage', getValue: () => Math.floor(450 + Math.random() * 200) + 'MB' },
    { test: 'Battery', metric: 'Drain Rate', getValue: () => (2 + Math.random() * 3).toFixed(1) + '%/hr' },
    { test: 'Battery', metric: 'Temperature', getValue: () => (30 + Math.random() * 8).toFixed(1) + '°C' },
    { test: 'Memory', metric: 'Temperature', getValue: () => (28 + Math.random() * 10).toFixed(1) + '°C' },
    { test: 'UI', metric: 'Response Time', getValue: () => Math.floor(50 + Math.random() * 100) + 'ms' },
    { test: 'Thermal', metric: 'Frame Rate', getValue: () => Math.floor(55 + Math.random() * 10) + 'fps' },
    { test: 'Network', metric: 'Latency', getValue: () => Math.floor(20 + Math.random() * 80) + 'ms' },
  ];

  return Array.from({ length: 15 }, (_, i) => {
    const m = metrics[Math.floor(Math.random() * metrics.length)];
    const time = new Date(Date.now() - i * 60000);
    const value = m.getValue();
    const numValue = parseFloat(value);

    let status = 'success';
    if (m.metric === 'Temperature' && numValue > 38) status = 'warning';
    if (m.metric === 'Temperature' && numValue > 42) status = 'error';
    if (m.metric === 'Peak Usage' && numValue > 650) status = 'warning';
    if (m.metric === 'Response Time' && numValue > 120) status = 'warning';

    return {
      timestamp: time.toLocaleTimeString(),
      test: m.test,
      metric: m.metric,
      value: value,
      status: status
    };
  });
}

// ============================================
// Data Loading
// ============================================
async function loadData() {
  if (CONFIG.demoMode) {
    state.data = generateDemoData();
    state.data._logs = generateLogs();
    state.data._metrics = generateMetrics();
  } else {
    try {
      const response = await fetch(CONFIG.jsonPath + '?t=' + Date.now());
      if (!response.ok) throw new Error('Failed to load data');
      state.data = await response.json();
      state.data._logs = generateLogs(); // Still use generated logs for now
      state.data._metrics = generateMetrics();
    } catch (error) {
      console.error('Error loading data:', error);
      // Fall back to demo mode
      state.data = generateDemoData();
      state.data._logs = generateLogs();
      state.data._metrics = generateMetrics();
    }
  }

  renderDashboard();
}

// ============================================
// Rendering Functions
// ============================================
function renderDashboard() {
  if (!state.data) return;

  renderHeader();
  renderHealthScore();
  renderTestGrid();
  renderCharts();
  renderMetricsTable();
  renderLogs();
  renderRecommendations();
  renderFooter();
}

function renderHeader() {
  const data = state.data;

  // Device info
  document.getElementById('deviceModel').textContent = data.device_model || '--';

  // Status badge
  const badge = document.getElementById('statusBadge');
  const statusText = document.getElementById('statusText');

  badge.className = 'status-badge ' + (data.overall_status || 'idle').toLowerCase();
  statusText.textContent = data.overall_status || 'Idle';
}

function renderHealthScore() {
  const data = state.data;
  const score = Math.round(data.overall_health_score || 0);

  // Update score text
  document.getElementById('healthScore').textContent = score;

  // Update gauge
  const circle = document.getElementById('gaugeCircle');
  const circumference = 2 * Math.PI * 80; // radius = 80
  const offset = circumference - (score / 100) * circumference;
  circle.style.strokeDashoffset = offset;

  // Update color based on score
  circle.classList.remove('warning', 'error');
  if (score < 60) circle.classList.add('error');
  else if (score < 80) circle.classList.add('warning');

  // Update stats
  document.getElementById('testsPassed').textContent = data.tests_passed || 0;
  document.getElementById('testsFailed').textContent = data.tests_failed || 0;
  document.getElementById('testsTotal').textContent = data.tests_run || 0;

  // Runtime
  if (data.start_time) {
    const start = new Date(data.start_time);
    const now = new Date();
    const hours = Math.floor((now - start) / 3600000);
    const mins = Math.floor(((now - start) % 3600000) / 60000);
    document.getElementById('runtimeDisplay').textContent = `Runtime: ${hours}h ${mins}m`;
  }
}

function renderTestGrid() {
  const container = document.getElementById('testGrid');
  const tests = state.data.test_results || [];

  container.innerHTML = tests.map(test => {
    const statusClass = (test.status || 'pending').toLowerCase();
    const metric = getTestMetric(test);
    const duration = formatDuration(test.duration_seconds);

    return `
      <div class="test-card">
        <div class="test-card-header">
          <span class="test-name">${test.test_name}</span>
          <span class="test-status ${statusClass}">${test.status}</span>
        </div>
        <div class="test-metric">${metric}</div>
        <div class="test-footer">
          <span>${duration}</span>
          <canvas class="test-sparkline" data-test="${test.test_name}"></canvas>
        </div>
      </div>
    `;
  }).join('');

  // Draw sparklines
  tests.forEach(test => {
    const canvas = container.querySelector(`canvas[data-test="${test.test_name}"]`);
    if (canvas) drawSparkline(canvas, test);
  });
}

function getTestMetric(test) {
  const m = test.metrics || {};
  switch (test.test_name) {
    case 'Memory Leak Detection':
      return `${Math.round(m.peak_memory_mb || 0)}MB peak`;
    case 'Battery Drain Analysis':
      return `${(m.drain_rate_percent_per_hour || 0).toFixed(1)}%/hr`;
    case 'App Stability':
      return `${(m.uptime_percent || 0).toFixed(1)}% uptime`;
    case 'Network Resilience':
      return `${m.interruptions_handled || 0} handled`;
    case 'UI Stress':
      return `${Math.round(m.avg_response_time_ms || 0)}ms avg`;
    case 'Thermal Stress':
      return `${(m.peak_temperature_c || 0).toFixed(1)}°C peak`;
    default:
      return '--';
  }
}

function formatDuration(seconds) {
  if (!seconds) return '--';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

function drawSparkline(canvas, test) {
  const ctx = canvas.getContext('2d');
  const colors = getThemeColors();

  // Get data points
  let data = [];
  const m = test.metrics || {};

  if (m.memory_samples) {
    data = m.memory_samples.map(s => s.memory_mb);
  } else if (m.battery_samples) {
    data = m.battery_samples.map(s => s.level);
  } else if (m.temperature_samples) {
    data = m.temperature_samples.map(s => s.temperature_c);
  } else {
    // Generate random data
    data = Array.from({ length: 15 }, () => 50 + Math.random() * 50);
  }

  if (data.length < 2) return;

  const width = canvas.width = 80;
  const height = canvas.height = 24;
  const padding = 2;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  ctx.clearRect(0, 0, width, height);
  ctx.beginPath();
  ctx.strokeStyle = colors.memory;
  ctx.lineWidth = 1.5;

  data.forEach((val, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((val - min) / range) * (height - padding * 2);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.stroke();
}

// ============================================
// Charts
// ============================================
function renderCharts() {
  renderMemoryChart();
  renderBatteryChart();
  renderStabilityChart();
}

function renderMemoryChart() {
  const ctx = document.getElementById('memoryChart').getContext('2d');
  const colors = getThemeColors();

  // Get memory data
  let memoryData = state.data._memory_timeline || [];
  if (memoryData.length === 0 && state.data.test_results) {
    const memTest = state.data.test_results.find(t => t.test_name === 'Memory Leak Detection');
    memoryData = memTest?.metrics?.memory_samples || [];
  }

  const labels = memoryData.map((_, i) => {
    const mins = i * 3;
    return `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`;
  });

  const data = memoryData.map(s => s.memory_mb);
  const peak = Math.max(...data, 0);

  document.getElementById('peakMemory').textContent = `Peak: ${Math.round(peak)}MB`;

  if (state.charts.memory) {
    state.charts.memory.data.labels = labels;
    state.charts.memory.data.datasets[0].data = data;
    state.charts.memory.update('none');
    return;
  }

  state.charts.memory = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Memory (MB)',
        data: data,
        borderColor: colors.memory,
        backgroundColor: hexToRgba(colors.memory, 0.1),
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: 'index',
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colors.tooltipBg,
          titleColor: colors.text,
          bodyColor: colors.text,
          borderColor: colors.memory,
          borderWidth: 1,
        },
        annotation: {
          annotations: {
            threshold: {
              type: 'line',
              yMin: CONFIG.memoryThreshold,
              yMax: CONFIG.memoryThreshold,
              borderColor: colors.threshold,
              borderWidth: 2,
              borderDash: [5, 5],
              label: {
                display: true,
                content: 'Threshold',
                position: 'end',
              }
            }
          }
        }
      },
      scales: {
        x: {
          grid: { color: colors.grid },
          ticks: { color: colors.text, maxTicksLimit: 10 },
        },
        y: {
          grid: { color: colors.grid },
          ticks: { color: colors.text },
          suggestedMin: 0,
          suggestedMax: 900,
        }
      }
    }
  });
}

function renderBatteryChart() {
  const ctx = document.getElementById('batteryChart').getContext('2d');
  const colors = getThemeColors();

  let batteryData = state.data._battery_timeline || [];
  if (batteryData.length === 0 && state.data.test_results) {
    const batTest = state.data.test_results.find(t => t.test_name === 'Battery Drain Analysis');
    batteryData = batTest?.metrics?.battery_samples || [];
  }

  const labels = batteryData.map((_, i) => {
    const mins = i * 3;
    return `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`;
  });

  const batteryLevels = batteryData.map(s => s.level);
  const temperatures = batteryData.map(s => s.temperature_c);

  if (state.charts.battery) {
    state.charts.battery.data.labels = labels;
    state.charts.battery.data.datasets[0].data = batteryLevels;
    state.charts.battery.data.datasets[1].data = temperatures;
    state.charts.battery.update('none');
    return;
  }

  state.charts.battery = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Battery %',
          data: batteryLevels,
          borderColor: colors.battery,
          backgroundColor: 'transparent',
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 2,
          yAxisID: 'y',
        },
        {
          label: 'Temperature °C',
          data: temperatures,
          borderColor: colors.temperature,
          backgroundColor: 'transparent',
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 2,
          yAxisID: 'y1',
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: 'index',
      },
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: { color: colors.text, boxWidth: 12, padding: 15 }
        },
        tooltip: {
          backgroundColor: colors.tooltipBg,
          titleColor: colors.text,
          bodyColor: colors.text,
        },
      },
      scales: {
        x: {
          grid: { color: colors.grid },
          ticks: { color: colors.text, maxTicksLimit: 10 },
        },
        y: {
          type: 'linear',
          position: 'left',
          grid: { color: colors.grid },
          ticks: { color: colors.battery },
          suggestedMin: 0,
          suggestedMax: 100,
          title: { display: true, text: 'Battery %', color: colors.battery }
        },
        y1: {
          type: 'linear',
          position: 'right',
          grid: { display: false },
          ticks: { color: colors.temperature },
          suggestedMin: 20,
          suggestedMax: 50,
          title: { display: true, text: 'Temp °C', color: colors.temperature }
        }
      }
    }
  });
}

function renderStabilityChart() {
  const ctx = document.getElementById('stabilityChart').getContext('2d');
  const colors = getThemeColors();

  // Generate stability data
  const dataPoints = 20;
  const labels = Array.from({ length: dataPoints }, (_, i) => {
    const mins = i * 3;
    return `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`;
  });

  const stabilityTest = state.data.test_results?.find(t => t.test_name === 'App Stability');
  const baseUptime = stabilityTest?.metrics?.uptime_percent || 98;

  const uptimeData = Array.from({ length: dataPoints }, (_, i) =>
    baseUptime + (Math.random() - 0.5) * 4
  );

  const eventCount = (stabilityTest?.metrics?.crashes || 0) +
                     (stabilityTest?.metrics?.anrs || 0) +
                     (stabilityTest?.metrics?.restarts || 0);

  document.getElementById('eventCount').textContent = `${eventCount} events`;

  if (state.charts.stability) {
    state.charts.stability.data.labels = labels;
    state.charts.stability.data.datasets[0].data = uptimeData;
    state.charts.stability.update('none');
    return;
  }

  state.charts.stability = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Uptime %',
        data: uptimeData,
        borderColor: colors.stability,
        backgroundColor: hexToRgba(colors.stability, 0.1),
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: 'index',
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colors.tooltipBg,
          titleColor: colors.text,
          bodyColor: colors.text,
        },
      },
      scales: {
        x: {
          grid: { color: colors.grid },
          ticks: { color: colors.text, maxTicksLimit: 10 },
        },
        y: {
          grid: { color: colors.grid },
          ticks: { color: colors.text },
          suggestedMin: 90,
          suggestedMax: 100,
        }
      }
    }
  });
}

function renderMetricsTable() {
  const tbody = document.getElementById('metricsBody');
  const metrics = state.data._metrics || [];

  document.getElementById('metricsCount').textContent = `${metrics.length} entries`;

  tbody.innerHTML = metrics.map(m => `
    <tr>
      <td>${m.timestamp}</td>
      <td>${m.test}</td>
      <td>${m.metric}</td>
      <td>${m.value}</td>
      <td><span class="table-status ${m.status}">${m.status.toUpperCase()}</span></td>
    </tr>
  `).join('');
}

function renderLogs() {
  const container = document.getElementById('logContainer');
  const logs = state.data._logs || [];

  document.getElementById('logsCount').textContent = `${logs.length} entries`;

  container.innerHTML = logs.map(log => `
    <div class="log-entry">
      <span class="log-timestamp">[${log.timestamp}]</span>
      <span class="log-level ${log.level}">[${log.level.toUpperCase()}]</span>
      <span class="log-message">${log.message}</span>
    </div>
  `).join('');

  // Auto-scroll to bottom
  container.scrollTop = container.scrollHeight;
}

function renderRecommendations() {
  const container = document.getElementById('recommendationsList');
  const recs = state.data.recommendations || [];

  container.innerHTML = recs.map(rec => {
    // Parse severity from prefix
    let severity = 'info';
    let title = rec;
    let description = '';

    if (rec.startsWith('[MEMORY]')) {
      severity = 'warning';
      title = 'Memory Usage Alert';
      description = rec.replace('[MEMORY] ', '');
    } else if (rec.startsWith('[BATTERY]')) {
      severity = 'warning';
      title = 'Battery Drain Alert';
      description = rec.replace('[BATTERY] ', '');
    } else if (rec.startsWith('[THERMAL]')) {
      severity = 'error';
      title = 'Thermal Warning';
      description = rec.replace('[THERMAL] ', '');
    } else if (rec.startsWith('[STABILITY]')) {
      severity = 'error';
      title = 'Stability Issue';
      description = rec.replace('[STABILITY] ', '');
    } else if (rec.startsWith('[NETWORK]')) {
      severity = 'warning';
      title = 'Network Issue';
      description = rec.replace('[NETWORK] ', '');
    } else if (rec.startsWith('[UI]')) {
      severity = 'warning';
      title = 'UI Performance';
      description = rec.replace('[UI] ', '');
    } else if (rec.startsWith('[OK]')) {
      severity = 'success';
      title = 'All Tests Passed';
      description = rec.replace('[OK] ', '');
    } else {
      description = rec;
    }

    const icon = getRecommendationIcon(severity);

    return `
      <div class="recommendation ${severity}">
        <div class="rec-icon">${icon}</div>
        <div class="rec-content">
          <div class="rec-title">${title}</div>
          <div class="rec-description">${description}</div>
        </div>
      </div>
    `;
  }).join('');
}

function getRecommendationIcon(severity) {
  switch (severity) {
    case 'success':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
    case 'warning':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
    case 'error':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
    default:
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
  }
}

function renderFooter() {
  const now = new Date();
  document.getElementById('footerRight').textContent = `Last updated: ${now.toLocaleTimeString()}`;
}

// ============================================
// Utilities
// ============================================
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// ============================================
// Polling
// ============================================
function startPolling() {
  if (state.pollTimer) clearInterval(state.pollTimer);
  state.pollTimer = setInterval(() => {
    if (state.isLive) loadData();
  }, CONFIG.pollInterval);
}

function stopPolling() {
  if (state.pollTimer) {
    clearInterval(state.pollTimer);
    state.pollTimer = null;
  }
}

function toggleLive() {
  state.isLive = !state.isLive;
  const btn = document.getElementById('liveToggle');
  btn.classList.toggle('paused', !state.isLive);
  btn.innerHTML = state.isLive
    ? '<span class="live-dot"></span>LIVE'
    : '<span class="live-dot"></span>PAUSED';

  if (state.isLive) {
    loadData();
    startPolling();
  }
}

// ============================================
// Initialization
// ============================================
function init() {
  // Load saved theme
  const savedTheme = localStorage.getItem('dashboard-theme') || 'terminal';
  setTheme(savedTheme);

  // Theme switcher events
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => setTheme(btn.dataset.theme));
  });

  // Live toggle
  document.getElementById('liveToggle').addEventListener('click', toggleLive);

  // Initial load
  loadData();
  startPolling();

  // Handle visibility change
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopPolling();
    } else if (state.isLive) {
      loadData();
      startPolling();
    }
  });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
