import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image } from 'react-native';


export default function App() {
  return (
    <View style={styles.container}>
      {/*
      // Para visualizar a Parte 1 (Login), descomente o bloco da Parte 1 e comente os blocos da Parte 2 e Parte 3.
        // Para visualizar a Parte 2 (Cadastro), descomente o bloco da Parte 2 e comente os blocos da Parte 1 e Parte 3.
        // Para visualizar a Parte 3 (Esqueceu a senha), descomente o bloco da Parte 3 e comente os blocos da Parte 1 e Parte 2.
      */}
     
      {/* Parte 1 - Tela de Login */}
      {/*
      <Image
        style={styles.userImage}
        source={require('./assets/download.png')}
      />
     
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
     
      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        secureTextEntry={true}
        autoCapitalize="none"
      />
     
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Logar</Text>
      </TouchableOpacity>
     
      <Text style={styles.forgotPassword}>Esqueceu a senha?</Text>
      */}
     
      {/* Parte 2 - Tela de Cadastro */}
      {/*
      <Text style={styles.title}>Cadastro</Text>
     
      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        autoCapitalize="words"
      />
     
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
     
      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        secureTextEntry={true}
        autoCapitalize="none"
      />
     
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>
      */}
     
      {/* Parte 3 - Tela de Esqueceu a senha */}
      <Text style={styles.title}>Esqueceu a senha</Text>
     
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
     
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>.Enviar</Text>
      </TouchableOpacity>
     
      <StatusBar style="auto" />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  userImage: {
    width: 100,
    height: 100,
    borderRadius: 50, // Para tornar circular
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    position: 'absolute',
    top: 50, // Fixo na parte superior
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#16b130ff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25, // Arredondado
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  forgotPassword: {
    marginTop: 15,
    fontSize: 14,
    color: '#16b130ff',
    textDecorationLine: 'underline',
  },
});




