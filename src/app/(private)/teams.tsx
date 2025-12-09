/// <reference types="nativewind/types" />
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Modal,
  Pressable,
  Text,
  TextInput,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TEAMS } from "../../constants/teams";

// Updated Interface for "Scouting Watchlist"
interface TeamItem {
  id: string;
  name: string;
  logo: string;
  description: string; // Notes
  status: 'active' | 'inactive';
  priority: 'High' | 'Medium' | 'Low';
}

type TabType = 'All' | 'Active' | 'Inactive';

export default function Teams() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [teamList, setTeamList] = useState<TeamItem[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>('All');
  
  // State for Edit/Add
  const [modalVisible, setModalVisible] = useState(false);
  const [currentTeam, setCurrentTeam] = useState<TeamItem | null>(null);
  
  // Form Fields
  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formPriority, setFormPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [formLogo, setFormLogo] = useState("");
  
  // Dropdown State
  const [showDropdown, setShowDropdown] = useState(false);

  // Initialize with dummy "Scouting" data
  useEffect(() => {
    const initializedTeams: TeamItem[] = TEAMS.map((team, index) => ({
      id: index.toString(),
      name: team.name,
      logo: team.logo,
      description: index % 3 === 0 ? "Observar atacante" : "Analisar defesa",
      status: index % 4 === 0 ? 'inactive' : 'active',
      priority: index % 3 === 0 ? 'High' : (index % 2 === 0 ? 'Medium' : 'Low'),
    }));
    setTeamList(initializedTeams);
  }, []);

  const getFilteredTeams = () => {
    let filtered = teamList;

    // 1. Filter by Tab
    if (activeTab === 'Active') {
      filtered = filtered.filter(t => t.status === 'active');
    } else if (activeTab === 'Inactive') {
      filtered = filtered.filter(t => t.status === 'inactive');
    }

    // 2. Filter by Search
    if (search) {
      filtered = filtered.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));
    }

    return filtered;
  };

  const getSuggestions = () => {
    if (!formName) return [];
    return TEAMS.filter(t => 
      t.name.toLowerCase().includes(formName.toLowerCase())
    );
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      "Gerenciar Monitoramento",
      "Escolha uma ação para este time",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Alterar Status", 
          onPress: () => toggleStatus(id),
          style: "default"
        },
        { 
          text: "Remover da Lista", 
          onPress: () => removeTeam(id),
          style: "destructive"
        },
      ]
    );
  };

  const removeTeam = (id: string) => {
    setTeamList((prev) => prev.filter(item => item.id !== id));
  };

  const toggleStatus = (id: string) => {
    setTeamList((prev) => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: item.status === 'active' ? 'inactive' : 'active' };
      }
      return item;
    }));
  };

  const openEditModal = (team: TeamItem) => {
    setCurrentTeam(team);
    setFormName(team.name);
    setFormDescription(team.description);
    setFormPriority(team.priority);
    setFormLogo(team.logo);
    setShowDropdown(false);
    setModalVisible(true);
  };

  const openAddModal = () => {
    setCurrentTeam(null);
    setFormName("");
    setFormDescription("");
    setFormPriority("Medium");
    setFormLogo("");
    setShowDropdown(false);
    setModalVisible(true);
  };

  const handleSelectTeam = (team: { name: string, logo: string }) => {
    setFormName(team.name);
    setFormLogo(team.logo);
    setShowDropdown(false);
  };

  const handleSave = () => {
    if (!formName.trim()) {
      Alert.alert("Erro", "O nome do time é obrigatório.");
      return;
    }

    if (currentTeam) {
      // Edit Mode
      setTeamList((prev) => prev.map(item => {
        if (item.id === currentTeam.id) {
          return {
            ...item,
            name: formName,
            description: formDescription,
            priority: formPriority,
            // Keep existing logo if not changed, or update if we allow editing logo (currently we set formLogo on edit open)
            logo: formLogo || item.logo 
          };
        }
        return item;
      }));
    } else {
      // Add Mode
      const newTeam: TeamItem = {
        id: Date.now().toString(),
        name: formName,
        logo: formLogo || "https://cdn-icons-png.flaticon.com/512/166/166355.png", // Use selected logo or default
        description: formDescription,
        status: 'active',
        priority: formPriority,
      };
      setTeamList((prev) => [newTeam, ...prev]);
    }
    setModalVisible(false);
    setCurrentTeam(null);
  };

  const getPriorityColor = (p: string) => {
    switch(p) {
      case 'High': return 'text-red-600 bg-red-100';
      case 'Medium': return 'text-yellow-700 bg-yellow-100';
      case 'Low': return 'text-green-700 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const renderItem = ({ item }: { item: TeamItem }) => (
    <View className={`flex-row p-4 mb-3 rounded-xl items-center shadow-sm border ${item.status === 'active' ? 'bg-white border-transparent' : 'bg-gray-100 border-gray-200 opacity-80'}`}>
      {/* Logo */}
      <Image
        source={{ uri: item.logo }}
        className={`w-14 h-14 rounded-full mr-4 ${item.status === 'inactive' ? 'grayscale' : ''}`}
        resizeMode="contain"
      />

      {/* Info */}
      <View className="flex-1 mr-2 gap-1">
        <View className="flex-row items-center gap-2">
          <Text className={`text-base font-bold ${item.status === 'inactive' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
            {item.name}
          </Text>
          {item.status === 'inactive' && (
             <View className="bg-gray-200 px-2 py-0.5 rounded text-xs">
                <Text className="text-[10px] text-gray-500 font-bold uppercase">Inativo</Text>
             </View>
          )}
        </View>

        <Text className="text-gray-500 text-xs" numberOfLines={1}>
          {item.description || "Sem observações"}
        </Text>

        {/* Priority Badge */}
        <View className="flex-row mt-1">
           <View className={`px-2 py-1 rounded ${getPriorityColor(item.priority)}`}>
              <Text className="text-[10px] font-bold uppercase">{item.priority}</Text>
           </View>
        </View>
      </View>

      {/* Actions */}
      <View className="flex-col gap-2 justify-center">
        <Pressable 
          onPress={() => openEditModal(item)}
          className="p-2 bg-blue-50 rounded-full active:bg-blue-100"
        >
          <Ionicons name="create-outline" size={18} color="#2563EB" />
        </Pressable>
        
        <Pressable 
          onPress={() => handleDelete(item.id)}
          className="p-2 bg-red-50 rounded-full active:bg-red-100"
        >
          <Ionicons name="trash-outline" size={18} color="#EF4444" />
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-100">
      <View className="flex-1 px-4 pt-4">
        <View className="flex-row justify-between items-center mb-4">
           <Text className="text-2xl font-bold text-gray-900">Monitoramento</Text>
           {/* Add Button */}
           <Pressable onPress={openAddModal} className="bg-blue-600 p-2 rounded-full">
             <Ionicons name="add" size={24} color="white" />
           </Pressable>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-white rounded-xl px-4 py-3 mb-4 shadow-sm">
          <Ionicons name="search" size={20} color="#9CA3AF" />
          <TextInput
            placeholder="Buscar na lista..."
            className="flex-1 ml-3 text-base text-gray-900"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={20} color="#9CA3AF" />
            </Pressable>
          )}
        </View>

        {/* Tabs */}
        <View className="flex-row gap-2 mb-4">
          {(['All', 'Active', 'Inactive'] as TabType[]).map((tab) => (
             <Pressable
               key={tab}
               onPress={() => setActiveTab(tab)}
               className={`px-4 py-2 rounded-full border ${activeTab === tab ? 'bg-gray-900 border-gray-900' : 'bg-transparent border-gray-300'}`}
             >
               <Text className={`font-semibold ${activeTab === tab ? 'text-white' : 'text-gray-600'}`}>
                 {tab === 'All' ? 'Todos' : (tab === 'Active' ? 'Ativos' : 'Inativos')}
               </Text>
             </Pressable>
          ))}
        </View>

        {/* List */}
        <FlatList
          data={getFilteredTeams()}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={renderItem}
          ListEmptyComponent={() => (
            <View className="items-center justify-center mt-10">
              <Text className="text-gray-500 text-lg">Nenhum time encontrado</Text>
            </View>
          )}
        />
      </View>

      {/* Add/Edit Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/60 px-4">
          <View className="bg-white rounded-2xl w-full p-6 shadow-xl max-h-[90%]">
            <View className="flex-row justify-between items-center mb-4">
               <Text className="text-xl font-bold text-gray-900">
                 {currentTeam ? "Editar Observação" : "Adicionar Time"}
               </Text>
               <Pressable onPress={() => setModalVisible(false)}>
                  <Ionicons name="close" size={24} color="#6B7280" />
               </Pressable>
            </View>
            
            <Text className="text-sm font-semibold text-gray-700 mb-1">Nome do Time</Text>
            
            <View className="relative z-50 mb-4">
              <TextInput
                className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 font-medium"
                value={formName}
                onChangeText={(text) => {
                  setFormName(text);
                  setShowDropdown(true);
                }}
                onFocus={() => setShowDropdown(true)}
                placeholder="Ex: Novo Time FC"
              />
              
              {/* Dropdown Suggestions */}
              {showDropdown && !currentTeam && formName.length > 0 && (
                <View className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg max-h-40 mt-1 z-50">
                   <FlatList
                      data={getSuggestions()}
                      keyExtractor={(item) => item.name}
                      nestedScrollEnabled
                      keyboardShouldPersistTaps="handled"
                      renderItem={({ item }) => (
                         <Pressable
                            className="flex-row items-center p-3 border-b border-gray-100 active:bg-gray-50"
                            onPress={() => handleSelectTeam(item)}
                         >
                            <Image source={{ uri: item.logo }} className="w-6 h-6 mr-2" resizeMode="contain" />
                            <Text className="text-gray-900">{item.name}</Text>
                         </Pressable>
                      )}
                      ListEmptyComponent={
                         <View className="p-3">
                            <Text className="text-gray-400 italic">Nenhum time encontrado. Será criado um time personalizado.</Text>
                         </View>
                      }
                   />
                </View>
              )}
            </View>

            {/* Preview Logo if selected */}
            {formLogo ? (
               <View className="items-center mb-4">
                  <Image source={{ uri: formLogo }} className="w-16 h-16" resizeMode="contain" />
                  <Text className="text-xs text-gray-400 mt-1">Logo selecionado</Text>
               </View>
            ) : null}

            <Text className="text-sm font-semibold text-gray-700 mb-1">Notas de Observação</Text>
            <TextInput
              className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4 text-gray-900 h-24"
              value={formDescription}
              onChangeText={setFormDescription}
              multiline
              textAlignVertical="top"
              placeholder="Digite aqui suas anotações..."
            />

            <Text className="text-sm font-semibold text-gray-700 mb-2">Prioridade</Text>
            <View className="flex-row gap-3 mb-6">
              {(['High', 'Medium', 'Low'] as const).map((p) => (
                <Pressable
                  key={p}
                  onPress={() => setFormPriority(p)}
                  className={`flex-1 py-2 rounded-lg items-center border ${formPriority === p ? 'bg-blue-50 border-blue-500' : 'bg-white border-gray-200'}`}
                >
                  <Text className={`font-semibold ${formPriority === p ? 'text-blue-700' : 'text-gray-600'}`}>
                    {p}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Pressable 
              className="bg-blue-600 p-4 rounded-xl items-center shadow-sm active:bg-blue-700"
              onPress={handleSave}
            >
              <Text className="font-bold text-white text-base">
                {currentTeam ? "Salvar Alterações" : "Adicionar Time"}
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
