import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Header from "../header";
import SearchScreen from "../search";

/**
 * Home page for iEquiHut app
 * 
 */

const MOCK_STOCKS = [
  { symbol: "AAPL", name: "Apple Inc.", score: "85","analysis":"analysis data"},
  { symbol: "TSLA", name: "Tesla, Inc.", score: "75","analysis":"analysis data"},

];

export default function App() {
  const [data, setData] = useState(MOCK_STOCKS);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [results1, setResults1] = useState<any[]>([]);
  const router = useRouter();
 

  const onPressCard = (item:any) => {
    router.push({pathname:'./modal',
      params: {
        stock: JSON.stringify(item)
      }
  });
  };

   const fetchData = async () => {
      try {
        const response = await fetch('https://4ddyy3w9gl.execute-api.us-east-1.amazonaws.com/test/items'); 
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        var result1 = result.map((r:any) => ({
          symbol : r.sid,
          name : r.name,
          score: r.score,
          analysis: r.analysis
        }));
        
        setData(result1);
        setResults1(result1);
      } finally {
        setLoading(false);
      }
    };
  useEffect(() => {
   fetchData();
  }, []);


  const onRefresh = useCallback(() => {
    // Demo refresh: “jiggle” prices slightly
    setRefreshing(true);
    setTimeout(() => {
      fetchData();
      setRefreshing(false);
    }, 600);
  }, []);

  const handleChildInputChange = (text:string) => {
    if(text.length > 1){
   setData(results1.filter(item => 
    item.symbol.toLowerCase().includes(text.toLowerCase()) || 
    item.name.toLowerCase().includes(text.toLowerCase())
   ));

  } else {
    setData(results1);
  }
}
 
  const renderItem = ({ item}:any) => 
  <StockCard item={item} onPress={() => onPressCard(item)} />;

  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <Header/>
      <Text style={styles.info}>Based on current buy-confidence metrics, these stocks stand out as strong investment candidates. 
        Select any stock to view its full confidence breakdown and supporting insights.</Text>
     <SearchScreen onInputChange={handleChildInputChange}/>

      <FlatList
        data={data}
        keyExtractor={(it) => it.symbol}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      />
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

/** -------- Components -------- */

function StockCard({ item, onPress }:any) {
 
  return (
    <Pressable onPress={onPress} 
    style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={styles.rowTop}>
        <View style={styles.left}>
          <Text style={styles.symbol}>{item.symbol}</Text>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        </View>
        <View style={styles.right}>
        
           <Text style={styles.score}>{item.score}%</Text>
          <View style={{flexDirection:'row',alignItems:'center',paddingHorizontal:10,paddingVertical:6,borderRadius:12,backgroundColor:'#F3F4F6'}}>
          <View style={{width:10,height:10,borderRadius:5,backgroundColor:`hsl(${1.4*item.score},75%,45%)`,marginRight:6}}/>
          <Text>{item.score>=70?'Buy':item.score>=60?'Watch':'Avoid'}</Text>
      </View>

         
        </View>
      </View>
    </Pressable>
  );
}

/** -------- Utils -------- */
const fmt = (n: number) => `$${n.toFixed(2)}`;
const signed = (n: number) => (n >= 0 ? `+${n.toFixed(2)}` : n.toFixed(2));

/** -------- Styles -------- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f6f7f9" },
  header: { fontSize: 22, fontWeight: "700", paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  listContent: { padding: 12, paddingBottom: 24 },
  brand: { fontSize: 18, fontWeight: "700",alignItems: "flex-end"},
  sep: { height: 12 },
  logoWrap: { alignItems: "center", gap: 8 },
  logo: { flexShrink: 1,  paddingRight: 12, width: 96, height: 96 },
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardPressed: { opacity: 0.9, transform: [{ scale: 0.998 }] },

  rowTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  left: { flexShrink: 1, paddingRight: 12 },
  right: { alignItems: "flex-end" },

  symbol: { fontSize: 18, fontWeight: "700", letterSpacing: 0.5 },
  name: { marginTop: 2, color: "#6b7280", maxWidth: 220 },
  score: { fontSize: 18, fontWeight: "700", marginBottom: 6 },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pillUp: { backgroundColor: "#e6f7ee" },
  pillDown: { backgroundColor: "#fdecec" },
  pillText: { fontSize: 12, fontWeight: "700", color: "#111827" },
  info: { color: "#6b7280", fontSize: 12,letterSpacing: 0.5, paddingHorizontal: 16, paddingBottom: 8 }
});
