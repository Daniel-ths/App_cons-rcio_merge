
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

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bem-vindo de volta,</Text>
            <Text style={styles.userName}>Olá, Cliente!</Text>
          </View>

          <TouchableOpacity style={styles.profileButton}>
            <Text style={styles.profileInitial}>C</Text>
          </TouchableOpacity>
        </View>

        {/* RESUMO FINANCEIRO */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total investido</Text>

          <Text style={styles.balanceValue}>
            R$ 25.000,00
          </Text>

          <View style={styles.balanceFooter}>
            <View>
              <Text style={styles.balanceInfoLabel}>Consórcios ativos</Text>
              <Text style={styles.balanceInfoValue}>02</Text>
            </View>

            <View>
              <Text style={styles.balanceInfoLabel}>Parcelas pagas</Text>
              <Text style={styles.balanceInfoValue}>18</Text>
            </View>
          </View>
        </View>

        {/* ACESSOS RÁPIDOS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Acesso rápido</Text>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>▤</Text>
            <Text style={styles.actionTitle}>Meus consórcios</Text>
            <Text style={styles.actionDescription}>
              Consulte seus contratos
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>R$</Text>
            <Text style={styles.actionTitle}>Pagamentos</Text>
            <Text style={styles.actionDescription}>
              Consulte suas parcelas
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>▣</Text>
            <Text style={styles.actionTitle}>Documentos</Text>
            <Text style={styles.actionDescription}>
              Acesse seus arquivos
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>?</Text>
            <Text style={styles.actionTitle}>Atendimento</Text>
            <Text style={styles.actionDescription}>
              Fale com nossa equipe
            </Text>
          </TouchableOpacity>
        </View>

        {/* PRÓXIMA PARCELA */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Próxima parcela</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Ver todas</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.paymentCard}>
          <View style={styles.paymentTop}>
            <View>
              <Text style={styles.paymentLabel}>Consórcio imobiliário</Text>
              <Text style={styles.paymentContract}>Contrato #000123</Text>
            </View>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Pendente</Text>
            </View>
          </View>

          <Text style={styles.paymentValue}>R$ 850,00</Text>

          <Text style={styles.dueDate}>
            Vencimento: 15/01/2027
          </Text>

          <TouchableOpacity style={styles.paymentButton}>
            <Text style={styles.paymentButtonText}>
              Consultar pagamento
            </Text>
          </TouchableOpacity>
        </View>

        {/* MEUS CONSÓRCIOS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Meus consórcios</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.contractCard}>
          <View style={styles.contractIcon}>
            <Text style={styles.contractIconText}>IM</Text>
          </View>

          <View style={styles.contractDetails}>
            <Text style={styles.contractTitle}>Imobiliário</Text>
            <Text style={styles.contractSubtitle}>
              Crédito de R$ 150.000,00
            </Text>
            <Text style={styles.contractProgress}>
              12 de 60 parcelas pagas
            </Text>

            <View style={styles.progressBackground}>
              <View style={styles.progressFill} />
            </View>
          </View>
        </View>

        <View style={styles.contractCard}>
          <View style={styles.contractIcon}>
            <Text style={styles.contractIconText}>VE</Text>
          </View>

          <View style={styles.contractDetails}>
            <Text style={styles.contractTitle}>Veículos</Text>
            <Text style={styles.contractSubtitle}>
              Crédito de R$ 50.000,00
            </Text>
            <Text style={styles.contractProgress}>
              6 de 48 parcelas pagas
            </Text>

            <View style={styles.progressBackground}>
              <View style={[styles.progressFill, { width: '12.5%' }]} />
            </View>
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            W-B Consórcios
          </Text>
          <Text style={styles.footerSubtext}>
            Seu futuro começa com planejamento.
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
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  greeting: {
    fontSize: 13,
    color: '#788795',
  },
  userName: {
    fontSize: 23,
    fontWeight: '700',
    color: '#172B3A',
    marginTop: 4,
  },
  profileButton: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#174A68',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitial: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  balanceCard: {
    backgroundColor: '#174A68',
    padding: 22,
    borderRadius: 18,
    marginBottom: 30,
  },
  balanceLabel: {
    color: '#C8D8E3',
    fontSize: 14,
  },
  balanceValue: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '700',
    marginTop: 9,
    marginBottom: 25,
  },
  balanceFooter: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#426982',
    paddingTop: 17,
    gap: 45,
  },
  balanceInfoLabel: {
    color: '#C8D8E3',
    fontSize: 12,
  },
  balanceInfoValue: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#172B3A',
  },
  seeAll: {
    fontSize: 13,
    color: '#174A68',
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    padding: 15,
    marginBottom: 12,
    minHeight: 125,
    borderWidth: 1,
    borderColor: '#EDF0F3',
  },
  actionIcon: {
    color: '#174A68',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#253746',
  },
  actionDescription: {
    fontSize: 11,
    color: '#8996A1',
    marginTop: 5,
  },
  paymentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#EDF0F3',
  },
  paymentTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#253746',
  },
  paymentContract: {
    fontSize: 12,
    color: '#8996A1',
    marginTop: 5,
  },
  statusBadge: {
    backgroundColor: '#FFF3DC',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 11,
    color: '#B7791F',
    fontWeight: '600',
  },
  paymentValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#172B3A',
    marginTop: 22,
  },
  dueDate: {
    color: '#8996A1',
    fontSize: 12,
    marginTop: 5,
  },
  paymentButton: {
    backgroundColor: '#174A68',
    height: 45,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  paymentButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  contractCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EDF0F3',
  },
  contractIcon: {
    width: 43,
    height: 43,
    borderRadius: 11,
    backgroundColor: '#EAF1F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  contractIconText: {
    color: '#174A68',
    fontWeight: '700',
    fontSize: 12,
  },
  contractDetails: {
    flex: 1,
  },
  contractTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#253746',
  },
  contractSubtitle: {
    color: '#71808C',
    fontSize: 12,
    marginTop: 5,
  },
  contractProgress: {
    color: '#8996A1',
    fontSize: 11,
    marginTop: 12,
  },
  progressBackground: {
    height: 5,
    backgroundColor: '#E8EDF1',
    borderRadius: 5,
    marginTop: 7,
  },
  progressFill: {
    width: '20%',
    height: 5,
    backgroundColor: '#174A68',
    borderRadius: 5,
  },
  footer: {
    alignItems: 'center',
    marginTop: 25,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#174A68',
  },
  footerSubtext: {
    fontSize: 11,
    color: '#8996A1',
    marginTop: 5,
  },
});
