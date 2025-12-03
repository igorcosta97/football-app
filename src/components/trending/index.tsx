import React, { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import PagerView from 'react-native-pager-view';
import { formatDate } from '../../utils/formateDate';
import { getLocalDate } from '../../utils/getLocalDate';
import { CardMatchInfo } from './match';

export interface MatchProps {
  id: string;
  teamA: string;
  teamB: string;
  logoTeamA: string | null;
  logoTeamB: string | null;
  date: string;
  stadium: string;
  location: string;
}

export default function TrendingMatches() {
  const [match, setMatch] = useState<MatchProps[]>([]);
  const pagerRef = useRef<PagerView>(null);

  useEffect(() => {
    async function fetchMatches() {
      try {
        const base = "https://www.thesportsdb.com/api/v1/json/123/eventsday.php";
        const date = getLocalDate(); 
        const leagues = [
          "Brazilian Serie A",
          "Copa do Brasil",
          "Copa Libertadores"
        ];
        
        leagues.forEach(async (league) => {
          const response = await fetch(`${base}?d=${date}&l=${encodeURIComponent(league)}`);
          const data = await response.json();
          if (data.events) {
            const matchesForLeague = data.events.map((event: any) => ({
              id: event.idEvent,
              teamA: event.strHomeTeam,
              teamB: event.strAwayTeam,
              logoTeamA: event.strHomeTeamBadge,
              logoTeamB: event.strAwayTeamBadge,
              date: formatDate(event.strTimestamp),
              stadium: event.strVenue,
              location: event.strCountry
            }));
            setMatch(prevMatches => [...prevMatches, ...matchesForLeague]);
          }
        });
      } catch (error) {
        console.error('Error fetching matches:', error);
      }
    }
    fetchMatches();
  }, []);

  return (
    <View className="w-full h-40 md:h-60 rounded-2xl overflow-hidden">
      <PagerView
        ref={pagerRef}
        initialPage={0}
        pageMargin={14}
        style={{ height: "100%", borderRadius: 16 }}
      >
        {match.length === 0 ? (
          <View className="flex-1 items-center justify-center" key="no-matches">
            <Text className="text-gray-500">Nenhum jogo disponível</Text>
          </View>
        ) : (
          match.map((item, index) => (
            <View key={index} className="px-3">
              <Pressable
                onPress={() => console.log("Clicou no jogo", item.id)}
                className="active:opacity-70"
              >
                <CardMatchInfo match={item} />
              </Pressable>
            </View>
          ))
        )}
      </PagerView>
    </View>
  );
}
