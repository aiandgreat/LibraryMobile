import { View, Text, Button, ScrollView, Image } from 'react-native';

export default function Confirmation({ navigation, route }) {
  const { bookName = 'Guest', bookAuthor = 'Guest' } = route.params || {};

  return (
    <ScrollView contentContainerStyle={{flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20}}>
      <View style={{justifyContent: 'center', alignItems: 'center', width: '100%'}}>
        <Image source={require('../assets/logo.png')} style={{width: 200, height: 200, marginBottom: 20, resizeMode: 'contain'}} />
        <Text style={{fontSize: 30, marginVertical: 20, fontWeight: 'bold'}}>
          {bookName} by {bookAuthor} is successfully registered!
        </Text>
        <Text style={{fontSize: 20, marginVertical: 20, fontWeight: 'bold'}}>Welcome to UA Library!</Text>
        <Button
          title="Register Another Book"
          onPress={() => navigation.navigate('RegisterBook')}
        />
      </View>
    </ScrollView>
  );
}
