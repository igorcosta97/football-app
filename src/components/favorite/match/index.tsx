import React from "react";
import { Image, Text, View } from "react-native";
import { MatchItem } from "..";

export default function CardMatch({ match }: { match: MatchItem }) {
  return (
    <View className="bg-white rounded-xl p-3 mb-4 shadow shadow-slate-300">

      {/* Título */}
      <Text className="text-gray-900 font-semibold text-base mb-2 text-center">
        {match.title}
      </Text>

      {/* Linha */}
      <View className="w-full h-[1px] bg-gray-200 mb-3" />

      <View className="flex-row items-center justify-between">

        {/* LOGOS */}
        <View className="flex-row items-center flex-1">

          {/* Home */}
          {match.homeTeamLogo ? (
            <Image
              source={{ uri: match.homeTeamLogo }}
              className="w-10 h-10"
              resizeMode="contain"
            />
          ) : (
            <View className="w-10 h-10 bg-gray-200 rounded-full" />
          )}

          {/* X */}
          <Text className="mx-3 text-2xl font-extrabold text-gray-800">×</Text>

          {/* Away */}
          {match.awayTeamLogo ? (
            <Image
              source={{ uri: match.awayTeamLogo }}
              className="w-10 h-10"
              resizeMode="contain"
            />
          ) : (
            <View className="w-10 h-10 bg-gray-200 rounded-full" />
          )}
        </View>

        {/* INFO */}
        <View className="items-end">

          {/* Estádio */}
          {match.stadium && (
            <Text className="text-gray-900 font-medium text-xs mb-1">
              🏟 {match.stadium}
            </Text>
          )}

          {/* Data */}
          <Text className="text-gray-700 text-sm font-semibold">
            {match.date}
          </Text>

          {/* Placar */}
          {match.result && (
            <Text className="text-xl font-extrabold text-gray-900 mt-1">
              {match.result}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}
