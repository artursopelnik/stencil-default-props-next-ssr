import type { NextConfig } from "next";
import stencilSSR from '@stencil/ssr/next';

const nextConfig: NextConfig = {
    output: "standalone",
    webpack: (config) => config
};

export default stencilSSR({
    module: import('component-library-react'),
    from: 'component-library-react',
    hydrateModule: import('component-library/hydrate'),
    serializeShadowRoot: {
        'scoped': ['my-counter'],
        default: 'declarative-shadow-dom',
    },
})(nextConfig);