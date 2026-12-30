/**
 * Vite build for UiKit IIFE assets → `src/Resources/public/js/*.js`.
 * Controlled by VITE_ENTRY. Default: modal.
 * Run all: `pnpm run build`
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vite';

/**
 * Deterministic source hash: a hash of the TypeScript/CSS sources and pnpm-lock.yaml. It only changes when the code or
 * the dependencies change; it is the change detector of buildTimeLabel() below.
 */
function sourceBuildId(dir: string): string {
  const root = new URL(`${dir}/`, import.meta.url);
  const hash = createHash('sha256');
  const files = (readdirSync(root, { recursive: true }) as string[])
    .filter((file) => !file.includes('.test.') && statSync(new URL(file, root)).isFile())
    .sort();
  for (const file of files) {
    hash.update(file).update(readFileSync(new URL(file, root)));
  }
  hash.update(readFileSync(new URL('pnpm-lock.yaml', import.meta.url)));

  return hash.digest('hex').slice(0, 12);
}

/**
 * Readable, reproducible build time for the "script loaded" console line ("2026-11-23 14:05 UTC").
 * The committed `build-info.json` ({ sourceHash, builtAt }) keeps it stable: when the source hash equals the stored
 * one, the stored `builtAt` is reused (a rebuild of unchanged sources never rewrites the committed assets); when it
 * differs, the new hash is stored with the current UTC minute. Commit `build-info.json` with the rebuilt assets: a CI
 * dist-freshness rebuild of a clean checkout then reproduces the same bytes, and fails visibly if it was forgotten.
 */
function buildTimeLabel(dir: string): string {
  const sourceHash = sourceBuildId(dir);
  const file = new URL('build-info.json', import.meta.url);
  let info: { sourceHash?: string; builtAt?: string } = {};
  try {
    info = JSON.parse(readFileSync(file, 'utf8')) as typeof info;
  } catch {
    // Missing or unreadable: written below.
  }
  if (info.sourceHash !== sourceHash || typeof info.builtAt !== 'string') {
    info = { sourceHash, builtAt: `${new Date().toISOString().slice(0, 16)}Z` };
    writeFileSync(file, `${JSON.stringify(info, null, 2)}\n`);
    console.warn(`build-info.json updated (${info.builtAt}): commit it together with the rebuilt assets.`);
  }

  return (info.builtAt as string).replace('T', ' ').replace('Z', ' UTC');
}

type Entry =
  | 'modal'
  | 'shell'
  | 'toast'
  | 'confirm'
  | 'page-loader'
  | 'theme'
  | 'theme-boot'
  | 'orb'
  | 'clipboard'
  | 'tabs'
  | 'release'
  | 'open-modal'
  | 'dialog'
  | 'popover'
  | 'segmented'
  | 'tree'
  | 'side-panel'
  | 'avatar'
  | 'header-crumbs'
  | 'autosubmit'
  | 'error-retry'
  | 'overlay'
  | 'scroll-region'
  | 'sortable'
  | 'emoji-picker'
  | 'combobox'
  | 'show-more'
  | 'edge-tabs'
  | 'image-crop'
  | 'image-input'
  | 'rail'
  | 'layout-state'
  | 'context-menu'
  | 'focus-mode'
  | 'tooltip'
  | 'dropzone'
  | 'bulk-select'
  | 'table-view'
  | 'filter-sheet'
  | 'filter-choices'
  | 'form-busy'
  | 'secret-once'
  | 'tabs-overflow'
  | 'demo-peers'
  | 'demo-page-actions'
  | 'demo-stimulus-dialogs';

const entry = process.env.VITE_ENTRY as Entry | undefined;

const configs: Record<Entry, { build: object }> = {
  modal: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-modal.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-modal.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  shell: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-shell.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-shell.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  toast: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-toast.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-toast.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  confirm: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-confirm.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-confirm.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  'page-loader': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-page-loader.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-page-loader.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  theme: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-theme.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-theme.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  'theme-boot': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-theme-boot.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-theme-boot.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  orb: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-orb.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-orb.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  clipboard: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-clipboard.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-clipboard.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  tabs: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-tabs.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-tabs.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  release: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-release.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-release.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  'open-modal': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-open-modal.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-open-modal.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  dialog: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-dialog.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-dialog.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  overlay: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-overlay.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-overlay.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  'scroll-region': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-scroll-region.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-scroll-region.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  popover: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-popover.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-popover.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  segmented: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-segmented.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-segmented.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  tree: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-tree.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-tree.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  'side-panel': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-side-panel.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-side-panel.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  avatar: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-avatar.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-avatar.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  'header-crumbs': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-header-crumbs.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-header-crumbs.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  autosubmit: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-autosubmit.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-autosubmit.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  'error-retry': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-error-retry.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-error-retry.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  sortable: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-sortable.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-sortable.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  combobox: {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-combobox.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-combobox.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  'emoji-picker': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-emoji-picker.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-emoji-picker.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  'show-more': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-show-more.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-show-more.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.41 (MUX-01): opt-in page-edge tabs launcher.
  'edge-tabs': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-edge-tabs.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-edge-tabs.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.43: opt-in crop step for image file inputs.
  'image-crop': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-image-crop.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-image-crop.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.47: opt-in image input box (FileType option nowo_ui_image_input).
  'image-input': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-image-input.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-image-input.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.48: opt-in collapsible column rail (partial rail_toggle).
  'rail': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-rail.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-rail.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.48: opt-in pre-paint script for remembered side panel / rail states (blocking, in <head>).
  'layout-state': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-layout-state.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-layout-state.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.54: opt-in context menus (the items of a row's / card's kebab on right-click, keyboard, long press).
  'context-menu': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-context-menu.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-context-menu.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.55: shell focus mode (theme.focus_mode; added to the scripts partial when enabled).
  'focus-mode': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-focus-mode.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-focus-mode.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // Demo only (UiKit 2.23 demos): Stimulus + the kit peers those pages use, committed to demo/symfony8/public/js.
  // 2.61 admin components
  'tooltip': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-tooltip.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-tooltip.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.61 admin components
  'dropzone': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-dropzone.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-dropzone.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.61 admin components
  'bulk-select': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-bulk-select.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-bulk-select.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.61 admin components
  'table-view': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-table-view.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-table-view.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.61 admin components
  'filter-sheet': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-filter-sheet.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-filter-sheet.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.96 names inside the filter fields: the one-line field for several values
  'filter-choices': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-filter-choices.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-filter-choices.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.61 admin components
  'form-busy': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-form-busy.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-form-busy.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.69: one-time secret (partial secret_once): mask, reveal, copy from the single text node, clear.
  'secret-once': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-secret-once.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-secret-once.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // 2.80: tab overflow buttons (tabs partial `overflow: 'scroll_buttons'`, theme.tabs_overflow).
  'tabs-overflow': {
    build: {
      outDir: 'src/Resources/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'src/Resources/assets/src/nowo-ui-tabs-overflow.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/nowo-ui-tabs-overflow.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  'demo-peers': {
    build: {
      outDir: 'demo/symfony8/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'demo/symfony8/assets/demo-peers.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/demo-peers.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // Demo only (UiKit 2.52.2): /kit/page-actions-dialogs — the confirm / remote form peers and a Beacon-like page-actions controller.
  'demo-page-actions': {
    build: {
      outDir: 'demo/symfony8/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'demo/symfony8/assets/demo-page-actions.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/demo-page-actions.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
  // Demo only (UiKit 2.70): /kit/stimulus-dialogs — the remote-form-dialog, confirm-shared and confirm-submit peers.
  'demo-stimulus-dialogs': {
    build: {
      outDir: 'demo/symfony8/public',
      emptyOutDir: false,
      rollupOptions: {
        input: 'demo/symfony8/assets/demo-stimulus-dialogs.ts',
        output: {
          format: 'iife' as const,
          entryFileNames: 'js/demo-stimulus-dialogs.js',
        },
      },
      minify: true,
      sourcemap: false,
    },
  },
};

const effectiveEntry: Entry = entry && configs[entry] ? entry : 'modal';

export default defineConfig({
  // One build time for every script (a readable UTC minute kept in build-info.json, reproducible for unchanged sources).
  define: {
    __UI_KIT_BUILD_TIME__: JSON.stringify(buildTimeLabel('src/Resources/assets/src')),
  },
  ...configs[effectiveEntry],
});
