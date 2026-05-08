import { useState } from 'react';;
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';

export default function App() {
  const [busca, setBusca] = useState('');
  const [livro, setLivro] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarLivro() {
    //Validação básica
    if (busca.trim() === '') {
      Alert.alert('Título inválido', 'digite o título do livro');
      return;
    }

    setLoading(true);

    try {
      const resposta = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(busca)}`);
      const dados = await resposta.json();

      if (!dados.docs || dados.docs.length === 0) {
        Alert.alert('Livro não encontrado');
        setLivro(null);
        return;
      }

      setLivro(dados.docs[0]);
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível conectar. Verifique sua internet.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Busca Livro</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o título do livro"
        value={busca}
        onChangeText={setBusca}
        keyboardType="default"
      />
      <TouchableOpacity style={styles.botao} onPress={buscarLivro}>
        <Text style={styles.botaoTexto}>Buscar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#1e225f" style={{ marginTop: 24 }} />}

      {livro && (
        <View style={styles.resultado}>
          <Text style={styles.item}>Nome do livro: {livro.title}</Text>
          <Text style={styles.item}>Autor: {livro.author_name?.[0] || 'Desconhecido'}</Text>
          <Text style={styles.item}>Ano de publicação: {livro.first_publish_year || 'Desconhecido'}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    backgroundColor: '#f0f4ff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
    color: '#1565c0',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  botao: {
    backgroundColor: '#1565c0',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  resultado: {
    marginTop: 32,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1565c0',
    gap: 8,
  },
  item: {
    fontSize: 16,
    color: '#333',
  },
});