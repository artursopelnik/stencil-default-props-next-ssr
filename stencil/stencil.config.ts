import { Config } from '@stencil/core';
import { reactOutputTarget } from '@stencil/react-output-target';

// https://stenciljs.com/docs/config

export const config: Config = {
  namespace: 'design-system',
  taskQueue: 'async',
  outputTargets: [
    {
      type: 'dist-custom-elements',
      externalRuntime: false,
      customElementsExportBehavior: 'single-export-module',
    },
    {
      type: 'dist-hydrate-script',
      dir: 'hydrate',
    },
    reactOutputTarget({
      outDir: '../design-system-react/src',
      stencilPackageName: 'design-system',
      hydrateModule: 'design-system/hydrate',
      clientModule: 'design-system-react',
    }),
  ],
};
