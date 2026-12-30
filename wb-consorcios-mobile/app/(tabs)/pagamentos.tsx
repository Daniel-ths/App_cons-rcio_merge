
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type StatusPagamento = 'Pago' | 'Pendente' | 'Atrasado';

type Pagamento = {
  id: string;
  contrato: string;
  descricao: string;
  valor: string;
  vencimento: string;
  status: StatusPagamento;
};

const pagamentos: Pagamento[] = [
  {
    id: '001',
    contrato: '000123',
    descricao: 'Parcela 13/60',
    valor: 'R$ 850,00',
    vencimento: '15/01/2027',
    status: 'Pendente',
  },
  {
    id: '002',
    contrato: '000456',
    descricao: 'Parcela 07/48',
    valor: 'R$ 620,00',
    vencimento: '10/01/2027',
    status: 'Pendente',
  },
  {
    id: '003',
    contrato: '000123',
    descricao: 'Parcela 12/60',
    valor: 'R$ 850,00',
    vencimento: '15/12/2026',
    status: 'Pago',
  },
  {
    id: '004',
    contrato: '000456',
    descricao: 'Parcela 06/48',
    valor: 'R$ 620,00',
    vencimento: '10/12/2026',
    status: 'Pago',
  },
  {
    id: '005',
    contrato: '000123',
    descricao: 'Parcela 11/60',
    valor: 'R$ 850,00',
    vencimento: '15/11/2026',
    status: 'Pago',
  },
];

type Filtro = 'Todos' | 'Pendente' | 'Pago' | 'Atrasado';

export default function PagamentosScreen() {
  const [filtro, setFiltro] = useState<Filtro>('Todos');

  const pagamentosFiltrados = pagamentos.filter((item) => {
    return filtro === 'Todos' || item.status === filtro;
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.subtitle}>CONTROLE FINANCEIRO</Text>
          <Text style={styles.title}>Pagamentos</Text>
          <Text style={styles.description}>
            Acompanhe suas parcelas, vencimentos e histórico de pagamentos.
          </Text>
        </View>

        {/* RESUMO */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total pendente</Text>
          <Text style={styles.summaryValue}>R$ 1.470,00</Text>

          <View style={styles.summaryFooter}>
            <View>
              <Text style={styles.summarySmallLabel}>Parcelas pendentes</Text>
              <Text style={styles.summarySmallValue}>02</Text>
            </View>

            <View>
              <Text style={styles.summarySmallLabel}>Parcelas pagas</Text>
              <Text style={styles.summarySmallValue}>03</Text>
            </View>
          </View>
        </View>

        {/* PRÓXIMO VENCIMENTO */}
        <View style={styles.nextPayment}>
          <View style={styles.nextPaymentHeader}>
            <Text style={styles.nextPaymentTitle}>Próximo vencimento</Text>
            <Text style={styles.calendarIcon}>▦</Text>
          </View>

          <Text style={styles.nextPaymentValue}>R$ 850,00</Text>
          <Text style={styles.nextPaymentDate}>
            15 de janeiro de 2027
          </Text>

          <Text style={styles.nextPaymentContract}>
            Contrato #000123 · Imobiliário
          </Text>
        </View>

        {/* FILTROS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Histórico de parcelas</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {(['Todos', 'Pendente', 'Pago', 'Atrasado'] as Filtro[]).map(
            (item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.filterButton,
                  filtro === item && styles.filterActive,
                ]}
                onPress={() => setFiltro(item)}
              >
                <Text
                  style={[
                    styles.filterText,
                    filtro === item && styles.filterTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )
          )}
        </ScrollView>

        {/* LISTAGEM */}
        {pagamentosFiltrados.length > 0 ? (
          pagamentosFiltrados.map((item) => (
            <View key={item.id} style={styles.paymentCard}>
              <View style={styles.paymentHeader}>
                <View style={styles.paymentIcon}>
                  <Text style={styles.paymentIconText}>R$</Text>
                </View>

                <View style={styles.paymentInfo}>
                  <Text style={styles.paymentDescription}>
                    {item.descricao}
                  </Text>
                  <Text style={styles.paymentContract}>
                    Contrato #{item.contrato}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    item.status === 'Pago' && styles.paidBadge,
                    item.status === 'Atrasado' && styles.overdueBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      item.status === 'Pago' && styles.paidText,
                      item.status === 'Atrasado' && styles.overdueText,
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>

              <View style={styles.paymentFooter}>
                <View>
                  <Text style={styles.detailLabel}>Valor</Text>
                  <Text style={styles.detailValue}>{item.valor}</Text>
                </View>

                <View>
                  <Text style={styles.detailLabel}>Vencimento</Text>
                  <Text style={styles.detailValue}>{item.vencimento}</Text>
                </View>
              </View>

              {item.status === 'Pendente' && (
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionButtonText}>
                    Consultar pagamento
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Nenhum pagamento encontrado</Text>
            <Text style={styles.emptyDescription}>
              Não existem parcelas nesta categoria.
            </Text>
          </View>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>W-B Consórcios</Text>
          <Text style={styles.footerDescription}>
            Consulte nossa equipe em caso de dúvidas sobre pagamentos.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 25,
  },
  subtitle: {
    color: '#64869A',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  title: {
    color: '#172B3A',
    fontSize: 27,
    fontWeight: '700',
  },
  description: {
    color: '#788795',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 9,
  },
  summaryCard: {
    backgroundColor: '#174A68',
    borderRadius: 16,
    padding: 21,
    marginBottom: 18,
  },
  summaryLabel: {
    color: '#C8D8E3',
    fontSize: 13,
  },
  summaryValue: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '700',
    marginTop: 8,
  },
  summaryFooter: {
    flexDirection: 'row',
    gap: 45,
    borderTopWidth: 1,
    borderTopColor: '#52758A',
    marginTop: 22,
    paddingTop: 17,
  },
  summarySmallLabel: {
    color: '#C8D8E3',
    fontSize: 11,
  },
  summarySmallValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 5,
  },
  nextPayment: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#EDF0F3',
  },
  nextPaymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nextPaymentTitle: {
    color: '#253746',
    fontSize: 14,
    fontWeight: '700',
  },
  calendarIcon: {
    color: '#174A68',
    fontSize: 20,
  },
  nextPaymentValue: {
    color: '#174A68',
    fontSize: 26,
    fontWeight: '700',
    marginTop: 18,
  },
  nextPaymentDate: {
    color: '#253746',
    fontSize: 13,
    marginTop: 5,
  },
  nextPaymentContract: {
    color: '#8996A1',
    fontSize: 11,
    marginTop: 9,
  },
  sectionHeader: {
    marginBottom: 15,
  },
  sectionTitle: {
    color: '#172B3A',
    fontSize: 18,
    fontWeight: '700',
  },
  filters: {
    gap: 9,
    paddingBottom: 17,
  },
  filterButton: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8ED',
  },
  filterActive: {
    backgroundColor: '#174A68',
    borderColor: '#174A68',
  },
  filterText: {
    color: '#71808C',
    fontSize: 12,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  paymentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EDF0F3',
  },
  paymentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EAF1F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentIconText: {
    color: '#174A68',
    fontSize: 12,
    fontWeight: '700',
  },
  paymentInfo: {
    flex: 1,
    marginLeft: 11,
  },
  paymentDescription: {
    color: '#253746',
    fontSize: 13,
    fontWeight: '700',
  },
  paymentContract: {
    color: '#8996A1',
    fontSize: 11,
    marginTop: 4,
  },
  statusBadge: {
    backgroundColor: '#FFF3DC',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: '#B7791F',
    fontSize: 10,
    fontWeight: '600',
  },
  paidBadge: {
    backgroundColor: '#EAF5EF',
  },
  paidText: {
    color: '#278354',
  },
  overdueBadge: {
    backgroundColor: '#FDECEC',
  },
  overdueText: {
    color: '#C0392B',
  },
  paymentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#EDF0F3',
    marginTop: 17,
    paddingTop: 14,
  },
  detailLabel: {
    color: '#8996A1',
    fontSize: 10,
  },
  detailValue: {
    color: '#253746',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 5,
  },
  actionButton: {
    borderTopWidth: 1,
    borderTopColor: '#EDF0F3',
    marginTop: 15,
    paddingTop: 14,
  },
  actionButtonText: {
    color: '#174A68',
    fontSize: 12,
    fontWeight: '700',
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 14,
    alignItems: 'center',
  },
  emptyTitle: {
    color: '#253746',
    fontSize: 14,
    fontWeight: '700',
  },
  emptyDescription: {
    color: '#8996A1',
    fontSize: 12,
    marginTop: 7,
  },
  footer: {
    alignItems: 'center',
    marginTop: 25,
  },
  footerTitle: {
    color: '#174A68',
    fontSize: 14,
    fontWeight: '700',
  },
  footerDescription: {
    color: '#8996A1',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
  },
});
