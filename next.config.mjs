import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

export default withBundleAnalyzer({
    allowedDevOrigins: ['192.168.1.5'],
    reactStrictMode: false,
    experimental: {
        optimizePackageImports: ['@mantine/core', '@mantine/hooks'],
    },
});
