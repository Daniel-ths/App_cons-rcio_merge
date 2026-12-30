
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

type Categoria = 'Todos' | 'Contratos' | 'Boletos' | 'Comprovantes';

type Documento = {
  id: string;
  titulo: string;
  descricao: string;
  categoria: Exclude<Categoria, 'Todos'>;
  data: string;
  formato: string;
};

const documentos: Documento[] = [
  {
    id: '1',
    titulo: 'Contrato imobiliário',
    descricao: 'Contrato #000123',
    categoria: 'Contratos',
    data: '10/10/2026',
    formato: 'PDF',
  },
  {
    id: '2',
    titulo: 'Contrato de veículos',
    descricao: 'Contrato #000456',
    categoria: 'Contratos',
    data: '15/10/2026',
    formato: 'PDF',
  },
  {
    id: '3',
    titulo: 'Boleto imobiliário',
    descricao: 'Parcela 13/60',
    categoria: 'Boletos',
    data: '15/01/2027',
    formato: 'PDF',
  },
  {
    id: '4',
    titulo: 'Comprovante de pagamento',
    descricao: 'Contrato #000123',
    categoria: 'Comprovantes',
    data: '15/12/2026',
    formato: 'PDF',
  },
];

export default function DocumentosScreen() {
  const [filtro, setFiltro] = useState<Categoria>('Todos');

  const documentosFiltrados = documentos.filter((documento) => {
    return filtro === 'Todos' || documento.categoria === filtro;
  });

  function abrirDocumento(documento: Documento) {
    // A abertura e o download serão integrados ao armazenamento
    // de documentos na próxima etapa.
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.subtitle}>ÁREA DO CLIENTE</Text>
          <Text style={styles.title}>Documentos</Text>
          <Text style={styles.description}>
            Consulte seus contratos, boletos e comprovantes em um só lugar.
          </Text>
        </View>

        {/* RESUMO */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Text style={styles.summaryIconText}>PDF</Text>
          </View>

          <View style={styles.summaryInfo}>
            <Text style={styles.summaryNumber}>
              {documentos.length.toString().padStart(2, '0')}
            </Text>
            <Text style={styles.summaryLabel}>
              Documentos disponíveis
            </Text>
          </View>
        </View>

        {/* CATEGORIAS */}
        <Text style={styles.sectionTitle}>Categorias</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {(['Todos', 'Contratos', 'Boletos', 'Comprovantes'] as Categoria[]).map(
            (categoria) => (
              <TouchableOpacity
                key={categoria}
                style={[
                  styles.filterButton,
                  filtro === categoria && styles.filterActive,
                ]}
                onPress={() => setFiltro(categoria)}
              >
                <Text
                  style={[
                    styles.filterText,
                    filtro === categoria && styles.filterTextActive,
                  ]}
                >
                  {categoria}
                </Text>
              </TouchableOpacity>
            )
          )}
        </ScrollView>

        {/* LISTA DE DOCUMENTOS */}
        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>Seus arquivos</Text>
          <Text style={styles.documentCount}>
            {documentosFiltrados.length} arquivos
          </Text>
        </View>

        {documentosFiltrados.length > 0 ? (
          documentosFiltrados.map((documento) => (
            <View key={documento.id} style={styles.documentCard}>
              <View style={styles.fileIcon}>
                <Text style={styles.fileIconText}>PDF</Text>
              </View>

              <View style={styles.documentInfo}>
                <Text style={styles.documentTitle}>
                  {documento.titulo}
                </Text>

                <Text style={styles.documentDescription}>
                  {documento.descricao}
                </Text>

                <View style={styles.documentMetadata}>
                  <Text style={styles.documentDate}>
                    {documento.data}
                  </Text>

                  <Text style={styles.metadataSeparator}>•</Text>

                  <Text style={styles.documentFormat}>
                    {documento.formato}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.downloadButton}
                onPress={() => abrirDocumento(documento)}
                activeOpacity={0.7}
              >
                <Text style={styles.downloadIcon}>↓</Text>
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>
              Nenhum documento encontrado
            </Text>
            <Text style={styles.emptyDescription}>
              Não há arquivos disponíveis nesta categoria.
            </Text>
          </View>
        )}

        {/* INFORMAÇÕES */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Precisa de algum documento?
          </Text>

          <Text style={styles.infoDescription}>
            Entre em contato com nossa equipe para solicitar arquivos ou esclarecer dúvidas.
          </Text>

          <TouchableOpacity style={styles.supportButton}>
            <Text style={styles.supportButtonText}>
              Solicitar documento
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>W-B Consórcios</Text>
          <Text style={styles.footerSubtext}>
            Seus documentos organizados e acessíveis.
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
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#426982',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryIconText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  summaryInfo: {
    marginLeft: 15,
  },
  summaryNumber: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '700',
  },
  summaryLabel: {
    color: '#C8D8E3',
    fontSize: 12,
    marginTop: 3,
  },
  sectionTitle: {
    color: '#172B3A',
    fontSize: 17,
    fontWeight: '700',
  },
  filters: {
    gap: 9,
    paddingVertical: 16,
  },
  filterButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8ED',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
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
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
    marginTop: 5,
  },
  documentCount: {
    color: '#8996A1',
    fontSize: 11,
  },
  documentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11,
    borderWidth: 1,
    borderColor: '#EDF0F3',
  },
  fileIcon: {
    width: 43,
    height: 48,
    backgroundColor: '#FDEEEE',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileIconText: {
    color: '#C34B4B',
    fontSize: 11,
    fontWeight: '800',
  },
  documentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  documentTitle: {
    color: '#253746',
    fontSize: 13,
    fontWeight: '700',
  },
  documentDescription: {
    color: '#8996A1',
    fontSize: 11,
    marginTop: 5,
  },
  documentMetadata: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
    gap: 7,
  },
  documentDate: {
    color: '#8996A1',
    fontSize: 10,
  },
  metadataSeparator: {
    color: '#AAB4BC',
    fontSize: 10,
  },
  documentFormat: {
    color: '#8996A1',
    fontSize: 10,
  },
  downloadButton: {
    width: 37,
    height: 37,
    borderRadius: 10,
    backgroundColor: '#EAF1F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  downloadIcon: {
    color: '#174A68',
    fontSize: 23,
    fontWeight: '600',
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 13,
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
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#EAF1F5',
    borderRadius: 14,
    padding: 18,
    marginTop: 20,
  },
  infoTitle: {
    color: '#174A68',
    fontSize: 15,
    fontWeight: '700',
  },
  infoDescription: {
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
  footer: {
    alignItems: 'center',
    marginTop: 28,
  },
  footerText: {
    color: '#174A68',
    fontSize: 14,
    fontWeight: '700',
  },
  footerSubtext: {
    color: '#8996A1',
    fontSize: 11,
    marginTop: 5,
  },
});
