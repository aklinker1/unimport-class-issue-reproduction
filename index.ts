import { createUnimport, toExports } from "unimport";

const ctx = createUnimport({
  dirs: ["./utils/*"],
});
await ctx.init();
const imports = await ctx.getImports();
console.log("Imports:", imports);

const exports = toExports(imports, undefined, true, { declaration: true });
console.log("\nExports:\n" + exports);
