import { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function RegisterBook({ navigation }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20}}>
      <Text style={{fontSize: 30, marginBottom: 20, fontWeight: 'bold'}}>Book Registration</Text>

      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="Book Title:"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="Author Name:"
        value={author}
        onChangeText={setAuthor}
      />

      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="ISBN:"
      />

      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="Date Published:"
      />


      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="Genre:"
      />

      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="Registration Date:"
      />

      <Button
        title="Register Book"
        onPress={() => navigation.navigate('Confirmation', { 
          bookName: title, 
          bookAuthor: author 
        })}
      />
    </View>
  );
}
