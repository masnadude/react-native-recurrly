import "@/global.css";
import { Text, View } from "react-native";
import { Link } from "expo-router";

export default function App() {
    return (
        <View className="flex-1 items-center justify-center bg-yellow-100">
            <Text className="text-xl font-bold text-red-400">
                Amba to Nativewind!
            </Text>
            <Link href="/onboarding" className="mt-4 rounded bg-blue-600 text-white p-4">
                Go to onboarding
            </Link>
            <Link href="/(auth)/sign-in" className="mt-4 rounded bg-blue-600 text-white p-4">
                Go to Sign-in
            </Link>
            <Link href="/(auth)/sign-up" className="mt-4 rounded bg-blue-600 text-white p-4">
                Go to Sign-Up
            </Link>

            <Link href="/Subscriptions/spotify">Spotify Subscripstion</Link>
            <Link
                href = {{
                    pathname: "/Subscriptions/[id]",
                    params: { id: "claude"}
                }}
            >
                CLaude Max Subscriptions
            </Link>
        </View>
    );
}