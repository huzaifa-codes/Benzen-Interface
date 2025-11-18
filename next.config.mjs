/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Ignore React Native AsyncStorage for web
    config.resolve.alias['@react-native-async-storage/async-storage'] = false;
    return config;
  },
};

export default nextConfig;
