
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const C = {
  primary: '#5426B8',
  light: '#F0EAFE',
  background: '#FFFFFF',
  text: '#24212B',
  secondary: '#88848F',
  border: '#ECEAF0',
  green: '#23865B',
  greenLight: '#EAF7F0',
  orange: '#B77B25',
  orangeLight: '#FFF5E6',
};

const influencers = [
  {
    id: '1',
    name: 'Mariana Costa',
    username: '@marianacosta',
    indications: 12,
    conversions: 4,
    commission: 'R$ 1.250,00',
    status: 'Ativo',
  },
  {
    id: '2',
    name: 'Lucas Ferreira',
    username: '@lucasferreira',
    indications: 8,
    conversions: 3,
    commission: 'R$ 850,00',
    status: 'Ativo',
  },
  {
    id: '3',
    name: 'Ana Beatriz',
    username: '@anabeatriz',
    indications: 5,
    conversions: 1,
    commission: 'R$ 250,00',
    status: 'Pendente',
  },
  {
    id: '4',
    name: 'Pedro Henrique',
    username: '@pedrohenrique',
    indications: 3,
    conversions: 0,
    commission: 'R$ 0,00',
    status: 'Inativo',
  },
];

type StatusFilter = 'Todos' | 'Ativo' | 'Pendente' | 'Inativo';

export default function InfluenciadoresScreen() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('Todos');

  const filteredInfluencers = useMemo(() => {
    return influencers.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.username.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        filter === 'Todos' || item.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [search, filter]);

  const openInfluencer = (name: string) => {
    Alert.alert(name, 'Detalhes do influenciador serão implementados nesta etapa.');
  };

  const statusStyle = (status: string) => {
    if (status === 'Ativo') {
      return { backgroundColor: C.greenLight, color: C.green };
    }
    if (status === 'Pendente') {
      return { backgroundColor: C.orangeLight, color: C.orange };
    }
    return { backgroundColor: '#F0EFF2', color: C.secondary };
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Cabeçalho */}
        <View style={styles.header}>
          <View>
            <Text style={styles.overline}>WB CONSÓRCIOS</Text>
            <Text style={styles.title}>Influenciadores</Text>
            <Text style={styles.subtitle}>
              Gerencie suas parcerias e indicações.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => Alert.alert('Ajuda', 'Central de ajuda em breve.')}
          >
            <Ionicons name="help-circle-outline" size={25} color={C.text} />
          </TouchableOpacity>
        </View>

        {/* Resumo */}
        <View style={styles.summary}>
          <View style={styles.summaryTop}>
            <Text style={styles.summaryLabel}>
              INFLUENCIADORES ATIVOS
            </Text>
            <Ionicons name="people-outline" size={23} color={C.primary} />
          </View>

          <Text style={styles.summaryValue}>24</Text>

          <Text style={styles.summaryDescription}>
            Parceiros ativos na sua rede
          </Text>
        </View>

        {/* Indicadores */}
        <View style={styles.metrics}>
          <View style={styles.metric}>
            <Ionicons name="share-social-outline" size={21} color={C.primary} />
            <Text style={styles.metricValue}>156</Text>
            <Text style={styles.metricLabel}>Indicações</Text>
          </View>

          <View style={styles.metricDivider} />

          <View style={styles.metric}>
            <Ionicons name="checkmark-circle-outline" size={21} color={C.primary} />
            <Text style={styles.metricValue}>38</Text>
            <Text style={styles.metricLabel}>Conversões</Text>
          </View>

          <View style={styles.metricDivider} />

          <View style={styles.metric}>
            <Ionicons name="wallet-outline" size={21} color={C.primary} />
            <Text style={styles.metricValue}>R$ 5,2k</Text>
            <Text style={styles.metricLabel}>Comissões</Text>
          </View>
        </View>

        {/* Cadastro */}
        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.85}
          onPress={() =>
            Alert.alert('Novo influenciador', 'Formulário de cadastro em breve.')
          }
        >
          <Ionicons name="add" size={22} color="#FFFFFF" />
          <Text style={styles.addButtonText}>
            Cadastrar influenciador
          </Text>
        </TouchableOpacity>

        {/* Busca */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Seus parceiros</Text>
          <Text style={styles.count}>
            {filteredInfluencers.length} resultados
          </Text>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color={C.secondary} />

          <TextInput
            style={styles.searchInput}
            placeholder="Buscar influenciador..."
            placeholderTextColor="#A5A1AA"
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={19} color={C.secondary} />
            </TouchableOpacity>
          )}
        </View>

        {/* Filtros */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {(['Todos', 'Ativo', 'Pendente', 'Inativo'] as StatusFilter[]).map(
            (item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setFilter(item)}
                style={[
                  styles.filterButton,
                  filter === item && styles.filterActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === item && styles.filterTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )
          )}
        </ScrollView>

        {/* Lista */}
        {filteredInfluencers.length > 0 ? (
          filteredInfluencers.map((item) => {
            const badge = statusStyle(item.status);

            return (
              <TouchableOpacity
                key={item.id}
                style={styles.influencerCard}
                activeOpacity={0.75}
                onPress={() => openInfluencer(item.name)}
              >
                <View style={styles.personRow}>
                  <View style={styles.avatar}>
                    <Ionicons
                      name="person-outline"
                      size={23}
                      color={C.primary}
                    />
                  </View>

                  <View style={styles.personInfo}>
                    <Text style={styles.personName}>{item.name}</Text>
                    <Text style={styles.username}>{item.username}</Text>
                  </View>

                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: badge.backgroundColor },
                    ]}
                  >
                    <Text style={{ color: badge.color, fontSize: 10, fontWeight: '600' }}>
                      {item.status}
                    </Text>
                  </View>
                </View>

                <View style={styles.cardDivider} />

                <View style={styles.details}>
                  <View>
                    <Text style={styles.detailLabel}>Indicações</Text>
                    <Text style={styles.detailValue}>
                      {item.indications}
                    </Text>
                  </View>

                  <View>
                    <Text style={styles.detailLabel}>Conversões</Text>
                    <Text style={styles.detailValue}>
                      {item.conversions}
                    </Text>
                  </View>

                  <View>
                    <Text style={styles.detailLabel}>Comissão</Text>
                    <Text style={styles.commissionValue}>
                      {item.commission}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color="#AAA5B0"
                  />
                </View>
              </TouchableOpacity>
            );
          })
        ) : (
          <View style={styles.empty}>
            <Ionicons
              name="search-outline"
              size={35}
              color={C.primary}
            />
            <Text style={styles.emptyTitle}>
              Nenhum influenciador encontrado
            </Text>
            <Text style={styles.emptyDescription}>
              Tente outra busca ou altere o filtro.
            </Text>
          </View>
        )}

        <View style={{ height: 30 }} />
      </ScrollView>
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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 27,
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
    marginTop: 5,
  },
  headerIcon: {
    padding: 5,
  },
  summary: {
    backgroundColor: '#F4F0FC',
    borderRadius: 15,
    padding: 19,
    marginBottom: 15,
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
    fontSize: 32,
    fontWeight: '700',
    color: C.primary,
    marginTop: 8,
  },
  summaryDescription: {
    fontSize: 12,
    color: C.secondary,
    marginTop: 3,
  },
  metrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    marginBottom: 19,
  },
  metric: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
  },
  metricValue: {
    color: C.text,
    fontSize: 16,
    fontWeight: '700',
  },
  metricLabel: {
    color: C.secondary,
    fontSize: 10,
  },
  metricDivider: {
    width: 1,
    height: 42,
    backgroundColor: C.border,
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
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: C.text,
  },
  count: {
    fontSize: 11,
    color: C.secondary,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F6F9',
    borderRadius: 11,
    paddingHorizontal: 13,
    height: 46,
    gap: 9,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: C.text,
  },
  filters: {
    gap: 8,
    paddingVertical: 15,
  },
  filterButton: {
    paddingHorizontal: 17,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F5F4F7',
  },
  filterActive: {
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
  influencerCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 13,
    padding: 14,
    marginBottom: 11,
  },
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: C.light,
    justifyContent: 'center',
    alignItems: 'center',
  },
  personInfo: {
    flex: 1,
    marginLeft: 11,
  },
  personName: {
    color: C.text,
    fontWeight: '600',
    fontSize: 13,
  },
  username: {
    color: C.secondary,
    fontSize: 11,
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  cardDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 13,
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailLabel: {
    color: C.secondary,
    fontSize: 10,
    marginBottom: 5,
  },
  detailValue: {
    color: C.text,
    fontSize: 13,
    fontWeight: '600',
  },
  commissionValue: {
    color: C.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 45,
  },
  emptyTitle: {
    fontSize: 15,
    color: C.text,
    fontWeight: '600',
    marginTop: 15,
  },
  emptyDescription: {
    fontSize: 12,
    color: C.secondary,
    marginTop: 7,
    textAlign: 'center',
  },
});
