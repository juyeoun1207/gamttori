// Tabs 제거 + 커스텀 Footer 고정 + 로그인 상태 가드
import * as Font from 'expo-font';
import { Slot, usePathname, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import Footer from './_components/Footer';
import { AuthProvider, useAuth } from './_providers/AuthProvider';

// 스플래시 화면을 자동으로 숨기지 않게 설정
SplashScreen.preventAutoHideAsync();

function Gate() {
  const { token, initialized } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // 인증 관련 공개 경로들 (로그인 전 접근 허용)
  const inAuth = /^\/(login|signup|signup-complete|forgot-password)(\/.*)?$/.test(pathname);

  // 홈/지난기록/이야기에서만 Footer 보이기
  const showFooter = /^\/(home|records|story)(\/)?$/.test(pathname);

  useEffect(() => {
    if (!initialized) return;

    // 비로그인 상태로 보호 페이지 접근 시 → 로그인으로
    if (!token && !inAuth) {
      router.replace('/login/login');
      return;
    }
    // 로그인 상태에서 인증 페이지 접근 시 → 홈으로
    if (token && inAuth) {
      router.replace('/home');
    }
  }, [initialized, token, inAuth, router, pathname]);

  // 토큰 복원 전에는 아무 것도 렌더하지 않음 (스플래시 유지 느낌)
  if (!initialized) return null;

  return (
    <View style={{ flex: 1 }}>
      <Slot />
      {showFooter && <Footer />}
    </View>
  );
}

export default function RootLayout() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    const loadFonts = async () => {
      try {
        await Font.loadAsync({
          'MaruBuri-Light': require('../assets/fonts/MaruBuri-Light.ttf'),
          'MaruBuri-Regular': require('../assets/fonts/MaruBuri-Regular.ttf'),
          'MaruBuri-SemiBold': require('../assets/fonts/MaruBuri-SemiBold.ttf'),
          'MaruBuri-Bold': require('../assets/fonts/MaruBuri-Bold.ttf'),
          'MaruBuri-ExtraLight': require('../assets/fonts/MaruBuri-ExtraLight.ttf'),
          'SpaceMono-Regular': require('../assets/fonts/SpaceMono-Regular.ttf'),
        });
        console.log('폰트 로딩 완료');
      } catch (error) {
        console.warn('폰트 로딩 오류:', error);
      } finally {
        setFontsLoaded(true);
        SplashScreen.hideAsync();
      }
    };

    loadFonts();
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  );
}
