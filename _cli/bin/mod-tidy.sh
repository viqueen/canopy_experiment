#!/usr/bin/env bash

root_dir="$(git rev-parse --show-toplevel)"

_tidy() {
  while read -r module; do
    cd "${root_dir}" && go mod -C "${module}" tidy
  done
}

go list -m | _tidy