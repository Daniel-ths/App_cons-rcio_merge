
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

type Filter = 'Todos' | 'Ativos' | 'Inativos';

export default function ClientesScreen() {
  const router = useRouter();
  const pathname = usePathname();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('Todos');

  // A lista será conectada ao Supabase na próxima etapa.
  const clients: {
    id: string;
    name: string;
    email: string;
    phone: string;
    status: 'Ativo' | 'Inativo';
  }[] = [];

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const term = search.trim().toLowerCase();

      const matchesSearch =
        client.name.toLowerCase().includes(term) ||
        client.email.toLowerCase().includes(term) ||
        client.phone.includes(term);

      const matchesFilter =
        filter === 'Todos' ||
        (filter === 'Ativos' && client.status === 'Ativo') ||
        (filter === 'Inativos' && client.status === 'Inativo');

      return matchesSearch && matchesFilter;
    });
  }, [clients, search, filter]);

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

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        {/* Cabeçalho */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.overline}>WB CONSÓRCIOS</Text>
            <Text style={styles.title}>Clientes</Text>
            <Text style={styles.subtitle}>
              Gerencie seus clientes e acompanhe seus cadastros.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.helpButton}
            activeOpacity={0.7}
            onPress={() => {}}
          >
            <Ionicons
              name="help-circle-outline"
              size={25}
              color={C.text}
            />
          </TouchableOpacity>
        </View>

        {/* Resumo */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <View>
              <Text style={styles.summaryLabel}>TOTAL DE CLIENTES</Text>
              <Text style={styles.summaryValue}>—</Text>
            </View>

            <View style={styles.summaryIcon}>
              <Ionicons
                name="people-outline"
                size={25}
                color={C.primary}
              />
            </View>
          </View>

          <View style={styles.summaryDivider} />

          <Text style={styles.summaryDescription}>
            Os indicadores serão atualizados com os dados da sua operação.
          </Text>
        </View>

        {/* Cadastro */}
        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.85}
          onPress={() => navigate('/clientes/novo')}
        >
          <Ionicons name="add" size={22} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Cadastrar cliente</Text>
        </TouchableOpacity>

        {/* Lista */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Sua carteira</Text>
            <Text style={styles.sectionSubtitle}>
              Consulte e gerencie seus clientes.
            </Text>
          </View>

          <Text style={styles.resultCount}>
            {filteredClients.length} registros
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
            placeholder="Buscar por nome, e-mail ou telefone"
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
        <View style={styles.filters}>
          {(['Todos', 'Ativos', 'Inativos'] as Filter[]).map((item) => {
            const active = filter === item;

            return (
              <TouchableOpacity
                key={item}
                onPress={() => setFilter(item)}
                style={[
                  styles.filterButton,
                  active && styles.filterButtonActive,
                ]}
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
        </View>

        {/* Conteúdo */}
        {filteredClients.length > 0 ? (
          <View style={styles.clientList}>
            {filteredClients.map((client) => (
              <TouchableOpacity
                key={client.id}
                style={styles.clientCard}
                activeOpacity={0.75}
                onPress={() => navigate(`/clientes/${client.id}`)}
              >
                <View style={styles.clientAvatar}>
                  <Ionicons
                    name="person-outline"
                    size={22}
                    color={C.primary}
                  />
                </View>

                <View style={styles.clientInfo}>
                  <Text style={styles.clientName}>{client.name}</Text>
                  <Text style={styles.clientEmail}>{client.email}</Text>
                  <Text style={styles.clientPhone}>{client.phone}</Text>
                </View>

                <View style={styles.clientRight}>
                  <View
                    style={[
                      styles.statusBadge,
                      client.status === 'Ativo'
                        ? styles.statusActive
                        : styles.statusInactive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        client.status === 'Ativo'
                          ? styles.statusActiveText
                          : styles.statusInactiveText,
                      ]}
                    >
                      {client.status}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color="#AAA5B0"
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="people-outline"
                size={35}
                color={C.primary}
              />
            </View>

            <Text style={styles.emptyTitle}>
              {search
                ? 'Nenhum cliente encontrado'
                : 'Sua carteira começa aqui'}
            </Text>

            <Text style={styles.emptyDescription}>
              {search
                ? 'Tente pesquisar utilizando outro nome, e-mail ou telefone.'
                : 'Cadastre seus clientes para organizar os contatos e acompanhar suas oportunidades.'}
            </Text>

            {!search && (
              <TouchableOpacity
                style={styles.emptyButton}
                activeOpacity={0.8}
                onPress={() => navigate('/clientes/novo')}
              >
                <Ionicons name="add" size={19} color={C.primary} />
                <Text style={styles.emptyButtonText}>
                  Adicionar primeiro cliente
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
    marginBottom: 27,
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
  helpButton: {
    padding: 5,
    marginLeft: 10,
  },
  summaryCard: {
    backgroundColor: '#F4F0FC',
    borderRadius: 15,
    padding: 19,
    marginBottom: 17,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    marginVertical: 13,
  },
  summaryDescription: {
    color: C.secondary,
    fontSize: 12,
    lineHeight: 18,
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
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 16,
  },
  filterButton: {
    paddingHorizontal: 17,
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
  clientList: {
    gap: 11,
  },
  clientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 13,
    padding: 14,
  },
  clientAvatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: C.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clientInfo: {
    flex: 1,
    marginLeft: 11,
  },
  clientName: {
    color: C.text,
    fontSize: 13,
    fontWeight: '600',
  },
  clientEmail: {
    color: C.secondary,
    fontSize: 11,
    marginTop: 4,
  },
  clientPhone: {
    color: C.secondary,
    fontSize: 11,
    marginTop: 3,
  },
  clientRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
    marginLeft: 6,
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusActive: {
    backgroundColor: '#EAF7F0',
  },
  statusInactive: {
    backgroundColor: '#F0EFF2',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  statusActiveText: {
    color: '#23865B',
  },
  statusInactiveText: {
    color: C.secondary,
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
