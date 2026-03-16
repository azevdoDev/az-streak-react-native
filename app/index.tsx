import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useAppStore } from '../src/store/useAppStore';
import { colors } from '../src/theme/colors';

export default function Index() {
  const hydrated = useAppStore((s) => s.hydrated);

  if (!hydrated) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  // MVP: sempre começa onboarding na primeira vez? (vamos simplificar: depois a gente cria flag)
  // Por agora, manda direto pro onboarding:
  return <Redirect href="/onboarding/intro" />;
}
