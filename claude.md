# Real-Time Stress Test Dashboard - Specification

## Overview
Build a web-based dashboard that displays real-time stress test results from Android device testing. The dashboard should show live metrics, historical charts, and test status.

## Data Source
The overnight stress test suite outputs JSON reports to `stress_test_results/` directory with this structure:

```json
{
  "device_model": "SM-X610",
  "device_id": "R52X109JL6F",
  "app_package": "com.lingraphica.app",
  "start_time": "2025-11-26T02:08:00",
  "end_time": "2025-11-26T03:08:00",
  "duration_hours": 1.0,
  "tests_run": 6,
  "tests_passed": 5,
  "tests_failed": 1,
  "overall_status": "PARTIAL",
  "overall_health_score": 83.3,
  "test_results": [
    {
      "test_name": "Memory Leak Detection",
      "status": "PASS",
      "start_time": "...",
      "end_time": "...",
      "duration_seconds": 600,
      "metrics": {
        "start_memory_mb": 598.6,
        "end_memory_mb": 592.0,
        "peak_memory_mb": 598.6,
        "growth_rate_mb_per_hour": -3.96,
        "sample_count": 20
      },
      "errors": [],
      "warnings": [],
      "summary": "Memory stable: 598.6MB -> 592.0MB, growth rate -3.96MB/hr"
    },
    // ... more test results
  ],
  "recommendations": [
    "[OK] All tests passed! Consider running longer duration tests."
  ]
}
```

## Dashboard Layout

### Header
- App logo/title: "Device Stress Test Dashboard"
- Current test status indicator (Running/Complete/Error)
- Device info: Model, ID, App Package

### Main Panel - Health Score
- Large circular gauge showing overall health score (0-100%)
- Color coded: Green (80-100), Yellow (60-79), Red (0-59)
- Animated fill on load

### Test Status Grid (6 cards)
One card per test type:
1. Memory Leak Detection
2. Battery Drain Analysis
3. App Stability
4. Network Resilience
5. UI Stress
6. Thermal Stress

Each card shows:
- Test name
- Status badge (PASS/FAIL/RUNNING/PENDING)
- Key metric (e.g., "592MB peak" or "2.1%/hr drain")
- Mini sparkline chart if applicable
- Duration

### Charts Section
Real-time line charts using Chart.js or similar:

1. **Memory Over Time**
   - X-axis: Time
   - Y-axis: Memory (MB)
   - Threshold line at 800MB

2. **Battery/Temperature**
   - Dual Y-axis: Battery % and Temperature C
   - Shows drain rate trend

3. **Stability Timeline**
   - Event markers for crashes, ANRs, restarts
   - Uptime percentage bar

### Recommendations Panel
- List of actionable recommendations from test results
- Severity icons (info/warning/error)

## Tech Stack Suggestions

### Option A: Simple Static (Recommended for v1)
- Single HTML file with embedded CSS/JS
- Chart.js for charts
- Fetch JSON files on interval
- No build step required

### Option B: React Dashboard
- Create React App or Vite
- Recharts or Victory for charts
- Tailwind CSS for styling
- WebSocket for real-time updates

## Real-Time Updates

For live monitoring during tests, the Python script could:
1. Write incremental JSON updates to a `current_run.json` file
2. Dashboard polls this file every 5 seconds
3. On test completion, final report replaces incremental file

## Color Scheme
- Background: #1a1a2e (dark blue-gray)
- Cards: #16213e (slightly lighter)
- Accent: #0f3460 (navy)
- Pass: #10b981 (green)
- Fail: #ef4444 (red)
- Warning: #f59e0b (amber)
- Text: #e5e7eb (light gray)

## Sample HTML Structure

```html
<!DOCTYPE html>
<html>
<head>
  <title>Stress Test Dashboard</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <style>
    /* Dark theme styles */
  </style>
</head>
<body>
  <header>
    <h1>Device Stress Test Dashboard</h1>
    <div class="device-info"></div>
  </header>

  <main>
    <section class="health-score">
      <div class="gauge"></div>
    </section>

    <section class="test-grid">
      <!-- 6 test cards -->
    </section>

    <section class="charts">
      <canvas id="memoryChart"></canvas>
      <canvas id="batteryChart"></canvas>
    </section>

    <section class="recommendations">
      <ul></ul>
    </section>
  </main>

  <script>
    // Fetch and render logic
    async function loadData() {
      const response = await fetch('stress_test_results/current_run.json');
      const data = await response.json();
      renderDashboard(data);
    }

    setInterval(loadData, 5000);
    loadData();
  </script>
</body>
</html>
```

## Files to Create

1. `dashboard/index.html` - Main dashboard
2. `dashboard/styles.css` - Styling
3. `dashboard/dashboard.js` - Logic and charts
4. Update `overnight_stress_suite.py` to write incremental updates

## Priority Features

### P0 (Must Have)
- Health score gauge
- Test status cards with pass/fail
- Load completed JSON reports

### P1 (Should Have)
- Memory chart
- Battery/temp chart
- Real-time polling during tests

### P2 (Nice to Have)
- Historical comparison
- Multiple device support
- Export to PDF
- Slack integration status

## Getting Started Prompt

Use this prompt to have another Claude build the dashboard:

---

**Prompt for Web Dashboard Claude:**

Build a real-time web dashboard for displaying Android device stress test results.

Requirements:
1. Single-page app (no framework needed, vanilla JS is fine)
2. Dark theme with professional look
3. Large health score gauge (0-100%)
4. 6 test status cards showing PASS/FAIL/RUNNING
5. Line chart for memory usage over time
6. Line chart for battery % and temperature
7. Recommendations list at bottom
8. Auto-refresh every 5 seconds from JSON file

The JSON data format is:
```json
{
  "overall_health_score": 83.3,
  "tests_run": 6,
  "tests_passed": 5,
  "test_results": [
    {
      "test_name": "Memory Leak Detection",
      "status": "PASS",
      "metrics": {"peak_memory_mb": 598.6, ...}
    }
  ]
}
```

Use Chart.js for charts. Make it look like a professional monitoring dashboard you'd see in a DevOps tool.

---
