import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DemoScreen } from './features/demo/DemoScreen';

export function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <DemoScreen />
    </SafeAreaProvider>
  );
}
