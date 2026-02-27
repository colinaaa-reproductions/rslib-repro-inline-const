// Copyright 2024 The Lynx Authors. All rights reserved.
// Licensed under the Apache License Version 2.0 that can be found in the
// LICENSE file in the root directory of this source tree.

import { foo } from './foo.js'

export async function main() {
  const { fooVersion } = await import('./version.js')

  foo(fooVersion)
}
