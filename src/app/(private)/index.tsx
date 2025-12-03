import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Banner } from "../../components/banner";
import { FavoriteTeamCard } from "../../components/favorite";
import { Header } from "../../components/header";
import Section from "../../components/section";
import TrendingMatches from "../../components/trending";

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-transparent">
      <View className="w-full px-4 mt-4">
        <Header/>
      </View>
      <ScrollView style={{ flex: 1 }} className="flex-1 bg-slate-200" showsVerticalScrollIndicator ={false}>
        <View className="w-full px-4 mt-4">
          <Banner/>
        </View>
        <Section name="Destaques do dia" size="text-2xl" label="" action={() => console.log("Button pressed")} />
        <TrendingMatches />
        <Section name="Time Favorito" size="text-2xl" label="" action={() => console.log("Button pressed")} />
        <FavoriteTeamCard />
      </ScrollView>
    </SafeAreaView>
  );
}
