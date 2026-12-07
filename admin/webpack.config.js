const fs = require('fs');
const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

const loadDotEnv = (envPath) => {
  const vars = {};
  if (!fs.existsSync(envPath)) return vars;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
    if (key) vars[key] = val;
  }
  return vars;
};

module.exports = (env, argv) => {
  const isProd = argv.mode === 'production';
  const fileEnv = loadDotEnv(path.resolve(__dirname, '.env'));

  return {
    entry: path.resolve(__dirname, 'src/index.js'),
    output: {
      path: path.resolve(__dirname, 'build'),
      filename: isProd ? 'static/js/[name].[contenthash:8].js' : 'static/js/bundle.js',
      publicPath: '/',
      clean: true,
    },
    resolve: {
      extensions: ['.js', '.jsx', '.json'],
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
          },
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader', 'postcss-loader'],
        },
        {
          test: /\.(png|jpe?g|gif|svg|webp)$/i,
          type: 'asset/resource',
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, 'public/index.html'),
      }),
      new CopyWebpackPlugin({
        patterns: [
          {
            from: path.resolve(__dirname, 'public/assets'),
            to: 'assets',
          },
        ],
      }),
      new webpack.DefinePlugin({
        'process.env.REACT_APP_BACKEND_URL': JSON.stringify(
          process.env.REACT_APP_BACKEND_URL || fileEnv.REACT_APP_BACKEND_URL || 'http://localhost:5000'
        ),
        'process.env.REACT_APP_CLIENT_URL': JSON.stringify(
          process.env.REACT_APP_CLIENT_URL || fileEnv.REACT_APP_CLIENT_URL || 'http://localhost:3000'
        ),
      }),
    ],
    devServer: {
      port: 3001,
      host: '0.0.0.0',
      historyApiFallback: true,
      hot: true,
      static: {
        directory: path.resolve(__dirname, 'public'),
      },
    },
  };
};
