import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function YouTubeHeader(){
  return(
    <View style={{ 
      height: 60, 
      backgroundColor: '#0f0f0f', 
      flexDirection: 'row', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      paddingHorizontal: 15 }}>

      
      <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>YouTube</Text>
      
     
      <View style={{ flexDirection: 'row' }}>
        <MaterialIcons name="cast" size={24} color="white" style={{ marginLeft: 20 }} />
        <MaterialIcons name="notifications-none" size={24} color="white" style={{ marginLeft: 20 }} />
        <MaterialIcons name="search" size={24} color="white" style={{ marginLeft: 20 }} />
      </View>
     </View>
  )
}

export default function TabLayout() {
  return (
    <SafeAreaView style={{ flex:1, backgroundColor:'#0f0f0f'}}>
      <Tabs
      screenOptions={{
         header: () => <YouTubeHeader/>,
        tabBarActiveTintColor: 'white',   
        tabBarInactiveTintColor: 'gray', 
        tabBarStyle: {
          backgroundColor: '#0f0f0f',   
          height: 60,
          borderTopWidth: 0,},
        tabBarLabelStyle: { fontSize: 10 },
      }}
     >
   
     <Tabs.Screen
        name="index" 
        options={{
          title: 'หน้าแรก',
          tabBarIcon: ({ color }) => <MaterialIcons name="home" size={24} color={color} />,
        }}
      />
       <Tabs.Screen
        name="shorts"
        options={{
          title: 'Shorts',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="youtube-subscription" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: 'เพิ่ม',
          tabBarIcon: ({ color }) => <MaterialIcons name="add-circle-outline" size={24} color={color} />,
        }}
      />
       <Tabs.Screen
        name="subscrip"
        options={{
          title: 'การติดตาม',
          tabBarIcon: ({ color }) => <MaterialIcons name="subscriptions" size={24} color={color} />,
        }}
      />
       <Tabs.Screen
        name="profile"
        options={{
          title: 'คุณ',
          tabBarIcon: () => (
            <View style={styles.profileCircle}>
              <Text style={styles.profileText}>P</Text>
            </View>
          ),
        }}
      />
      </Tabs>
      </SafeAreaView>
    )  
  }

const styles = StyleSheet.create({
  plusButton: {
    backgroundColor: '#2a2a2a',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  profileCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ff8fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: { color: 'white', fontSize: 12, fontWeight: 'bold' },
});