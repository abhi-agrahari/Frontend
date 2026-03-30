import React from 'react';
const _jsxFileName = "components\\hello-wave.tsx";import Animated from 'react-native-reanimated';

export function HelloWave() {
  return (
    React.createElement(Animated.Text, {
      style: {
        fontSize: 28,
        lineHeight: 32,
        marginTop: -6,
        animationName: {
          '50%': { transform: [{ rotate: '25deg' }] },
        },
        animationIterationCount: 4,
        animationDuration: '300ms',
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 5}}, "👋"

    )
  );
}
