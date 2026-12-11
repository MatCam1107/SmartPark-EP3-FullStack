module.exports = function karmaConfig(config) {
  config.set({
    frameworks: ['jasmine'],
    files: [
      'src/**/*.spec.tsx',
      'src/**/*.spec.ts'
    ],
    preprocessors: {
      'src/**/*.spec.tsx': ['webpack'],
      'src/**/*.spec.ts': ['webpack']
    },
    webpack: {
      mode: 'development',
      resolve: {
        extensions: ['.tsx', '.ts', '.js']
      },
      module: {
        rules: [
          {
            test: /\.tsx?$/,
            use: {
              loader: 'ts-loader',
              options: {
                transpileOnly: true,
                compilerOptions: {
                  jsx: 'react-jsx'
                }
              }
            },
            exclude: /node_modules/
          }
        ]
      }
    },
    reporters: ['progress'],
    browsers: ['ChromeHeadless'],
    singleRun: true
  });
};