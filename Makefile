.PHONY: check
check:
	npm run typecheck
	node --test tests/*.test.cjs
