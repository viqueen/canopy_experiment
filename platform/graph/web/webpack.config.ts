import { Configuration, DefinePlugin } from "webpack";
import { Configuration as DevConfiguration } from "webpack-dev-server";

const gateway = {
  apiPlatformGraphUrl: "http://localhost:8080/api/platform/graph",
};

const config: Configuration & DevConfiguration = {
  mode: "development",
  devServer: {
    port: 10001,
    client: {
      logging: "info",
    },
  },
  entry: {
    main: "./src/entries/main/index.tsx",
  },
  target: "web",
  resolve: {
    extensions: [".tsx", ".ts", ".js", ".css", ".scss", ".sass"],
  },
  output: {
    filename: "[name]/app.js",
    libraryTarget: "commonjs",
  },
  externals: {
    react: "react",
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: "ts-loader",
        exclude: "/node_modules/",
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  plugins: [
    new DefinePlugin({
      __GATEWAY__: JSON.stringify(gateway),
    }),
  ],
};

// noinspection JSUnusedGlobalSymbols
export default config;
