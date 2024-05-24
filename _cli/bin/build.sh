#!/usr/bin/env bash

_build_workspaces() {
  set -ex
  yarn workspace @canopy/platform-mui-v1-web run build
  yarn workspace @canopy/platform-shared-web-sdk run build
  yarn workspace @canopy/platform-core-web run build
  yarn workspace @canopy/platform-graph-web run build
}

_build_workspaces