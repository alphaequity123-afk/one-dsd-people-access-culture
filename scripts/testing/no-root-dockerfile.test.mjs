import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

// Railway builds from any Dockerfile at the repository root instead of Railpack. One added for Google
// Cloud failed a production deploy that way. Container files for other hosts live under deploy/.
test('no Dockerfile sits at the repository root, where Railway would build from it', () => {
  assert.equal(existsSync(new URL('../../Dockerfile', import.meta.url)), false);
});
