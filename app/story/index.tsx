import React from 'react';
import { StyleSheet, View } from 'react-native';
import CustomText from '../_components/CustomText';

export default function Story() {
  return (
    <View style={styles.container}>
      <CustomText weight="Bold" style={styles.title}>감또리 이야기</CustomText>
      <CustomText>여기에 스토리/소개 UI를 붙이면 됩니다.</CustomText>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 20, marginBottom: 8 },
});
