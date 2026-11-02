# Server auto-imports missing in a layer installed in node_modules

```sh
cd app && pnpm install
pnpm build && pnpm start                  # GET /api/hello -> 500, ReferenceError: hello is not defined
LOCAL_LAYER=1 pnpm build && pnpm start    # same layer extended from ../layer -> 200
```
