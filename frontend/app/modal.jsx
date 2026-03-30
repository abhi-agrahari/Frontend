import React from 'react';
const _jsxFileName = "app\\modal.tsx";import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  return (
    React.createElement(ThemedView, { style: styles.container, __self: this, __source: {fileName: _jsxFileName, lineNumber: 9}}
      , React.createElement(ThemedText, { type: "title", __self: this, __source: {fileName: _jsxFileName, lineNumber: 10}}, "This is a modal"   )
      , React.createElement(Link, { href: "/", dismissTo: true, style: styles.link, __self: this, __source: {fileName: _jsxFileName, lineNumber: 11}}
        , React.createElement(ThemedText, { type: "link", __self: this, __source: {fileName: _jsxFileName, lineNumber: 12}}, "Go to home screen"   )
      )
    )
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
