import { Text, View } from 'react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { colors } from '../../src/theme/colors';

export default function History() {
  const logs = useAppStore((s) => s.logs);
  const days = Object.values(logs).sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: 20 }}>
      <Text style={{ color: colors.text, fontSize: 24, fontWeight: '900', marginTop: 18 }}>Histórico</Text>
      <Text style={{ color: colors.muted, marginTop: 6 }}>Depois a gente coloca calendário bonito.</Text>

      <View style={{ marginTop: 16, gap: 10 }}>
        {days.slice(0, 14).map((d) => (
          <View key={d.date} style={{ backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.subtle }}>
            <Text style={{ color: colors.text, fontWeight: '800' }}>
              {d.date} {d.submitted ? '✅' : ''}
            </Text>
            <Text style={{ color: colors.muted, marginTop: 6 }}>
              Água: {d.waterMl} • Treino: {d.trained ? 'sim' : 'não'} • Corrida: {d.ran ? 'sim' : 'não'}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
