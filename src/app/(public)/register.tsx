import { router } from "expo-router";
import { createUserWithEmailAndPassword, User } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import {
    Alert,
    Keyboard,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import { auth, db } from "../../services/firebase/firebaseConfig";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  // Campos do endereço
  const [cep, setCep] = useState("");
  const [rua, setRua] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [numero, setNumero] = useState("");

  const fetchAddress = async (cepValue: string) => {
    try {
      const cleanCep = cepValue.replace(/\D/g, "");
      if (cleanCep.length !== 8) return;

      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const data = await response.json();

      if (data.erro) {
        Alert.alert("CEP não encontrado");
        return;
      }

      setRua(data.logradouro || "");
      setBairro(data.bairro || "");
      setCidade(data.localidade || "");
      setEstado(data.uf || "");
    } catch (err) {
      console.log(err);
      Alert.alert("Erro ao buscar endereço");
    }
  };

  const register = async () => {
    try {
    if (!email || !password || !confirm || !cep || !numero) {
        return Alert.alert("Preencha todos os campos.");
    }

    if (password !== confirm) {
        return Alert.alert("As senhas não coincidem.");
    }

    // Cria usuário no Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user: User = userCredential.user;

    // Salva dados do endereço no Firestore
    const userAddressRef = doc(db, "users", user.uid); 
    await setDoc(userAddressRef, {
    address: { cep, rua, numero, bairro, cidade, estado },
    });

      Alert.alert("Sucesso", "Conta criada com sucesso!");
      router.replace("/");
    } catch (err: any) {
      console.log(err.message);

      if (err.code === "auth/email-already-in-use") {
        Alert.alert("Este email já está em uso.");
      } else if (err.code === "auth/invalid-email") {
        Alert.alert("Email inválido.");
      } else if (err.code === "auth/weak-password") {
        Alert.alert("A senha deve ter pelo menos 6 caracteres.");
      } else {
        Alert.alert("Erro ao criar conta.");
      }
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 bg-white items-center justify-center px-6">
        <Text className="text-3xl font-bold mb-1">Criar Conta</Text>
        <Text className="text-base text-gray-600 mb-6">
          Preencha os dados abaixo
        </Text>

        {/* Email e Senha */}
        <TextInput
          placeholder="Email"
          placeholderTextColor="#999"
          className="w-full h-12 border border-gray-300 rounded-xl px-3 mb-3 text-base"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          placeholder="Senha"
          placeholderTextColor="#999"
          secureTextEntry
          className="w-full h-12 border border-gray-300 rounded-xl px-3 mb-3 text-base"
          value={password}
          onChangeText={setPassword}
        />
        <TextInput
          placeholder="Confirmar Senha"
          placeholderTextColor="#999"
          secureTextEntry
          className="w-full h-12 border border-gray-300 rounded-xl px-3 mb-3 text-base"
          value={confirm}
          onChangeText={setConfirm}
        />

        {/* Endereço via CEP */}
        <TextInput
          placeholder="CEP"
          placeholderTextColor="#999"
          className="w-full h-12 border border-gray-300 rounded-xl px-3 mb-3 text-base"
          value={cep}
          onChangeText={(text) => {
            setCep(text);
            fetchAddress(text);
          }}
          keyboardType="numeric"
        />

        {/* Campos preenchidos automaticamente */}
        <TextInput
          placeholder="Rua"
          placeholderTextColor="#999"
          className="w-full h-12 border border-gray-300 rounded-xl px-3 mb-3 text-base bg-gray-100"
          value={rua}
          editable={false}
        />
        <TextInput
          placeholder="Bairro"
          placeholderTextColor="#999"
          className="w-full h-12 border border-gray-300 rounded-xl px-3 mb-3 text-base bg-gray-100"
          value={bairro}
          editable={false}
        />
        <TextInput
          placeholder="Cidade"
          placeholderTextColor="#999"
          className="w-full h-12 border border-gray-300 rounded-xl px-3 mb-3 text-base bg-gray-100"
          value={cidade}
          editable={false}
        />
        <TextInput
          placeholder="Estado"
          placeholderTextColor="#999"
          className="w-full h-12 border border-gray-300 rounded-xl px-3 mb-3 text-base bg-gray-100"
          value={estado}
          editable={false}
        />
        <TextInput
          placeholder="Número"
          placeholderTextColor="#999"
          className="w-full h-12 border border-gray-300 rounded-xl px-3 mb-3 text-base"
          value={numero}
          onChangeText={setNumero}
          keyboardType="numeric"
        />

        <TouchableOpacity
          className="w-full bg-emerald-500 py-3 rounded-xl mt-1 items-center"
          onPress={register}
        >
          <Text className="text-white text-lg font-semibold">Cadastrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="mt-5"
          onPress={() => router.push("/login")}
        >
          <Text className="text-blue-500 text-lg font-semibold">
            Já tem conta? Entrar
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableWithoutFeedback>
  );
}
