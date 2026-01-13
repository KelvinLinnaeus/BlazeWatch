import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/contexts/ThemeContext';
import { aiService } from '@/services/aiService';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { MediaPicker } from '@/components/MediaPicker';
import { Bot, Type, Camera, Mic } from 'lucide-react-native';
import { SafeContainer } from '@/components/SafeContainer';

export default function AIAssistScreen() {
  const { colors } = useTheme();
  const [textInput, setTextInput] = useState('');
  const [media, setMedia] = useState<string[]>([]);
  const [analysis, setAnalysis] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const analyzeText = async () => {
    if (!textInput.trim()) return;

    setIsLoading(true);
    try {
      const result = await aiService.analyzeText(textInput);
      setAnalysis(result);
    } catch (error) {
      console.error('Text analysis error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const analyzeMedia = async () => {
    if (media.length === 0) return;

    setIsLoading(true);
    try {
      const result = await aiService.analyzeImage(media[0]);
      setAnalysis(result);
    } catch (error) {
      console.error('Media analysis error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeContainer>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Bot size={32} color={colors.primary} />
          <Text style={[styles.title, { color: colors.text }]}>
            AI Assistant
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Get intelligent help with incident analysis
          </Text>
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Text Analysis
          </Text>
          <Input
            placeholder="Describe the emergency situation..."
            value={textInput}
            onChangeText={setTextInput}
            multiline
            numberOfLines={4}
            style={styles.textArea}
          />
          <Button
            title="Analyze Text"
            onPress={analyzeText}
            loading={isLoading}
            icon={<Type size={16} color="white" />}
          />
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Image Analysis
          </Text>
          <MediaPicker
            media={media}
            onMediaChange={setMedia}
            maxSelection={1}
          />
          <Button
            title="Analyze Image"
            onPress={analyzeMedia}
            loading={isLoading}
            disabled={media.length === 0}
            icon={<Camera size={16} color="white" />}
          />
        </View>

        {analysis && (
          <View style={[styles.results, { backgroundColor: colors.surface }]}>
            <Text style={[styles.resultsTitle, { color: colors.text }]}>
              Analysis Results
            </Text>

            <View style={styles.resultItem}>
              <Text
                style={[styles.resultLabel, { color: colors.textSecondary }]}
              >
                Fire Type:
              </Text>
              <Text style={[styles.resultValue, { color: colors.text }]}>
                {analysis.fireType}
              </Text>
            </View>

            <View style={styles.resultItem}>
              <Text
                style={[styles.resultLabel, { color: colors.textSecondary }]}
              >
                Severity:
              </Text>
              <Text style={[styles.resultValue, { color: colors.text }]}>
                {analysis.severity}
              </Text>
            </View>

            <View style={styles.resultItem}>
              <Text
                style={[styles.resultLabel, { color: colors.textSecondary }]}
              >
                Keywords:
              </Text>
              <Text style={[styles.resultValue, { color: colors.text }]}>
                {analysis.keywords?.join(', ')}
              </Text>
            </View>

            {analysis.summary && (
              <View style={styles.resultItem}>
                <Text
                  style={[styles.resultLabel, { color: colors.textSecondary }]}
                >
                  Summary:
                </Text>
                <Text style={[styles.resultValue, { color: colors.text }]}>
                  {analysis.summary}
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 15,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 16,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  results: {
    borderRadius: 16,
    padding: 20,
  },
  resultsTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 16,
  },
  resultItem: {
    marginBottom: 12,
  },
  resultLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
  },
});
