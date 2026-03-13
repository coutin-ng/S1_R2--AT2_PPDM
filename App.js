import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Pressable, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {

  function salvarCadastro() {
    Alert.alert("Sucesso", "Registro salvo com sucesso!");
  }

  return (
    <SafeAreaView style={styles.areaSegura}>

      <StatusBar style="auto" />

      <ScrollView>

        <View style={styles.topo}>
          <Text style={styles.titulo}>Cadastro de usuário</Text>
        </View>

        <View style={styles.container}>

          <View style={styles.card}>

            <Text style={styles.label}>Nome</Text>
            <TextInput
              style={styles.input}
            />

            <Text style={styles.label}>E-mail</Text>
            <TextInput
              style={styles.input}
            />

            <Text style={styles.label}>Telefone</Text>
            <TextInput
              style={styles.input}
            />

            <Text style={styles.label}>Data de nascimento</Text>
            <TextInput
              style={styles.input}
            />

            <Pressable
              style={({ pressed }) => [
                styles.botao,
                { opacity: pressed ? 0.6 : 1 }
              ]}
              onPress={salvarCadastro}
            >
              <Text style={styles.textoBotao}>Salvar</Text>
            </Pressable>

          </View>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  areaSegura: {
    flex: 1,
    backgroundColor: "#dfe6e9"
  },

  topo: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 10
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold"
  },

  container: {
    alignItems: "center",
    padding: 20
  },

  card: {
    width: 320,
    backgroundColor: "#ffffff",
    padding: 20,
    borderWidth: 1,
    borderColor: "#bbb",
    borderRadius: 12,
    elevation: 6
  },

  label: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: "600"
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginTop: 5
  },

  botao: {
    marginTop: 25,
    backgroundColor: "#f38831",
    padding: 12,
    borderRadius: 6,
    alignItems: "center"
  }

});