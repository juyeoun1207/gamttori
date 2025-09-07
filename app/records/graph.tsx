import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import Card from '../_components/Card';
import CustomText from '../_components/CustomText';

const screenWidth = Dimensions.get('window').width - 32;

export default function MoodGraph({ points = [] as {x:number; y:number}[] }) {
  const labels = points.map(p => String(p.x));          // 1,2,3...
  const data = points.map(p => p.y);                    // 1~5

  return (
    <View style={styles.container}>
      <CustomText weight="Bold" style={styles.title}>감정 그래프</CustomText>
      <Card style={{ padding: 12 }}>
        <LineChart
          data={{ labels, datasets: [{ data }] }}
          width={screenWidth}
          height={260}
          fromZero
          segments={5}
          yAxisInterval={1}
          chartConfig={{
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            color: (o = 1) => `rgba(17,24,39,${o})`,
            labelColor: (o = 1) => `rgba(107,114,128,${o})`,
            propsForDots: { r: '3' },
          }}
          bezier
          withVerticalLines={false}
          withHorizontalLines
          style={{ borderRadius: 8 }}
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6f7', padding: 16, gap: 12 },
  title: { fontSize: 24 },
});
