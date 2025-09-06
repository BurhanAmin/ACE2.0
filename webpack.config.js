const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: {
    main: './src/index.js',
    complaints: './src/pages/complaints.js',
    appointments: './src/pages/appointments.js',
    documents: './src/pages/documents.js',
    payments: './src/pages/payments.js',
    news: './src/pages/news.js'
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].bundle.js',
    clean: true
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react']
          }
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html',
      filename: 'index.html',
      chunks: ['main']
    }),
    new HtmlWebpackPlugin({
      template: './complaints.html',
      filename: 'complaints.html',
      chunks: ['complaints']
    }),
    new HtmlWebpackPlugin({
      template: './appointments.html',
      filename: 'appointments.html',
      chunks: ['appointments']
    }),
    new HtmlWebpackPlugin({
      template: './documents.html',
      filename: 'documents.html',
      chunks: ['documents']
    }),
    new HtmlWebpackPlugin({
      template: './payments.html',
      filename: 'payments.html',
      chunks: ['payments']
    }),
    new HtmlWebpackPlugin({
      template: './news.html',
      filename: 'news.html',
      chunks: ['news']
    })
  ],
  resolve: {
    extensions: ['.js', '.jsx']
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist')
    },
    port: 3000,
    hot: true
  }
};
