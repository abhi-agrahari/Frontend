import React from 'react';
const _jsxFileName = "app\\(tabs)\\explore.tsx";import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  return (
    React.createElement(ParallaxScrollView, {
      headerBackgroundColor: { light: '#D0D0D0', dark: '#353636' },
      headerImage: 
        React.createElement(IconSymbol, {
          size: 310,
          color: "#808080",
          name: "chevron.left.forwardslash.chevron.right",
          style: styles.headerImage, __self: this, __source: {fileName: _jsxFileName, lineNumber: 17}}
        )
      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 14}}
      , React.createElement(ThemedView, { style: styles.titleContainer, __self: this, __source: {fileName: _jsxFileName, lineNumber: 24}}
        , React.createElement(ThemedText, {
          type: "title",
          style: {
            fontFamily: Fonts.rounded,
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 25}}, "Explore"

        )
      )
      , React.createElement(ThemedText, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 33}}, "This app includes example code to help you get started."         )
      , React.createElement(Collapsible, { title: "File-based routing" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 34}}
        , React.createElement(ThemedText, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 35}}, "This app has two screens:"
              , ' '
          , React.createElement(ThemedText, { type: "defaultSemiBold", __self: this, __source: {fileName: _jsxFileName, lineNumber: 37}}, "app/(tabs)/index.tsx"), " and" , ' '
          , React.createElement(ThemedText, { type: "defaultSemiBold", __self: this, __source: {fileName: _jsxFileName, lineNumber: 38}}, "app/(tabs)/explore.tsx")
        )
        , React.createElement(ThemedText, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 40}}, "The layout file in "
              , React.createElement(ThemedText, { type: "defaultSemiBold", __self: this, __source: {fileName: _jsxFileName, lineNumber: 41}}, "app/(tabs)/_layout.tsx"), ' ', "sets up the tab navigator."

        )
        , React.createElement(ExternalLink, { href: "https://docs.expo.dev/router/introduction", __self: this, __source: {fileName: _jsxFileName, lineNumber: 44}}
          , React.createElement(ThemedText, { type: "link", __self: this, __source: {fileName: _jsxFileName, lineNumber: 45}}, "Learn more" )
        )
      )
      , React.createElement(Collapsible, { title: "Android, iOS, and web support"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 48}}
        , React.createElement(ThemedText, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 49}}, "You can open this project on Android, iOS, and the web. To open the web version, press"
                          , ' '
          , React.createElement(ThemedText, { type: "defaultSemiBold", __self: this, __source: {fileName: _jsxFileName, lineNumber: 51}}, "w"), " in the terminal running this project."
        )
      )
      , React.createElement(Collapsible, { title: "Images", __self: this, __source: {fileName: _jsxFileName, lineNumber: 54}}
        , React.createElement(ThemedText, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 55}}, "For static images, you can use the "
                 , React.createElement(ThemedText, { type: "defaultSemiBold", __self: this, __source: {fileName: _jsxFileName, lineNumber: 56}}, "@2x"), " and" , ' '
          , React.createElement(ThemedText, { type: "defaultSemiBold", __self: this, __source: {fileName: _jsxFileName, lineNumber: 57}}, "@3x"), " suffixes to provide files for different screen densities"

        )
        , React.createElement(Image, {
          source: require('@/assets/images/react-logo.png'),
          style: { width: 100, height: 100, alignSelf: 'center' }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 60}}
        )
        , React.createElement(ExternalLink, { href: "https://reactnative.dev/docs/images", __self: this, __source: {fileName: _jsxFileName, lineNumber: 64}}
          , React.createElement(ThemedText, { type: "link", __self: this, __source: {fileName: _jsxFileName, lineNumber: 65}}, "Learn more" )
        )
      )
      , React.createElement(Collapsible, { title: "Light and dark mode components"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 68}}
        , React.createElement(ThemedText, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 69}}, "This template has light and dark mode support. The"
                  , ' '
          , React.createElement(ThemedText, { type: "defaultSemiBold", __self: this, __source: {fileName: _jsxFileName, lineNumber: 71}}, "useColorScheme()"), " hook lets you inspect what the user's current color scheme is, and so you can adjust UI colors accordingly."

        )
        , React.createElement(ExternalLink, { href: "https://docs.expo.dev/develop/user-interface/color-themes/", __self: this, __source: {fileName: _jsxFileName, lineNumber: 74}}
          , React.createElement(ThemedText, { type: "link", __self: this, __source: {fileName: _jsxFileName, lineNumber: 75}}, "Learn more" )
        )
      )
      , React.createElement(Collapsible, { title: "Animations", __self: this, __source: {fileName: _jsxFileName, lineNumber: 78}}
        , React.createElement(ThemedText, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 79}}, "This template includes an example of an animated component. The"
                   , ' '
          , React.createElement(ThemedText, { type: "defaultSemiBold", __self: this, __source: {fileName: _jsxFileName, lineNumber: 81}}, "components/HelloWave.tsx"), " component uses the powerful"
           , ' '
          , React.createElement(ThemedText, { type: "defaultSemiBold", style: { fontFamily: Fonts.mono }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 83}}, "react-native-reanimated"

          ), ' ', "library to create a waving hand animation."

        )
        , Platform.select({
          ios: (
            React.createElement(ThemedText, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 90}}, "The "
               , React.createElement(ThemedText, { type: "defaultSemiBold", __self: this, __source: {fileName: _jsxFileName, lineNumber: 91}}, "components/ParallaxScrollView.tsx"), ' ', "component provides a parallax effect for the header image."

            )
          ),
        })
      )
    )
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
