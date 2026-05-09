import { Text, View, StyleSheet } from 'react-native';

export const MyButton = () => (
  <View style={styles.button}>
    <Text style={styles.text}>Shared Button</Text>
  </View>
);

const styles = StyleSheet.create({
  button: {
    padding: 10,
    backgroundColor: '#0070f3',
    borderRadius: 5,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
