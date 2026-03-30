import React from 'react';
const _jsxFileName = "components\\themed-view.tsx";import { View, } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';

 




export function ThemedView({ style, lightColor, darkColor, ...otherProps }) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');

  return React.createElement(View, { style: [{ backgroundColor }, style], ...otherProps, __self: this, __source: {fileName: _jsxFileName, lineNumber: 13}} );
}
