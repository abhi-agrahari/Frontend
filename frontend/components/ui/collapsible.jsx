import React from 'react';
const _jsxFileName = "components\\ui\\collapsible.tsx"; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } }import { useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function Collapsible({ children, title }) {
  const [isOpen, setIsOpen] = useState(false);
  const theme = _nullishCoalesce(useColorScheme(), () => ( 'light'));

  return (
    React.createElement(ThemedView, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 15}}
      , React.createElement(TouchableOpacity, {
        style: styles.heading,
        onPress: () => setIsOpen((value) => !value),
        activeOpacity: 0.8, __self: this, __source: {fileName: _jsxFileName, lineNumber: 16}}
        , React.createElement(IconSymbol, {
          name: "chevron.right",
          size: 18,
          weight: "medium",
          color: theme === 'light' ? Colors.light.icon : Colors.dark.icon,
          style: { transform: [{ rotate: isOpen ? '90deg' : '0deg' }] }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 20}}
        )

        , React.createElement(ThemedText, { type: "defaultSemiBold", __self: this, __source: {fileName: _jsxFileName, lineNumber: 28}}, title)
      )
      , isOpen && React.createElement(ThemedView, { style: styles.content, __self: this, __source: {fileName: _jsxFileName, lineNumber: 30}}, children)
    )
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  content: {
    marginTop: 6,
    marginLeft: 24,
  },
});
