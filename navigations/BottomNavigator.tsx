import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import RegisterPetScreen from "../screens/RegisterPetScreen";
import DetailPetScreen from "../screens/DetailPetScreen";
import ManagePetScreen from "../screens/ManagePetScreen";
import {
  AntDesign,
  FontAwesome5,
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";
import ListScreen from "../screens/ListScreen";

const Tab = createBottomTabNavigator();

export function MyTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Registro"
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen
        name="Registro"
        component={RegisterPetScreen}
        options={{
          tabBarIcon: () => <AntDesign name="form" size={24} />,
        }}
      />
      <Tab.Screen
        name="Detalle"
        component={DetailPetScreen}
        options={{
          tabBarIcon: () => (
            <MaterialIcons name="pets" size={24} color="black" />
          ),
        }}
      />
      <Tab.Screen
        name="Administrar"
        component={ManagePetScreen}
        options={{
          tabBarIcon: () => <Ionicons name="settings-outline" size={24} />,
        }}
      />
      <Tab.Screen
        name="Lista"
        component={ListScreen}
        options={{
          tabBarIcon: () => <FontAwesome5 name="list-alt" size={24} />,
        }}
      />
    </Tab.Navigator>
  );
}
