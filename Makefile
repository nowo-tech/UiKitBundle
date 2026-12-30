# Prefer Compose V2 plugin (GitHub Actions / modern Docker Desktop); fall back to docker-compose V1 (REQ-MAKE-010).
# Invoke simple recipes via shell when needed — Make's direct execve of the WSL Docker Desktop CLI symlink can return EACCES.
COMPOSE_BIN := $(shell docker compose version >/dev/null 2>&1 && echo "docker compose" || echo "docker-compose")
COMPOSE     := $(COMPOSE_BIN)
dc = $(SHELL) -c '$(COMPOSE_BIN) $(1)'
SERVICE_PHP = php

# WSL: avoid broken docker-credential-desktop.exe when pulling public base images.
BUNDLE_ROOT := $(abspath $(dir $(lastword $(MAKEFILE_LIST))))
export DOCKER_CONFIG := $(BUNDLE_ROOT)/.docker

.PHONY: help ensure-up up down down-dev build shell install assets assets-test test-ts test test-coverage test-with-db check-twig-extra demo-style-lint igor twig-lint \
	test-coverage-with-db coverage-check cs-check cs-fix rector rector-dry phpstan validate-phpdoc qa release-check \
	release-check-demos demo-smoke composer-sync clean update validate validate-translations \
	setup-hooks check-no-cursor-coauthor check-open-prs strip-cursor-coauthor-from-history check-clean-tree \
	check-no-raw-html-form token-lint

help:
	@echo "Ui Kit Bundle - Development Commands"
	@echo ""
	@echo "Usage: make <target>"
	@echo ""
	@echo "Container: up down down-dev build shell"
	@echo "Dependencies: install assets"
	@echo "Tests: test test-coverage test-with-db test-coverage-with-db test-ts"
	@echo "Quality: cs-check cs-fix rector rector-dry phpstan qa validate-translations"
	@echo "Release: release-check demo-smoke composer-sync check-no-raw-html-form"
	@echo "Cleanup: clean"
	@echo "Composer: update update-deps validate"

ensure-up:
	@mkdir -p "$(BUNDLE_ROOT)/.docker"
	@test -f "$(BUNDLE_ROOT)/.docker/config.json" || printf '%s\n' '{}' > "$(BUNDLE_ROOT)/.docker/config.json"
	@$(COMPOSE) ps -q $(SERVICE_PHP) >/dev/null 2>&1 || true
	@$(COMPOSE) up -d --build
	@sleep 2
	@$(COMPOSE) exec -T $(SERVICE_PHP) sh -lc 'test -d vendor || composer install --no-interaction'
	@$(COMPOSE) exec -T -e CI=true $(SERVICE_PHP) sh -lc 'test -d node_modules || pnpm install'

up:
	@$(MAKE) ensure-up

down:
	@$(COMPOSE) down

down-dev: down

build:
	@$(COMPOSE) build --no-cache

shell:
	@$(COMPOSE) exec $(SERVICE_PHP) sh

install: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer install --no-interaction
	@$(COMPOSE) exec -T -e CI=true $(SERVICE_PHP) pnpm install

assets: ensure-up
	@$(COMPOSE) exec -T -e CI=true $(SERVICE_PHP) pnpm install
	@$(COMPOSE) exec -T $(SERVICE_PHP) pnpm run build
	@echo "Assets: src/Resources/public/js/nowo-ui-{modal,shell,toast,confirm,page-loader,theme,theme-boot,orb,clipboard,tabs,release,open-modal,dialog,popover,segmented,tree,side-panel,avatar,header-crumbs,autosubmit,error-retry,sortable,emoji-picker,combobox,show-more,edge-tabs,image-crop,image-input,rail,layout-state,context-menu,focus-mode,tooltip,dropzone,bulk-select,table-view,filter-sheet,filter-choices,form-busy,secret-once,tabs-overflow}.js"

test-ts: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) pnpm run test:coverage | tee coverage-ts.txt
	@./.scripts/ts-coverage-percent.sh coverage-ts.txt

assets-test: test-ts

test: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer test

test-with-db: test

test-coverage: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer test-coverage
	@./.scripts/php-coverage-percent.sh coverage-output.txt
	@./.scripts/coverage-fail-under.sh coverage-output.txt 100

coverage-check: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) sh -lc 'composer test-coverage'
	@./.scripts/coverage-fail-under.sh coverage-output.txt 100

test-coverage-with-db: test-coverage

cs-check: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer cs-check

cs-fix: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer cs-fix

rector-dry: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer rector-dry

rector: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer rector

validate-phpdoc: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) php .scripts/complete-public-phpdoc.php

phpstan: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer phpstan

# REQ-MAKE-004: YAML syntax + key parity of every locale against `en` (fails non-zero on missing / extra keys).
validate-translations: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) php .scripts/check-translation-parity.php

qa: cs-check twig-lint test test-ts


check-twig-extra:
	@chmod +x .scripts/check-twig-extra.sh
	@./.scripts/check-twig-extra.sh

# REQ-TWIG-005: no raw <form> / <input> / <textarea> / <select> in bundle views or demo templates (form themes,
# deprecated *_legacy fallbacks and `twig-005-ignore` controls excepted; see the script header).
# 2.40 (spec 220): colour literals outside --nowo-ui-* tokens; the demo views are allow-listed. Not a CI gate yet.
token-lint: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) php bin/nowo-ui-token-lint --allow='*/views/demo/*' --allow='*/css/vendor/*' --allow='*/css/nowo-ui-demo-platform.css' src/Resources

# 2.60: the UiKit demo has no styles of its own (docs/USAGE.md "Demo platform shell", rule 11). The one exemption is
# the host-theme preview (/page-contract): the Acme stylesheet, its Inter font and the host layouts that link them.
demo-style-lint: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) php bin/nowo-ui-demo-style-lint --allow='public/css/acme-theme.css' --allow='public/third-party/inter/*' --allow='templates/page_contract/layouts/*' demo/symfony8

check-no-raw-html-form:
	@chmod +x .scripts/check-no-raw-html-form.sh
	@./.scripts/check-no-raw-html-form.sh

# Run Igor worker-state audit (REQ-CS-008)
igor: ensure-up
	$(COMPOSE) exec -T php composer igor
# Canonical order (REQ-MAKE-002). The tree must be clean right after ensure-up and again at the end, so steps that may
# rewrite files (assets build, cs-fix) fail the release check when they change anything: "release-check: OK <sha>"
# proves exactly the committed tree (REQ-GIT / release rule).
release-check:
	@$(MAKE) --no-print-directory ensure-up
	@$(MAKE) --no-print-directory check-clean-tree
	@$(MAKE) --no-print-directory check-no-cursor-coauthor
	@$(MAKE) --no-print-directory check-open-prs
	@$(MAKE) --no-print-directory check-twig-extra
	@$(MAKE) --no-print-directory check-no-raw-html-form
	@$(MAKE) --no-print-directory composer-sync
	@$(MAKE) --no-print-directory assets
	@$(MAKE) --no-print-directory cs-fix
	@$(MAKE) --no-print-directory cs-check
	@$(MAKE) --no-print-directory rector-dry
	@$(MAKE) --no-print-directory phpstan
	@$(MAKE) --no-print-directory igor
	@$(MAKE) --no-print-directory validate-phpdoc
	@$(MAKE) --no-print-directory validate-translations
	@$(MAKE) --no-print-directory test-coverage
	@$(MAKE) --no-print-directory release-check-demos
	@$(MAKE) --no-print-directory test-ts
	@$(MAKE) --no-print-directory check-clean-tree

# Fails when tracked or untracked (non-ignored) files differ from HEAD.
check-clean-tree:
	@if [ -n "$$(git status --porcelain)" ]; then echo "ERROR: working tree is not clean (release-check proves the committed tree only):"; git status --porcelain; git --no-pager diff --stat; exit 1; fi
	@echo "check-clean-tree: OK $$(git rev-parse HEAD)"

release-check-demos:
	@if [ -f demo/Makefile ]; then $(MAKE) -C demo release-check; else true; fi

# REQ-TEST-011: boot demos and assert HTTP 200
demo-smoke:
	@if [ -f demo/Makefile ]; then $(MAKE) -C demo release-verify; else echo "No demo/Makefile"; exit 1; fi

composer-sync: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer validate --strict
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer update --lock --no-install

clean:
	rm -rf vendor node_modules .pnpm-store coverage coverage-ts .phpunit.cache coverage.xml .php-cs-fixer.cache coverage-php.txt coverage-ts.txt coverage-output.txt

update: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer update

validate: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer validate --strict


setup-hooks:
	@chmod +x .githooks/pre-commit 2>/dev/null || true
	@chmod +x .githooks/commit-msg 2>/dev/null || true
	@git config core.hooksPath .githooks
	@echo "✅ Git hooks installed (.githooks — includes commit-msg for REQ-GIT-001)."

# REQ-MAKE-008: update-deps (REQ-MAKE-008)
# Optional: monorepo helper absent on standalone GitHub Actions checkout (REQ-MAKE-009).
-include $(BUNDLE_ROOT)/../.scripts/Makefile.update-deps.mk
check-no-cursor-coauthor:
	@chmod +x .scripts/check-no-cursor-coauthor.sh
	@./.scripts/check-no-cursor-coauthor.sh HEAD

check-open-prs:
	@chmod +x .scripts/check-open-prs.sh
	@./.scripts/check-open-prs.sh

strip-cursor-coauthor-from-history:
	@chmod +x .scripts/strip-cursor-coauthor-from-history.sh
	@./.scripts/strip-cursor-coauthor-from-history.sh master

twig-lint: ensure-up
	@$(COMPOSE) exec -T $(SERVICE_PHP) composer twig:lint || $(COMPOSE) exec -T $(SERVICE_PHP) ./vendor/bin/twig-cs-fixer lint --config=.twig-cs-fixer.php
