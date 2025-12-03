import { doc, getDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../contexts/AuthContext";
import { db } from "../../services/firebase/firebaseConfig";

type Endereco = {
  rua: string;
  numero: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
};

export default function ConfigScreen() {
  const { user, logout } = useAuth();
  const [endereco, setEndereco] = useState<Endereco | null>(null);

  useEffect(() => {
    if (!user) return;

    const fetchEndereco = async () => {
      try {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setEndereco(docSnap.data().address as Endereco);
        }
      } catch (err) {
        console.log("Erro ao buscar endereço:", err);
      }
    };

    fetchEndereco();
  }, [user]);

  return (
    <SafeAreaView className="flex-1 bg-white p-4">
      <View className="mt-4">
        <Text className="text-2xl font-bold mb-6">Configurações</Text>

        <View className="bg-gray-100 p-4 rounded-xl mb-6">
          <Text className="text-lg font-semibold mb-2">Dados do Usuário</Text>
          <Text className="text-base text-gray-700">
            UID: {user?.uid ?? "—"}
          </Text>
          <Text className="text-base text-gray-700">
            Email: {user?.email ?? "—"}
          </Text>
        </View>

        {endereco && (
          <View className="bg-gray-100 p-4 rounded-xl mb-6">
            <Text className="text-lg font-semibold mb-2">Endereço</Text>
            <Text className="text-base text-gray-700">Rua: {endereco.rua}</Text>
            <Text className="text-base text-gray-700">Número: {endereco.numero}</Text>
            <Text className="text-base text-gray-700">Bairro: {endereco.bairro}</Text>
            <Text className="text-base text-gray-700">Cidade: {endereco.cidade}</Text>
            <Text className="text-base text-gray-700">Estado: {endereco.estado}</Text>
            <Text className="text-base text-gray-700">CEP: {endereco.cep}</Text>
          </View>
        )}

        <TouchableOpacity
          onPress={logout}
          className="bg-red-500 py-3 rounded-xl"
        >
          <Text className="text-center text-white text-lg font-bold">Sair</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
