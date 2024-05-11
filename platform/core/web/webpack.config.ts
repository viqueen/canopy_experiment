import path from "path";

import HtmlWebpackPlugin from "html-webpack-plugin";
import { Configuration, DefinePlugin } from "webpack";
import { Configuration as DevConfiguration } from "webpack-dev-server";

const gateway = {
  apiPlatformCoreUrl: "http://localhost:8080/api/platform/core",
  webUiPluginsUrl: "http://localhost:8080/web/ui/plugins",
};

const config: Configuration & DevConfiguration = {
  mode: "development",
  devServer: {
    port: 10000,
    open: true,
  },
  entry: {
    app: `./src/entry/index.tsx`,
  },
  target: "web",
  resolve: {
    extensions: [".tsx", ".ts", ".js", ".css", ".scss", ".sass"],
    alias: {
      "remote-component.config.js": __dirname + "/remote-component.config.js",
    },
    fallback: {
      http: false,
      https: false,
    },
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
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "src", "entry", "index.html"),
    }),
  ],
};

// noinspection JSUnusedGlobalSymbols
export default config;
