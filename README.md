# biome-noSideEffects

A [Biome](https://biomejs.dev/) plugin that detects potential side effects in JavaScript/TypeScript functions using [GritQL](https://docs.grit.io/).

## Installation

1. Copy `rules/noSideEffects.grit` to your project
2. Add the plugin to your `biome.json`:

```json
{
  "$schema": "https://biomejs.dev/schemas/2.0.0/schema.json",
  "plugins": ["./rules/noSideEffects.grit"]
}
```

3. Run Biome:

```bash
biome check .
```

## What It Detects

- **Parameter reassignment**: `function f(x) { x = 10; }`
- **Parameter property mutation**: `function f(obj) { obj.value = 1; }`
- **Parameter index mutation**: `function f(arr) { arr[0] = 1; }`
- **Mutating array methods on parameters**: `push`, `pop`, `shift`, `unshift`, `sort`, `reverse`, `splice`, `fill`, `copyWithin`
- **Object.assign with parameter as target**: `Object.assign(param, source)`
- **Delete on parameter properties**: `delete param.key`
- **Increment/decrement on parameter properties**: `param.count++`, `--param.value`
- **Compound assignments on parameter properties**: `param.value += 1`

## What It Allows (No Warning)

- Local variable mutations
- Creating and returning new objects/arrays
- Non-mutating methods like `map`, `filter`, `reduce`
- Mutations on `window`, `globalThis`, `this`, `module`, `exports`, `console`, `process`

## Limitations

This plugin has several limitations due to the nature of static analysis with GritQL:

1. **String-based local variable detection**: The plugin uses string matching to detect local variable declarations. This may produce false positives/negatives in complex scenarios.

2. **No cross-function analysis**: Cannot track mutations through function calls or closures.

3. **Limited scope understanding**: Nested functions and complex scoping patterns may not be handled correctly.

4. **Indirect references not detected**: If a parameter is assigned to another variable and then mutated, it won't be detected.
   ```typescript
   function f(arr) {
     const ref = arr;
     ref.push(1); // Not detected
   }
   ```

5. **Destructured parameters**: Mutations on destructured properties may not be fully detected.

6. **Method chaining**: Only the immediate receiver is checked, not the result of chained calls.

7. **Dynamic property access**: Complex computed property patterns may not be detected.

8. **Class methods**: Detection in class method contexts may be limited.

## License

MIT
