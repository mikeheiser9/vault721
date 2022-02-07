const withImages = require('next-images');
module.exports = withImages();
module.exports = {
  reactStrictMode: false,
  build: {
    transpile: ['gsap'],
  },
};
