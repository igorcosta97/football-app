import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Image, Text, View } from "react-native";
import { MatchProps } from "..";

export function CardMatchInfo({ match }: { match: MatchProps }) {
  return (
    <View className="w-full bg-white rounded-2xl p-4">

      {/* Times */}
      <View className="flex-row items-center justify-between">
        
        {/* Time A */}
        <View className="flex-row items-center gap-2 w-1/3">
          {match.logoTeamA ? (
            <Image
              source={{ uri: match.logoTeamA }}
              className="w-10 h-10"
              resizeMode="contain"
            />
          ) : (
            <View className="w-10 h-10 bg-gray-200 rounded-full" />
          )}
          <Text className="font-bold text-base">{match.teamA}</Text>
        </View>

        {/* X */}
        <Text className="text-xl font-extrabold text-gray-700">X</Text>

        {/* Time B */}
        <View className="flex-row items-center gap-2 w-1/3 justify-end">
          <Text className="font-bold text-base text-right">{match.teamB}</Text>
          {match.logoTeamB ? (
            <Image
              source={{ uri: match.logoTeamB }}
              className="w-10 h-10"
              resizeMode="contain"
            />
          ) : (
            <View className="w-10 h-10 bg-gray-200 rounded-full" />
          )}
        </View>

      </View>

      {/* Divider */}
      <View className="w-full h-px bg-gray-200 my-3" />

      {/* Infos */}
      <View className="items-center w-full">
        
        <Text className="text-gray-700 font-medium">
          {match.date}
        </Text>

        <View className="flex-row items-center mt-1 gap-4">

          {/* Estádio */}
          <View className="flex-row items-center">
            <MaterialCommunityIcons
              name="stadium-variant"
              size={18}
              color="#4B5563"
            />
            <Text className="text-gray-600 ml-1">
              {match.stadium}
            </Text>
          </View>

          {/* Localização */}
          <View className="flex-row items-center">
            <MaterialCommunityIcons
              name="map-marker"
              size={16}
              color="#6B7280"
            />
            <Text className="text-gray-500 text-sm ml-1">
              {match.location}
            </Text>
          </View>

        </View>

      </View>

    </View>
  );
}
