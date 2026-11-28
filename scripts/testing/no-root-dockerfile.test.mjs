import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

// Railway builds from any Dockerfile at the repository root instead of Railpack. One added for Google
// Cloud failed a production deploy that way (BuildKit mount flags Railway does not accept). Container
// files for other hosts live under deploy/.
//
// v2-rebuild only: the v2 preview service builds from its own single-stage root Dockerfile on purpose
// (builder disk ran out under Railpack, 2026-11-26). So here the root file may exist, but it must be
// that Railway file and must not use the BuildKit features Railway rejected.
test('any Dockerfile at the repository root is the Railway one, with nothing Railway rejects', () => {
  const root = new URL('../../Dockerfile', import.meta.url);
  if (!existsSync(root)) return;
  const text = readFileSync(root, 'utf8');
  assert.match(text, /^# One DSD \(v2-rebuild\) image for Railway\./);
  assert.doesNotMatch(text, /--mount=|^# syntax=/m);
});
