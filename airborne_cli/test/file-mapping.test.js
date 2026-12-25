import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { createFileMapping, readFileMapping } from "../src/utils/file.js";

const scope = { organisation: "org", namespace: "app", tag: undefined };

test("createFileMapping creates .airborne/ when it does not exist", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "airborne-mapping-"));
  try {
    assert.equal(fs.existsSync(path.join(dir, ".airborne")), false);

    await createFileMapping(dir, "index.android.bundle", {
      id: "file-1",
      checksum: "abc",
      url: "https://cdn.example/index.android.bundle",
      ...scope,
    });

    assert.deepEqual(await readFileMapping(dir, "index.android.bundle", scope), {
      id: "file-1",
      checksum: "abc",
      url: "https://cdn.example/index.android.bundle",
    });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("createFileMapping keeps existing mappings", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "airborne-mapping-"));
  try {
    await createFileMapping(dir, "a.js", { id: "1", checksum: "x", url: "u1", ...scope });
    await createFileMapping(dir, "b.js", { id: "2", checksum: "y", url: "u2", ...scope });

    assert.equal((await readFileMapping(dir, "a.js", scope)).id, "1");
    assert.equal((await readFileMapping(dir, "b.js", scope)).id, "2");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
