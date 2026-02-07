import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
    <View style={styles.azul}>
    </View>
    <View style={styles.branco}>
    </View>
    <View style={styles.vermelho}>
    </View>
    </View>
    
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
  },
  azul: {
  flex: 1,
  backgroundColor: '#0004ff',
  alignItems: 'center',
  justifyContent: 'flex-start',
  borderWidth: 2,
  borderColor: 'black',
 },

 branco: {
  flex: 1,
  backgroundColor: '#ffffff',
  alignItems: 'center',
  justifyContent: 'center',
  borderWidth: 2,
  borderColor: 'black',
 },

 vermelho: {
  flex: 1,
  backgroundColor: '#ff0000',
  alignItems: 'center',
  justifyContent: 'flex-end',
  borderWidth: 2,
  borderColor: 'black',
 },

});
