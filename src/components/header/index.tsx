import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export function Header() {
    return (
        <View className="w-full h-12 flex flex-row items-center justify-center" >
            <View className="flex flex-row items-center justify-center gap-2">
                <MaterialCommunityIcons name="soccer" size={24} color="#000000" />
                <Text className="text-xl font-bold">FutScout</Text>
            </View>
        </View>
    );
}