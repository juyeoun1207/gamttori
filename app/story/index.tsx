import React from 'react';
import { Image, ImageBackground, StyleSheet, View } from 'react-native';
import CustomText from '../_components/CustomText';

export default function Records() {
  return (
    <ImageBackground
      source={require('../../assets/images/storybg.png')}
      style={styles.bg}
      imageStyle={styles.bgImage}
      resizeMode="cover"
    >
      <View style={styles.container}>
        {/* 타이틀 */}
        <View style={styles.headRow}>
          <CustomText weight="Bold" style={styles.title}>감또리 이야기</CustomText>
          <Image
            source={require('../../assets/images/gamttori_down.png')}
            style={styles.titleImg}
          />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  bgImage: {
    width: '100%',
    height: '100%',
    // 필요시 배경 강도 조절
    // opacity: 0.95,
  },
  container: {
    flex: 1,
    padding: 16,
    // 배경 위에서 콘텐츠 가독성 높이고 싶다면:
    // backgroundColor: 'rgba(255,255,255,0.08)',
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  title: { fontSize: 35, paddingTop: 40 },
  titleImg: { width: 100, height: 100, marginTop: 30, marginLeft: 10 },
});
