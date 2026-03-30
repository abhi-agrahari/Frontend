import React from 'react';
const _jsxFileName = "app\\_layout.tsx";import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    React.createElement(ThemeProvider, { value: colorScheme === 'dark' ? DarkTheme : DefaultTheme, __self: this, __source: {fileName: _jsxFileName, lineNumber: 16}}
      , React.createElement(Stack, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 17}}
        , React.createElement(Stack.Screen, { name: "(tabs)", options: { headerShown: false }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 18}} )
        , React.createElement(Stack.Screen, { name: "modal", options: { presentation: 'modal', title: 'Modal' }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 19}} )
      )
      , React.createElement(StatusBar, { style: "auto", __self: this, __source: {fileName: _jsxFileName, lineNumber: 21}} )
    )
  );
}
