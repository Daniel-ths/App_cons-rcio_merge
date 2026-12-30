
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RedefinirSenha() {
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);

  function handleReset() {
    if (!senha || !confirmarSenha) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    if (senha.length < 8) {
      Alert.alert(
        'Senha inválida',
        'A senha deve possuir pelo menos 8 caracteres.'
      );
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Atenção', 'As senhas não coincidem.');
      return;
    }

    Alert.alert(
      'Senha cadastrada',
      'A redefinição será concluída após a integração com o sistema de autenticação.',
      [
        {
          text: 'Ir para login',
          onPress: () => router.replace('/(auth)/login'),
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.logo}>W-B</Text>

          <Text style={styles.title}>Nova senha</Text>

          <Text style={styles.description}>
            Crie uma nova senha para recuperar o acesso à sua conta.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Nova senha</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Digite sua nova senha"
              placeholderTextColor="#999999"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!mostrarSenha}
              autoCapitalize="none"
            />

            <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
              <Text style={styles.showText}>
                {mostrarSenha ? 'Ocultar' : 'Mostrar'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Confirmar nova senha</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Digite novamente sua senha"
              placeholderTextColor="#999999"
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
              secureTextEntry={!mostrarConfirmacao}
              autoCapitalize="none"
            />

            <TouchableOpacity
              onPress={() => setMostrarConfirmacao(!mostrarConfirmacao)}
            >
              <Text style={styles.showText}>
                {mostrarConfirmacao ? 'Ocultar' : 'Mostrar'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.passwordInfo}>
            A senha deve conter pelo menos 8 caracteres.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={handleReset}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Salvar nova senha</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingVertical: 20,
  },
  backButton: {
    marginBottom: 45,
  },
  backText: {
    color: '#174A68',
    fontSize: 15,
    fontWeight: '600',
  },
  header: {
    marginBottom: 38,
  },
  logo: {
    fontSize: 22,
    fontWeight: '800',
    color: '#174A68',
    marginBottom: 32,
  },
  title: {
    fontSize: 29,
    fontWeight: '700',
    color: '#172B3A',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
    color: '#71808C',
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#253746',
    marginBottom: 10,
  },
  passwordContainer: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DCE3E8',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 22,
  },
  passwordInput: {
    flex: 1,
    fontSize: 15,
    color: '#172B3A',
  },
  showText: {
    color: '#174A68',
    fontSize: 13,
    fontWeight: '600',
  },
  passwordInfo: {
    color: '#71808C',
    fontSize: 12,
    marginTop: -10,
    marginBottom: 22,
  },
  button: {
    height: 54,
    backgroundColor: '#174A68',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
