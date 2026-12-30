
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';

const PURPLE = '#5426B8';
const LIGHT_PURPLE = '#F0EAFE';
const TEXT = '#24212B';
const MUTED = '#85818E';
const BORDER = '#EEEAF4';
const BACKGROUND = '#FAF9FC';

type MenuItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  onPress?: () => void;
};

function MenuItem({ icon, title, subtitle, onPress }: MenuItemProps) {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      activeOpacity={0.75}
      onPress={onPress}
    >
      <View style={styles.menuIcon}>
        <Ionicons name={icon} size={21} color={PURPLE} />
      </View>

      <View style={styles.menuText}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>

      <Ionicons name="chevron-forward" size={19} color="#AAA5B2" />
    </TouchableOpacity>
  );
}

export default function PerfilScreen() {
  const router = useRouter();
  const pathname = usePathname();

  const navigationItems = [
    {
      label: 'Início',
      icon: 'home-outline' as const,
      route: '/(tabs)',
    },
    {
      label: 'Clientes',
      icon: 'people-outline' as const,
      route: '/clientes',
    },
    {
      label: 'Propostas',
      icon: 'document-text-outline' as const,
      route: '/propostas',
    },
    {
      label: 'Comissões',
      icon: 'wallet-outline' as const,
      route: '/comissoes',
    },
    {
      label: 'Conta',
      icon: 'person-outline' as const,
      route: '/perfil',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.brand}>WB CONSÓRCIOS</Text>
              <Text style={styles.headerTitle}>Minha conta</Text>
            </View>

            <View style={styles.headerIcon}>
              <Ionicons
                name="person-outline"
                size={22}
                color={PURPLE}
              />
            </View>
          </View>

          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={35}
                color={PURPLE}
              />
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Seu perfil</Text>
              <Text style={styles.profileDescription}>
                Informações da sua conta
              </Text>
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>Conta</Text>
              </View>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#AAA5B2"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Dados pessoais</Text>

            <View style={styles.menuCard}>
              <MenuItem
                icon="person-outline"
                title="Informações pessoais"
                subtitle="Nome, telefone e dados cadastrais"
              />

              <View style={styles.separator} />

              <MenuItem
                icon="mail-outline"
                title="E-mail"
                subtitle="Gerencie seu endereço de e-mail"
              />

              <View style={styles.separator} />

              <MenuItem
                icon="lock-closed-outline"
                title="Segurança"
                subtitle="Senha e acesso à conta"
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Preferências</Text>

            <View style={styles.menuCard}>
              <MenuItem
                icon="notifications-outline"
                title="Notificações"
                subtitle="Preferências de recebimento"
              />

              <View style={styles.separator} />

              <MenuItem
                icon="help-circle-outline"
                title="Ajuda e suporte"
                subtitle="Entre em contato com o suporte"
              />
            </View>
          </View>

          <View style={styles.versionContainer}>
            <Text style={styles.versionText}>WB Consórcios</Text>
            <Text style={styles.versionNumber}>Aplicativo</Text>
          </View>
        </ScrollView>

        <View style={styles.bottomNav}>
          {navigationItems.map((item) => {
            const active =
              pathname === item.route ||
              (item.route === '/(tabs)' && pathname === '/');

            return (
              <TouchableOpacity
                key={item.label}
                style={styles.navItem}
                activeOpacity={0.7}
                onPress={() => router.push(item.route as any)}
              >
                <Ionicons
                  name={item.icon}
                  size={21}
                  color={active ? PURPLE : '#A5A1AD'}
                />

                <Text
                  style={[
                    styles.navLabel,
                    active && styles.navLabelActive,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  brand: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: PURPLE,
    marginBottom: 5,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: TEXT,
  },
  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: LIGHT_PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    marginBottom: 27,
  },
  avatar: {
    width: 61,
    height: 61,
    borderRadius: 19,
    backgroundColor: LIGHT_PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 17,
    fontWeight: '800',
    color: TEXT,
    marginBottom: 3,
  },
  profileDescription: {
    fontSize: 12,
    color: MUTED,
    marginBottom: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#F4F1F8',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#8B7BA8',
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: PURPLE,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: TEXT,
    marginBottom: 12,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 14,
  },
  menuItem: {
    minHeight: 75,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: LIGHT_PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 11,
    color: MUTED,
  },
  separator: {
    height: 1,
    backgroundColor: BORDER,
    marginLeft: 54,
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 15,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#77717F',
  },
  versionNumber: {
    fontSize: 10,
    color: '#AAA5B2',
    marginTop: 4,
  },
  bottomNav: {
    height: 67,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: BORDER,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 5,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  navLabel: {
    fontSize: 9,
    fontWeight: '600',
    color: '#A5A1AD',
  },
  navLabelActive: {
    color: PURPLE,
    fontWeight: '800',
  },
});
