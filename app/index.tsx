import { View } from "react-native";
import { APP_TEST_IDS } from "@/lib/constants";

export default function HomeScreen() {
    return <View className="flex-1" testID={APP_TEST_IDS.root} />;
}
