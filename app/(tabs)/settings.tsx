import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { useState } from 'react';
import { coaches, CoachId } from '../../src/content/coaches';
import { useAppStore } from '../../src/store/useAppStore';
import { colors } from '../../src/theme/colors';


export default function Settings() {
  const currentCoach = useAppStore((s) => s.settings.coachId);
  const setCoach = useAppStore((s) => s.setCoach);
  const customUnlocked = useAppStore((s) => s.customCoach.unlocked);

  // 🔹 estado local (pré-seleção)
  const [selectedCoach, setSelectedCoach] = useState<CoachId>(currentCoach);

  const items = Object.entries(coaches) as [CoachId, (typeof coaches)[CoachId]][];

  const coachIcons = {
    flow: require('../../assets/coaches/flow.png'),
    savage: require('../../assets/coaches/savage.png'),
    anime: require('../../assets/coaches/otaku.png'),
    custom: require('../../assets/coaches/custom.png'),
  } as const;

  {customUnlocked && (
  <Pressable
    onPress={() => router.push('/premium/custom-coach')}
    style={{
      marginTop: 18,
      backgroundColor: colors.card,
      borderRadius: 16,
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: colors.subtle,
      alignItems: 'center',
    }}
  >
    <Text
      style={{
        color: colors.text,
        fontWeight: '800',
        fontSize: 15,
      }}
    >
      Editar Coach Personalizado
    </Text>
  </Pressable>
)}

  // 🔹 animação do botão
 const scale = useSharedValue(1);

const animatedStyle = useAnimatedStyle(() => ({
  transform: [{ scale: scale.value }],
}));

  async function handleConfirm() {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    scale.value = withTiming(0.95, { duration: 100 }, () => {
      scale.value = withTiming(1, { duration: 120 });
    });

    if (selectedCoach === 'custom' && !customUnlocked) {
  router.push('/premium/custom-coach');
  return;
}
    setCoach(selectedCoach);

    setTimeout(() => {
      router.replace('/(tabs)/today');
    }, 180);
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: 20 }}>
      <Text style={{ color: colors.text, fontSize: 24, fontWeight: '900', marginTop: 18 }}>
        Seu Coach
      </Text>

      <Text style={{ color: colors.muted, marginTop: 6 }}>
        Escolha a vibe das mensagens.
      </Text>

      <View style={{ marginTop: 16, gap: 10 }}>
        {items.map(([id, c]) => {
          const selected = id === selectedCoach;

          return (
            <Pressable
              key={id}
     onPress={() => {
  if (id === 'custom') {
    router.push('/premium/custom-coach');
    return;
  }

  setSelectedCoach(id);
}}
              style={{
                backgroundColor: colors.card,
                borderRadius: 16,
                padding: 14,
                borderWidth: 1,
                borderColor: selected ? colors.green : colors.subtle,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
              }}
            >
              {/* ÍCONE */}
              <View
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  overflow: 'hidden',
                  backgroundColor: '#fff',
                  borderWidth: 2,
                  borderColor: selected ? colors.green : 'transparent',
                }}
              >
                <Image
                  source={coachIcons[id]}
                  style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
                />
              </View>

              {/* TEXTO */}
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text, fontWeight: '900', fontSize: 16 }}>
                  {c.name}
                </Text>
                <Text style={{ color: colors.muted, marginTop: 4 }}>
                  {c.vibe}
                  {id === 'custom' && !customUnlocked && (
  <Text style={{ color: colors.green, marginTop: 6, fontWeight: '700' }}>
    Premium • Desbloqueie para usar sua foto e 5 frases
  </Text>
)}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* BOTÃO CONFIRMAR */}
      <View style={{ marginTop: 'auto' }}>
        <Animated.View style={[animatedStyle]}>
  <Pressable
    onPressIn={() => {
      scale.value = withTiming(0.95, { duration: 100 });
    }}
    onPressOut={() => {
      scale.value = withTiming(1, { duration: 120 });
    }}
    onPress={async () => {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setCoach(selectedCoach);

      setTimeout(() => {
        router.replace('/(tabs)/today');
      }, 120);
    }}
    style={{
      backgroundColor: colors.green,
      paddingVertical: 16,
      borderRadius: 18,
      alignItems: 'center',
    }}
  >
    <Text style={{ color: '#000', fontWeight: '900', fontSize: 16 }}>
      Selecionar Coach
    </Text>
  </Pressable>
</Animated.View>
      </View>
    </View>
  );
}
