import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';



export default function ModalScreen() {
  const {stock} = useLocalSearchParams();
 const [parsedData, setParsedData] = useState(null);

  useEffect(() => {
    if (stock) {
      try {
        const parsed = JSON.parse(stock);
        setParsedData(parsed);
      } catch (error) {
        console.error('Error parsing JSON data:', error);
      }
    }
  }, [stock[0]]);
 
  return (
   
    <ThemedView style={styles.container}>
      <ThemedText type="title">
        {parsedData?.symbol}
      </ThemedText>
    <View style={styles.scrollContainer}>
     <ScrollView style={styles.scrollView}
    showsVerticalScrollIndicator={true}
     contentContainerStyle={{ paddingBottom: 20 }}>
      <Text style={styles.scrollText}>
        {parsedData?.analysis}
      </Text>
     </ScrollView>
     </View>
    
      <Link href="/" dismissTo style={styles.link}>
      <IconSymbol size={32} name="house.fill" color="gray"/>
      
      </Link>
    </ThemedView>
   
  );
}

const styles = StyleSheet.create({
  
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
   scrollContainer: {
    flex: 1, // takes remaining space
    width: '100%',
    marginTop: 10,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  scrollView: {
   
    marginVertical: 10,
  
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 10,
 
  },
   scrollText: {
    fontSize: 14,
    lineHeight: 18,
  },
});
