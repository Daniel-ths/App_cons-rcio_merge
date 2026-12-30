
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';

const C = {
  primary: '#5426B8',
  light: '#F0EAFE',
  background: '#FFFFFF',
  text: '#24212B',
  secondary: '#88848F',
  border: '#ECEAF0',
  surface: '#F7F6F9',
};

type ProposalStatus =
  | 'Em análise'
  | 'Aprovada'
  | 'Reprovada'
  | 'Pendente';

type Filter = 'Todas' | 'Em análise' | 'Aprovadas' | 'Pendentes';

type Proposal = {
  id: string;
  code: string;
  client: string;
  credit: number;
  category: string;
  date: string;
  status: ProposalStatus;
};

// Os dados serão substituídos pela consulta real ao Supabase.
const proposals: Proposal[] = [];

const formatCurrency = (value: number) =>
  value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });

export default function PropostasScreen() {
  const router = useRouter();
  const pathname = usePathname();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('Todas');

  const filteredProposals = useMemo(() => {
    return proposals.filter((proposal) => {
      const term = search.trim().toLowerCase();

      const matchesSearch =
        proposal.client.toLowerCase().includes(term) ||
        proposal.code.toLowerCase().includes(term);

      const matchesFilter =
        filter === 'Todas' ||
        (filter === 'Em análise' &&
          proposal.status === 'Em análise') ||
        (filter === 'Aprovadas' &&
          proposal.status === 'Aprovada') ||
        (filter === 'Pendentes' &&
          proposal.status === 'Pendente');

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const navigate = (path: string) => {
    router.push(path as any);
  };

  const tabs = [
    { title: 'Início', icon: 'home-outline', path: '/(tabs)' },
    { title: 'Clientes', icon: 'people-outline', path: '/clientes' },
    {
      title: 'Propostas',
      icon: 'document-text-outline',
      path: '/propostas',
    },
    {
      title: 'Comissões',
      icon: 'wallet-outline',
      path: '/comissoes',
    },
    { title: 'Conta', icon: 'person-outline', path: '/perfil' },
  ];

  const getStatusStyle = (status: ProposalStatus) => {
    switch (status) {
      case 'Aprovada':
        return {
          backgroundColor: '#EAF7F0',
          color: '#23865B',
        };
      case 'Reprovada':
        return {
          backgroundColor: '#FDECEC',
          color: '#C94A4A',
        };
      case 'Em análise':
        return {
          backgroundColor: '#FFF4E5',
          color: '#B7791F',
        };
      default:
        return {
          backgroundColor: C.light,
          color: C.primary,
        };
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scroll}
      >
        {/* Cabeçalho */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.overline}>WB CONSÓRCIOS</Text>
            <Text style={styles.title}>Propostas</Text>
            <Text style={styles.subtitle}>
              Acompanhe as oportunidades e negociações.
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="document-text-outline"
              size={23}
              color={C.primary}
            />
          </View>
        </View>

        {/* Indicadores */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryTop}>
            <View>
              <Text style={styles.summaryLabel}>
                TOTAL DE PROPOSTAS
              </Text>
              <Text style={styles.summaryValue}>—</Text>
            </View>

            <View style={styles.summaryIcon}>
              <Ionicons
                name="documents-outline"
                size={24}
                color={C.primary}
              />
            </View>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryFooter}>
            <View>
              <Text style={styles.metricLabel}>Em análise</Text>
              <Text style={styles.metricValue}>—</Text>
            </View>

            <View style={styles.metricDivider} />

            <View>
              <Text style={styles.metricLabel}>Aprovadas</Text>
              <Text style={styles.metricValue}>—</Text>
            </View>

            <View style={styles.metricDivider} />

            <View>
              <Text style={styles.metricLabel}>Pendentes</Text>
              <Text style={styles.metricValue}>—</Text>
            </View>
          </View>
        </View>

        {/* Ação */}
        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.85}
          onPress={() => navigate('/propostas/nova')}
        >
          <Ionicons name="add" size={21} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Nova proposta</Text>
        </TouchableOpacity>

        {/* Lista */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Suas propostas</Text>
            <Text style={styles.sectionSubtitle}>
              Consulte o andamento de cada negociação.
            </Text>
          </View>

          <Text style={styles.resultCount}>
            {filteredProposals.length} registros
          </Text>
        </View>

        {/* Busca */}
        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={20}
            color={C.secondary}
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Buscar cliente ou código"
            placeholderTextColor="#A5A1AA"
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
            returnKeyType="search"
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons
                name="close-circle"
                size={19}
                color={C.secondary}
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Filtros */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {(
            ['Todas', 'Em análise', 'Aprovadas', 'Pendentes'] as Filter[]
          ).map((item) => {
            const active = filter === item;

            return (
              <TouchableOpacity
                key={item}
                style={[
                  styles.filterButton,
                  active && styles.filterButtonActive,
                ]}
                onPress={() => setFilter(item)}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.filterTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Conteúdo */}
        {filteredProposals.length > 0 ? (
          <View style={styles.proposalList}>
            {filteredProposals.map((proposal) => {
              const statusStyle = getStatusStyle(proposal.status);

              return (
                <TouchableOpacity
                  key={proposal.id}
                  style={styles.proposalCard}
                  activeOpacity={0.75}
                  onPress={() =>
                    navigate(`/propostas/${proposal.id}`)
                  }
                >
                  <View style={styles.proposalHeader}>
                    <View>
                      <Text style={styles.proposalCode}>
                        {proposal.code}
                      </Text>
                      <Text style={styles.proposalDate}>
                        {proposal.date}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: statusStyle.backgroundColor },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          { color: statusStyle.color },
                        ]}
                      >
                        {proposal.status}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.proposalDivider} />

                  <Text style={styles.clientLabel}>CLIENTE</Text>
                  <Text style={styles.clientName}>
                    {proposal.client}
                  </Text>

                  <View style={styles.proposalFooter}>
                    <View>
                      <Text style={styles.creditLabel}>
                        VALOR DO CRÉDITO
                      </Text>
                      <Text style={styles.creditValue}>
                        {formatCurrency(proposal.credit)}
                      </Text>
                    </View>

                    <View style={styles.categoryBox}>
                      <Ionicons
                        name="car-outline"
                        size={15}
                        color={C.secondary}
                      />
                      <Text style={styles.categoryText}>
                        {proposal.category}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="document-text-outline"
                size={35}
                color={C.primary}
              />
            </View>

            <Text style={styles.emptyTitle}>
              {search
                ? 'Nenhuma proposta encontrada'
                : 'Nenhuma proposta cadastrada'}
            </Text>

            <Text style={styles.emptyDescription}>
              {search
                ? 'Tente pesquisar utilizando outro cliente ou código.'
                : 'As propostas cadastradas aparecerão aqui para facilitar o acompanhamento das negociações.'}
            </Text>

            {!search && (
              <TouchableOpacity
                style={styles.emptyButton}
                onPress={() => navigate('/propostas/nova')}
                activeOpacity={0.8}
              >
                <Ionicons name="add" size={19} color={C.primary} />
                <Text style={styles.emptyButtonText}>
                  Criar primeira proposta
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        <View style={styles.footerSpace} />
      </ScrollView>

      {/* Navegação inferior */}
      <View style={styles.bottomBar}>
        {tabs.map((item) => {
          const active =
            item.title === 'Clientes'
              ? pathname.includes('clientes')
              : item.title === 'Início'
                ? pathname === '/(tabs)' || pathname === '/'
                : item.title === 'Propostas'
                  ? pathname.includes('propostas')
                  : item.title === 'Comissões'
                    ? pathname.includes('comissoes')
                    : pathname.includes('perfil');

          return (
            <TouchableOpacity
              key={item.title}
              style={styles.bottomItem}
              activeOpacity={0.7}
              onPress={() => {
                if (!active) navigate(item.path);
              }}
            >
              <Ionicons
                name={item.icon as any}
                size={23}
                color={active ? C.primary : '#99959F'}
              />

              <Text
                style={[
                  styles.bottomText,
                  active && styles.bottomActiveText,
                ]}
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.background,
  },
  scroll: {
    paddingHorizontal: 22,
    paddingTop: 58,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  headerText: {
    flex: 1,
  },
  overline: {
    fontSize: 10,
    letterSpacing: 1.7,
    fontWeight: '700',
    color: C.primary,
    marginBottom: 7,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: C.text,
  },
  subtitle: {
    color: C.secondary,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryCard: {
    backgroundColor: '#F4F0FC',
    borderRadius: 15,
    padding: 19,
    marginBottom: 17,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    color: C.secondary,
    fontSize: 10,
    letterSpacing: 1,
    fontWeight: '600',
  },
  summaryValue: {
    color: C.primary,
    fontSize: 32,
    fontWeight: '700',
    marginTop: 7,
  },
  summaryIcon: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: C.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#E6DDF8',
    marginVertical: 15,
  },
  summaryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metricLabel: {
    color: C.secondary,
    fontSize: 10,
  },
  metricValue: {
    color: C.text,
    fontSize: 17,
    fontWeight: '600',
    marginTop: 5,
  },
  metricDivider: {
    width: 1,
    height: 29,
    backgroundColor: '#E6DDF8',
  },
  addButton: {
    backgroundColor: C.primary,
    borderRadius: 30,
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 29,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: C.text,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: C.secondary,
    marginTop: 5,
  },
  resultCount: {
    fontSize: 11,
    color: C.secondary,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.surface,
    borderRadius: 11,
    paddingHorizontal: 13,
    height: 47,
    gap: 9,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    color: C.text,
  },
  filters: {
    gap: 8,
    paddingVertical: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#F5F4F7',
  },
  filterButtonActive: {
    backgroundColor: C.primary,
  },
  filterText: {
    color: C.secondary,
    fontSize: 12,
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  proposalList: {
    gap: 12,
  },
  proposalCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 13,
    padding: 15,
  },
  proposalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  proposalCode: {
    color: C.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  proposalDate: {
    color: C.secondary,
    fontSize: 11,
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  proposalDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 14,
  },
  clientLabel: {
    fontSize: 9,
    color: C.secondary,
    letterSpacing: 0.8,
  },
  clientName: {
    fontSize: 14,
    color: C.text,
    fontWeight: '600',
    marginTop: 5,
  },
  proposalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 18,
  },
  creditLabel: {
    fontSize: 9,
    color: C.secondary,
    letterSpacing: 0.6,
  },
  creditValue: {
    fontSize: 18,
    fontWeight: '700',
    color: C.text,
    marginTop: 5,
  },
  categoryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: C.surface,
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  categoryText: {
    color: C.secondary,
    fontSize: 10,
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 34,
    paddingBottom: 38,
  },
  emptyIcon: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: C.light,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 19,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: C.text,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: C.secondary,
    textAlign: 'center',
    marginTop: 9,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: C.primary,
    borderRadius: 25,
    paddingVertical: 11,
    paddingHorizontal: 18,
    marginTop: 22,
  },
  emptyButtonText: {
    color: C.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  footerSpace: {
    height: 15,
  },
  bottomBar: {
    height: 76,
    flexDirection: 'row',
    backgroundColor: '#FAFAFC',
    borderTopWidth: 1,
    borderTopColor: C.border,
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
    color: C.primary,
    fontWeight: '600',
  },
});
