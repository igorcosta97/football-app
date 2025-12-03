import { router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import {
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { auth } from "../../services/firebase/firebaseConfig";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/");
    } catch (err: any) {
      console.log(err.message);
      alert("Email ou senha incorretos");
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 bg-white items-center justify-center px-6">
        <Text className="text-3xl font-bold mb-1">Bem-vindo</Text>
        <Text className="text-base text-gray-600 mb-6">
          Faça login para continuar
        </Text>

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

        <TouchableOpacity
          onPress={login}
          className="w-full bg-blue-500 py-3 rounded-xl mt-1 items-center"
        >
          <Text className="text-white text-lg font-semibold">Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="mt-5"
          onPress={() => router.push("/(public)/register")}
        >
          <Text className="text-blue-500 text-lg font-semibold">
            Criar conta
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableWithoutFeedback>
  );
}

