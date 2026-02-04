# d2ts

Convert date to timestamp.

## Usage

```bash
npx d2ts '2022/11/28 13:01:00'
# => 1669611660000

# Get current timestamp (no argument)
npx d2ts
```

## Environment Variables

- `TZ` or `TIMEZONE`: Set timezone (default: auto-detected local timezone)

### Examples

```bash
TZ=America/New_York npx d2ts '2022/11/28 13:01:00'
# => 1669658460000

npx d2ts '2022-11-28'
# => 1669564800000
```

## License

MIT
