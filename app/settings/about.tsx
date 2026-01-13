import { View, Text, ScrollView, StyleSheet, Linking, Alert } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/Button';
import { SafeContainer } from '@/components/SafeContainer';
import { ArrowLeft, Flame, ExternalLink, Mail, Globe, Shield, FileText } from 'lucide-react-native';

export default function AboutScreen() {
  const { colors } = useTheme();

  const openLink = (url: string) => {
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Unable to open link');
    });
  };

  const sendEmail = () => {
    Linking.openURL('mailto:support@blazewatch.app').catch(() => {
      Alert.alert('Error', 'Unable to open email client');
    });
  };

  return (
    <SafeContainer>
      <View style={styles.container}>
        <View style={styles.header}>
          <Button
            title=""
            variant="ghost"
            onPress={() => router.back()}
            icon={<ArrowLeft size={24} color={colors.text} />}
            style={styles.backButton}
          />
          <Text style={[styles.title, { color: colors.text }]}>About BlazeWatch</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.logoSection}>
            <View style={[styles.logoContainer, { backgroundColor: colors.primary + '20' }]}>
              <Flame size={60} color={colors.primary} />
            </View>
            <Text style={[styles.appName, { color: colors.text }]}>BlazeWatch</Text>
            <Text style={[styles.version, { color: colors.textSecondary }]}>Version 1.0.0</Text>
            <Text style={[styles.tagline, { color: colors.textSecondary }]}>
              Emergency Fire Reporting & Alert System
            </Text>
          </View>

          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Our Mission
            </Text>
            <Text style={[styles.missionText, { color: colors.textSecondary }]}>
              BlazeWatch empowers communities to respond quickly to fire emergencies through 
              real-time reporting, AI-powered incident analysis, and instant alert systems. 
              Together, we can save lives and protect our communities.
            </Text>
          </View>

          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Key Features
            </Text>
            <View style={styles.featureList}>
              <Text style={[styles.featureItem, { color: colors.textSecondary }]}>
                • Instant fire incident reporting with GPS location
              </Text>
              <Text style={[styles.featureItem, { color: colors.textSecondary }]}>
                • AI-powered text and image analysis
              </Text>
              <Text style={[styles.featureItem, { color: colors.textSecondary }]}>
                • Real-time emergency alerts for your area
              </Text>
              <Text style={[styles.featureItem, { color: colors.textSecondary }]}>
                • Photo and video evidence capture
              </Text>
              <Text style={[styles.featureItem, { color: colors.textSecondary }]}>
                • Community-driven safety network
              </Text>
            </View>
          </View>

          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Contact & Support
            </Text>
            
            <View style={styles.contactItem}>
              <Mail size={20} color={colors.primary} />
              <View style={styles.contactContent}>
                <Text style={[styles.contactTitle, { color: colors.text }]}>Email Support</Text>
                <Text style={[styles.contactValue, { color: colors.textSecondary }]}>
                  support@blazewatch.app
                </Text>
              </View>
              <Button
                title=""
                variant="ghost"
                onPress={sendEmail}
                icon={<ExternalLink size={16} color={colors.primary} />}
                style={styles.contactButton}
              />
            </View>

            <View style={styles.contactItem}>
              <Globe size={20} color={colors.primary} />
              <View style={styles.contactContent}>
                <Text style={[styles.contactTitle, { color: colors.text }]}>Website</Text>
                <Text style={[styles.contactValue, { color: colors.textSecondary }]}>
                  www.blazewatch.app
                </Text>
              </View>
              <Button
                title=""
                variant="ghost"
                onPress={() => openLink('https://blazewatch.app')}
                icon={<ExternalLink size={16} color={colors.primary} />}
                style={styles.contactButton}
              />
            </View>
          </View>

          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Legal & Privacy
            </Text>
            
            <View style={styles.legalItem}>
              <FileText size={20} color={colors.textSecondary} />
              <Text style={[styles.legalTitle, { color: colors.text }]}>Terms of Service</Text>
              <Button
                title=""
                variant="ghost"
                onPress={() => openLink('https://blazewatch.app/terms')}
                icon={<ExternalLink size={16} color={colors.textSecondary} />}
                style={styles.legalButton}
              />
            </View>

            <View style={styles.legalItem}>
              <Shield size={20} color={colors.textSecondary} />
              <Text style={[styles.legalTitle, { color: colors.text }]}>Privacy Policy</Text>
              <Button
                title=""
                variant="ghost"
                onPress={() => openLink('https://blazewatch.app/privacy')}
                icon={<ExternalLink size={16} color={colors.textSecondary} />}
                style={styles.legalButton}
              />
            </View>

            <View style={styles.legalItem}>
              <FileText size={20} color={colors.textSecondary} />
              <Text style={[styles.legalTitle, { color: colors.text }]}>Open Source Licenses</Text>
              <Button
                title=""
                variant="ghost"
                onPress={() => Alert.alert('Coming Soon', 'License information will be available soon')}
                icon={<ExternalLink size={16} color={colors.textSecondary} />}
                style={styles.legalButton}
              />
            </View>
          </View>

          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Acknowledgments
            </Text>
            <Text style={[styles.acknowledgmentText, { color: colors.textSecondary }]}>
              Special thanks to emergency responders, fire departments, and community volunteers 
              who inspired this app. Built with React Native, Expo, and powered by AI technology 
              to serve communities worldwide.
            </Text>
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              © 2024 BlazeWatch. All rights reserved.
            </Text>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              Made with ❤️ for community safety
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 16,
  },
  backButton: {
    paddingHorizontal: 0,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 0,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  appName: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    marginBottom: 4,
  },
  version: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
  section: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 16,
  },
  missionText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    lineHeight: 22,
  },
  featureList: {
    gap: 8,
  },
  featureItem: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  contactContent: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  contactButton: {
    paddingHorizontal: 8,
  },
  legalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  legalTitle: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter-Medium',
  },
  legalButton: {
    paddingHorizontal: 8,
  },
  acknowledgmentText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    lineHeight: 22,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
    gap: 4,
  },
  footerText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
});