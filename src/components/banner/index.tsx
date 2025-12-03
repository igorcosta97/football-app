import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Image, Pressable, View } from "react-native";
import PagerView from "react-native-pager-view";

export function Banner() {
  const pagerRef = useRef<PagerView>(null);
  const [page, setPage] = useState(0);
  const totalPages = 3;

  useEffect(() => {
    const interval = setInterval(() => {
      const nextPage = (page + 1) % totalPages;
      pagerRef.current?.setPageWithoutAnimation(nextPage);
      setPage(nextPage);
    }, 9000);

    return () => clearInterval(interval);
  }, [page]);

  return (
    <View className="w-full h-36 md:h-60 rounded-2xl mt-5 mb-4">
      <PagerView
        ref={pagerRef}
        style={{ flex: 1 }}
        initialPage={0}
        pageMargin={14}
        onPageSelected={(e) => setPage(e.nativeEvent.position)}
        className="rounded-2xl overflow-hidden"
      >
        {/* Brasileirão */}
        <Pressable
          key={1}
          className="w-full h-36 md:h-60 rounded-2xl"
          onPress={() =>
            router.push({
              pathname: "/leagues",
              params: { leagueId: "4351" },
            })
          }
        >
          <Image
            source={require("../../assets/brasileirao.png")}
            className="w-full h-36 md:h-60 rounded-2xl"
          />
        </Pressable>

        {/* Copa do Brasil */}
        <Pressable
          key={2}
          className="w-full h-36 md:h-60 rounded-2xl"
          onPress={() =>
            router.push({
              pathname: "/leagues",
              params: { leagueId: "4725" },
            })
          }
        >
          <Image
            source={require("../../assets/copadobrasil.png")}
            className="w-full h-36 md:h-60 rounded-2xl"
          />
        </Pressable>

        {/* Libertadores */}
        <Pressable
          key={3}
          className="w-full h-36 md:h-60 rounded-2xl"
          onPress={() =>
            router.push({
              pathname: "/leagues",
              params: { leagueId: "4501" },
            })
          }
        >
          <Image
            source={require("../../assets/libertadores.png")}
            className="w-full h-36 md:h-60 rounded-2xl"
          />
        </Pressable>
      </PagerView>
    </View>
  );
}
