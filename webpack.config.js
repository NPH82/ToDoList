const webpack = require('webpack');

module.exports = {
  entry: [
    './src/index.js'
  ],
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: ['babel-loader']
      }
    ]
  },
  resolve: {
    extensions: ['*', '.js', '.jsx']
  },
  output: {
    path: __dirname + '/dist',
    publicPath: '/',
    filename: 'bundle.js'
  },
  optimization: {
    // webpack 5.114's built-in compressor breaks React 16's production build
    // (blank page: "Cannot read properties of null (reading 'element')").
    // Keep minifying (mangle + whitespace) but skip the compress pass.
    minimizeOptions: {
      javascript: { compress: false }
    }
  },
  devServer: {
    static: './dist'
  }
};