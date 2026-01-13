interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  distance: number;
  timestamp: string;
  status: 'active' | 'contained' | 'resolved';
}

class AlertsService {
  private delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  async getNearbyAlerts(): Promise<Alert[]> {
    await this.delay(1200); // Simulate network delay

    // Mock nearby alerts
    return [
      {
        id: '1',
        title: 'Wildfire Alert - High Risk',
        description: 'Large wildfire spreading rapidly through forest area. Evacuation orders in effect for nearby residential areas.',
        severity: 'critical',
        location: 'Forest Hills National Park',
        distance: 2.3,
        timestamp: new Date(Date.now() - 1800000).toISOString(), // 30 min ago
        status: 'active',
      },
      {
        id: '2',
        title: 'Structure Fire - Commercial Building',
        description: 'Fire reported at warehouse facility. Emergency services on scene, traffic diversions in place.',
        severity: 'high',
        location: 'Industrial District, Main Street',
        distance: 5.7,
        timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        status: 'contained',
      },
      {
        id: '3',
        title: 'Grass Fire - Under Control',
        description: 'Small grass fire has been contained by fire department. No threat to structures.',
        severity: 'low',
        location: 'City Park Recreation Area',
        distance: 8.1,
        timestamp: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
        status: 'resolved',
      },
      {
        id: '4',
        title: 'Vehicle Fire - Highway',
        description: 'Car fire on highway causing traffic delays. Emergency crews responding.',
        severity: 'medium',
        location: 'Highway 101, Mile Marker 15',
        distance: 12.4,
        timestamp: new Date(Date.now() - 900000).toISOString(), // 15 min ago
        status: 'active',
      },
    ];
  }

  async getAlertById(id: string): Promise<Alert | null> {
    await this.delay(800);
    const alerts = await this.getNearbyAlerts();
    return alerts.find(a => a.id === id) || null;
  }
}

export const alertsService = new AlertsService();