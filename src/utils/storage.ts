import AsyncStorage from "@react-native-async-storage/async-storage";

// Tipo do time (caso queira expandir futuramente)
export type FavoriteTeam = string | null;

export async function saveFavoriteTeam(teamName: string): Promise<void> {
  try {
    await AsyncStorage.setItem("@favorite_team", teamName);
  } catch (e) {
    console.log("Erro ao salvar time favorito:", e);
  }
}

export async function getFavoriteTeam(): Promise<FavoriteTeam> {
  try {
    const value = await AsyncStorage.getItem("@favorite_team");
    return value;
  } catch (e) {
    console.log("Erro ao buscar time favorito:", e);
    return null;
  }
}

export async function clearFavoriteTeam(): Promise<void> {
  try {
    await AsyncStorage.removeItem("@favorite_team");
  } catch (e) {
    console.log("Erro ao limpar time favorito:", e);
  }
}
