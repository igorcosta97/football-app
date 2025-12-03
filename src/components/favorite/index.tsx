import React, { useEffect, useState } from 'react';
import { Image, Pressable, Text, View } from "react-native";
import { formatDate } from '../../utils/formateDate';
import { getFavoriteTeam, saveFavoriteTeam } from '../../utils/storage';
import CardMatch from './match';

export interface MatchItem {
  title: string;
  homeTeam?: string;
  homeTeamLogo?: string | null;
  awayTeam: string;
  awayTeamLogo?: string | null;
  date: string;
  stadium?: string;
  location?: string;
  result?: string;
}

export interface FavoriteTeamProps {
  teamName: string;
  teamBadge: string;
  banner: string;
  lastMatch: MatchItem;
  nextMatch: MatchItem;
}

export function FavoriteTeamCard() {
  const [favoriteTeamName, setFavoriteTeamName] = useState<string>("");
  const [favoriteTeam, setFavoriteTeam] = useState<FavoriteTeamProps | null>(null);

  // Carrega quando abre o app
  useEffect(() => {
    const loadFavorite = async () => {
      const saved = await getFavoriteTeam();
      if (saved) {
        setFavoriteTeamName(saved);
      }
    };

    loadFavorite();
  }, []);

  const handleSelect = async (teamName: string): Promise<void> => {
    setFavoriteTeamName(teamName);
    await saveFavoriteTeam(teamName);
  };
  
   const teams = [
    { name: "Cruzeiro", logo: "https://r2.thesportsdb.com/images/media/team/badge/upsvvu1473538059.png" },
    { name: "Atlético", logo: "https://r2.thesportsdb.com/images/media/team/badge/x5lixs1743742872.png" },
    { name: "Palmeiras", logo: "https://r2.thesportsdb.com/images/media/team/badge/vsqwqp1473538105.png" },
    { name: "São Paulo", logo: "https://r2.thesportsdb.com/images/media/team/badge/sxpupx1473538135.png" },
    { name: "Corinthians", logo: "https://r2.thesportsdb.com/images/media/team/badge/vvuvps1473538042.png" },
    { name: "Santos", logo: "https://r2.thesportsdb.com/images/media/team/badge/j8xk9g1679447486.png" },
    { name: "Mirassol", logo: "https://r2.thesportsdb.com/images/media/team/badge/tfth1h1617198957.png" },
    { name: "Bragantino", logo: "https://r2.thesportsdb.com/images/media/team/badge/2p7tl41701423595.png" },
    { name: "Flamengo", logo: "https://r2.thesportsdb.com/images/media/team/badge/syptwx1473538074.png" },
    { name: "Vasco da Gama", logo: "https://r2.thesportsdb.com/images/media/team/badge/ynqlxo1630521109.png" },
    { name: "Botafogo", logo: "https://r2.thesportsdb.com/images/media/team/badge/bs5mbw1733004596.png" },
    { name: "Fluminense", logo: "https://r2.thesportsdb.com/images/media/team/badge/stvvwp1473538082.png" },
    { name: "Grêmio", logo: "https://r2.thesportsdb.com/images/media/team/badge/uvpwyt1473538089.png" },
    { name: "Internacional", logo: "https://r2.thesportsdb.com/images/media/team/badge/yprvxx1473538097.png" },
    { name: "Juventude", logo: "https://r2.thesportsdb.com/images/media/team/badge/ims5r81595004684.png" },
    { name: "Vitória", logo: "https://r2.thesportsdb.com/images/media/team/badge/tysrrx1473538156.png" },
    { name: "Bahia", logo: "https://r2.thesportsdb.com/images/media/team/badge/xuvtsv1473539308.png" },
    { name: "Fortaleza", logo: "https://r2.thesportsdb.com/images/media/team/badge/tosmdr1532853458.png" },
    { name: "Ceará", logo: "https://r2.thesportsdb.com/images/media/team/badge/rxxvyp1464886685.png" },
    { name: "Sport Recife", logo: "https://r2.thesportsdb.com/images/media/team/badge/tyrbls1545421563.png" },
    
    
  ];


  useEffect(() => {
    async function loadTeam() {
      try {
        const resTeam = await fetch(
          `https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=${favoriteTeamName}`
        );
        const dataTeam = await resTeam.json();

        if (!dataTeam.teams) return;

        const t = dataTeam.teams[0];
        const teamId = t.idTeam;
        const teamName = t.strTeam;
        const teamBadge = t.strBadge;
        const teamBanner = t.strBanner;


        const resLast = await fetch(
          `https://www.thesportsdb.com/api/v1/json/123/eventslast.php?id=${teamId}`
        );
        const last = await resLast.json();

        const resNext = await fetch(
          `https://www.thesportsdb.com/api/v1/json/123/eventsnext.php?id=${teamId}`
        );
        const next = await resNext.json();


        const lastMatch = last.results?.[0];
        const nextMatch = next.events?.[0];

        if (!lastMatch || !nextMatch) return;

        setFavoriteTeam({
          teamName: teamName,
          teamBadge: teamBadge,
          banner: teamBanner,
          lastMatch: {
            title: lastMatch.strEvent,
            homeTeam: lastMatch.strHomeTeam,
            homeTeamLogo: lastMatch.strHomeTeamBadge,
            awayTeam: lastMatch.strAwayTeam,
            awayTeamLogo: lastMatch.strAwayTeamBadge,
            date: formatDate(lastMatch.strTimestamp),
            stadium: lastMatch.strVenue,
            location: lastMatch.strCountry,
            result: `${lastMatch.intHomeScore ?? "?"} - ${lastMatch.intAwayScore ?? "?"}`,
          },
          nextMatch: {
            title: nextMatch.strEvent,
            homeTeam: nextMatch.strHomeTeam,
            homeTeamLogo: nextMatch.strHomeTeamBadge,
            awayTeam: nextMatch.strAwayTeam,
            awayTeamLogo: nextMatch.strAwayTeamBadge,
            stadium: nextMatch.strVenue,
            location: nextMatch.strCountry,
            date: formatDate(nextMatch.strTimestamp),
          },
        });

      } catch (err) {
        console.log("Erro:", err);
      }
    }

    loadTeam();
  }, [favoriteTeamName]);
  
  if(!favoriteTeamName){
    return (
    <View className="flex flex-row flex-wrap justify-between px-3 pt-4">

      {teams.map((team) => (
        <Pressable
          key={team.name}
          onPress={() => handleSelect(team.name)}
          className="w-1/4 items-center mb-6"
        >
          <Image
            source={{ uri: team.logo }}
            className="w-14 h-14 mb-1"
            resizeMode="contain"
          />
          <Text className="text-[11px] text-gray-700 text-center font-medium">
            {team.name}
          </Text>
        </Pressable>
      ))}

    </View>
  );

  }

  if (!favoriteTeam) {
    return (
      <View className="p-4">
        <Text className="text-lg text-gray-600">Carregando informações do time...</Text>
      </View>
    );
  }

  //console.log("Favorite Team Data:", favoriteTeam);

  return (
  <View>
    {favoriteTeam  ? (
      <View>
        <Image
          source={{ uri: favoriteTeam.banner }}
          className="w-full h-24"
          resizeMode="cover"
        />
        <View className='flex flex-row justify-between'>
          <View className="p-4 flex-row items-center justify-center gap-2">
            <Image 
              source={{ uri: favoriteTeam.teamBadge }}
              className="w-8 h-8 mb-2"
              resizeMode="contain"
            />
            <Text className="text-2xl font-bold text-gray-900 mb-2">
              {favoriteTeam.teamName}
            </Text>
          </View>
          <Pressable onPress={() => setFavoriteTeamName("")} className="self-start mt-4 mr-4">
            <Text className="text-blue-600 font-medium">Alterar Time</Text>
          </Pressable>
        </View>
        <View className="mb-4 bg-gray-300 rounded-xl p-4 gap-2">

        <CardMatch match={favoriteTeam.lastMatch} />
        
        <CardMatch match={favoriteTeam.nextMatch} />
        </View>
      </View>
    ) : (
      <View className="w-full h-24 bg-gray-300" />
    )}
  </View>
  );

}
