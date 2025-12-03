import { useLocalSearchParams } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import LeagueTable from "../../components/league";

 

export default function LeaguesScreen() {
  const { leagueId } = useLocalSearchParams<{ leagueId?: string }>();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <LeagueTable leagueId={leagueId} />
    </SafeAreaView>
  );
}
