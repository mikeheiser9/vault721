const withImages = require("next-images");
module.exports =   withImages()
module.exports = {
  reactStrictMode: true,
  build: {
    transpile: ["gsap"]
  },
}
