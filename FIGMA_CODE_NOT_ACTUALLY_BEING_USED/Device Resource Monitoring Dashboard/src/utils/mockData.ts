export function generateMockData() {
  const now = new Date();
  const timePoints = 20;

  // Generate memory data
  const memoryData = Array.from({ length: timePoints }, (_, i) => ({
    time: `${String((now.getHours() - timePoints + i + 24) % 24).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    memory: 400 + Math.random() * 400 + Math.sin(i / 3) * 100,
    threshold: 800,
  }));

  // Generate battery data
  const batteryData = Array.from({ length: timePoints }, (_, i) => ({
    time: `${String((now.getHours() - timePoints + i + 24) % 24).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    battery: 100 - (i * 2) + Math.random() * 5,
    temperature: 25 + Math.random() * 10 + Math.sin(i / 4) * 5,
  }));

  // Generate stability data
  const stabilityEvents = Array.from({ length: timePoints }, (_, i) => ({
    time: `${String((now.getHours() - timePoints + i + 24) % 24).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    uptime: 95 + Math.random() * 5 - (i < 10 ? 0 : Math.random() * 3),
    events: Math.floor(Math.random() * 3),
  }));

  // Test status
  const tests = [
    {
      id: '1',
      name: 'Memory Leak Detection',
      status: Math.random() > 0.3 ? 'pass' : 'fail',
      metric: `${Math.floor(400 + Math.random() * 300)}MB peak`,
      duration: '2h 34m',
      sparklineData: Array.from({ length: 20 }, () => 400 + Math.random() * 300),
      icon: 'memory',
    },
    {
      id: '2',
      name: 'Battery Drain Analysis',
      status: Math.random() > 0.5 ? 'running' : 'pass',
      metric: `${(1 + Math.random() * 2).toFixed(1)}%/hr`,
      duration: '5h 12m',
      sparklineData: Array.from({ length: 20 }, (_, i) => 100 - i * 3),
      icon: 'battery',
    },
    {
      id: '3',
      name: 'App Stability',
      status: Math.random() > 0.2 ? 'pass' : 'warning',
      metric: `${(96 + Math.random() * 3).toFixed(1)}% uptime`,
      duration: '8h 45m',
      sparklineData: Array.from({ length: 20 }, () => 95 + Math.random() * 5),
      icon: 'stability',
    },
    {
      id: '4',
      name: 'Network Resilience',
      status: Math.random() > 0.6 ? 'pass' : 'pending',
      metric: `${Math.floor(50 + Math.random() * 50)} interruptions`,
      duration: '1h 23m',
      sparklineData: Array.from({ length: 20 }, () => Math.random() * 100),
      icon: 'network',
    },
    {
      id: '5',
      name: 'UI Stress Test',
      status: Math.random() > 0.4 ? 'running' : 'pass',
      metric: `${Math.floor(1000 + Math.random() * 500)} actions/min`,
      duration: '45m',
      sparklineData: Array.from({ length: 20 }, () => 1000 + Math.random() * 500),
      icon: 'ui',
    },
    {
      id: '6',
      name: 'Thermal Stress',
      status: Math.random() > 0.3 ? 'pass' : 'warning',
      metric: `${(35 + Math.random() * 10).toFixed(1)}°C peak`,
      duration: '3h 18m',
      sparklineData: Array.from({ length: 20 }, () => 25 + Math.random() * 15),
      icon: 'thermal',
    },
  ] as const;

  // Recommendations
  const allRecommendations = [
    {
      id: '1',
      severity: 'success' as const,
      title: 'Battery performance is excellent',
      description: 'Current drain rate of 2.1%/hr is well within acceptable range for continuous usage scenarios.',
    },
    {
      id: '2',
      severity: 'warning' as const,
      title: 'Memory usage approaching threshold',
      description: 'Peak memory usage reached 592MB. Consider implementing more aggressive garbage collection or memory optimization.',
    },
    {
      id: '3',
      severity: 'info' as const,
      title: 'Network resilience test completed',
      description: 'App successfully recovered from 47 simulated network interruptions with average recovery time of 1.2 seconds.',
    },
    {
      id: '4',
      severity: 'error' as const,
      title: 'Critical: Temperature spike detected',
      description: 'Device temperature exceeded 40°C during prolonged stress test. Implement thermal throttling or reduce background processes.',
    },
  ];

  // Generate table data
  const tableData = Array.from({ length: 15 }, (_, i) => ({
    timestamp: new Date(Date.now() - i * 60000).toLocaleTimeString(),
    test: ['Memory', 'Battery', 'Network', 'UI', 'Thermal'][Math.floor(Math.random() * 5)],
    metric: ['Peak Usage', 'Drain Rate', 'Response Time', 'Frame Rate', 'Temperature'][Math.floor(Math.random() * 5)],
    value: Math.floor(Math.random() * 100) + (Math.random() > 0.5 ? 'MB' : '%'),
    status: ['success', 'warning', 'error'][Math.floor(Math.random() * 3)] as 'success' | 'warning' | 'error',
  }));

  // Generate logs
  const logMessages = [
    'Memory allocation successful: 245MB reserved',
    'Battery drain test initiated at 100% capacity',
    'Network interruption simulated: recovery time 1.2s',
    'UI stress test: processing 1247 actions/min',
    'Temperature monitor: current reading 32.4°C',
    'Memory leak detection: no anomalies found',
    'Background process cleanup completed',
    'Storage optimization: freed 128MB',
    'Accessibility service check: responsive',
    'Screen cycling test: 500 iterations complete',
  ];

  const logs = Array.from({ length: 25 }, (_, i) => ({
    timestamp: new Date(Date.now() - (24 - i) * 10000).toLocaleTimeString(),
    level: (['info', 'warn', 'error', 'debug'] as const)[Math.floor(Math.random() * 4)],
    message: logMessages[Math.floor(Math.random() * logMessages.length)],
  }));

  return {
    deviceInfo: {
      model: 'Samsung Galaxy Tab S8',
      deviceId: 'SM-X706B',
      appPackage: 'com.example.stresstest',
    },
    testStatus: ['running', 'complete', 'idle'][Math.floor(Math.random() * 3)] as 'running' | 'complete' | 'error' | 'idle',
    healthScore: Math.floor(65 + Math.random() * 30),
    tests,
    memoryData,
    batteryData,
    stabilityEvents,
    recommendations: allRecommendations,
    tableData,
    logs,
  };
}
