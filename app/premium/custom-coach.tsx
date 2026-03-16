import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { colors } from '../../src/theme/colors';

export default function CustomCoachScreen() {
  const customCoach = useAppStore((s) => s.customCoach);
  const setCustomCoachUnlocked = useAppStore((s) => s.setCustomCoachUnlocked);
  const setCustomCoachName = useAppStore((s) => s.setCustomCoachName);
  const setCustomCoachImageUri = useAppStore((s) => s.setCustomCoachImageUri);
  const setCustomCoachPhrase = useAppStore((s) => s.setCustomCoachPhrase);
  const setCoach = useAppStore((s) => s.setCoach);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled) {
      setCustomCoachImageUri(result.assets[0].uri);
    }
  }

  async function handleUnlockMock() {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCustomCoachUnlocked(true);
  }

  async function handleSaveAndUse() {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCoach('custom');
    router.replace('/(tabs)/today');
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={{ color: colors.text, fontSize: 26, fontWeight: '900', marginTop: 18 }}>
        Coach Personalizado
      </Text>

      <Text style={{ color: colors.muted, marginTop: 8, lineHeight: 22 }}>
        Use sua própria foto e escreva até 5 frases personalizadas.
      </Text>

      {!customCoach.unlocked && (
        <View
          style={{
            marginTop: 16,
            backgroundColor: colors.card,
            borderRadius: 18,
            padding: 16,
            borderWidth: 1,
            borderColor: colors.subtle,
          }}
        >
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 18 }}>
            Desbloqueie por R$ 9,90
          </Text>

          <Text style={{ color: colors.muted, marginTop: 8, lineHeight: 22 }}>
            Crie um coach único com sua foto, nome e frases personalizadas.
          </Text>

          <Pressable
            onPress={handleUnlockMock}
            style={{
              marginTop: 14,
              backgroundColor: colors.green,
              paddingVertical: 14,
              borderRadius: 16,
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#000', fontWeight: '900', fontSize: 16 }}>
              Desbloquear
            </Text>
          </Pressable>
        </View>
      )}

      {customCoach.unlocked && (
        <>
          <Pressable
            onPress={pickImage}
            style={{
              marginTop: 18,
              backgroundColor: colors.card,
              borderRadius: 18,
              padding: 16,
              borderWidth: 1,
              borderColor: colors.subtle,
              alignItems: 'center',
            }}
          >
            {customCoach.imageUri ? (
              <Image
                source={{ uri: customCoach.imageUri }}
                style={{
                  width: 92,
                  height: 92,
                  borderRadius: 46,
                  marginBottom: 12,
                }}
              />
            ) : (
              <View
                style={{
                  width: 92,
                  height: 92,
                  borderRadius: 46,
                  backgroundColor: '#fff',
                  marginBottom: 12,
                }}
              />
            )}

            <Text style={{ color: colors.text, fontWeight: '800' }}>
              Escolher foto
            </Text>
          </Pressable>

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
              Nome do coach
            </Text>

            <TextInput
              value={customCoach.name}
              onChangeText={setCustomCoachName}
              placeholder="Ex: Amor, Minha musa, Mestre..."
              placeholderTextColor="rgba(255,255,255,0.35)"
              style={{ color: colors.text, marginTop: 10 }}
            />
          </View>

          {customCoach.phrases.map((phrase, index) => (
            <View
              key={index}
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
                Frase {index + 1}
              </Text>

              <TextInput
                value={phrase}
                onChangeText={(text) => setCustomCoachPhrase(index, text)}
                placeholder={`Digite a frase ${index + 1}`}
                placeholderTextColor="rgba(255,255,255,0.35)"
                style={{ color: colors.text, marginTop: 10 }}
              />
            </View>
          ))}

          <Pressable
            onPress={handleSaveAndUse}
            style={{
              marginTop: 20,
              backgroundColor: colors.green,
              paddingVertical: 16,
              borderRadius: 18,
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#000', fontWeight: '900', fontSize: 16 }}>
              Salvar e usar coach
            </Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}