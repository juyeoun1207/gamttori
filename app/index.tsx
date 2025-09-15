// app/index.tsx
import { Redirect } from 'expo-router';

export default function Index() {
  // 로그인 상태에 관계없이 로그인 페이지로 먼저 이동
  // _layout.tsx의 Gate 컴포넌트에서 로그인 상태를 확인하고 적절히 리다이렉트함
  return <Redirect href="/login/login" />;
}