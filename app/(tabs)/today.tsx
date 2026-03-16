import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  ZoomIn,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { useAppStore } from '../../src/store/useAppStore';
import { colors } from '../../src/theme/colors';

// ✅ Ajuste os caminhos conforme onde você salvou as imagens:
const coachImages = {
  flow: require('../../assets/coaches/flow.png'),
  savage: require('../../assets/coaches/savage.png'),
  anime: require('../../assets/coaches/otaku.png'),
} as const;

// ✅ Frases por coach (fora do componente = mais limpo/perf)
const COACH_PHRASES = {
  flow: [
    'Constância muda tudo.',
    'Só aparece hoje. Amanhã a gente melhora.',
    'Um passo de cada vez. Você tá no caminho.',
    'Respira. Faz o básico bem feito.',
    'Não é sobre ser perfeito. É sobre não quebrar a sequência.',
  ],
  savage: [
    'Levanta Porr@. Você não é fraco.',
    'Sem desculpa hoje. Faz acontecer Vamooo Irmão.',
    'Vai treinar Frango. Depois você me agradece.',
    'Água. Agora. Não inventa mano.',
    'Disciplina > vontade. Bora!.',
  ],
  anime: [
    'O Naruto não desistiria.',
    'Treina agora. Você quer virar Hokage ou não?',
    'Mais um dia de evolução. Continua.',
    'Vai buscar o One Piece. Sem parar.',
    'Você tá em modo treinamento. Próximo nível.',
  ],
} as const;

export default function Today() {
  const ensureToday = useAppStore((s) => s.ensureToday);
  const streak = useAppStore((s) => s.streak.current);
  const coachId = useAppStore((s) => s.settings.coachId);

  const addWater = useAppStore((s) => s.addWater);
  const resetWater = useAppStore((s) => s.resetWater);
  const toggleTrained = useAppStore((s) => s.toggleTrained);
  const toggleRan = useAppStore((s) => s.toggleRan);
  const setNote = useAppStore((s) => s.setNote);
  const setWorkoutNote = useAppStore((s) => s.setWorkoutNote);
  const submitDay = useAppStore((s) => s.submitDay);

  const logs = useAppStore((s) => s.logs);
  const todayKey = Object.keys(logs).sort().slice(-1)[0];
  const day = todayKey ? logs[todayKey] : null;

  const [streakModalOpen, setStreakModalOpen] = useState(false);
  const [modalPhrase, setModalPhrase] = useState('');

  // ✅ pega as frases conforme coachId
  const customCoach = useAppStore((s) => s.customCoach);

const phrases = useMemo(() => {
  if (coachId === 'custom') {
    const validCustomPhrases = customCoach.phrases.filter((p) => p.trim().length > 0);
    return validCustomPhrases.length > 0
      ? validCustomPhrases
      : ['Seu coach personalizado está com você.'];
  }

  return COACH_PHRASES[coachId as keyof typeof COACH_PHRASES] ?? COACH_PHRASES.flow;
}, [coachId, customCoach.phrases]);

  // 🔥 animação do fogo (pulse infinito)
  const fireScale = useSharedValue(1);
  const fireStyle = useAnimatedStyle(() => ({
    transform: [{ scale: fireScale.value }],
  }));

  useEffect(() => {
    ensureToday();
  }, [ensureToday]);

  const liters = day ? (day.waterMl / 1000).toFixed(2) : '0.00';

  function pickPhrase() {
    const i = Math.floor(Math.random() * phrases.length);
    return phrases[i];
  }

  async function handleSubmit() {
    const didSomething =
      (day?.waterMl ?? 0) > 0 ||
      Boolean(day?.trained) ||
      Boolean(day?.ran) ||
      (day?.workoutNote?.trim().length ?? 0) > 0 ||
      (day?.note?.trim().length ?? 0) > 0;

    if (!didSomething) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    // streak sobe no submit (store)
    submitDay();

    // abre modal com frase do coach
    setModalPhrase(pickPhrase());
    setStreakModalOpen(true);

    // inicia pulse infinito
    fireScale.value = withRepeat(
      withSequence(
        withTiming(1.12, { duration: 250 }),
        withTiming(1.0, { duration: 250 })
      ),
      -1,
      false
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={{ marginTop: 18, alignItems: 'center' }}>
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              overflow: 'hidden',
              backgroundColor: '#ffffff',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Image
              source={require('../../assets/images/logo.png')}
              style={{ width: '85%', height: '85%', resizeMode: 'contain' }}
            />
          </View>

          <Text style={{ color: colors.text, fontSize: 28, fontWeight: '900', marginTop: 10 }}>
            🔥 {streak} dias
          </Text>

          <Text style={{ color: colors.muted, marginTop: 6, textAlign: 'center' }}>
            Não é sobre ser perfeito. É sobre não quebrar a sequência.
          </Text>
        </View>

        {/* AÇÕES */}
        <View style={{ marginTop: 20, gap: 12 }}>
          {/* ÁGUA */}
          <View
            style={{
              backgroundColor: colors.card,
              borderRadius: 18,
              padding: 16,
              borderWidth: 1,
              borderColor: colors.subtle,
            }}
          >
            <Text style={{ color: colors.text, fontSize: 18, fontWeight: '800' }}>
              💧 Água
            </Text>

            <Text style={{ color: colors.muted, marginTop: 6 }}>
              {liters} L hoje
            </Text>

            <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>

              <Pressable
                onPress={async () => {
                  await Haptics.selectionAsync();
                  resetWater();
                }}
                style={{
                  backgroundColor: colors.greenSoft,
                  paddingVertical: 10,
                  paddingHorizontal: 14,
                  borderRadius: 14,
                }}
              >
                <Text style={{ color: colors.green, fontWeight: '800' }}>Zerar</Text>
              </Pressable>

              <Pressable
                onPress={async () => {
                  await Haptics.selectionAsync();
                  addWater(500);
                }}
                style={{
                  backgroundColor: colors.greenSoft,
                  paddingVertical: 10,
                  paddingHorizontal: 14,
                  borderRadius: 14,
                }}
              >
                <Text style={{ color: colors.green, fontWeight: '800' }}>+500ml</Text>
              </Pressable>
              <Pressable
                onPress={async () => {
                  await Haptics.selectionAsync();
                  addWater(1000);
                }}
                style={{
                  backgroundColor: colors.greenSoft,
                  paddingVertical: 10,
                  paddingHorizontal: 14,
                  borderRadius: 14,
                }}
              >
                <Text style={{ color: colors.green, fontWeight: '800' }}>+1L</Text>
              </Pressable>
            </View>
          </View>

          {/* TREINO */}
          <Pressable
            onPress={async () => {
              await Haptics.selectionAsync();
              toggleTrained();
            }}
            style={{
              backgroundColor: colors.card,
              borderRadius: 18,
              padding: 16,
              borderWidth: 1,
              borderColor: day?.trained ? colors.green : colors.subtle,
            }}
          >
            <Text style={{ color: colors.text, fontSize: 18, fontWeight: '800' }}>
              💪 Treinei
            </Text>

            <Text style={{ color: day?.trained ? colors.green : colors.muted, marginTop: 6 }}>
              {day?.trained ? 'Treino marcado' : 'Tocar para marcar'}
            </Text>
          </Pressable>

          {/* CORRIDA */}
          <Pressable
            onPress={async () => {
              await Haptics.selectionAsync();
              toggleRan();
            }}
            style={{
              backgroundColor: colors.card,
              borderRadius: 18,
              padding: 16,
              borderWidth: 1,
              borderColor: day?.ran ? colors.green : colors.subtle,
            }}
          >
            <Text style={{ color: colors.text, fontSize: 18, fontWeight: '800' }}>
              🏃 Corri
            </Text>

            <Text style={{ color: day?.ran ? colors.green : colors.muted, marginTop: 6 }}>
              {day?.ran ? 'Corrida marcada' : 'Tocar para marcar'}
            </Text>
          </Pressable>
        </View>

        {/* O QUE TREINOU */}
        <View
          style={{
            marginTop: 16,
            backgroundColor: colors.card,
            borderRadius: 18,
            padding: 14,
            borderWidth: 1,
            borderColor: colors.subtle,
          }}
        >
          <Text style={{ color: colors.text, fontWeight: '800' }}>
            🏋️ O que você treinou?
          </Text>

          <TextInput
            value={day?.workoutNote ?? ''}
            onChangeText={setWorkoutNote}
            placeholder="Ex: Peito + tríceps / 5km corrida"
            placeholderTextColor="rgba(255,255,255,0.35)"
            style={{ color: colors.text, marginTop: 10, minHeight: 50 }}
            multiline
          />
        </View>

        {/* DIÁRIO */}
        <View
          style={{
            marginTop: 14,
            backgroundColor: colors.card,
            borderRadius: 18,
            padding: 14,
            borderWidth: 1,
            borderColor: colors.subtle,
          }}
        >
          <Text style={{ color: colors.text, fontWeight: '800' }}>
            📝 Diário
          </Text>

          <TextInput
            value={day?.note ?? ''}
            onChangeText={setNote}
            placeholder="Como foi seu dia?"
            placeholderTextColor="rgba(255,255,255,0.35)"
            style={{ color: colors.text, marginTop: 10, minHeight: 60 }}
            multiline
          />
        </View>

        {/* SUBMIT */}
        <View style={{ marginTop: 18 }}>
          <Pressable
            onPress={handleSubmit}
            style={{
              backgroundColor: colors.green,
              paddingVertical: 16,
              borderRadius: 20,
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#000', fontWeight: '900', fontSize: 16 }}>
              Finalizar dia
            </Text>
          </Pressable>

          <Text style={{ color: colors.muted, fontSize: 12, textAlign: 'center', marginTop: 8 }}>
            O streak sobe quando você finaliza o dia.
          </Text>
        </View>

        {/* MODAL STREAK */}
        {streakModalOpen && (
          <Animated.View
            entering={FadeIn.duration(180)}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.65)',
              justifyContent: 'center',
              alignItems: 'center',
              padding: 20,
            }}
          >
            <Animated.View
              entering={ZoomIn.duration(220)}
              style={{
                width: '100%',
                maxWidth: 420,
                backgroundColor: colors.card,
                borderRadius: 22,
                padding: 18,
                borderWidth: 1,
                borderColor: colors.subtle,
                alignItems: 'center',
              }}
            >
              <Animated.Text
                entering={FadeInDown.duration(220)}
                style={[{ fontSize: 54, marginBottom: 6 }, fireStyle]}
              >
                🔥
              </Animated.Text>

              <Text style={{ color: colors.text, fontSize: 20, fontWeight: '900' }}>
                Sequência mantida
              </Text>

              {/* BALÃO COM AVATAR DO COACH */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  marginTop: 14,
                  gap: 12,
                  width: '100%',
                }}
              >
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    overflow: 'hidden',
                    backgroundColor: '#fff',
                  }}
                >
                  <Image
                          source={
                            coachId === 'custom' && customCoach.imageUri
                              ? { uri: customCoach.imageUri }
                              : coachImages[coachId as keyof typeof coachImages]
                          }
                          style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
                        />
                </View>

                <View
                  style={{
                    flex: 1,
                    backgroundColor: colors.card,
                    borderRadius: 16,
                    padding: 12,
                    borderWidth: 1,
                    borderColor: colors.subtle,
                  }}
                >
                  <Text style={{ color: colors.text, fontSize: 14, lineHeight: 22 }}>
                    {modalPhrase}
                  </Text>
                </View>
              </View>

              <Pressable
                onPress={async () => {
                  await Haptics.selectionAsync();
                  fireScale.value = withTiming(1, { duration: 120 });
                  setStreakModalOpen(false);
                  router.push('/(tabs)/history');
                }}
                style={{
                  marginTop: 16,
                  backgroundColor: colors.green,
                  paddingVertical: 14,
                  borderRadius: 18,
                  alignItems: 'center',
                  width: '100%',
                }}
              >
                <Text style={{ color: '#000', fontWeight: '900', fontSize: 16 }}>
                  Continuar
                </Text>
              </Pressable>
            </Animated.View>
          </Animated.View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
