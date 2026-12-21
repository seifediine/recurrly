import "@/global.css"
import { Text, View } from "react-native";
import {Link} from "expo-router";

export default function App() {
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="text-3xl font-bold text-success">
                Welcome to Nativewind!
            </Text>
          <Link href="/onboarding" className="mt-4 p-4 bg-primary rounded text-white">Go to Onboarding</Link>
          <Link href="/(auth)/sign-in" className="mt-4 p-4 bg-primary rounded text-white">Go to Sign In</Link>
          <Link href="/(auth)/sign-up" className="mt-4 p-4 bg-primary rounded text-white">Create an Account</Link>
          <Link href={{
            pathname: "/subscriptions/[id]",
            params: {id: "claude"}
          }}>Claude Max Subscription</Link>
        </View>
    );
}