import { router } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { colors } from '../../src/theme/colors';

export default function Intro() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: 24, justifyContent: 'center' }}>
      <View style={{ marginTop: -20, alignItems: 'center' }}>
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            overflow: 'hidden',
            backgroundColor: '#ffffff',
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: '#000',
            shadowOpacity: 0.12,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 4 },
            elevation: 6,
            borderWidth: 1,
            borderColor: colors.green,


          }}
        >
          <Image
            source={require('../../assets/images/logo.png')}
            style={{ width: '85%', height: '85%', resizeMode: 'contain' }}
          />
        </View>
      </View>

      <Animated.Text entering={FadeInUp.delay(120).duration(600)} style={{ color: colors.text, fontSize: 34, marginTop: 10, fontWeight: '700' }}>
        Não é sobre ser perfeito.
      </Animated.Text>

      <Animated.Text entering={FadeInUp.delay(220).duration(600)} style={{ color: colors.muted, fontSize: 18, marginTop: 10, lineHeight: 26 }}>
        É sobre <Text style={{ color: colors.green }}>não quebrar a sequência</Text>.
      </Animated.Text>

      <Animated.View entering={FadeIn.delay(350)} style={{ marginTop: 26, padding: 16, backgroundColor: colors.card, borderRadius: 18, borderWidth: 1, borderColor: colors.subtle }}>
        <Text style={{ color: colors.muted, fontSize: 15, lineHeight: 22 }}>
          Faça o mínimo hoje: água, treino ou corrida.
          {'\n'}O dia conta. A sequência vive.
        </Text>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(420).duration(600)} style={{ marginTop: 24 }}>
        <Pressable
          onPress={() => router.push('/onboarding/coach')}
          style={{ backgroundColor: colors.green, paddingVertical: 14, borderRadius: 16, alignItems: 'center' }}
        >
          <Text style={{ color: '#000', fontWeight: '800', fontSize: 16 }}>Começar</Text>
        </Pressable>

        <Text style={{ color: 'rgba(255,255,255,0.5)', marginTop: 12, fontSize: 12, textAlign: 'center' }}>
          Depois você personaliza tudo.
        </Text>
      </Animated.View>
    </View>
  );
}
