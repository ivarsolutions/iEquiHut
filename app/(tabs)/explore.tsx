import React, { useEffect, useState } from 'react';
import { SectionList, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Header from '../header';




export default function ExploreScreen() {

  const MOCK_DAILY = [
  {
    date: '2025-10-22',
    opinion: '1' as Opinion,
    data: [
      { id: '1', text: 'SPY momentum strong; watching NVDA breakout.' },
      { id: '2', text: 'Trimmed TSLA; added to SMCI on dip.' },
    ],
  },
  {
    date: '2025-10-23',
    opinion: '0' as Opinion,
    data: [{ id: '1', text: `US futures and indexes are in Sideways day.
      Waiting on earnings and US government shutdown progress.` }],
  },
  {
    date: '2025-10-24',
    opinion: '-1' as Opinion,
    data: [{ id: '1', text: 
      `US futures and indexes are nagative ; impact on earnings and international issues.` }],
  },

];
  const { width } = useWindowDimensions();
  const [data, setData] = useState(MOCK_DAILY);
  const [loading, setLoading] = useState(true);
  const formatDate = (iso: string) => {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
};
type Opinion = '1' | '-1' | '0';
const OpinionPill = ({ opinion }: { opinion: Opinion }) => {
  const map = {
    '1' : { bg: '#DCFCE7', fg: '#166534', emoji: '🚀' },
    '-1': { bg: '#FEE2E2', fg: '#991B1B', emoji: '🐻' },
    '0' : { bg: '#E5E7EB', fg: '#374151', emoji: '⚖️' },
  }[opinion];

  return (
    <View style={[styles.pill, { backgroundColor: map.bg }]}>
      <Text style={[styles.pillText, { color: map.fg }]}>{map.emoji} {opinion}</Text>
    </View>
  );
};
    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await fetch('https://qxvrte2zke.execute-api.us-east-1.amazonaws.com/test/daily'); 
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const result = await response.json();
          setData(result);
        } finally {
          setLoading(false);
        }
      };
  
      //fetchData();
    }, []);

  /*  <RenderHtml
      contentWidth={width}
      source={item.data}
      customHTMLElementModels={customHTMLElementModels}
    />  */
     const renderItem = ({ item}:any) =>
     (<Text style={styles.content}>{item.data}</Text>);
     

  return (
    <SafeAreaProvider>
       <SafeAreaView >
         <Header/>     
      <SectionList
      sections={data.map(s => ({ title: s.date, opinion: s.opinion, data: s.data }))}
      keyExtractor={(item) => item.id}
      stickySectionHeadersEnabled
      renderSectionHeader={({ section }) => (
        <View style={styles.header}>
          <Text style={styles.headerDate}>{formatDate(section.title)}</Text>
          <OpinionPill opinion={section.opinion as Opinion} />
        </View>
      )}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text style={styles.rowText}>• {item.text}</Text>
        </View>
      )}
      SectionSeparatorComponent={() => <View style={{ height: 8 }} />}
      ItemSeparatorComponent={() => <View style={{ height: 6 }} />}
      contentContainerStyle={{ padding: 12 }}
    />
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    position: 'absolute',
  },
  sep: { height: 12 },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  listContent: { padding: 12, paddingBottom: 24 },
  content : {fontSize: 14, fontWeight: "700", marginBottom: 6},
  logo: { flexShrink: 1,  paddingRight: 12, width: 96, height: 96 , top: 30,
    left: 35},
  header: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerDate: { fontSize: 16, fontWeight: '700', color: '#111827' },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 9999 },
  pillText: { fontSize: 12, fontWeight: '700' },
  row: { backgroundColor: '#F9FAFB', padding: 10, borderRadius: 10 },
  rowText: { fontSize: 14, color: '#374151' }  
});
