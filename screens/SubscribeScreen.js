import * as React from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  Alert,
  StyleSheet,
} from 'react-native';

const SubscribeScreen = () => {
  const [email, setEmail] = React.useState('');

  // The button is only enabled once some text has been entered
  const isEnabled = email.trim().length > 0;

  const handleSubscribe = () => {
    Alert.alert('Thanks for subscribing, stay tuned!');
    setEmail('');
  };

  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        source={require('../assets/little-lemon-logo.png')}
        resizeMode="contain"
        accessible={true}
        accessibilityLabel="Little Lemon logo"
      />
      <Text style={styles.title}>
        Subscribe to our newsletter for our latest delicious recipes!
      </Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Type your email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <Pressable
        style={[styles.button, !isEnabled && styles.buttonDisabled]}
        onPress={handleSubscribe}
        disabled={!isEnabled}
      >
        <Text style={styles.buttonText}>Subscribe</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  logo: {
    height: 90,
    width: 280,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    textAlign: 'center',
    color: '#333333',
    marginBottom: 20,
  },
  input: {
    height: 44,
    width: '100%',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#495E57',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  buttonDisabled: {
    backgroundColor: '#B5BDBA',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default SubscribeScreen;
