import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { coaches, type CoachId } from '../../src/content/coaches';
import { useAppStore, type State } from '../../src/store/useAppStore';
import { colors } from '../../src/theme/colors';


// 🔹 Ícone por coach
const coachIcons = {
  flow: <Ionicons name="leaf" size={32} />,
  savage: <MaterialCommunityIcons name="fire" size={32} />,
  anime: <Ionicons name="flash" size={32} />,
  custom: <MaterialCommunityIcons name="crown" size={32} />,
} satisfies Record<CoachId, React.ReactNode>;


export default function CoachPick() {
  const setCoach = useAppStore((s: State) => s.setCoach);
  const current = useAppStore((s: State) => s.settings.coachId);

  const items = Object.entries(coaches) as [CoachId, (typeof coaches)[CoachId]][];

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: 24 }}>
      <Animated.Text
        entering={FadeInUp.duration(450)}
        style={{ color: colors.text, fontSize: 26, fontWeight: '800', marginTop: 18 }}
      >
        Escolha seu Coach
      </Animated.Text>

      <Animated.Text
        entering={FadeInUp.delay(100).duration(450)}
        style={{ color: colors.muted, marginTop: 8 }}
      >
        Você pode trocar depois.
      </Animated.Text>

      <View style={{ marginTop: 18, gap: 12 }}>
        {items.map(([id, c], idx) => {
          const selected = id === current;

          return (
            <Animated.View
              key={id}
              entering={FadeInUp.delay(120 + idx * 90).duration(450)}
            >
              <Pressable
                onPress={() => setCoach(id)}
                style={{
                  backgroundColor: colors.card,
                  borderRadius: 18,
                  padding: 16,
                  borderWidth: 1,
                  borderColor: selected ? colors.green : colors.subtle,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                {/* ÍCONE */}
                {selected
                  ? React.cloneElement(coachIcons[id], { color: colors.green })
                  : React.cloneElement(coachIcons[id], { color: colors.muted })}

                {/* TEXTO */}
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.text, fontSize: 18, fontWeight: '800' }}>
                    {c.name}
                  </Text>

                  <Text style={{ color: colors.muted, marginTop: 4 }}>
                    {c.vibe}
                  </Text>

                  <Text
                    style={{
                      color: selected ? colors.green : colors.muted,
                      marginTop: 8,
                      fontStyle: 'italic',
                    }}
                  >
                    “{c.examples[0]}”
                  </Text>
                </View>
              </Pressable>
            </Animated.View>
          );
        })}
      </View>

      <View style={{ marginTop: 'auto' }}>
        <Pressable
          onPress={() => router.push('/onboarding/reminders')}
          style={{
            backgroundColor: colors.green,
            paddingVertical: 14,
            borderRadius: 16,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#000', fontWeight: '800', fontSize: 16 }}>
            Continuar
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
