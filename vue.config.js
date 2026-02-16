const path = require('path');

module.exports = {
  configureWebpack: {
    devServer: {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Cross-Origin-Embedder-Policy": "require-corp",
        "Cross-Origin-Opener-Policy": "same-origin",
      },
    },
    resolve: {
      alias: {
        // Ensure only one instance of Three.js is used
        'three': path.resolve(__dirname, 'node_modules/three'),
      },
    },
  },
  transpileDependencies: ["vuetify"],
  lintOnSave: false, // Disable linting to avoid issues with local packages
};
