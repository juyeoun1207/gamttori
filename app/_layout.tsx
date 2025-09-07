// app/_layout.tsx  ← Tabs 제거, 커스텀 Footer 고정
import React from 'react';
import { View } from 'react-native';
import { Slot, usePathname } from 'expo-router';
import Footer from './_components/Footer';

export default function RootLayout() {
  const pathname = usePathname();
  // 홈/지난기록/이야기에서만 Footer 보이기
  const showFooter = /^\/(home|records|story)\/?$/.test(pathname);

  return (
    <View style={{ flex: 1 }}>
      <Slot />
      {showFooter && <Footer />}
    </View>
  );
}
