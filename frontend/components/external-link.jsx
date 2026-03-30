import React from 'react';
const _jsxFileName = "components\\external-link.tsx";import { Link } from 'expo-router';
import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';




export function ExternalLink({ href, ...rest }) {
  return (
    React.createElement(Link, {
      target: "_blank",
      ...rest,
      href: href,
      onPress: async (event) => {
        if (process.env.EXPO_OS !== 'web') {
          // Prevent the default behavior of linking to the default browser on native.
          event.preventDefault();
          // Open the link in an in-app browser.
          await openBrowserAsync(href, {
            presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
          });
        }
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 9}}
    )
  );
}
