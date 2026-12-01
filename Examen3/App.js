import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

export default function App() {
  const imageJoueur = require('./assets/images/demidov.png');
  const [clic, setClic] = useState(false);

  const gestion = () =>{
    setClic(!clic)
  }
  return (
    <View style={styles.container}>
      {
        clic ? (
          <Text>Cliquez sur la photo pour ne pas voir mon nom</Text>
        ): 
          <Text>Cliquez sur la photo pour voir mon nom</Text>
      }
      
      <TouchableOpacity onPress={gestion}>
        <Image source={imageJoueur} style={styles.image}></Image>
      </TouchableOpacity>
      {
        clic ? (
          <>
            <Text style={styles.text}>Ivan Demidov, #93</Text>
          </>
        ): <>
              <Text>
                
              </Text>
          </>
        }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  image:{
    height: 400, 
    width: 300,
  }, 

  text:{
    color:"red", 
    marginTop:20,
    fontSize:20, 
  }

});
