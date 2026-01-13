interface ReportData {
  description: string;
  location: any;
  severity: string;
  media: string[];
  aiSummary?: string;
  timestamp: string;
}

interface Report {
  id: string;
  description: string;
  location: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'submitted' | 'verified' | 'responded' | 'resolved';
  timestamp: string;
  media: string[];
}

class ReportsService {
  private delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  async createReport(data: ReportData): Promise<{ id: string }> {
    await this.delay(2000); // Simulate network delay

    return {
      id: Math.random().toString(36).substr(2, 9),
    };
  }

  async getUserReports(): Promise<Report[]> {
    await this.delay(1000);

    // Mock user reports
    return [
      {
        id: '1',
        description: 'Large fire near the shopping mall with thick black smoke visible from several blocks away',
        location: 'Central Mall, Downtown Area',
        severity: 'high',
        status: 'responded',
        timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        media: ['https://images.pexels.com/photos/266487/pexels-photo-266487.jpeg'],
      },
      {
        id: '2',
        description: 'Small grass fire in the park area, seems to be spreading slowly',
        location: 'City Park, West Side',
        severity: 'medium',
        status: 'verified',
        timestamp: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
        media: [],
      },
      {
        id: '3',
        description: 'Smoke coming from residential building, possible kitchen fire',
        location: 'Oak Street Apartments',
        severity: 'low',
        status: 'resolved',
        timestamp: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        media: ['https://images.pexels.com/photos/585747/pexels-photo-585747.jpeg'],
      },
    ];
  }

  async getReportById(id: string): Promise<Report | null> {
    await this.delay(800);
    const reports = await this.getUserReports();
    return reports.find(r => r.id === id) || null;
  }
}

export const reportsService = new ReportsService();