import React, { useState } from 'react';
import {View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert} from 'react-native';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [listaTarefas, setListaTarefas] = useState([]);

  function adicionarTarefa() {
    if (tarefa.trim() === '') {
      Alert.alert('Erro', 'Digite uma tarefa antes de adicionar!');
      return;
    }

    const novaTarefa = {
      id: Math.random().toString(),
      texto: tarefa,
      concluida: false
    };

    setListaTarefas([...listaTarefas, novaTarefa]);
    setTarefa('');
  }

  function removerTarefa(id) {
    const novaLista = listaTarefas.filter(item => item.id !== id);
    setListaTarefas(novaLista);
  }

  function marcarConcluida(id) {
    const novaLista = listaTarefas.map(item =>
      item.id === id
        ? { ...item, concluida: !item.concluida }
        : item
    );

    setListaTarefas(novaLista);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📋 Lista de Tarefas</Text>

      <Text style={styles.contador}>
        Total de tarefas: {listaTarefas.length}
      </Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma tarefa..."
          value={tarefa}
          onChangeText={setTarefa}
        />

        <TouchableOpacity style={styles.botaoAdd} onPress={adicionarTarefa}>
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={listaTarefas}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() => marcarConcluida(item.id)}
            >
              <Text
                style={[
                  styles.textoTarefa,
                  item.concluida && styles.tarefaConcluida
                ]}
              >
                {item.texto}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoRemover}
              onPress={() => removerTarefa(item.id)}
            >
              <Text style={styles.textoRemover}>X</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: '#f2f2f2'
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10
  },
  contador: {
    textAlign: 'center',
    marginBottom: 15,
    fontSize: 16
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 15
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc'
  },
  botaoAdd: {
    marginLeft: 10,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderRadius: 8
  },
  textoBotao: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8
  },
  textoTarefa: {
    fontSize: 16
  },
  tarefaConcluida: {
    textDecorationLine: 'line-through',
    color: 'gray'
  },
  botaoRemover: {
    backgroundColor: '#f44336',
    padding: 8,
    borderRadius: 6
  },
  textoRemover: {
    color: '#fff',
    fontWeight: 'bold'
  }
});
