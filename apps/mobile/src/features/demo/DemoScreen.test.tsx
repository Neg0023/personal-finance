import { render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DemoScreen } from './DemoScreen';

test('shows a clearly identified demonstration with a synthetic expense', async () => {
  const initialMetrics = {
    frame: { x: 0, y: 0, width: 360, height: 800 },
    insets: { top: 24, left: 0, right: 0, bottom: 24 },
  };

  await render(
    <SafeAreaProvider initialMetrics={initialMetrics}>
      <DemoScreen />
    </SafeAreaProvider>,
  );

  expect(screen.getByText('Personal Finance')).toBeOnTheScreen();
  expect(screen.getByText('Dados de demonstração')).toBeOnTheScreen();
  expect(screen.getByText('Mercado')).toBeOnTheScreen();
  expect(screen.getByText(/R\$\s*129,90/)).toBeOnTheScreen();
});
