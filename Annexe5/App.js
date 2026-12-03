import { FlatList, StyleSheet, Text, View, Pressable, Alert, TextInput} from 'react-native';
import { liste } from './assets/libs/donnees.js';
import { useState } from 'react';

export default function App() {
  const [texteRecherche, setTexteRecherche] = useState(''); 
  const [donnees, setDonnees] = useState(liste); 

  function recherche({text}){
    setTexteRecherche(text); 
    text = text.toLowerCase(); 
    if(text === ''){
      setDonnees(liste); 
    }else{
      let filtrees = liste.filter(item => item.nom.toLowerCase().startsWith(text)); 
      setDonnees(filtrees); 
    }
  }
  return (
    <View>
      <TextInput style={styles.barre} placeholder='Recherche' value={texteRecherche} onChangeText={(text) => recherche({text})}>
      </TextInput>
      <FlatList ItemSeparatorComponent={<View style={styles.separateur}></View>} data={donnees}  renderItem={ ({item}) => 
          <Pressable onPress={ () => gestion({item})}>
            <View style={item.id === 1 ? styles.special : styles.item}>
              <Text style={styles.texteNom}>{item.nom}</Text>
              <Text style={styles.italique}>{item.parti}</Text>
            </View>
          </Pressable>
      }/>
    </View>
  );
}

function gestion({item}){
  Alert.alert("Partie politique", item.parti); 
}

const styles = StyleSheet.create({
 
  italique: {
    fontSize: 19,
    fontStyle: 'italic', 
  },

  texteNom: {
    fontSize:20, 
    fontWeight:'bold',
  },

  conteneur : {
    flex: 1, 
    justifyContent: 'center', 
  }, 

  item: {
    marginBottom: 19, 
    marginTop:19, 
  },

  special:{
    marginTop:25,
    marginBottom: 19,
  }, 

  separateur: {
    borderBottomWidth:2,
  }, 

  barre: {
    marginTop:55, 
  }

});
