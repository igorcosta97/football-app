import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    ScrollView,
    Text,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { formatDate } from "../../utils/formateDate";

export interface LeagueItem {
  idTeam: string;
  strTeam: string;
  strTeamBadge: string;
  intRank: string;
  intPoints: string;
  intPlayed: string;
  intGoalsFor: string;
  intGoalsAgainst: string;
  intGoalDifference: string;
}

export interface LeagueMatch {
  idEvent: string;
  strEvent: string;
  dateEvent: string;
  strHomeTeam: string;
  strAwayTeam: string;
  strHomeTeamBadge: string;
  strAwayTeamBadge: string;
  strVenue: string;
  strCountry: string;
}

interface LeagueTableProps {
  leagueId?: string;
}

export default function LeagueTable({ leagueId: initialLeagueId }: LeagueTableProps) {
  const [leagueId, setLeagueId] = useState<string | undefined>(initialLeagueId);
  const [leagueData, setLeagueData] = useState<LeagueItem[]>([]);
  const [listMatches, setListMatches] = useState<LeagueMatch[]>([]);
  const [loadingTable, setLoadingTable] = useState(true);
  const [loadingMatches, setLoadingMatches] = useState(true);

  useEffect(() => {
    setLeagueId(initialLeagueId);
  }, [initialLeagueId]);

  const leagues = [
    { id: "4351", name: "Brasileirão Série A", banner: require("../../assets/brasileirao.png") },
    { id: "4725", name: "Copa do Brasil", banner: require("../../assets/copadobrasil.png") },
    { id: "4501", name: "Libertadores", banner: require("../../assets/libertadores.png") },
  ];

  const selectedLeague = leagues.find((l) => l.id === leagueId);

  // Carrega tabela
  useEffect(() => {
    async function loadTable() {
      if (!leagueId) return;
      setLoadingTable(true);
      try {
        const response = await fetch(
          `https://www.thesportsdb.com/api/v1/json/123/lookuptable.php?l=${leagueId}`
        );
        const data = await response.json();
        setLeagueData(data?.table ?? []);
      } catch (error) {
        console.error("Erro ao buscar tabela:", error);
        setLeagueData([]);
      } finally {
        setLoadingTable(false);
      }
    }
    loadTable();
  }, [leagueId]);

  // Carrega próximas partidas
  useEffect(() => {
    async function loadMatches() {
      if (!leagueId) return;
      setLoadingMatches(true);
      try {
        const response = await fetch(
          `https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=${leagueId}`
        );
        const data = await response.json();
        if (data?.events) {
          const matches: LeagueMatch[] = data.events.map((m: any) => ({
            idEvent: m.idEvent,
            strEvent: m.strEvent,
            dateEvent: formatDate(m.strTimestamp),
            strHomeTeam: m.strHomeTeam,
            strAwayTeam: m.strAwayTeam,
            strHomeTeamBadge: m.strHomeTeamBadge,
            strAwayTeamBadge: m.strAwayTeamBadge,
            strVenue: m.strVenue,
            strCountry: m.strCountry,
          }));
          setListMatches(matches);
        } else {
          setListMatches([]);
        }
      } catch (error) {
        console.error("Erro ao buscar partidas:", error);
        setListMatches([]);
      } finally {
        setLoadingMatches(false);
      }
    }
    loadMatches();
  }, [leagueId]);

  return (
    <SafeAreaView className="flex-1 bg-white px-4 pt-4">
      {/* Se nenhuma liga foi escolhida → lista de ligas */}
      {!leagueId && (
        <View className="mt-10">
          <Text className="text-2xl font-bold mb-6">Escolha um campeonato:</Text>
          {leagues.map((league) => (
            <Pressable
              key={league.id}
              onPress={() => setLeagueId(league.id)}
              className="bg-gray-100 rounded-xl px-4 py-4 mb-3 flex-row items-center"
            >
              <Image source={league.banner} className="w-16 h-16 rounded-lg mr-4" resizeMode="contain" />
              <Text className="text-lg font-semibold">{league.name}</Text>
            </Pressable>
          ))}
        </View>
      )}

      {/* Se uma liga foi escolhida → banner + tabela + partidas */}
      {leagueId && (
        <ScrollView>
          <Image source={selectedLeague?.banner} className="w-full h-40 rounded-2xl mb-4" resizeMode="cover" />

          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-2xl font-bold">{selectedLeague?.name}</Text>
            <Pressable onPress={() => setLeagueId(undefined)}>
              <Text className="text-blue-600 font-semibold">Mudar Liga</Text>
            </Pressable>
          </View>

          {/* Tabela */}
          {loadingTable ? (
            <ActivityIndicator size="large" className="my-4" />
          ) : leagueData.length > 0 ? (
            <FlatList
              data={leagueData}
              keyExtractor={(item) => item.idTeam}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-3 mb-2">
                  <Text className="w-8 text-lg font-bold text-center">{item.intRank}</Text>
                  <Image source={{ uri: item.strTeamBadge }} className="w-10 h-10 mr-3" />
                  <Text className="flex-1 text-base font-semibold">{item.strTeam}</Text>
                  <View className="items-end">
                    <Text className="font-bold">PTS: {item.intPoints}</Text>
                    <Text className="text-xs text-gray-600">
                      PJ {item.intPlayed} · GM {item.intGoalsFor} · GS {item.intGoalsAgainst}
                    </Text>
                    <Text className="text-xs font-semibold">SG {item.intGoalDifference}</Text>
                  </View>
                </View>
              )}
            />
          ) : (
            <Text className="text-gray-600 text-lg mb-4">Nenhuma classificação disponível para esta liga.</Text>
          )}

          {/* Próximas partidas */}
          <Text className="text-2xl font-bold mt-6 mb-4">Próximos jogos</Text>
          {loadingMatches ? (
            <ActivityIndicator size="large" />
          ) : listMatches.length > 0 ? (
            <FlatList
              data={listMatches}
              keyExtractor={(item) => item.idEvent}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View className="bg-gray-100 rounded-xl p-4 mb-3 flex-row items-center">
                  <Image source={{ uri: item.strHomeTeamBadge }} className="w-10 h-10 mr-2" />
                  <Text className="font-semibold">{item.strHomeTeam}</Text>
                  <Text className="mx-2">vs</Text>
                  <Text className="font-semibold">{item.strAwayTeam}</Text>
                  <Image source={{ uri: item.strAwayTeamBadge }} className="w-10 h-10 ml-2" />
                  <Text className="text-xs text-gray-600 ml-auto">{item.dateEvent}</Text>
                </View>
              )}
            />
          ) : (
            <Text className="text-gray-600 text-lg">Nenhuma partida encontrada.</Text>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
