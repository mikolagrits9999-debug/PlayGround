#!/usr/bin/env bash
set -euo pipefail
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
RUNNER_TEMP="${RUNNER_TEMP:-/home/runner/work/_temp}"
METADATA_DIR="$RUNNER_TEMP/omgithub-web"
DIST_DIR="$PROJECT_DIR/dist"

/usr/bin/time -p mkdir -p "$METADATA_DIR" "$DIST_DIR"
if [[ -f package.json ]]; then
  if [[ -f package-lock.json ]]; then
    /usr/bin/time -p npm ci --no-audit --no-fund
  else
    /usr/bin/time -p npm install --no-audit --no-fund
  fi
  if /usr/bin/time -p node -e "process.exit(require('./package.json').scripts?.build ? 0 : 1)"; then
    /usr/bin/time -p npm run build
  elif [[ -f public/index.html ]]; then
    /usr/bin/time -p cp public/index.html "$DIST_DIR/index.html"
  else
    echo 'package.json has no build script and there is no public/index.html.' >&2
    exit 1
  fi
else
  /usr/bin/time -p test -f public/index.html
  /usr/bin/time -p cp public/index.html "$DIST_DIR/index.html"
fi
/usr/bin/time -p node -e 'const fs=require("fs");fs.writeFileSync(process.argv[1],JSON.stringify({project:process.argv[2],directory:process.argv[3]}))' "$METADATA_DIR/deployment-output.json" "$PROJECT_DIR" "$DIST_DIR"
/usr/bin/time -p env PORT="$PORT" DIST_DIR="$DIST_DIR" node --input-type=commonjs -e '
const http=require("http"),fs=require("fs"),path=require("path");
const root=path.resolve(process.env.DIST_DIR),port=Number(process.env.PORT||3000);
const types={".html":"text/html; charset=utf-8",".js":"application/javascript",".css":"text/css",".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml",".json":"application/json"};
http.createServer((req,res)=>{let p;try{p=decodeURIComponent(new URL(req.url,"http://localhost").pathname)}catch{res.writeHead(400).end();return}
let file=path.resolve(root,"."+p);if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
try{if(fs.statSync(file).isDirectory())file=path.join(file,"index.html");res.setHeader("Content-Type",types[path.extname(file)]||"application/octet-stream");fs.createReadStream(file).on("error",()=>{if(!res.headersSent)res.writeHead(404);res.end()}).pipe(res)}catch{res.writeHead(404).end("Not found")}
}).listen(port,"0.0.0.0",()=>console.log(`Serving ${root} on port ${port}`));
'