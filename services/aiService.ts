interface TextAnalysisResult {
  fireType: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  keywords: string[];
  summary: string;
  suggestedSeverity?: 'low' | 'medium' | 'high' | 'critical';
}

interface ImageAnalysisResult {
  fireType: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  keywords: string[];
  summary: string;
  confidence: number;
}

class AIService {
  private delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  async analyzeText(text: string): Promise<TextAnalysisResult> {
    await this.delay(1500); // Simulate AI processing time

    // Simple keyword detection for mock AI
    const lowercaseText = text.toLowerCase();
    
    let fireType = 'Unknown';
    let severity: 'low' | 'medium' | 'high' | 'critical' = 'medium';
    const keywords: string[] = [];

    // Fire type detection
    if (lowercaseText.includes('smoke')) {
      fireType = 'Smoke Incident';
      keywords.push('smoke');
    }
    if (lowercaseText.includes('flame') || lowercaseText.includes('fire')) {
      fireType = 'Active Fire';
      keywords.push('flames');
    }
    if (lowercaseText.includes('wildfire') || lowercaseText.includes('forest')) {
      fireType = 'Wildfire';
      keywords.push('wildfire');
    }
    if (lowercaseText.includes('building') || lowercaseText.includes('house')) {
      fireType = 'Structure Fire';
      keywords.push('structure');
    }

    // Severity detection
    if (lowercaseText.includes('large') || lowercaseText.includes('massive') || lowercaseText.includes('spreading')) {
      severity = 'critical';
      keywords.push('spreading');
    } else if (lowercaseText.includes('medium') || lowercaseText.includes('moderate')) {
      severity = 'high';
    } else if (lowercaseText.includes('small') || lowercaseText.includes('minor')) {
      severity = 'low';
    }

    // Location keywords
    if (lowercaseText.includes('mall') || lowercaseText.includes('downtown')) {
      keywords.push('commercial area');
    }
    if (lowercaseText.includes('park') || lowercaseText.includes('forest')) {
      keywords.push('natural area');
    }

    return {
      fireType,
      severity,
      keywords,
      summary: `Detected ${fireType.toLowerCase()} with ${severity} severity. Key indicators: ${keywords.join(', ')}.`,
      suggestedSeverity: severity,
    };
  }

  async analyzeImage(imageUri: string): Promise<ImageAnalysisResult> {
    await this.delay(2000); // Simulate AI processing time

    // Mock image analysis results
    const mockResults = [
      {
        fireType: 'Structure Fire',
        severity: 'high' as const,
        keywords: ['flames visible', 'building fire', 'smoke plume'],
        summary: 'Image shows active flames on building structure with significant smoke production.',
        confidence: 0.87,
      },
      {
        fireType: 'Wildfire',
        severity: 'critical' as const,
        keywords: ['forest fire', 'heavy smoke', 'rapidly spreading'],
        summary: 'Detected large-scale wildfire with dense smoke and active flame fronts.',
        confidence: 0.94,
      },
      {
        fireType: 'Vehicle Fire',
        severity: 'medium' as const,
        keywords: ['car fire', 'vehicle', 'roadside'],
        summary: 'Vehicle fire detected with moderate smoke and contained flames.',
        confidence: 0.76,
      },
    ];

    // Return random mock result
    return mockResults[Math.floor(Math.random() * mockResults.length)];
  }

  async processVoiceInput(audioUri: string): Promise<TextAnalysisResult> {
    await this.delay(2500); // Simulate voice-to-text + analysis

    // Mock voice processing result
    const mockTranscript = "There's a large fire at the shopping mall with thick black smoke";
    return this.analyzeText(mockTranscript);
  }
}

export const aiService = new AIService();