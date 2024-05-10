#!/usr/bin/env bash

_protobuf_gen() {
  docker run --rm \
    --volume "${PWD}":/workspace/schema \
    --volume "${PWD}"/../_api:/workspace/api \
    viqueen/protobuf-gen:20-alpine buf generate --verbose
}

_export_module() {
  while read -r module; do
   if [[ "${module}" =~ ^(.*)/src/(.*)(.ts|_pb.ts)$ ]]; then
     target="${BASH_REMATCH[1]}"
     module_name=${BASH_REMATCH[2]}
     echo "Exporting module: ${module_name}" to "${target}"
   fi
  done
}


_export_web_index() {
  find ../_api/web-sdk -name "*.ts" | _export_module
}


_protobuf_gen
_export_web_index