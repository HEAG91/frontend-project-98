install:
	npm ci

publish:
	npm publish --dry-run

lint:
	npx oxlint && npx oxfmt --ignore-path=.oxfmtignore --check
