import React from 'react';
const _jsxFileName = "components\\parallax-scroll-view.tsx"; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } }
import { StyleSheet } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from 'react-native-reanimated';

import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useThemeColor } from '@/hooks/use-theme-color';

const HEADER_HEIGHT = 250;






export default function ParallaxScrollView({
  children,
  headerImage,
  headerBackgroundColor,
}) {
  const backgroundColor = useThemeColor({}, 'background');
  const colorScheme = _nullishCoalesce(useColorScheme(), () => ( 'light'));
  const scrollRef = useAnimatedRef();
  const scrollOffset = useScrollOffset(scrollRef);
  const headerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollOffset.value,
            [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
            [-HEADER_HEIGHT / 2, 0, HEADER_HEIGHT * 0.75]
          ),
        },
        {
          scale: interpolate(scrollOffset.value, [-HEADER_HEIGHT, 0, HEADER_HEIGHT], [2, 1, 1]),
        },
      ],
    };
  });

  return (
    React.createElement(Animated.ScrollView, {
      ref: scrollRef,
      style: { backgroundColor, flex: 1 },
      scrollEventThrottle: 16, __self: this, __source: {fileName: _jsxFileName, lineNumber: 48}}
      , React.createElement(Animated.View, {
        style: [
          styles.header,
          { backgroundColor: headerBackgroundColor[colorScheme] },
          headerAnimatedStyle,
        ], __self: this, __source: {fileName: _jsxFileName, lineNumber: 52}}
        , headerImage
      )
      , React.createElement(ThemedView, { style: styles.content, __self: this, __source: {fileName: _jsxFileName, lineNumber: 60}}, children)
    )
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: HEADER_HEIGHT,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    padding: 32,
    gap: 16,
    overflow: 'hidden',
  },
});
