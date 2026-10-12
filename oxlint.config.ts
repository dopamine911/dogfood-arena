import { defineConfig } from 'oxlint'
import ensoConfig from './enso/oxlint.config.ts'

/**
 * The arena's lint: Enso's house rules, read from the Enso the submodule pins, so the code that
 * left Enso's tree is still held to the rules it was written under. Two things are the arena's
 * own. Enso names its plugins by paths relative to its config, so they are rebased here; and the
 * arena's one process-environment reader is exempted by its own path.
 */
const rebasedPlugins = (ensoConfig.jsPlugins ?? []).map((plugin) =>
  typeof plugin === 'string' ? plugin.replace(/^\.\//, './enso/') : plugin,
)

export default defineConfig({
  ...ensoConfig,
  jsPlugins: rebasedPlugins,
  overrides: [
    ...(ensoConfig.overrides ?? []),
    {
      // ENSO_HOME: where runs go; the environment the arena's Enso stack and scoped child inherit.
      files: ['src/cli.ts'],
      rules: { 'node/no-process-env': 'off' },
    },
  ],
})
