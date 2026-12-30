
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const consorcios = [
  {
    id: '000123',
    categoria: 'Imobiliário',
    credito: 'R$ 150.000,00',
    parcela: 'R$ 850,00',
    pagas: 12,
    total: 60,
    status: 'Em andamento',
  },
  {
    id: '000456',
    categoria: 'Veículos',
    credito: 'R$ 50.000,00',
    parcela: 'R$ 620,00',
    pagas: 6,
    total: 48,
    status: 'Em andamento',
  },
];

export default function ConsorciosScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.subtitle}>ACOMPANHAMENTO</Text>
          <Text style={styles.title}>Meus consórcios</Text>
          <Text style={styles.description}>
            Acompanhe seus contratos e acompanhe a evolução das suas parcelas.
          </Text>
        </View>

        <View style={styles.summary}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNumber}>02</Text>
            <Text style={styles.summaryLabel}>Contratos ativos</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryItem}>
            <Text style={styles.summaryNumber}>18</Text>
            <Text style={styles.summaryLabel}>Parcelas pagas</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Seus contratos</Text>
          <Text style={styles.contractCount}>02 contratos</Text>
        </View>

        {consorcios.map((item) => {
          const progresso = (item.pagas / item.total) * 100;

          return (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.categoryIcon}>
                  <Text style={styles.categoryInitial}>
                    {item.categoria === 'Imobiliário' ? 'IM' : 'VE'}
                  </Text>
                </View>

                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryName}>
                    {item.categoria}
                  </Text>
                  <Text style={styles.contractNumber}>
                    Contrato #{item.id}
                  </Text>
                </View>

                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{item.status}</Text>
                </View>
              </View>

              <View style={styles.creditSection}>
                <Text style={styles.infoLabel}>Valor do crédito</Text>
                <Text style={styles.creditValue}>{item.credito}</Text>
              </View>

              <View style={styles.detailsRow}>
                <View>
                  <Text style={styles.infoLabel}>Valor da parcela</Text>
                  <Text style={styles.detailValue}>{item.parcela}</Text>
                </View>

                <View>
                  <Text style={styles.infoLabel}>Parcelas pagas</Text>
                  <Text style={styles.detailValue}>
                    {item.pagas} de {item.total}
                  </Text>
                </View>
              </View>

              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>Progresso do contrato</Text>
                <Text style={styles.progressPercentage}>
                  {progresso.toFixed(0)}%
                </Text>
              </View>

              <View style={styles.progressBackground}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${progresso}%` },
                  ]}
                />
              </View>

              <TouchableOpacity
                style={styles.detailsButton}
                activeOpacity={0.8}
              >
                <Text style={styles.detailsButtonText}>
                  Consultar contrato
                </Text>
                <Text style={styles.arrow}>→</Text>
              </TouchableOpacity>
            </View>
          );
        })}

        <View style={styles.supportCard}>
          <Text style={styles.supportTitle}>
            Precisa de ajuda?
          </Text>

          <Text style={styles.supportDescription}>
            Nossa equipe está disponível para esclarecer dúvidas sobre seus contratos.
          </Text>

          <TouchableOpacity style={styles.supportButton}>
            <Text style={styles.supportButtonText}>
              Falar com atendimento
            </Text>
          </TouchableOpacity>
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
    fontSize: 11,
    fontWeight: '700',
    color: '#64869A',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: '#172B3A',
  },
  description: {
    color: '#788795',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 9,
  },
  summary: {
    flexDirection: 'row',
    backgroundColor: '#174A68',
    borderRadius: 15,
    paddingVertical: 22,
    marginBottom: 30,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryNumber: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '700',
  },
  summaryLabel: {
    color: '#C8D8E3',
    fontSize: 11,
    marginTop: 6,
  },
  divider: {
    width: 1,
    backgroundColor: '#52758A',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#172B3A',
  },
  contractCount: {
    color: '#8996A1',
    fontSize: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 17,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#EDF0F3',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 43,
    height: 43,
    borderRadius: 11,
    backgroundColor: '#EAF1F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryInitial: {
    color: '#174A68',
    fontSize: 12,
    fontWeight: '700',
  },
  categoryInfo: {
    flex: 1,
    marginLeft: 12,
  },
  categoryName: {
    color: '#253746',
    fontSize: 14,
    fontWeight: '700',
  },
  contractNumber: {
    color: '#8996A1',
    fontSize: 11,
    marginTop: 4,
  },
  statusBadge: {
    backgroundColor: '#EAF5EF',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: '#278354',
    fontSize: 10,
    fontWeight: '600',
  },
  creditSection: {
    marginTop: 25,
    marginBottom: 20,
  },
  infoLabel: {
    color: '#8996A1',
    fontSize: 11,
  },
  creditValue: {
    color: '#172B3A',
    fontSize: 23,
    fontWeight: '700',
    marginTop: 6,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#EDF0F3',
    paddingTop: 17,
  },
  detailValue: {
    color: '#253746',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 6,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    marginBottom: 9,
  },
  progressLabel: {
    color: '#71808C',
    fontSize: 11,
  },
  progressPercentage: {
    color: '#174A68',
    fontSize: 12,
    fontWeight: '700',
  },
  progressBackground: {
    height: 6,
    backgroundColor: '#E8EDF1',
    borderRadius: 5,
  },
  progressFill: {
    height: 6,
    backgroundColor: '#174A68',
    borderRadius: 5,
  },
  detailsButton: {
    borderTopWidth: 1,
    borderTopColor: '#EDF0F3',
    marginTop: 20,
    paddingTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailsButtonText: {
    color: '#174A68',
    fontSize: 13,
    fontWeight: '700',
  },
  arrow: {
    color: '#174A68',
    fontSize: 19,
  },
  supportCard: {
    backgroundColor: '#EAF1F5',
    borderRadius: 14,
    padding: 18,
    marginTop: 12,
  },
  supportTitle: {
    color: '#174A68',
    fontSize: 16,
    fontWeight: '700',
  },
  supportDescription: {
    color: '#627786',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
  },
  supportButton: {
    backgroundColor: '#174A68',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 17,
  },
  supportButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
