import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native';

import icon from './assets/album_fav.jpg';
import icon2 from './assets/backimg_feid.jpg';

export default function App() {
  return (
    <ImageBackground source={icon2} style={styles.backgroundcontainer} resizeMode="cover" >
      <View style={styles.titleContainer}>
        <Text style={styles.textTitle}>Mi Álbum Favorito</Text>
      </View>
      <View style={styles.imageContainer}>
        <Image source={icon} style={styles.image} />
      </View>
      <View style={styles.descriptionContainer}>
        <Text style={styles.textDescription}>Intershibuya la Mafia de Feid es mi álbum favorito debido a que las letras de las canciones me gustan mucho y me hacen recordar momentos del pasado que me hacen sonreír, así como tambien me encantan los beats de las canciones, además de ayudarme a pasar buenos ratos en tiempos de Pandemia. </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundcontainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  textTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    fontFamily: 'rhoza one',
    textAlign: 'center',
    padding: 10,
  },
  titleContainer: {
    width: '100%',
    marginTop: '15%',
  },
  imageContainer: {
    width: '100%',
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  descriptionContainer: {
    padding: 12,
    height: 'auto',
    width: '100%',
    textAlign: 'justify',
  },
  textDescription: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
    fontFamily: 'rhoza one',
    textAlign: 'justify',
    padding: 18,
  },
});
