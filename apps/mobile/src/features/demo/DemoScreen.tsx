import { appName } from '@personal-finance/contracts';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { demoExpense } from './demoExpense';

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function DemoScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {appName}
        </Text>
        <Text style={styles.description}>Dados de demonstração</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Despesa</Text>
          <Text style={styles.expense}>{demoExpense.description}</Text>
          <Text style={styles.amount}>
            {currency.format(demoExpense.amountInCents / 100)}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#F3F6F2',
    flex: 1,
  },
  content: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 560,
    padding: 24,
    paddingTop: 40,
  },
  title: {
    color: '#142D23',
    fontSize: 32,
    fontWeight: '700',
  },
  description: {
    color: '#415A50',
    fontSize: 16,
    marginTop: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#DAE5DF',
    borderRadius: 18,
    borderWidth: 1,
    marginTop: 28,
    padding: 20,
  },
  label: {
    color: '#415A50',
    fontSize: 14,
  },
  expense: {
    color: '#142D23',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 6,
  },
  amount: {
    color: '#16543D',
    fontSize: 26,
    fontVariant: ['tabular-nums'],
    fontWeight: '700',
    marginTop: 12,
  },
});
