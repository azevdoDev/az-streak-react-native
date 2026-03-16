import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { colors } from '../../src/theme/colors';

export default function Reminders() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: 24, justifyContent: 'center' }}>
      <Animated.Text entering={FadeInUp.duration(450)} style={{ color: colors.text, fontSize: 26, fontWeight: '800' }}>
        Lembretes
      </Animated.Text>
      <Animated.Text entering={FadeInUp.delay(120).duration(450)} style={{ color: colors.muted, marginTop: 8, lineHeight: 22 }}>
        No MVP, vamos deixar simples.
        {'\n'}Já já a gente agenda água/treino/corrida com frases do Coach.
      </Animated.Text>

      <Animated.View entering={FadeInUp.delay(240).duration(450)} style={{ marginTop: 18 }}>
        <Pressable
          onPress={() => router.replace('/(tabs)/today')}
          style={{ backgroundColor: colors.green, paddingVertical: 14, borderRadius: 16, alignItems: 'center' }}
        >
          <Text style={{ color: '#000', fontWeight: '800', fontSize: 16 }}>Entrar no app</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}
