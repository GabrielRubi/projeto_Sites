PORT ?= 5173
export PORT

.PHONY: dev test

dev:
	node tools/dev-server.js

test:
	node --test "tests/*.test.js"
