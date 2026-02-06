import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
    <View style={styles.azul}>
    </View>
    <View style={styles.branco}>
      <Text style={styles.text}>France</Text>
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
    flexDirection: 'row'
  },
  azul: {
  flex: 1,
  backgroundColor: '#0004ff',
  alignItems: 'center',
  justifyContent: 'flex-start',
 },

 branco: {
  flex: 1,
  backgroundColor: '#ffffff',
  alignItems: 'center',
  justifyContent: 'center',
 },

 vermelho: {
  flex: 1,
  backgroundColor: '#ff0000',
  alignItems: 'center',
  justifyContent: 'flex-end',
 },
 
 text: {  
  flex: 1,
  color: 'black',
  alignContent: 'center',
  justifyContent: 'center',
  fontSize: 100,
  fontWeight: 'bold'
 }

});
