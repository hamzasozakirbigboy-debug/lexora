import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { colors } from '@/constants/theme';

export default function TabLayout(){return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:colors.primary,tabBarInactiveTintColor:'#8793A5',tabBarLabelStyle:{fontSize:10,fontWeight:'700',marginTop:2},tabBarStyle:{height:Platform.OS==='ios'?88:68,paddingTop:8,paddingBottom:Platform.OS==='ios'?24:10,backgroundColor:'#fff',borderTopColor:colors.border},tabBarHideOnKeyboard:true}}>
  <Tabs.Screen name="index" options={{title:'Overview',tabBarIcon:({color,focused})=><Ionicons size={22} name={focused?'grid':'grid-outline'} color={color}/>}}/>
  <Tabs.Screen name="explore" options={{title:'Schools',tabBarIcon:({color,focused})=><Ionicons size={23} name={focused?'school':'school-outline'} color={color}/>}}/>
  <Tabs.Screen name="finance" options={{title:'Billing',tabBarIcon:({color,focused})=><Ionicons size={22} name={focused?'card':'card-outline'} color={color}/>}}/>
  <Tabs.Screen name="more" options={{title:'More',tabBarIcon:({color,focused})=><Ionicons size={23} name={focused?'apps':'apps-outline'} color={color}/>}}/>
</Tabs>}
