import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import * as tar from "tar";
import { test, vi } from "vitest";
import { createCommand } from "../src/commands/create.js";

test("create customizes a downloaded starter without rewriting versions or the lockfile", async () => {
  const root = await mkdtemp(join(tmpdir(), "xtask-create-"));
  const source = join(root, "typescript-starter-main");
  const destination = join(root, "generated");
  const archive = join(root, "starter.tgz");
  const dependencies = {
    "@xtaskjs/common": "^1.0.49",
    "@xtaskjs/core": "^1.1.0",
    "@xtaskjs/express-http": "^2.0.0",
  };
  const lockfile = "lockfileVersion: '9.0'\n";
  try {
    await mkdir(join(source, "src"), { recursive: true });
    await writeFile(join(source, "package.json"), JSON.stringify({ name: "typescript-starter", dependencies }));
    await writeFile(join(source, "pnpm-lock.yaml"), lockfile);
    await writeFile(join(source, "src/app.config.ts"), 'export const appConfig = { name: "Starter", description: "Default" };\n');
    await tar.c({ cwd: root, file: archive, gzip: true }, ["typescript-starter-main"]);
    const fetchArchive = vi.fn(async () => new Response(new Uint8Array(await readFile(archive))));
    vi.stubGlobal("fetch", fetchArchive);

    await createCommand().parseAsync(["Customer API", destination, "--skip-install"], { from: "user" });

    assert.equal(fetchArchive.mock.calls.length, 1);
    assert.deepEqual(JSON.parse(await readFile(join(destination, "package.json"), "utf8")), {
      name: "customer-api",
      dependencies,
    });
    assert.equal(await readFile(join(destination, "pnpm-lock.yaml"), "utf8"), lockfile);
    assert.match(await readFile(join(destination, "src/app.config.ts"), "utf8"), /name: "Customer Api"/i);
  } finally {
    vi.unstubAllGlobals();
    await rm(root, { recursive: true, force: true });
  }
});
