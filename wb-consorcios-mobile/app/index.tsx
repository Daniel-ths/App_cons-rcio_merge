
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
  AppState,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const COLORS = {
  background: '#FFFFFF',
  primary: '#5426B8',
  primaryLight: '#F0EAFE',
  text: '#24212B',
  secondary: '#77737F',
  border: '#E9E7ED',
  bottom: '#FAFAFC',
};

export default function Dashboard() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('Resumo');
  const [showValues, setShowValues] = useState(true);

  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;

  // Animação de entrada e retorno ao aplicativo
  useEffect(() => {
    const animateScreen = () => {
      opacity.setValue(0);
      translateY.setValue(18);

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 650,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          speed: 1.5,
          bounciness: 3,
          useNativeDriver: true,
        }),
      ]).start();
    };

    animateScreen();

    const subscription = AppState.addEventListener(
      'change',
      (state) => {
        if (state === 'active') {
          animateScreen();
        }
      }
    );

    return () => subscription.remove();
  }, []);

  const navigate = (path: string) => {
    router.push(path as any);
  };

  const tabContent = {
    Resumo: {
      icon: 'document-text-outline' as const,
      title: 'Tudo começa por aqui',
      description:
        'Acompanhe seus clientes, propostas e resultados em um só lugar.',
      primary: 'Cadastrar cliente',
      secondary: 'Criar proposta',
    },
    Propostas: {
      icon: 'file-tray-outline' as const,
      title: 'Nenhuma proposta encontrada',
      description:
        'Suas propostas aparecerão aqui para facilitar o acompanhamento das negociações.',
      primary: 'Nova proposta',
      secondary: 'Cadastrar cliente',
    },
    Análises: {
      icon: 'analytics-outline' as const,
      title: 'Seus resultados aparecerão aqui',
      description:
        'Acompanhe o desempenho das vendas, comissões e evolução da sua equipe.',
      primary: 'Ver propostas',
      secondary: 'Ver comissões',
    },
  };

  const content = tabContent[activeTab as keyof typeof tabContent];

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <Animated.View
        style={[
          styles.animatedContainer,
          {
            opacity,
            transform: [{ translateY }],
          },
        ]}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* CABEÇALHO */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Olá,</Text>
              <Text style={styles.userName}>Warllon</Text>
            </View>

            <View style={styles.headerActions}>
              <TouchableOpacity
                onPress={() => setShowValues(!showValues)}
                style={styles.headerButton}
              >
                <Ionicons
                  name={showValues ? 'eye-outline' : 'eye-off-outline'}
                  size={23}
                  color={COLORS.text}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  Alert.alert('Aparência', 'Modo escuro em breve.')
                }
                style={styles.headerButton}
              >
                <Ionicons
                  name="moon-outline"
                  size={23}
                  color={COLORS.text}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  Alert.alert('Ajuda', 'Central de ajuda em breve.')
                }
                style={styles.headerButton}
              >
                <Ionicons
                  name="help-circle-outline"
                  size={24}
                  color={COLORS.text}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => navigate('/clientes/novo')}
                style={styles.headerButton}
              >
                <Ionicons
                  name="add-circle-outline"
                  size={26}
                  color={COLORS.text}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* ABAS SUPERIORES */}
          <View style={styles.tabs}>
            {['Resumo', 'Propostas', 'Análises'].map((tab) => (
              <TouchableOpacity
                key={tab}
                style={styles.tab}
                onPress={() => setActiveTab(tab)}
              >
                <Text
                  style={[
                    styles.tabText,
                    activeTab === tab && styles.activeTabText,
                  ]}
                >
                  {tab}
                </Text>

                <View
                  style={[
                    styles.tabIndicator,
                    activeTab === tab && styles.activeIndicator,
                  ]}
                />
              </TouchableOpacity>
            ))}
          </View>

          {/* CONTEÚDO PRINCIPAL */}
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name={content.icon}
                size={37}
                color={COLORS.primary}
              />
            </View>

            <Text style={styles.emptyTitle}>
              {content.title}
            </Text>

            <Text style={styles.emptyDescription}>
              {content.description}
            </Text>

            <TouchableOpacity
              style={styles.outlineButton}
              onPress={() => navigate('/clientes/novo')}
            >
              <Text style={styles.outlineButtonText}>
                {content.primary}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigate('/propostas')}
            >
              <Text style={styles.primaryButtonText}>
                {content.secondary}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.textButton}
              onPress={() => navigate('/indicacoes')}
            >
              <Text style={styles.textButtonText}>
                Acompanhar indicações
              </Text>
              <Ionicons
                name="chevron-forward"
                size={17}
                color={COLORS.text}
              />
            </TouchableOpacity>
          </View>

          {/* CARD INFORMATIVO */}
          <TouchableOpacity
            style={styles.promoCard}
            activeOpacity={0.9}
            onPress={() => navigate('/comissoes')}
          >
            <View style={styles.promoIllustration}>
              <Ionicons
                name="trending-up-outline"
                size={67}
                color="#FFFFFF"
              />
            </View>

            <View style={styles.promoContent}>
              <Text style={styles.promoTitle}>
                Acompanhe seus resultados
              </Text>
              <Text style={styles.promoDescription}>
                Visualize suas vendas e acompanhe suas comissões de perto.
              </Text>
            </View>
          </TouchableOpacity>

          <View style={styles.footerSpace} />
        </ScrollView>
      </Animated.View>

      {/* NAVEGAÇÃO INFERIOR */}
      <View style={styles.bottomBar}>
        {[
          { title: 'Início', icon: 'home-outline', path: '/(tabs)' },
          { title: 'Clientes', icon: 'people-outline', path: '/clientes' },
          { title: 'Propostas', icon: 'document-text-outline', path: '/propostas' },
          { title: 'Comissões', icon: 'wallet-outline', path: '/comissoes' },
          { title: 'Conta', icon: 'person-outline', path: '/perfil' },
        ].map((item, index) => (
          <TouchableOpacity
            key={item.title}
            style={styles.bottomItem}
            onPress={() => {
              if (index === 0) return;
              navigate(item.path);
            }}
          >
            <Ionicons
              name={item.icon as any}
              size={23}
              color={index === 0 ? COLORS.primary : '#99959F'}
            />
            <Text
              style={[
                styles.bottomText,
                index === 0 && styles.bottomActiveText,
              ]}
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  animatedContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 15,
  },
  header: {
    paddingTop: 58,
    paddingHorizontal: 25,
    paddingBottom: 29,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greeting: {
    fontSize: 17,
    color: COLORS.text,
  },
  userName: {
    fontSize: 20,
    color: COLORS.text,
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  headerButton: {
    padding: 2,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 17,
  },
  tabText: {
    fontSize: 16,
    color: COLORS.secondary,
  },
  activeTabText: {
    color: COLORS.text,
    fontWeight: '600',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: -1,
    width: '100%',
    height: 2,
  },
  activeIndicator: {
    backgroundColor: COLORS.primary,
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 52,
    paddingBottom: 35,
  },
  emptyIcon: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  emptyTitle: {
    fontSize: 21,
    lineHeight: 28,
    color: COLORS.text,
    textAlign: 'center',
    fontWeight: '500',
    marginBottom: 16,
  },
  emptyDescription: {
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.secondary,
    textAlign: 'center',
    marginBottom: 26,
  },
  outlineButton: {
    borderWidth: 1.3,
    borderColor: COLORS.primary,
    borderRadius: 30,
    paddingVertical: 13,
    paddingHorizontal: 30,
    minWidth: 220,
    alignItems: 'center',
    marginBottom: 12,
  },
  outlineButtonText: {
    color: COLORS.text,
    fontSize: 15,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 30,
    minWidth: 220,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '500',
  },
  textButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    gap: 7,
  },
  textButtonText: {
    color: COLORS.text,
    fontSize: 14,
  },
  promoCard: {
    marginHorizontal: 24,
    marginTop: 10,
    minHeight: 155,
    flexDirection: 'row',
    backgroundColor: '#D8CCFA',
    borderRadius: 12,
    overflow: 'hidden',
  },
  promoIllustration: {
    width: '37%',
    backgroundColor: '#7445D5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  promoContent: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  promoTitle: {
    color: '#33205F',
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 8,
  },
  promoDescription: {
    color: '#493A70',
    fontSize: 13,
    lineHeight: 19,
  },
  footerSpace: {
    height: 20,
  },
  bottomBar: {
    height: 76,
    flexDirection: 'row',
    backgroundColor: COLORS.bottom,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 5,
  },
  bottomItem: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
  },
  bottomText: {
    fontSize: 10,
    color: '#99959F',
  },
  bottomActiveText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});
