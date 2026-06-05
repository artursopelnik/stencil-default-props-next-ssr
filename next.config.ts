import type { NextConfig } from "next";
import stencilSSR from "@stencil/ssr/next";
import type { StencilSSRWebpackPluginOptions } from "@stencil/ssr/webpack";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: ["design-system-react"],
};

const stencilSSROptions: StencilSSRWebpackPluginOptions = {
  module: import("design-system-react"),
  from: "design-system-react",
  hydrateModule: import("design-system/hydrate"),
  serializeShadowRoot: {
    default: "declarative-shadow-dom",
  },
};

export default stencilSSR(stencilSSROptions)(nextConfig);
