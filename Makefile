ARCHES := x86 arm
export BUNKER46_UPSTREAM_COMMIT := $(shell test -e upstream-project/.git && git -C upstream-project rev-parse --verify HEAD)
# overrides to s9pk.mk must precede the include statement
include node_modules/@start9labs/start-sdk/s9pk.mk
