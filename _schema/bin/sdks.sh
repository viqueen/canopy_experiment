#!/usr/bin/env bash

_clean() {
  rm -rf ../_api/web-sdk/dist
}

_build() {
  yarn workspace @canopy/api-web-sdk build
}

_clean
_build