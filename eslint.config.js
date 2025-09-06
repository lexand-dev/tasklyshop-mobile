// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require("eslint-config-expo/flat");
const eslintPluginPrettierRecommended = require("eslint-plugin-prettier/recommended");
const eslitPluginReactNative = require("eslint-plugin-react-native");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["dist/*"],
    plugins: [
      eslintPluginPrettierRecommended,
      eslitPluginReactNative,
      "prettier",
      "react",
      "react-native"
    ],
    rules: {
     "prettier/prettier": "error",
     "react-native/no-unused-styles": "error",
   },
   parserOptions: {
     ecmaFeatures: {
       jsx: true
     }
   },
  }
]);
