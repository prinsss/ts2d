# ts2d & d2ts

Command line helpers for timestamp and date conversion.

## Packages

- [ts2d](./packages/ts2d) - Convert timestamp to date
- [d2ts](./packages/d2ts) - Convert date to timestamp

## Quick Start

```bash
npx ts2d 1669611660000
# => 2022/11/28 13:01:00 +0800

npx d2ts '2022/11/28 13:01:00'
# => 1669611660000

npx ts2d
# => current date

npx d2ts
# => current timestamp

# Optionally, install globally:
npm install -g ts2d d2ts
```

See individual package READMEs for more details.

## Development

```bash
bun install
bun test
bun run build
bun run publish:all
```

## License

MIT
