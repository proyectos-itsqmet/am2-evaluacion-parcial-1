import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import WelcomeScreen from "../screens/WelcomeScreen";
import { MyTabs } from "./BottomNavigator";

const Stack = createStackNavigator();

function MyStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="bottomTabs" component={MyTabs} />
    </Stack.Navigator>
  );
}

export default function StackNav() {
  return (
    <NavigationContainer>
      <MyStack />
    </NavigationContainer>
  );
}
