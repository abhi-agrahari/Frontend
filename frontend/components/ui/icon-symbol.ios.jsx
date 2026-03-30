import React from 'react';
const _jsxFileName = "components\\ui\\icon-symbol.ios.tsx";import { SymbolView, } from 'expo-symbols';


export function IconSymbol({
  name,
  size = 24,
  color,
  style,
  weight = 'regular',
}





) {
  return (
    React.createElement(SymbolView, {
      weight: weight,
      tintColor: color,
      resizeMode: "scaleAspectFit",
      name: name,
      style: [
        {
          width: size,
          height: size,
        },
        style,
      ], __self: this, __source: {fileName: _jsxFileName, lineNumber: 18}}
    )
  );
}
