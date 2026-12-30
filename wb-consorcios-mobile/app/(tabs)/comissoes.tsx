
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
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

type CommissionStatus = 'Paga' | 'Pendente' | 'Em análise';

type Commission = {
  id: string;
  client: string;
  description: string;
  value: number;
  date: string;
  status: CommissionStatus;
};

const commissions: Commission[] = [];

const filters = ['Todas', 'Paga', 'Pendente', 'Em análise'];

export default function ComissoesScreen() {
  const router = useRouter();
  const pathname = usePathname();

  const [selectedFilter, setSelectedFilter] = useState('Todas');
  const [search, setSearch] = useState('');

  const filteredCommissions = useMemo(() => {
    return commissions.filter((commission) => {
      const matchesFilter =
        selectedFilter === 'Todas' ||
        commission.status === selectedFilter;

      const term = search.toLowerCase();

      const matchesSearch =
        commission.client.toLowerCase().includes(term) ||
        commission.description.toLowerCase().includes(term);

      return matchesFilter && matchesSearch;
    });
  }, [selectedFilter, search]);

  const formatCurrency = (value: number) =>
    value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

  const navigationItems = [
    { label: 'Início', icon: 'home-outline' as const, route: '/(tabs)' },
    { label: 'Clientes', icon: 'people-outline' as const, route: '/clientes' },
    { label: 'Propostas', icon: 'document-text-outline' as const, route: '/propostas' },
    { label: 'Comissões', icon: 'wallet-outline' as const, route: '/comissoes' },
    { label: 'Conta', icon: 'person-outline' as const, route: '/perfil' },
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
              <Text style={styles.title}>Comissões</Text>
              <Text style={styles.subtitle}>
                Acompanhe seus ganhos e pagamentos.
              </Text>
            </View>

            <View style={styles.headerIcon}>
              <Ionicons name="wallet-outline" size={23} color={PURPLE} />
            </View>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total em comissões</Text>
            <Text style={styles.summaryValue}>{formatCurrency(0)}</Text>

            <View style={styles.summaryDivider} />

            <View style={styles.summaryFooter}>
              <View style={styles.summaryItem}>
                <Text style={styles.summarySmallLabel}>Pagas</Text>
                <Text style={styles.summarySmallValue}>
                  {formatCurrency(0)}
                </Text>
              </View>

              <View style={styles.summaryItem}>
                <Text style={styles.summarySmallLabel}>Pendentes</Text>
                <Text style={styles.summarySmallValue}>
                  {formatCurrency(0)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Histórico</Text>
          </View>

          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={19} color={MUTED} />

            <TextInput
              style={styles.searchInput}
              placeholder="Buscar cliente ou comissão..."
              placeholderTextColor="#AAA5B2"
              value={search}
              onChangeText={setSearch}
            />

            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={18} color={MUTED} />
              </TouchableOpacity>
            )}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filters}
          >
            {filters.map((filter) => {
              const active = selectedFilter === filter;

              return (
                <TouchableOpacity
                  key={filter}
                  style={[
                    styles.filterButton,
                    active && styles.filterButtonActive,
                  ]}
                  onPress={() => setSelectedFilter(filter)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      active && styles.filterTextActive,
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {filteredCommissions.length === 0 ? (
            <View style={styles.emptyCard}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="wallet-outline"
                  size={29}
                  color={PURPLE}
                />
              </View>

              <Text style={styles.emptyTitle}>
                Nenhuma comissão encontrada
              </Text>

              <Text style={styles.emptyDescription}>
                As comissões registradas aparecerão aqui para você acompanhar
                seus valores e pagamentos.
              </Text>
            </View>
          ) : (
            <View style={styles.commissionList}>
              {filteredCommissions.map((commission) => (
                <View key={commission.id} style={styles.commissionCard}>
                  <View style={styles.commissionTop}>
                    <View style={styles.commissionIcon}>
                      <Ionicons
                        name="cash-outline"
                        size={20}
                        color={PURPLE}
                      />
                    </View>

                    <View style={styles.commissionInfo}>
                      <Text style={styles.commissionClient}>
                        {commission.client}
                      </Text>
                      <Text style={styles.commissionDescription}>
                        {commission.description}
                      </Text>
                    </View>

                    <Text style={styles.commissionValue}>
                      {formatCurrency(commission.value)}
                    </Text>
                  </View>

                  <View style={styles.commissionBottom}>
                    <Text style={styles.commissionDate}>
                      {commission.date}
                    </Text>

                    <View
                      style={[
                        styles.statusBadge,
                        commission.status === 'Paga' && styles.paidBadge,
                        commission.status === 'Pendente' && styles.pendingBadge,
                        commission.status === 'Em análise' && styles.analysisBadge,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          commission.status === 'Paga' && styles.paidText,
                          commission.status === 'Pendente' && styles.pendingText,
                          commission.status === 'Em análise' && styles.analysisText,
                        ]}
                      >
                        {commission.status}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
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
    marginBottom: 24,
  },
  brand: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: PURPLE,
    marginBottom: 5,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: TEXT,
  },
  subtitle: {
    fontSize: 12,
    color: MUTED,
    marginTop: 5,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: LIGHT_PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryCard: {
    backgroundColor: PURPLE,
    borderRadius: 19,
    padding: 20,
    marginBottom: 28,
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#E6DDFB',
  },
  summaryValue: {
    fontSize: 29,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 8,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#8060C8',
    marginVertical: 18,
  },
  summaryFooter: {
    flexDirection: 'row',
    gap: 35,
  },
  summaryItem: {
    flex: 1,
  },
  summarySmallLabel: {
    fontSize: 11,
    color: '#E6DDFB',
    marginBottom: 5,
  },
  summarySmallValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionHeader: {
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: TEXT,
  },
  searchContainer: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: BORDER,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    marginBottom: 15,
  },
  searchInput: {
    flex: 1,
    marginLeft: 9,
    fontSize: 12,
    color: TEXT,
  },
  filters: {
    gap: 8,
    paddingBottom: 18,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: BORDER,
  },
  filterButtonActive: {
    backgroundColor: PURPLE,
    borderColor: PURPLE,
  },
  filterText: {
    fontSize: 11,
    fontWeight: '700',
    color: MUTED,
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 17,
    padding: 25,
    alignItems: 'center',
    marginTop: 4,
  },
  emptyIcon: {
    width: 59,
    height: 59,
    borderRadius: 19,
    backgroundColor: LIGHT_PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: TEXT,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 11,
    color: MUTED,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 8,
  },
  commissionList: {
    gap: 12,
  },
  commissionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 15,
  },
  commissionTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  commissionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: LIGHT_PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  commissionInfo: {
    flex: 1,
  },
  commissionClient: {
    fontSize: 13,
    fontWeight: '800',
    color: TEXT,
  },
  commissionDescription: {
    fontSize: 10,
    color: MUTED,
    marginTop: 4,
  },
  commissionValue: {
    fontSize: 13,
    fontWeight: '800',
    color: PURPLE,
    marginLeft: 8,
  },
  commissionBottom: {
    borderTopWidth: 1,
    borderTopColor: BORDER,
    marginTop: 13,
    paddingTop: 11,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  commissionDate: {
    fontSize: 10,
    color: MUTED,
  },
  statusBadge: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  paidBadge: {
    backgroundColor: '#E8F7EE',
  },
  pendingBadge: {
    backgroundColor: '#FFF4E5',
  },
  analysisBadge: {
    backgroundColor: LIGHT_PURPLE,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  paidText: {
    color: '#21834A',
  },
  pendingText: {
    color: '#B9781C',
  },
  analysisText: {
    color: PURPLE,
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
