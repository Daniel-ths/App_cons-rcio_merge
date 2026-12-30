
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

export default function RecuperarSenha() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  function handleRecover() {
    if (!email.trim()) {
      Alert.alert('Atenção', 'Informe seu e-mail.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailValid) {
      Alert.alert('E-mail inválido', 'Informe um endereço de e-mail válido.');
      return;
    }

    setLoading(true);

    // Integração com Supabase será realizada na próxima etapa.
    setLoading(false);

    Alert.alert(
      'Solicitação recebida',
      'A recuperação de senha estará disponível após a integração com o serviço de autenticação.'
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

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

          <Text style={styles.title}>
            Recuperar senha
          </Text>

          <Text style={styles.description}>
            Informe o e-mail associado à sua conta para iniciar o processo de recuperação de acesso.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>E-mail cadastrado</Text>

          <TextInput
            style={styles.input}
            placeholder="seuemail@exemplo.com"
            placeholderTextColor="#999999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TouchableOpacity
            style={[
              styles.button,
              loading && styles.buttonDisabled,
            ]}
            onPress={handleRecover}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Aguarde...' : 'Solicitar recuperação'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Lembrou sua senha?
          </Text>

          <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
            <Text style={styles.loginLink}> Voltar ao login</Text>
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
  input: {
    height: 54,
    borderWidth: 1,
    borderColor: '#DCE3E8',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#172B3A',
    marginBottom: 22,
  },
  button: {
    height: 54,
    backgroundColor: '#174A68',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 35,
  },
  footerText: {
    fontSize: 14,
    color: '#71808C',
  },
  loginLink: {
    fontSize: 14,
    color: '#174A68',
    fontWeight: '700',
  },
});
