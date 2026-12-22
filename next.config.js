const imageHostnames = [process.env.CLOUDINARY_DOMAIN].filter(Boolean);

module.exports = {
  compiler: {
    styledComponents: { ssr: true, displayName: true },
  },
  images: {
    remotePatterns: imageHostnames.map((hostname) => ({
      hostname,
    })),
  },
  env: {
    HOME_URL: process.env.HOME_URL,
  },
};
