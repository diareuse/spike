window.BENCHMARK_DATA = {
  "lastUpdate": 1798481437457,
  "repoUrl": "https://github.com/diareuse/spike",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "317f487b4db4af90c18883f303d1b1a5f12ed936",
          "message": "chore(benchmark): add git stash step before result generation\n\n- Added `git stash` command in the benchmark workflow to prevent uncommitted changes from interfering with subsequent steps.\n- Ensures clean state before generating `results.json`.",
          "timestamp": "2026-03-11T18:30:35+01:00",
          "tree_id": "2b16a4b31b180d6f6d60d8393ea7f44a220337f1",
          "url": "https://github.com/diareuse/spike/commit/317f487b4db4af90c18883f303d1b1a5f12ed936"
        },
        "date": 1773250659845,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2651.96,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "8244fb303fcda939d7ed7ddf1b52c6d83c859559",
          "message": "docs: add build status badge to README\n\n- Added a static badge showing build status to the README file.\n- Links to benchmarking history for more detailed insights.",
          "timestamp": "2026-03-11T19:05:39+01:00",
          "tree_id": "a7593a03070826ac021a8f3cc4ab35e7c2d1b293",
          "url": "https://github.com/diareuse/spike/commit/8244fb303fcda939d7ed7ddf1b52c6d83c859559"
        },
        "date": 1773252742469,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2720.32,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "6912c2a6f0896fac4d7f1fea20a004f7800ae729",
          "message": "docs: add build status badge to README\n\n- Added a static badge showing build status to the README file.\n- Links to benchmarking history for more detailed insights.",
          "timestamp": "2026-03-11T19:07:50+01:00",
          "tree_id": "8ac92c943d679acfdec2fb93b9fb41bca3e535e1",
          "url": "https://github.com/diareuse/spike/commit/6912c2a6f0896fac4d7f1fea20a004f7800ae729"
        },
        "date": 1773252887378,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2687.33,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "60a590e1caa7d65a1b82cee8d5fd8a76c0a934f1",
          "message": "chore(compiler): refine `pass` method to improve clarity\n\n- Updated `pass` method to accept `TypeFactoryCreator` as a parameter.\n- Modified all implementations to pass the respective creator instance.\n- Adjusted `TypeFactoryCreatorChain` implementation to align with new changes.\n- Ensures more explicit context binding for error handling and execution flow.",
          "timestamp": "2026-03-11T19:45:14+01:00",
          "tree_id": "259554d6bd304c99727900acd0832c539d848313",
          "url": "https://github.com/diareuse/spike/commit/60a590e1caa7d65a1b82cee8d5fd8a76c0a934f1"
        },
        "date": 1773255116538,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2676.17,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "6194ad7f46fdddc68b008c89980890ec66b13042",
          "message": "refactor(compiler): simplify and unify generator chain logic\n\n- Removed specialized chain classes and replaced them with generic chain implementations like `GeneratorChain`.\n- Deleted `DependencyContainerFileWithType`, `EntryPointFileWithType`, and `GeneratorChainGeneric`.\n- Introduced a companion object in `GeneratorChain` to handle type, object, and file generation.\n- Simplified `DependencyGraphGenerator` by reducing redundant code through shared chain logic.\n- Added `GeneratorFileWithType` for streamlined file generation involving types.",
          "timestamp": "2026-03-11T20:55:34+01:00",
          "tree_id": "1a3490b775005b5b5943bbc85910450e5f96031e",
          "url": "https://github.com/diareuse/spike/commit/6194ad7f46fdddc68b008c89980890ec66b13042"
        },
        "date": 1773260113105,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2663.69,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "5b9a5c9686f181ddf084131b416e1f4ff9a6ad66",
          "message": "refactor(compiler): simplify dependency writing in `DependencyFactoryGenerator`\n\n- Extracted dependency writing logic into `writeDependencies` for reuse.\n- Introduced `enqueueNestedTypes` to manage nested type queuing.\n- Added `appendDependencyInstructions` for streamlined instruction appending.\n- Improved modularity and readability of `DependencyFactoryGenerator`.",
          "timestamp": "2026-04-19T12:20:43+02:00",
          "tree_id": "92a336397c5bc0e84f5ae56bf8e4e5f1abdce71e",
          "url": "https://github.com/diareuse/spike/commit/5b9a5c9686f181ddf084131b416e1f4ff9a6ad66"
        },
        "date": 1776594474479,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2938.06,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 500.847,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "b976448bdf114546ff3680ab0151bcff85e8d033",
          "message": "fix(deps): bump gradle-wrapper from 9.4.0 to 9.4.1\n\nBumps [gradle-wrapper](https://github.com/gradle/gradle) from 9.4.0 to 9.4.1.\n- [Release notes](https://github.com/gradle/gradle/releases)\n- [Commits](https://github.com/gradle/gradle/compare/v9.4.0...v9.4.1)\n\n---\nupdated-dependencies:\n- dependency-name: gradle-wrapper\n  dependency-version: 9.4.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-19T12:30:16+02:00",
          "tree_id": "b9bab3ad585784731f1a6f15008196d578927a26",
          "url": "https://github.com/diareuse/spike/commit/b976448bdf114546ff3680ab0151bcff85e8d033"
        },
        "date": 1776595030963,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3085.82,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 438.444,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "0b1064895a4bc6deba5bbe852279220cb91353bc",
          "message": "fix(deps): bump androidx-lifecycle from 2.9.6 to 2.10.0\n\nBumps `androidx-lifecycle` from 2.9.6 to 2.10.0.\n\nUpdates `org.jetbrains.androidx.lifecycle:lifecycle-viewmodel-compose` from 2.9.6 to 2.10.0\n- [Release notes](https://github.com/JetBrains/compose-jb/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-jb/commits)\n\nUpdates `org.jetbrains.androidx.lifecycle:lifecycle-viewmodel-savedstate` from 2.9.6 to 2.10.0\n- [Release notes](https://github.com/JetBrains/compose-jb/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-jb/commits)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.androidx.lifecycle:lifecycle-viewmodel-compose\n  dependency-version: 2.10.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: org.jetbrains.androidx.lifecycle:lifecycle-viewmodel-savedstate\n  dependency-version: 2.10.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-19T12:30:56+02:00",
          "tree_id": "e134235778d0d9468777897fd47145fdc69c51fb",
          "url": "https://github.com/diareuse/spike/commit/0b1064895a4bc6deba5bbe852279220cb91353bc"
        },
        "date": 1776595089368,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2923.44,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 506.233,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "d98c7476410542af4f64e12f536c1650f94d43da",
          "message": "fix(deps): bump io.ktor:ktor-server-core from 3.4.1 to 3.4.2\n\nBumps [io.ktor:ktor-server-core](https://github.com/ktorio/ktor) from 3.4.1 to 3.4.2.\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/commits)\n\n---\nupdated-dependencies:\n- dependency-name: io.ktor:ktor-server-core\n  dependency-version: 3.4.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-19T12:38:19+02:00",
          "tree_id": "aad604f4f003af5edd21e6f87a4a9ae2177a98c6",
          "url": "https://github.com/diareuse/spike/commit/d98c7476410542af4f64e12f536c1650f94d43da"
        },
        "date": 1776595510754,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2896.55,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 498.905,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "6b5d40ebdaefe79d06e658a567565c180f7d5eb8",
          "message": "fix(deps): bump kotlinpoet from 2.2.0 to 2.3.0\n\nBumps `kotlinpoet` from 2.2.0 to 2.3.0.\n\nUpdates `com.squareup:kotlinpoet` from 2.2.0 to 2.3.0\n- [Release notes](https://github.com/square/kotlinpoet/releases)\n- [Changelog](https://github.com/square/kotlinpoet/blob/main/docs/changelog.md)\n- [Commits](https://github.com/square/kotlinpoet/compare/2.2.0...2.3.0)\n\nUpdates `com.squareup:kotlinpoet-ksp` from 2.2.0 to 2.3.0\n- [Release notes](https://github.com/square/kotlinpoet/releases)\n- [Changelog](https://github.com/square/kotlinpoet/blob/main/docs/changelog.md)\n- [Commits](https://github.com/square/kotlinpoet/compare/2.2.0...2.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: com.squareup:kotlinpoet\n  dependency-version: 2.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: com.squareup:kotlinpoet-ksp\n  dependency-version: 2.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-19T12:38:20+02:00",
          "tree_id": "ec0220c10401240699546970b4b8b9267ecab2e5",
          "url": "https://github.com/diareuse/spike/commit/6b5d40ebdaefe79d06e658a567565c180f7d5eb8"
        },
        "date": 1776595542941,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3006.28,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 533.856,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "1b5a51c9a5314048d02e3fb05649e94b3073e567",
          "message": "chore(master): release 0.0.2",
          "timestamp": "2026-04-19T12:48:27+02:00",
          "tree_id": "3ebbf2a9bc1f6db91b4e90ede290021ec0c64567",
          "url": "https://github.com/diareuse/spike/commit/1b5a51c9a5314048d02e3fb05649e94b3073e567"
        },
        "date": 1776596105410,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3096.46,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 426.652,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "60cfc8c0b9335479e7151dfe35565c374f6ae03d",
          "message": "refactor(compiler): modularize method and property generation\n\n- Extracted `generateMethods` and `generateProperties` into private methods in `EntryPointGenerator`.\n- Delegated factory method creation to a new `createFactoryMethod` function.\n- Moved instruction pointer and instantiation logic into dedicated methods in `DependencyFactoryGenerator`.\n- Improved modularity and streamlined code structure in generators.",
          "timestamp": "2026-04-20T17:22:58+02:00",
          "tree_id": "582eb14aaf1fdf3d584ad98222c75df79ec1de8b",
          "url": "https://github.com/diareuse/spike/commit/60cfc8c0b9335479e7151dfe35565c374f6ae03d"
        },
        "date": 1776699037543,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3238.38,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 530.343,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "946c43ae4d6f0fd451729eeb4a6a83792a4f06a9",
          "message": "docs(compose): improve `spikeViewModel` documentation\n\n- Added detailed KDoc with usage example for `spikeViewModel`.\n- Updated parameter descriptions, including `ViewModelStoreOwner`.\n- Enhanced clarity on `CreationExtras` and custom `ViewModel` creation.\n- Fixed formatting inconsistencies in code comments and examples.",
          "timestamp": "2026-04-21T16:49:33+02:00",
          "tree_id": "7bc3f98e161c456c5449cef1fa3b294a58d82197",
          "url": "https://github.com/diareuse/spike/commit/946c43ae4d6f0fd451729eeb4a6a83792a4f06a9"
        },
        "date": 1776783416011,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3125.55,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 522.691,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "c4a36e93df726c2e37bc9610005e27d3c9c0b607",
          "message": "docs(readme): update usage instructions and add integrations section\n\nUpdates the documentation to reflect current library capabilities and provides a more comprehensive getting started guide.\n\n- Added an **Integrations** section highlighting support for `spike-androidx`, `spike-androidx-compose`, and `spike-ktor`.\n- Updated annotation descriptions to clarify usage of `@Include` on functions and `@Inject` for specific constructor selection.\n- Enhanced the \"Define Your Components\" example to demonstrate:\n    - Interface binding using `bindAs`.\n    - Automatic injection of `Lazy<T>` and `spike.Provider<T>`.\n    - Using `@Include` on functions to provide third-party dependencies.\n- Clarified the requirement of a `companion object` for `@EntryPoint` interfaces to support generated extension factories.",
          "timestamp": "2026-04-21T18:00:52+02:00",
          "tree_id": "f99fb3da9a2adea5a4f397d07afe2f24d6a080f2",
          "url": "https://github.com/diareuse/spike/commit/c4a36e93df726c2e37bc9610005e27d3c9c0b607"
        },
        "date": 1776787712892,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3093.04,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 524.914,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "6ab06b68709c590d3a824c411de0482b9d800a24",
          "message": "fix(deps): bump io.ktor:ktor-server-core from 3.4.2 to 3.4.3\n\nBumps [io.ktor:ktor-server-core](https://github.com/ktorio/ktor) from 3.4.2 to 3.4.3.\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/commits)\n\n---\nupdated-dependencies:\n- dependency-name: io.ktor:ktor-server-core\n  dependency-version: 3.4.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-22T21:42:56+02:00",
          "tree_id": "294d129cabddf72ddcb2ed1ecf7c1a85fb9ce316",
          "url": "https://github.com/diareuse/spike/commit/6ab06b68709c590d3a824c411de0482b9d800a24"
        },
        "date": 1776887407557,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2970.29,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 472.369,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "5dbda333226057089e91df5bc59d0215120c14e3",
          "message": "chore(deps): bump googleapis/release-please-action from 4 to 5\n\nBumps [googleapis/release-please-action](https://github.com/googleapis/release-please-action) from 4 to 5.\n- [Release notes](https://github.com/googleapis/release-please-action/releases)\n- [Changelog](https://github.com/googleapis/release-please-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/googleapis/release-please-action/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: googleapis/release-please-action\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-22T21:43:21+02:00",
          "tree_id": "5771ccaf71ed882463da48920460d526c8214e05",
          "url": "https://github.com/diareuse/spike/commit/5dbda333226057089e91df5bc59d0215120c14e3"
        },
        "date": 1776887458690,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3130.4,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 524.389,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "05e57159c53b0fe499fb7fcf7d1890077cf2451d",
          "message": "fix(deps): bump org.jetbrains.kotlin.multiplatform from 2.3.20 to 2.3.21\n\nBumps [org.jetbrains.kotlin.multiplatform](https://github.com/JetBrains/kotlin) from 2.3.20 to 2.3.21.\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.3.20...v2.3.21)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.kotlin.multiplatform\n  dependency-version: 2.3.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-23T21:45:13+02:00",
          "tree_id": "3e7293a7388106c284480be6a7d4f222a0a52a10",
          "url": "https://github.com/diareuse/spike/commit/05e57159c53b0fe499fb7fcf7d1890077cf2451d"
        },
        "date": 1776973886776,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2445.3,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 521.246,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "ecd52d9fb13473cbc052a6f6af6b6e97c480a4ec",
          "message": "fix(deps): bump org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin\n\nBumps [org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin](https://github.com/JetBrains/kotlin) from 2.3.20 to 2.3.21.\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.3.20...v2.3.21)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin\n  dependency-version: 2.3.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-23T21:44:08+02:00",
          "tree_id": "2b986a78fcb78b9f6a86c3a014e1a53e6e6b2f9d",
          "url": "https://github.com/diareuse/spike/commit/ecd52d9fb13473cbc052a6f6af6b6e97c480a4ec"
        },
        "date": 1776973904409,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3351.36,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 447.269,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "910ede35c28cc11e53576dfd46652f06baa7b4b9",
          "message": "fix(deps): bump org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin\n\nBumps [org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin](https://github.com/JetBrains/kotlin) from 2.3.20 to 2.3.21.\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.3.20...v2.3.21)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin\n  dependency-version: 2.3.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-23T21:46:30+02:00",
          "tree_id": "3d378dc5e1d52cec7757cc7ecda5b147d2cc536e",
          "url": "https://github.com/diareuse/spike/commit/910ede35c28cc11e53576dfd46652f06baa7b4b9"
        },
        "date": 1776974033071,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2923.69,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 467.982,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "fa2ebcb52dfacbb52732c542f946acbf93eee6ec",
          "message": "fix(deps): bump com.google.devtools.ksp:com.google.devtools.ksp.gradle.plugin\n\nBumps [com.google.devtools.ksp:com.google.devtools.ksp.gradle.plugin](https://github.com/google/ksp) from 2.3.6 to 2.3.7.\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.6...2.3.7)\n\n---\nupdated-dependencies:\n- dependency-name: com.google.devtools.ksp:com.google.devtools.ksp.gradle.plugin\n  dependency-version: 2.3.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-23T21:47:00+02:00",
          "tree_id": "b5e9766377ff240a3c6fd1c67b6d7f1d97e48014",
          "url": "https://github.com/diareuse/spike/commit/fa2ebcb52dfacbb52732c542f946acbf93eee6ec"
        },
        "date": 1776974084281,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3045.95,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 495.639,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "40cdf13ebfe55fbf48c01a828f64492124efb092",
          "message": "fix(deps): bump google-ksp from 2.3.6 to 2.3.7\n\nBumps `google-ksp` from 2.3.6 to 2.3.7.\n\nUpdates `com.google.devtools.ksp:symbol-processing-api` from 2.3.6 to 2.3.7\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.6...2.3.7)\n\nUpdates `com.google.devtools.ksp` from 2.3.6 to 2.3.7\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.6...2.3.7)\n\n---\nupdated-dependencies:\n- dependency-name: com.google.devtools.ksp:symbol-processing-api\n  dependency-version: 2.3.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: com.google.devtools.ksp\n  dependency-version: 2.3.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-23T21:52:46+02:00",
          "tree_id": "a3d8397efc8caf17fa34e0153d796d89e97f9fbb",
          "url": "https://github.com/diareuse/spike/commit/40cdf13ebfe55fbf48c01a828f64492124efb092"
        },
        "date": 1776974409693,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2925.37,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 475.301,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "0d02297ea4168338257752e78e52ada88d9d7533",
          "message": "refactor(compiler): clean up code and enable TypeFactory toString\n\n- Uncommented the `toString` implementation in `TypeFactory.Class` to improve debug visibility.\n- Replaced wildcard imports with explicit imports in `DependencyHolderGenerator.kt`.\n- Reformatted parameter lists in `Singleton.kt` for better readability.",
          "timestamp": "2026-04-24T17:11:08+02:00",
          "tree_id": "72562bca9ad1535259bdff8df2a05af02858afb2",
          "url": "https://github.com/diareuse/spike/commit/0d02297ea4168338257752e78e52ada88d9d7533"
        },
        "date": 1777043954951,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3216.77,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 543.951,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "a922e579186f4c26b86892e664f2acf138d39f88",
          "message": "feat(compiler): implement originating file tracking for KSP incremental processing\n\nThis change enables KSP incremental processing by tracking source files throughout the compilation process and attaching them as originating files to generated KotlinPoet specs.\n\n- Add `KSFile` utilities to resolve and require source files from `KSNode`.\n- Refactor `DependencyGraphFactory` into a nested `DependencyGraph.Factory` to streamline graph creation.\n- Update `GraphContext` and `FileGeneratorContext` to collect and propagate `KSFile` references.\n- Decouple `DependencyGraphGenerator` from the KSP environment by using a functional collector for file writing.\n- Implement an `AtomicBoolean` gate in `SpikeSymbolProcessor` to prevent redundant processing rounds.\n- Ensure all generated entry points and factories include originating files for proper incremental build support.",
          "timestamp": "2026-04-24T19:41:36+02:00",
          "tree_id": "81e2dd72cdff5154afcd3b062df1dd57cae1618f",
          "url": "https://github.com/diareuse/spike/commit/a922e579186f4c26b86892e664f2acf138d39f88"
        },
        "date": 1777052934224,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2861.93,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 486.133,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "af797e1cacd7afec7ed818fadea19ef59c350411",
          "message": "chore(master): release 0.0.3",
          "timestamp": "2026-04-24T19:54:42+02:00",
          "tree_id": "2de0e3c199ab51dde51cbc2e79081b1c576ca2aa",
          "url": "https://github.com/diareuse/spike/commit/af797e1cacd7afec7ed818fadea19ef59c350411"
        },
        "date": 1777053724963,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2861.73,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 473.343,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "aa2887ef50bba8b9142a96a701b31aac8ba1da42",
          "message": "docs(readme): add version badges and installation instructions\n\nInclude GitHub version and changelog badges to the README. Added comprehensive installation snippets for both Gradle version catalogs (`libs.versions.toml`) and standard Kotlin DSL build scripts, detailing the available Spike modules.",
          "timestamp": "2026-04-24T20:06:53+02:00",
          "tree_id": "963d1443a5b6d735f338d23a7b6d166b56532159",
          "url": "https://github.com/diareuse/spike/commit/aa2887ef50bba8b9142a96a701b31aac8ba1da42"
        },
        "date": 1777054474905,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2987.46,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 523.975,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "d7d88b13c74bbb4cd02f157efe072f375734bb6f",
          "message": "docs(readme): add version badges and installation instructions\n\nInclude GitHub version and changelog badges to the README. Added comprehensive installation snippets for both Gradle version catalogs (`libs.versions.toml`) and standard Kotlin DSL build scripts, detailing the available Spike modules.",
          "timestamp": "2026-04-24T20:08:00+02:00",
          "tree_id": "abc71ce15d5c6b9190c479cfc5115810aa15cf72",
          "url": "https://github.com/diareuse/spike/commit/d7d88b13c74bbb4cd02f157efe072f375734bb6f"
        },
        "date": 1777054560161,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3008.63,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 531.211,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "8beb1b38247793fb879c9069a75ce12513ccd006",
          "message": "docs(readme): link GitHub Tag badge to releases page",
          "timestamp": "2026-04-24T20:10:21+02:00",
          "tree_id": "4001a165afde775d26ebb0e7c31368491703f0a3",
          "url": "https://github.com/diareuse/spike/commit/8beb1b38247793fb879c9069a75ce12513ccd006"
        },
        "date": 1777054666570,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2931.35,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 517.699,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "7f9af9c089e4d9def7201e63b8b34fe5f3892182",
          "message": "fix(deps): bump org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin\n\nBumps [org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin](https://github.com/JetBrains/kotlin) from 2.3.20 to 2.3.21.\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.3.20...v2.3.21)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin\n  dependency-version: 2.3.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-24T21:43:52+02:00",
          "tree_id": "ade086a93c240ea380871b83279575e9273f8639",
          "url": "https://github.com/diareuse/spike/commit/7f9af9c089e4d9def7201e63b8b34fe5f3892182"
        },
        "date": 1777060280047,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2976.02,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 534.439,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "64ec2cda293e9391312119919855fecc8cf36234",
          "message": "chore(master): release 0.0.4",
          "timestamp": "2026-04-27T02:57:50+02:00",
          "tree_id": "affb0cb9fb8de1d7c11ec847bc84c11b80b88e4e",
          "url": "https://github.com/diareuse/spike/commit/64ec2cda293e9391312119919855fecc8cf36234"
        },
        "date": 1777251905241,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3213.4,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 444.839,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "53bea502b52de837f15b227006532d4ce429d212",
          "message": "chore: remove lint",
          "timestamp": "2026-04-27T14:56:07+02:00",
          "tree_id": "0eb9e396f782d0123bd820b73f500b02ef6b25ea",
          "url": "https://github.com/diareuse/spike/commit/53bea502b52de837f15b227006532d4ce429d212"
        },
        "date": 1777295009391,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2950.27,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 502.689,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "026b3d5b43c62709a6ef951b87cd13194f6414d3",
          "message": "chore(repo): add CODEOWNERS file\n\nInitialize the CODEOWNERS file to assign global ownership of the repository to @diareuse.",
          "timestamp": "2026-04-28T07:32:29+02:00",
          "tree_id": "a1e1b71419877c36607382510a61a71d5dd2a320",
          "url": "https://github.com/diareuse/spike/commit/026b3d5b43c62709a6ef951b87cd13194f6414d3"
        },
        "date": 1777354851929,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3167.1,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 451.832,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "341780bf5d8ecc10e77af44cb8c1eac8c1ea79a0",
          "message": "fix(deps): bump dev.detekt:dev.detekt.gradle.plugin\n\nBumps [dev.detekt:dev.detekt.gradle.plugin](https://github.com/detekt/detekt) from 2.0.0-alpha.2 to 2.0.0-alpha.3.\n- [Release notes](https://github.com/detekt/detekt/releases)\n- [Commits](https://github.com/detekt/detekt/compare/v2.0.0-alpha.2...v2.0.0-alpha.3)\n\n---\nupdated-dependencies:\n- dependency-name: dev.detekt:dev.detekt.gradle.plugin\n  dependency-version: 2.0.0-alpha.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-28T07:37:02+02:00",
          "tree_id": "10217ead38aeecbfaa53baf598205888f9f87ea5",
          "url": "https://github.com/diareuse/spike/commit/341780bf5d8ecc10e77af44cb8c1eac8c1ea79a0"
        },
        "date": 1777355057865,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3070.16,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 528.047,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "8d07562a921916b75f1e2036c9ca1339c49cde69",
          "message": "test(harness): update KSP output path tracking and test dependencies\n\n- Update KSP generated output path from `build/generated/ksp/main/kotlin` to the base `build/generated/ksp/` directory.\n- Modify the test harness to track `outputFiles` and `fixtures` using relative paths instead of absolute file filtering.\n- Remove the redundant `-PtestClasspath` property from the Gradle test runner arguments.\n- Add `ktor-client-java`, `ktor-server-test`, and the `kotlin-jvm` plugin to the version catalog.",
          "timestamp": "2026-04-28T07:48:34+02:00",
          "tree_id": "6a823a93380a66ca845a7c8954b2bba70f32314c",
          "url": "https://github.com/diareuse/spike/commit/8d07562a921916b75f1e2036c9ca1339c49cde69"
        },
        "date": 1777355787712,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3258.29,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 463.877,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "a272554de3dfd365f522b7b686dfa6481b4302a5",
          "message": "fix(compiler): suppress lint warnings in generated code\n\nAdd `@file:Suppress` annotations to generated Kotlin files to silence warnings for `ClassName`, `RedundantVisibilityModifier`, `UNCHECKED_CAST`, and `unused`. This ensures that code produced by the compiler does not trigger lint or compiler warnings in the consumer project.\n\n- Update `EntryPointGenerator`, `InstructionSetGenerator`, and `DependencyFactoryGenerator` to suppress naming and visibility warnings.\n- Update `DependencyHolderGenerator` to suppress additional unchecked cast and unused member warnings.\n- Refactor string template in `DependencyFactoryGenerator` to use simple variable interpolation.",
          "timestamp": "2026-04-28T10:58:07+02:00",
          "tree_id": "e3cb1c4367e35e2add0ea2f72046db028a411a06",
          "url": "https://github.com/diareuse/spike/commit/a272554de3dfd365f522b7b686dfa6481b4302a5"
        },
        "date": 1777367132234,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3191.94,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 433.703,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "4477674ef0a5c3cc0228963746bc597a0d65e7b2",
          "message": "chore(master): release 0.0.5",
          "timestamp": "2026-04-28T14:37:56+02:00",
          "tree_id": "d475d401b6eaa4ca8b5ee59d4ec5a97d4fe8a35c",
          "url": "https://github.com/diareuse/spike/commit/4477674ef0a5c3cc0228963746bc597a0d65e7b2"
        },
        "date": 1777380243368,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2307.35,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 431.136,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "e1ce6d751d272759a8dff99ff8baaff8e890efa3",
          "message": "fix(deps): bump gradle-wrapper from 9.4.1 to 9.5.0\n\nBumps [gradle-wrapper](https://github.com/gradle/gradle) from 9.4.1 to 9.5.0.\n- [Release notes](https://github.com/gradle/gradle/releases)\n- [Commits](https://github.com/gradle/gradle/compare/v9.4.1...v9.5.0)\n\n---\nupdated-dependencies:\n- dependency-name: gradle-wrapper\n  dependency-version: 9.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-29T07:44:13+02:00",
          "tree_id": "e3f4dc088e9fc18d5b5e483f00c050e9d6161b76",
          "url": "https://github.com/diareuse/spike/commit/e1ce6d751d272759a8dff99ff8baaff8e890efa3"
        },
        "date": 1777441917295,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2930.03,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 495.758,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "2ba3293330758f29634389f9ef630b5aea859311",
          "message": "chore(master): release 0.0.6",
          "timestamp": "2026-05-04T03:01:18+02:00",
          "tree_id": "35799885bf506be1a3ccb2a28adf441e5c570afc",
          "url": "https://github.com/diareuse/spike/commit/2ba3293330758f29634389f9ef630b5aea859311"
        },
        "date": 1777856919898,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2712.84,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 472.846,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "6e44f4dea911e343989ab3d1234937221ec74c2f",
          "message": "fix(deps): bump gradle-wrapper from 9.5.0 to 9.5.1\n\nBumps [gradle-wrapper](https://github.com/gradle/gradle) from 9.5.0 to 9.5.1.\n- [Release notes](https://github.com/gradle/gradle/releases)\n- [Commits](https://github.com/gradle/gradle/compare/v9.5.0...v9.5.1)\n\n---\nupdated-dependencies:\n- dependency-name: gradle-wrapper\n  dependency-version: 9.5.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-05-13T06:34:14+02:00",
          "tree_id": "9ad677dcf86da7818592df9c48fed00d5d6e5e96",
          "url": "https://github.com/diareuse/spike/commit/6e44f4dea911e343989ab3d1234937221ec74c2f"
        },
        "date": 1778647298628,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2812.3,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 507.542,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "e2706877f94fc1d85c1f7deb3b5c15499effbdc8",
          "message": "fix(deps): bump google-ksp from 2.3.7 to 2.3.8\n\nBumps `google-ksp` from 2.3.7 to 2.3.8.\n\nUpdates `com.google.devtools.ksp:com.google.devtools.ksp.gradle.plugin` from 2.3.7 to 2.3.8\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.7...2.3.8)\n\nUpdates `com.google.devtools.ksp:symbol-processing-api` from 2.3.7 to 2.3.8\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.7...2.3.8)\n\nUpdates `com.google.devtools.ksp` from 2.3.7 to 2.3.8\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.7...2.3.8)\n\n---\nupdated-dependencies:\n- dependency-name: com.google.devtools.ksp:com.google.devtools.ksp.gradle.plugin\n  dependency-version: 2.3.8\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: com.google.devtools.ksp:symbol-processing-api\n  dependency-version: 2.3.8\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: com.google.devtools.ksp\n  dependency-version: 2.3.8\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-05-13T22:03:19+02:00",
          "tree_id": "da6ea3c48faa675f769be76c5fe742798a239d03",
          "url": "https://github.com/diareuse/spike/commit/e2706877f94fc1d85c1f7deb3b5c15499effbdc8"
        },
        "date": 1778703052298,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2809.08,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 450.98,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "bd1ed40c3ead6ee43c5a31667e4e1a41eebe5747",
          "message": "fix(deps): bump org.jetbrains.compose:org.jetbrains.compose.gradle.plugin\n\nBumps [org.jetbrains.compose:org.jetbrains.compose.gradle.plugin](https://github.com/JetBrains/compose-multiplatform) from 1.10.3 to 1.11.0.\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/compare/v1.10.3...v1.11.0)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.compose:org.jetbrains.compose.gradle.plugin\n  dependency-version: 1.11.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-05-13T22:03:31+02:00",
          "tree_id": "304ad50c7ae81cc0fcf10f1d598d73b288c420ee",
          "url": "https://github.com/diareuse/spike/commit/bd1ed40c3ead6ee43c5a31667e4e1a41eebe5747"
        },
        "date": 1778703059259,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2749.6,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 468.7,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "fb97fb7f3bacafe5a4bb927f5b16bcbdee7a68dd",
          "message": "fix(deps): bump ktor from 3.4.3 to 3.5.0\n\nBumps `ktor` from 3.4.3 to 3.5.0.\n\nUpdates `io.ktor:ktor-server-core` from 3.4.3 to 3.5.0\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/commits)\n\nUpdates `io.ktor:ktor-client-java` from 3.4.3 to 3.5.0\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/commits)\n\nUpdates `io.ktor:ktor-server-test-host` from 3.4.3 to 3.5.0\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/commits)\n\n---\nupdated-dependencies:\n- dependency-name: io.ktor:ktor-server-core\n  dependency-version: 3.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: io.ktor:ktor-client-java\n  dependency-version: 3.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: io.ktor:ktor-server-test-host\n  dependency-version: 3.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-05-15T06:29:51+02:00",
          "tree_id": "4dd20fc333c4a1f5643804d763780100d0f222ca",
          "url": "https://github.com/diareuse/spike/commit/fb97fb7f3bacafe5a4bb927f5b16bcbdee7a68dd"
        },
        "date": 1778819838665,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2830.15,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 494.202,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "bbdd9404387b1208c6c377b72544fd27e1c0082b",
          "message": "chore(master): release 0.0.7",
          "timestamp": "2026-05-18T03:07:32+02:00",
          "tree_id": "272a7efe69607388a2e64ea8253ab82d35ab8db7",
          "url": "https://github.com/diareuse/spike/commit/bbdd9404387b1208c6c377b72544fd27e1c0082b"
        },
        "date": 1779066899087,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3109.27,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 436.618,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "9d07f169e6db6aef668d889b3a9a92b2f2689e53",
          "message": "chore(compiler): suppress generic exception catch warning\n\nThe commit adds a @Suppress(\"TooGenericExceptionCaught\") annotation to the catch block in SpikeSymbolProcessor.kt to suppress the lint warning for catching Throwable. This change ensures that the broad exception handling doesn't trigger unnecessary warnings while maintaining the existing error reporting functionality.\n\nThe suppression is applied specifically to the exception handling logic that logs error messages when contributor execution fails, preserving the existing behavior of gracefully handling compilation errors without breaking the build process.",
          "timestamp": "2026-05-25T12:45:28+02:00",
          "tree_id": "b681e10f26418699a60f5ba1a1284b2f3c2556f3",
          "url": "https://github.com/diareuse/spike/commit/9d07f169e6db6aef668d889b3a9a92b2f2689e53"
        },
        "date": 1779706368370,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2941.46,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 477.851,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "bd3036dab22e86cb80dc92792712e21e60e9e12f",
          "message": "fix(build): update Android Gradle Plugin version to 9.2.1\n\nUpdate the Android Gradle Plugin dependency from version 8.13.2 to 9.2.1 to align with the latest stable release and benefit from bug fixes and performance improvements in the build toolchain.\n\nThis change ensures compatibility with newer Android development tools and provides access to the latest features and optimizations available in AGP 9.x series.",
          "timestamp": "2026-05-25T12:50:12+02:00",
          "tree_id": "242331f575dd5b92d774d9014eeae048a971c1ca",
          "url": "https://github.com/diareuse/spike/commit/bd3036dab22e86cb80dc92792712e21e60e9e12f"
        },
        "date": 1779706656022,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2993.07,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 517.033,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "de85d12206dc86134d26db8862414a85bb6f8184",
          "message": "chore(master): release 0.0.8",
          "timestamp": "2026-05-25T13:03:13+02:00",
          "tree_id": "b3edac6b0091c9f11cd30ce70037e7b5c633bdc0",
          "url": "https://github.com/diareuse/spike/commit/de85d12206dc86134d26db8862414a85bb6f8184"
        },
        "date": 1779707451419,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3076.42,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 519.294,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "26e6660a1773a69f3c4bfcacf643483089ea052f",
          "message": "fix(core): update annotation retention policies to BINARY\n\nUpdated @Singleton and @Inject annotation retention policies from SOURCE to BINARY to make them available at runtime. This change enables reflection-based processing and allows downstream libraries to inspect these annotations during execution, while maintaining backward compatibility.\n\nThe change affects:\n- spike.Singleton annotation retention\n- spike.Inject annotation retention\n\nThis aligns with the existing pattern of making Qualifier annotation available at runtime and supports more flexible annotation processing scenarios.",
          "timestamp": "2026-05-25T15:36:22+02:00",
          "tree_id": "05c26125c9888d71da408f09f911fbe9ed735d0f",
          "url": "https://github.com/diareuse/spike/commit/26e6660a1773a69f3c4bfcacf643483089ea052f"
        },
        "date": 1779716617230,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2875.79,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 488.681,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "e641cc83cfa69a290035b25322250b96e239fb9b",
          "message": "cosmetic(compiler): improve type factory creator chain error handling\n\nWhen a type factory cannot be found in the chain, the error message now includes a more detailed origin tracking mechanism. Instead of using `chain.getOrNull(chain.size - 2)`, we now use `chain.asSequence().take(chain.size - 1).joinToString(\" -> \")` to provide better context about where the missing type originated from. This change ensures that error messages include a meaningful origin identifier (`<unknown origin>`) when the previous approach would have resulted in a fallback to \"EntryPoint\".\n\nThis improvement helps developers quickly identify which part of their type chain is missing a required factory, making it easier to debug and fix configuration issues in the compiler's type resolution process.\n\nThe change also ensures that the chain initialization properly includes the current type in the chain, providing better context for error reporting.",
          "timestamp": "2026-05-25T15:40:54+02:00",
          "tree_id": "1b0ac665764edfd696efd2465a6e270e68027067",
          "url": "https://github.com/diareuse/spike/commit/e641cc83cfa69a290035b25322250b96e239fb9b"
        },
        "date": 1779716915137,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3094.47,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 537.829,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "3695622c7cfac340d862e3b17fe399b468f2e448",
          "message": "chore(master): release 0.0.9",
          "timestamp": "2026-05-25T15:48:33+02:00",
          "tree_id": "80cef79356cfac361842e36221e5b320d777c6eb",
          "url": "https://github.com/diareuse/spike/commit/3695622c7cfac340d862e3b17fe399b468f2e448"
        },
        "date": 1779717333589,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2852.74,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 472.574,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "9c85ef3490d3f76323f369dbbe81a3750e04853e",
          "message": "fix(core): update annotation retention policies to BINARY\n\nUpdated @Key and @Include annotation retention policies from SOURCE to BINARY to make them available at runtime. This change enables reflection-based processing and allows downstream libraries to inspect these annotations during execution, while maintaining backward compatibility.\n\nThe change affects:\n- spike.Key annotation retention\n- spike.Include annotation retention\n\nThis aligns with the existing pattern of making Qualifier annotation available at runtime and supports more flexible annotation processing scenarios.",
          "timestamp": "2026-05-26T08:13:50+02:00",
          "tree_id": "162467d051ef635b46dcbbc967445af7f80125a2",
          "url": "https://github.com/diareuse/spike/commit/9c85ef3490d3f76323f369dbbe81a3750e04853e"
        },
        "date": 1779776470895,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3002.91,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 481.153,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": false,
          "id": "f3890077df1e71ac8c9b5b585155e73b68b9b316",
          "message": "fix(compiler): simplify round management in symbol processor\n\nSimplified the round tracking logic in SymbolProcessorViewModel by replacing AtomicInt with a simple var property. This change makes the code more readable while maintaining the same functionality of generating ViewModelEntryPoint only in the first compilation round.\n\nThe round counter is now properly incremented after entry point generation, ensuring correct processing order for subsequent rounds. This also aligns with the existing pattern of using direct property access instead of atomic operations for simple increment scenarios.\n\nThis change improves code clarity and maintainability while preserving the intended behavior of the symbol processor's round handling mechanism.",
          "timestamp": "2026-05-27T09:11:40+02:00",
          "tree_id": "07469f120d899b97e15cccc1ac475c8482441d1b",
          "url": "https://github.com/diareuse/spike/commit/f3890077df1e71ac8c9b5b585155e73b68b9b316"
        },
        "date": 1779866380212,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3131.81,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 510.831,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "90d6930cac360e1baa8e8e8b5f364afb7b13f27c",
          "message": "fix(compiler): remove unused context parameter and simplify code formatting\n\nRemoved unused `context` parameter from `findExternal` function in `GraphContributorOriginator` and simplified code formatting in `DependencyHolderGenerator`. The changes improve code readability by eliminating unnecessary parameters and standardizing the formatting of annotation blocks.\n\nThe refactoring also includes minor formatting adjustments in `GraphContributorOriginator` to improve code structure, specifically in the `findProperties` and `findMethods` functions. These changes maintain existing functionality while enhancing code clarity and consistency.\n\nAdditionally, updated import statements in `DependencyHolderGenerator` to use explicit imports instead of wildcard imports for better type visibility and maintainability.",
          "timestamp": "2026-05-27T09:17:30+02:00",
          "tree_id": "ecc0aab3509d4fec3aae101e77508d36df0512d8",
          "url": "https://github.com/diareuse/spike/commit/90d6930cac360e1baa8e8e8b5f364afb7b13f27c"
        },
        "date": 1779866692819,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 3183.18,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 540.337,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "dec0da44a74eacb61fbbf4d06efd8d045aad81da",
          "message": "fix(compiler): refactor symbol processing to use shared registry\n\nRefactored symbol processing logic to consolidate annotation resolution into a shared SymbolRegistry. This change simplifies the GraphContributor implementations by delegating symbol retrieval to the registry, improving code reuse and maintainability.\n\nThe SymbolRegistry provides unified methods for retrieving SpikeViewModel, Include, EntryPoint, and Export annotations, reducing code duplication across different contributors. The symbol processor now uses this registry for consistent symbol resolution throughout the compilation process.\n\nThis change also updates the SymbolProcessorViewModel to track processing state more effectively, ensuring proper round handling while maintaining compatibility with existing contributors.\n\n*   Removed duplicated symbol resolution logic from GraphContributorIncludeViewModel, GraphContributorInclude, and GraphContributorEntryPoint\n*   Introduced SymbolRegistry to centralize symbol retrieval for all annotation types\n*   Updated SpikeSymbolProcessorProvider to inject the registry into relevant components\n*   Simplified round tracking in SymbolProcessorViewModel with a boolean flag instead of atomic operations",
          "timestamp": "2026-05-28T08:56:28+02:00",
          "tree_id": "9514b9134badd61893b2750c3abbe32aad8d8535",
          "url": "https://github.com/diareuse/spike/commit/dec0da44a74eacb61fbbf4d06efd8d045aad81da"
        },
        "date": 1779951861813,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2920.78,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 478.894,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "3ccc57a154ce8a9cf6b1a00f0f8d8e9af0223c07",
          "message": "refactor(compiler): streamline resolver access and simplify contributor signatures\n\nThis change refactors graph contributors to access the resolver through the GraphContext, eliminating redundant resolver parameters. The update simplifies contributor method signatures and centralizes resolver access, improving code maintainability and consistency.\n\nKey changes:\n- Removed resolver parameter from GraphContributor.contribute() method signatures\n- Updated all graph contributor implementations to use context.resolver\n- Added Resolver to GraphContext data class\n- Simplified timing wrapper to accept logger directly instead of environment\n- Updated contributor factories to use the new resolver access pattern\n- Made IncludeContributor and GraphContributor default implementations injectable with @Include\n\nThis refactoring reduces parameter duplication and provides a cleaner, more consistent API for accessing the resolver throughout the compilation process.",
          "timestamp": "2026-05-28T09:52:31+02:00",
          "tree_id": "9b40ba39893b8f6f4313a4414224c96a071fdb4b",
          "url": "https://github.com/diareuse/spike/commit/3ccc57a154ce8a9cf6b1a00f0f8d8e9af0223c07"
        },
        "date": 1779955406755,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2908.04,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 476.028,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "20bf79ed487a6b6cf38a834fc4123be7494bfb88",
          "message": "refactor(compiler): remove unused TypeFactoryHolder\n\nRemoved the unused `TypeFactoryHolder` class that was no longer needed in the compiler plugin. This cleanup eliminates dead code and streamlines the compilation process by removing redundant type factory management logic.\n\nThe removal includes:\n- Elimination of the `TypeFactoryHolder` class implementation\n- Removal of associated imports and dependencies\n- Cleanup of unused symbol processing infrastructure\n\nThis change aligns with ongoing refactoring efforts to simplify the compiler plugin architecture and maintain a more focused codebase.",
          "timestamp": "2026-05-28T10:31:35+02:00",
          "tree_id": "000e8b9ecb5d3df0b149d5d4b0226ef357569f3f",
          "url": "https://github.com/diareuse/spike/commit/20bf79ed487a6b6cf38a834fc4123be7494bfb88"
        },
        "date": 1779957553091,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2863.47,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 463.651,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "7949d7a34b02581c165da75208a6aba1e16d9246",
          "message": "fix(deps): bump org.jetbrains.kotlinx:atomicfu from 0.32.1 to 0.33.0\n\nBumps [org.jetbrains.kotlinx:atomicfu](https://github.com/Kotlin/kotlinx.atomicfu) from 0.32.1 to 0.33.0.\n- [Release notes](https://github.com/Kotlin/kotlinx.atomicfu/releases)\n- [Changelog](https://github.com/Kotlin/kotlinx-atomicfu/blob/master/CHANGES.md)\n- [Commits](https://github.com/Kotlin/kotlinx.atomicfu/compare/0.32.1...0.33.0)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.kotlinx:atomicfu\n  dependency-version: 0.33.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-05-30T06:59:04+02:00",
          "tree_id": "aa446817eb56185952525c9eba386dd059c89b91",
          "url": "https://github.com/diareuse/spike/commit/7949d7a34b02581c165da75208a6aba1e16d9246"
        },
        "date": 1780117640468,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2997.03,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 529.648,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "fabd8fd6e2274f5d2dd669f83f1ec479c764bbd1",
          "message": "chore: update baseline",
          "timestamp": "2026-06-02T09:43:25+02:00",
          "tree_id": "587ecb247c249d2411d6043135e6d6568991efa5",
          "url": "https://github.com/diareuse/spike/commit/fabd8fd6e2274f5d2dd669f83f1ec479c764bbd1"
        },
        "date": 1780386673448,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2967.14,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 542.556,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "db6745b67b9e2b500e54c649bbe01492da4be4d2",
          "message": "ci(workflow): add build job to pull request workflow\n\nAdded a new build job to the pull request workflow that runs on ubuntu-latest and executes the ./gradlew assemble command. The build job depends on the existing test and lint jobs, ensuring that code is properly built before merging. This change enhances the CI pipeline by including an additional verification step to catch potential build issues early in the development process.\n\nThe new workflow includes:\n- Checkout action to retrieve the code\n- Java setup with version 17 and temurin distribution\n- Assembly build execution\n\nThis addition helps maintain code quality by ensuring that the project builds successfully across different environments before changes are merged.",
          "timestamp": "2026-06-02T10:10:00+02:00",
          "tree_id": "a1e7c00d79f0a3408560ea5d205eb8339f6e9b68",
          "url": "https://github.com/diareuse/spike/commit/db6745b67b9e2b500e54c649bbe01492da4be4d2"
        },
        "date": 1780388211816,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1870.7,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 501.823,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "2e5d84beb54d89d562c0d50779cd86305b1dea89",
          "message": "chore(master): release 0.0.10",
          "timestamp": "2026-06-02T10:18:05+02:00",
          "tree_id": "829c064f72919c34cc5a4d982ef8c8055a9634e3",
          "url": "https://github.com/diareuse/spike/commit/2e5d84beb54d89d562c0d50779cd86305b1dea89"
        },
        "date": 1780388692845,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1853.78,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 478.451,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "122291809ef9f2f55a362bee744d9232bf1abe30",
          "message": "feat(compiler): add configurable view model entry point generation\n\nAdded support for enabling/disabling view model entry point generation through the `spike.viewmodel.enabled` compiler option, with a default value of true. The view model entry point implementation class name and package can now be customized using the `spike.viewmodel.package` compiler option, with a default package of `spike.lifecycle.viewmodel`.\n\nThis change provides greater flexibility in configuring the view model entry point generation while maintaining backward compatibility with existing configurations. The feature is particularly useful for projects that need to customize the location or enable/disable this functionality entirely.",
          "timestamp": "2026-06-02T10:54:20+02:00",
          "tree_id": "589682b84f9ff923aa8f363c9999cad1c75f9295",
          "url": "https://github.com/diareuse/spike/commit/122291809ef9f2f55a362bee744d9232bf1abe30"
        },
        "date": 1780390882750,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1975.7,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 533.371,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "35f04fed6b3d0c76b8e6f8e17f67730f4d3eb7f0",
          "message": "chore(master): release 0.0.11",
          "timestamp": "2026-06-08T03:15:30+02:00",
          "tree_id": "d4a5f2cc522a49b4e5b0942fb9da84a819589a43",
          "url": "https://github.com/diareuse/spike/commit/35f04fed6b3d0c76b8e6f8e17f67730f4d3eb7f0"
        },
        "date": 1780881746949,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1846.67,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 507.309,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "470a3a061e0b108b50d0e1682ee955faa12dc4bc",
          "message": "chore(deps): bump actions/checkout from 6 to 7\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-19T08:43:19+02:00",
          "tree_id": "d96c664fc461fa80f4c62d764f39de6691de5cf7",
          "url": "https://github.com/diareuse/spike/commit/470a3a061e0b108b50d0e1682ee955faa12dc4bc"
        },
        "date": 1781851820530,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1973.51,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 532.977,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "c0b22bf9164bb45eff5a11ebe1c7b4008c1c7bfe",
          "message": "ci(workflow): enable auto-merge in pull request workflow\n\nUpdated the `gh pr merge` command in the pull request workflow to include the `--auto` flag, allowing pull requests to be automatically merged once all required checks pass. This improves the CI process by streamlining the merge workflow and reducing manual intervention.",
          "timestamp": "2026-06-19T08:43:29+02:00",
          "tree_id": "647e42e8c63c83525a58b16a327cf759cc1f97dd",
          "url": "https://github.com/diareuse/spike/commit/c0b22bf9164bb45eff5a11ebe1c7b4008c1c7bfe"
        },
        "date": 1781851821812,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2014.24,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 525.152,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "060b48f6ce37c0f9aa74a983528cdc5f4c58503d",
          "message": "fix(deps): bump dev.detekt:dev.detekt.gradle.plugin\n\nBumps [dev.detekt:dev.detekt.gradle.plugin](https://github.com/detekt/detekt) from 2.0.0-alpha.3 to 2.0.0-alpha.5.\n- [Release notes](https://github.com/detekt/detekt/releases)\n- [Commits](https://github.com/detekt/detekt/compare/v2.0.0-alpha.3...v2.0.0-alpha.5)\n\n---\nupdated-dependencies:\n- dependency-name: dev.detekt:dev.detekt.gradle.plugin\n  dependency-version: 2.0.0-alpha.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-19T08:43:48+02:00",
          "tree_id": "1cd4d5a01e9940cd5a2e111d614cdbcfaf08f4b1",
          "url": "https://github.com/diareuse/spike/commit/060b48f6ce37c0f9aa74a983528cdc5f4c58503d"
        },
        "date": 1781851848722,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1930.02,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 524.542,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "55442672889a629be65cb6eeef0ddf66e60710b1",
          "message": "fix(deps): bump kotlin from 2.3.21 to 2.4.0\n\nBumps `kotlin` from 2.3.21 to 2.4.0.\n\nUpdates `org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin` from 2.3.21 to 2.4.0\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.3.21...v2.4.0)\n\nUpdates `org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin` from 2.3.21 to 2.4.0\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.3.21...v2.4.0)\n\nUpdates `org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin` from 2.3.21 to 2.4.0\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.3.21...v2.4.0)\n\nUpdates `org.jetbrains.kotlin.multiplatform` from 2.3.21 to 2.4.0\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.3.21...v2.4.0)\n\nUpdates `org.jetbrains.kotlin.jvm` from 2.3.21 to 2.4.0\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.3.21...v2.4.0)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.kotlin.jvm\n  dependency-version: 2.4.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin\n  dependency-version: 2.4.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: org.jetbrains.kotlin.multiplatform\n  dependency-version: 2.4.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin\n  dependency-version: 2.4.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin\n  dependency-version: 2.4.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-19T09:07:37+02:00",
          "tree_id": "63f891762faf8841e45fe6f7f46d363f240d5fe9",
          "url": "https://github.com/diareuse/spike/commit/55442672889a629be65cb6eeef0ddf66e60710b1"
        },
        "date": 1781853261014,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1986.47,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 527.964,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "5528a4c80fcbb54dd292248cec4acc6068e15f53",
          "message": "chore(dependabot): update configuration to include Gradle and ignore spike-compiler updates\n\nAdded Gradle dependency management to the Dependabot configuration with a daily update schedule and \"chore\" commit prefix. Ignored updates for \"spike-compiler\" dependencies to prevent undesired version changes.",
          "timestamp": "2026-06-19T09:36:15+02:00",
          "tree_id": "5b7ee30cf0ebaccffab0c546635162a297e9e4e1",
          "url": "https://github.com/diareuse/spike/commit/5528a4c80fcbb54dd292248cec4acc6068e15f53"
        },
        "date": 1781854997339,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1845.46,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 481.638,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "f00e2377b5240786a7628398a11c1f2c5ab0e79e",
          "message": "fixup! chore(dependabot): update configuration to include Gradle and ignore spike-compiler updates",
          "timestamp": "2026-06-19T09:44:52+02:00",
          "tree_id": "a63cf3a9283298fb00da02e926b65ca2641da371",
          "url": "https://github.com/diareuse/spike/commit/f00e2377b5240786a7628398a11c1f2c5ab0e79e"
        },
        "date": 1781855538570,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2004.36,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 549.571,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "ee40f842e008199e17919981eac51d6f932ab7a8",
          "message": "fix(deps): bump gradle-wrapper from 9.5.1 to 9.6.0\n\nBumps [gradle-wrapper](https://github.com/gradle/gradle) from 9.5.1 to 9.6.0.\n- [Release notes](https://github.com/gradle/gradle/releases)\n- [Commits](https://github.com/gradle/gradle/compare/v9.5.1...v9.6.0)\n\n---\nupdated-dependencies:\n- dependency-name: gradle-wrapper\n  dependency-version: 9.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-19T09:53:15+02:00",
          "tree_id": "d86d119d744993ace7cfc05c1787ae607b41d31f",
          "url": "https://github.com/diareuse/spike/commit/ee40f842e008199e17919981eac51d6f932ab7a8"
        },
        "date": 1781855988955,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1989.86,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 532.664,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "b09879690e1bff79803c028414fe13200ce87c2c",
          "message": "ci(workflow): remove pull request trigger from benchmark workflow",
          "timestamp": "2026-06-19T09:53:19+02:00",
          "tree_id": "857cb216f1488d967ab7a596d21cd9efcfa59d91",
          "url": "https://github.com/diareuse/spike/commit/b09879690e1bff79803c028414fe13200ce87c2c"
        },
        "date": 1781855996441,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1968,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 528.036,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "5e6b332c4cebb66321344a24088dda32943a50eb",
          "message": "fix(deps): bump io.github.diareuse:spike-compiler from 0.0.9 to 0.0.11\n\nBumps [io.github.diareuse:spike-compiler](https://github.com/diareuse/spike) from 0.0.9 to 0.0.11.\n- [Release notes](https://github.com/diareuse/spike/releases)\n- [Changelog](https://github.com/diareuse/spike/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/diareuse/spike/compare/0.0.9...0.0.11)\n\n---\nupdated-dependencies:\n- dependency-name: io.github.diareuse:spike-compiler\n  dependency-version: 0.0.11\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-19T09:59:38+02:00",
          "tree_id": "8cb01eb38872cb39fd2d4ef8e9777f57c5b2e6d3",
          "url": "https://github.com/diareuse/spike/commit/5e6b332c4cebb66321344a24088dda32943a50eb"
        },
        "date": 1781856392205,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1979.37,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 527.793,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "a9b556c3ac728d33f34de1094fe0d69aeb5a8f38",
          "message": "chore(master): release 0.0.12",
          "timestamp": "2026-06-22T03:19:48+02:00",
          "tree_id": "5abd1948deb774a0962f6c51705ee1cfe43e13f3",
          "url": "https://github.com/diareuse/spike/commit/a9b556c3ac728d33f34de1094fe0d69aeb5a8f38"
        },
        "date": 1782091596782,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1848.5,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 472.447,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "85d840d00b6ff2093f1eea0ecdb432b795649636",
          "message": "chore(dependabot): update commit prefix for daily updates from \"fix\" to \"chore\"",
          "timestamp": "2026-06-23T07:40:05+02:00",
          "tree_id": "999cc7fe27e692a6e3b7aeed78d3b7fb4d329375",
          "url": "https://github.com/diareuse/spike/commit/85d840d00b6ff2093f1eea0ecdb432b795649636"
        },
        "date": 1782193645184,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2095,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 563.436,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "c780f142d6c7d367986e34ffddb982fa4d5928a8",
          "message": "feat(compiler): add multi bind support with tuple generics\n\nThis change introduces a new test case verifying that multi binds work correctly with tuple-generics in the compiler. The test ensures proper handling of multiple bindings when used with generic tuples, improving compatibility and type safety in complex binding scenarios.",
          "timestamp": "2026-07-03T12:09:56+02:00",
          "tree_id": "a52f8762ac93af4086e71250ff2565b74f03e228",
          "url": "https://github.com/diareuse/spike/commit/c780f142d6c7d367986e34ffddb982fa4d5928a8"
        },
        "date": 1783073796476,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2006.31,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 542.312,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "394719cb69abb5e335dea19d447fc0cd2177c723",
          "message": "chore: fix lint errors",
          "timestamp": "2026-07-03T12:33:33+02:00",
          "tree_id": "fc583fefaf0318d6f0d0ffe3d230716893834407",
          "url": "https://github.com/diareuse/spike/commit/394719cb69abb5e335dea19d447fc0cd2177c723"
        },
        "date": 1783075239325,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2065.87,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 532.755,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "90d34168dc29f2cdfaed378098aff85608912f9e",
          "message": "chore(deps): bump gradle-wrapper from 9.6.0 to 9.6.1\n\nBumps [gradle-wrapper](https://github.com/gradle/gradle) from 9.6.0 to 9.6.1.\n- [Release notes](https://github.com/gradle/gradle/releases)\n- [Commits](https://github.com/gradle/gradle/compare/v9.6.0...v9.6.1)\n\n---\nupdated-dependencies:\n- dependency-name: gradle-wrapper\n  dependency-version: 9.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-07-03T12:42:56+02:00",
          "tree_id": "d4f6360c6e2d917efc8bd98cc6bb19a04e71ff3e",
          "url": "https://github.com/diareuse/spike/commit/90d34168dc29f2cdfaed378098aff85608912f9e"
        },
        "date": 1783075760193,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1835.83,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 456.532,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "2efbe251b2266c7856cd40214e5136599118297d",
          "message": "chore(deps): bump ktor from 3.5.0 to 3.5.1\n\nBumps `ktor` from 3.5.0 to 3.5.1.\n\nUpdates `io.ktor:ktor-server-core` from 3.5.0 to 3.5.1\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/commits)\n\nUpdates `io.ktor:ktor-client-java` from 3.5.0 to 3.5.1\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/commits)\n\nUpdates `io.ktor:ktor-server-test-host` from 3.5.0 to 3.5.1\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/commits)\n\n---\nupdated-dependencies:\n- dependency-name: io.ktor:ktor-server-core\n  dependency-version: 3.5.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-client-java\n  dependency-version: 3.5.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-server-test-host\n  dependency-version: 3.5.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-07-03T12:43:14+02:00",
          "tree_id": "559389c0eac2bd87e1424fb93a020a5595b394ae",
          "url": "https://github.com/diareuse/spike/commit/2efbe251b2266c7856cd40214e5136599118297d"
        },
        "date": 1783075802737,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2087.79,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 546.353,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "47d930bba1c22913f364c8a872eae9c1df894601",
          "message": "fix(deps): bump io.github.diareuse:spike-compiler from 0.0.11 to 0.0.12\n\nBumps [io.github.diareuse:spike-compiler](https://github.com/diareuse/spike) from 0.0.11 to 0.0.12.\n- [Release notes](https://github.com/diareuse/spike/releases)\n- [Changelog](https://github.com/diareuse/spike/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/diareuse/spike/compare/0.0.11...0.0.12)\n\n---\nupdated-dependencies:\n- dependency-name: io.github.diareuse:spike-compiler\n  dependency-version: 0.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-07-03T12:43:47+02:00",
          "tree_id": "ac5d14ad04fe56c8b6d0e6d2f0d7f7d599f63677",
          "url": "https://github.com/diareuse/spike/commit/47d930bba1c22913f364c8a872eae9c1df894601"
        },
        "date": 1783075822641,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1928.85,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 517.177,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "2d072288d9204e84a8443ccc50942950b3d0c2a1",
          "message": "fix(deps): bump com.vanniktech.maven.publish:com.vanniktech.maven.publish.gradle.plugin\n\nBumps [com.vanniktech.maven.publish:com.vanniktech.maven.publish.gradle.plugin](https://github.com/vanniktech/gradle-maven-publish-plugin) from 0.36.0 to 0.37.0.\n- [Release notes](https://github.com/vanniktech/gradle-maven-publish-plugin/releases)\n- [Changelog](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/vanniktech/gradle-maven-publish-plugin/compare/0.36.0...0.37.0)\n\n---\nupdated-dependencies:\n- dependency-name: com.vanniktech.maven.publish:com.vanniktech.maven.publish.gradle.plugin\n  dependency-version: 0.37.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-07-03T12:43:27+02:00",
          "tree_id": "1bf8f5cd53ff26ff7c48a4170f3374d022463755",
          "url": "https://github.com/diareuse/spike/commit/2d072288d9204e84a8443ccc50942950b3d0c2a1"
        },
        "date": 1783075822389,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1863.21,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 509.021,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "d9254808df739e71b138e4d008b2a283b8948466",
          "message": "chore: update baseline",
          "timestamp": "2026-07-03T16:06:44+02:00",
          "tree_id": "6d850a2bf2ac28cd3eda629c919c46bb4000ed4a",
          "url": "https://github.com/diareuse/spike/commit/d9254808df739e71b138e4d008b2a283b8948466"
        },
        "date": 1783088018789,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2028.89,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 539.045,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "9f001d3f76c5391a7b72f1dcbca8cf3fa3134f1d",
          "message": "chore(master): release 0.0.13",
          "timestamp": "2026-07-06T02:58:04+02:00",
          "tree_id": "60279c89d45497df207c1bc6d60ab1a99537ae4f",
          "url": "https://github.com/diareuse/spike/commit/9f001d3f76c5391a7b72f1dcbca8cf3fa3134f1d"
        },
        "date": 1783299881724,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1929.1,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 515.224,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "1fcabc4ec6db337ab162c14386ae9dedca89239b",
          "message": "chore(deps): bump io.github.diareuse:spike-compiler\n\nBumps [io.github.diareuse:spike-compiler](https://github.com/diareuse/spike) from 0.0.12 to 0.0.13.\n- [Release notes](https://github.com/diareuse/spike/releases)\n- [Changelog](https://github.com/diareuse/spike/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/diareuse/spike/compare/0.0.12...0.0.13)\n\n---\nupdated-dependencies:\n- dependency-name: io.github.diareuse:spike-compiler\n  dependency-version: 0.0.13\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-07-07T07:27:14+02:00",
          "tree_id": "12b960339792ed4eacf3ab84cf146691c4514838",
          "url": "https://github.com/diareuse/spike/commit/1fcabc4ec6db337ab162c14386ae9dedca89239b"
        },
        "date": 1783402451714,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2018.58,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 564.296,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "85146967272ecc68c2aadc4e981843fea28d9cef",
          "message": "fix(compiler): clear TypeResolver cache in SpikeSymbolProcessorProvider\n\nThe `TypeResolver` cache is now cleared at the start of each symbol processing run to prevent stale type resolutions. This ensures accurate type handling across multiple compilation cycles and improves reliability in complex binding scenarios.\n\n- spike-compiler/src/main/kotlin/spike/compiler/SpikeSymbolProcessorProvider.kt: Added `resolver.clear()` call\n- spike-compiler/src/main/kotlin/spike/compiler/generator/TypeResolver.kt: Implemented `clear()` method to reset internal caches",
          "timestamp": "2026-07-07T18:32:40+02:00",
          "tree_id": "6bc3a578dc7e0d8147f6f2f6b09e8fcc6b5b99ae",
          "url": "https://github.com/diareuse/spike/commit/85146967272ecc68c2aadc4e981843fea28d9cef"
        },
        "date": 1783442392166,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2004.57,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 543.675,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "c685cd98ce03c26dcd5ab955147bdb5f9008e176",
          "message": "chore(deps): bump google-ksp from 2.3.9 to 2.3.10\n\nBumps `google-ksp` from 2.3.9 to 2.3.10.\n\nUpdates `com.google.devtools.ksp:com.google.devtools.ksp.gradle.plugin` from 2.3.9 to 2.3.10\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.9...2.3.10)\n\nUpdates `com.google.devtools.ksp:symbol-processing-api` from 2.3.9 to 2.3.10\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.9...2.3.10)\n\nUpdates `com.google.devtools.ksp` from 2.3.9 to 2.3.10\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.9...2.3.10)\n\n---\nupdated-dependencies:\n- dependency-name: com.google.devtools.ksp:com.google.devtools.ksp.gradle.plugin\n  dependency-version: 2.3.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: com.google.devtools.ksp:symbol-processing-api\n  dependency-version: 2.3.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: com.google.devtools.ksp\n  dependency-version: 2.3.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-07-12T08:34:12+02:00",
          "tree_id": "03b2106962a8d534e45b6337e39a55643db4261e",
          "url": "https://github.com/diareuse/spike/commit/c685cd98ce03c26dcd5ab955147bdb5f9008e176"
        },
        "date": 1783838479406,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2179.55,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 567.697,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "8ad491fdad55e88be4b95b6b6947a5757db56801",
          "message": "chore(master): release 0.0.14",
          "timestamp": "2026-07-13T05:35:01+02:00",
          "tree_id": "4c5d27da1c6aca676564d1908b6d20f8ca5518f8",
          "url": "https://github.com/diareuse/spike/commit/8ad491fdad55e88be4b95b6b6947a5757db56801"
        },
        "date": 1783914119283,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2025.27,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 545.357,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "03e9a9f7a23edc85025651c41c4c6d622a4dbf22",
          "message": "chore(deps): bump io.github.diareuse:spike-compiler\n\nBumps [io.github.diareuse:spike-compiler](https://github.com/diareuse/spike) from 0.0.13 to 0.0.14.\n- [Release notes](https://github.com/diareuse/spike/releases)\n- [Changelog](https://github.com/diareuse/spike/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/diareuse/spike/compare/0.0.13...0.0.14)\n\n---\nupdated-dependencies:\n- dependency-name: io.github.diareuse:spike-compiler\n  dependency-version: 0.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-07-14T13:27:16+02:00",
          "tree_id": "4b0539c696d4d118ca002173d693e0f35494c5cd",
          "url": "https://github.com/diareuse/spike/commit/03e9a9f7a23edc85025651c41c4c6d622a4dbf22"
        },
        "date": 1784028867550,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2137.4,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 559.323,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "01d7d32aea1489001ddc02651abb1e13a5f3c8e1",
          "message": "chore(deps): bump kotlin from 2.4.0 to 2.4.10\n\nBumps `kotlin` from 2.4.0 to 2.4.10.\n\nUpdates `org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin` from 2.4.0 to 2.4.10\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.0...v2.4.10)\n\nUpdates `org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin` from 2.4.0 to 2.4.10\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.0...v2.4.10)\n\nUpdates `org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin` from 2.4.0 to 2.4.10\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.0...v2.4.10)\n\nUpdates `org.jetbrains.kotlin.multiplatform` from 2.4.0 to 2.4.10\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.0...v2.4.10)\n\nUpdates `org.jetbrains.kotlin.jvm` from 2.4.0 to 2.4.10\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.0...v2.4.10)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin\n  dependency-version: 2.4.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin\n  dependency-version: 2.4.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin\n  dependency-version: 2.4.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.multiplatform\n  dependency-version: 2.4.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.jvm\n  dependency-version: 2.4.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-07-14T21:54:33+02:00",
          "tree_id": "c63d0b187c80563276504215fd0df8e01b5654f9",
          "url": "https://github.com/diareuse/spike/commit/01d7d32aea1489001ddc02651abb1e13a5f3c8e1"
        },
        "date": 1784059278343,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2010.18,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 529.119,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "9d089c27ad2fee7977a3e8643da3fc8ac5b6c012",
          "message": "chore(deps): bump androidx-lifecycle from 2.10.0 to 2.11.0\n\nBumps `androidx-lifecycle` from 2.10.0 to 2.11.0.\n\nUpdates `org.jetbrains.androidx.lifecycle:lifecycle-viewmodel-compose` from 2.10.0 to 2.11.0\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/commits)\n\nUpdates `org.jetbrains.androidx.lifecycle:lifecycle-viewmodel-savedstate` from 2.10.0 to 2.11.0\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/commits)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.androidx.lifecycle:lifecycle-viewmodel-compose\n  dependency-version: 2.11.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: org.jetbrains.androidx.lifecycle:lifecycle-viewmodel-savedstate\n  dependency-version: 2.11.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-07-14T21:54:49+02:00",
          "tree_id": "db3907e8290fbe5adbcec0b9b78391dc811cefac",
          "url": "https://github.com/diareuse/spike/commit/9d089c27ad2fee7977a3e8643da3fc8ac5b6c012"
        },
        "date": 1784059320754,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2114.25,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 575.925,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "af3ce6261e9db9536218bc31c65e36dfd853758f",
          "message": "chore(deps): bump google-ksp from 2.3.10 to 2.3.11\n\nBumps `google-ksp` from 2.3.10 to 2.3.11.\n\nUpdates `com.google.devtools.ksp:com.google.devtools.ksp.gradle.plugin` from 2.3.10 to 2.3.11\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.10...2.3.11)\n\nUpdates `com.google.devtools.ksp:symbol-processing-api` from 2.3.10 to 2.3.11\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.10...2.3.11)\n\nUpdates `com.google.devtools.ksp` from 2.3.10 to 2.3.11\n- [Release notes](https://github.com/google/ksp/releases)\n- [Commits](https://github.com/google/ksp/compare/2.3.10...2.3.11)\n\n---\nupdated-dependencies:\n- dependency-name: com.google.devtools.ksp:com.google.devtools.ksp.gradle.plugin\n  dependency-version: 2.3.11\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: com.google.devtools.ksp:symbol-processing-api\n  dependency-version: 2.3.11\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: com.google.devtools.ksp\n  dependency-version: 2.3.11\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-10T08:24:27+02:00",
          "tree_id": "62b8db07f24aa6de69455b17581504b7966c0668",
          "url": "https://github.com/diareuse/spike/commit/af3ce6261e9db9536218bc31c65e36dfd853758f"
        },
        "date": 1786343483968,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2084.88,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 552.831,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "5ba5f7a9c1c1defd9dd1c7315a853ff62c03deef",
          "message": "chore(deps): bump dev.detekt:dev.detekt.gradle.plugin\n\nBumps [dev.detekt:dev.detekt.gradle.plugin](https://github.com/detekt/detekt) from 2.0.0-alpha.5 to 2.0.0-alpha.6.\n- [Release notes](https://github.com/detekt/detekt/releases)\n- [Commits](https://github.com/detekt/detekt/compare/v2.0.0-alpha.5...v2.0.0-alpha.6)\n\n---\nupdated-dependencies:\n- dependency-name: dev.detekt:dev.detekt.gradle.plugin\n  dependency-version: 2.0.0-alpha.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-10T21:46:26+02:00",
          "tree_id": "ebe96682e81d499de50638a0329fb34afc6ce9c2",
          "url": "https://github.com/diareuse/spike/commit/5ba5f7a9c1c1defd9dd1c7315a853ff62c03deef"
        },
        "date": 1786391574567,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1871.63,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 496.329,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "de2df9fef5f03de367ae8213b20f6f63e6237ae4",
          "message": "chore(deps): bump gradle-wrapper from 9.6.1 to 9.7.0\n\nBumps [gradle-wrapper](https://github.com/gradle/gradle) from 9.6.1 to 9.7.0.\n- [Release notes](https://github.com/gradle/gradle/releases)\n- [Commits](https://github.com/gradle/gradle/compare/v9.6.1...v9.7.0)\n\n---\nupdated-dependencies:\n- dependency-name: gradle-wrapper\n  dependency-version: 9.7.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-10T21:46:38+02:00",
          "tree_id": "399197605d01e55e15077affbf4eaab2fa8c8bf4",
          "url": "https://github.com/diareuse/spike/commit/de2df9fef5f03de367ae8213b20f6f63e6237ae4"
        },
        "date": 1786391641034,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2022.42,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 529.739,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "a51f6098ac059d4d57a63e213ff186efb00e6ab2",
          "message": "refactor(compiler): refactor TypeFactoryCreatorImportCollector to separate file",
          "timestamp": "2026-08-12T16:41:08+02:00",
          "tree_id": "1ec18954fb79a4bc795790f8670115ba52be94b8",
          "url": "https://github.com/diareuse/spike/commit/a51f6098ac059d4d57a63e213ff186efb00e6ab2"
        },
        "date": 1786546127262,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2086,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 546.93,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "f9799c583536db78897e0057a01a2dfc09881a5f",
          "message": "chore(deps): bump gradle-wrapper from 9.7.0 to 9.7.1\n\nBumps [gradle-wrapper](https://github.com/gradle/gradle) from 9.7.0 to 9.7.1.\n- [Release notes](https://github.com/gradle/gradle/releases)\n- [Commits](https://github.com/gradle/gradle/compare/v9.7.0...v9.7.1)\n\n---\nupdated-dependencies:\n- dependency-name: gradle-wrapper\n  dependency-version: 9.7.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-25T07:24:15+02:00",
          "tree_id": "adaa8c4e6adeda8c4c626657c91babfcf96317e8",
          "url": "https://github.com/diareuse/spike/commit/f9799c583536db78897e0057a01a2dfc09881a5f"
        },
        "date": 1787635891462,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1842.68,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 424.216,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "40147b4b79ac6325024237a4940598335366da40",
          "message": "refactor(compiler): extract case logic in DependencyHolder and Factory generators\n\nExtracted specific `when` branch logic for dependency generation into dedicated private functions in `DependencyHolderGenerator`. Similarly, refactored `DependencyFactoryGenerator` to separate property and method generation into distinct helper methods. Added `@Suppress(\"TooManyFunctions\")` annotations to address lint warnings resulting from the increased number of private helper functions.",
          "timestamp": "2026-08-25T08:23:23+02:00",
          "tree_id": "3bf58321cd19fac580bc59bf62a84f1a0387fe7f",
          "url": "https://github.com/diareuse/spike/commit/40147b4b79ac6325024237a4940598335366da40"
        },
        "date": 1787639389398,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1378.39,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 360.834,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "9d70916573fe6dcf4b0ec2f902e6b5de9e7c138f",
          "message": "chore(deps): bump org.jetbrains.compose:org.jetbrains.compose.gradle.plugin\n\nBumps [org.jetbrains.compose:org.jetbrains.compose.gradle.plugin](https://github.com/JetBrains/compose-multiplatform) from 1.11.1 to 1.12.0.\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/compare/v1.11.1...v1.12.0)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.compose:org.jetbrains.compose.gradle.plugin\n  dependency-version: 1.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-29T08:39:37+02:00",
          "tree_id": "467fab9419651b63acb7e20d8f16dce11019f770",
          "url": "https://github.com/diareuse/spike/commit/9d70916573fe6dcf4b0ec2f902e6b5de9e7c138f"
        },
        "date": 1787986023563,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2108.65,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 553.317,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "04de8f6b09a77ec950790b3edf7447f7b65ecfe2",
          "message": "chore(deps): bump actions/setup-java from 5 to 6\n\nBumps [actions/setup-java](https://github.com/actions/setup-java) from 5 to 6.\n- [Release notes](https://github.com/actions/setup-java/releases)\n- [Commits](https://github.com/actions/setup-java/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-java\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-31T07:57:45+02:00",
          "tree_id": "2833533d4381f03f9cc17a171e12f75aa8bc1796",
          "url": "https://github.com/diareuse/spike/commit/04de8f6b09a77ec950790b3edf7447f7b65ecfe2"
        },
        "date": 1788156279183,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1901.8,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 499.131,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "91d84f1dcc3c9576846308fbbae7c2c7e23fe4aa",
          "message": "chore(deps): bump kotlinpoet from 2.3.0 to 2.4.0\n\nBumps `kotlinpoet` from 2.3.0 to 2.4.0.\n\nUpdates `com.squareup:kotlinpoet` from 2.3.0 to 2.4.0\n- [Release notes](https://github.com/square/kotlinpoet/releases)\n- [Changelog](https://github.com/square/kotlinpoet/blob/main/docs/changelog.md)\n- [Commits](https://github.com/square/kotlinpoet/compare/2.3.0...2.4.0)\n\nUpdates `com.squareup:kotlinpoet-ksp` from 2.3.0 to 2.4.0\n- [Release notes](https://github.com/square/kotlinpoet/releases)\n- [Changelog](https://github.com/square/kotlinpoet/blob/main/docs/changelog.md)\n- [Commits](https://github.com/square/kotlinpoet/compare/2.3.0...2.4.0)\n\n---\nupdated-dependencies:\n- dependency-name: com.squareup:kotlinpoet\n  dependency-version: 2.4.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: com.squareup:kotlinpoet-ksp\n  dependency-version: 2.4.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-11T06:41:54+02:00",
          "tree_id": "c810a9da60a7e2bb08cba8d9ea8113e66c8003fb",
          "url": "https://github.com/diareuse/spike/commit/91d84f1dcc3c9576846308fbbae7c2c7e23fe4aa"
        },
        "date": 1789102085931,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 1579.39,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 415.634,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "a44d69621e8f560814b2466f912a22806010b10c",
          "message": "chore(deps): bump kotlin from 2.4.10 to 2.4.20\n\nBumps `kotlin` from 2.4.10 to 2.4.20.\n\nUpdates `org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin` from 2.4.10 to 2.4.20\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.10...v2.4.20)\n\nUpdates `org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin` from 2.4.10 to 2.4.20\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.10...v2.4.20)\n\nUpdates `org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin` from 2.4.10 to 2.4.20\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.10...v2.4.20)\n\nUpdates `org.jetbrains.kotlin.multiplatform` from 2.4.10 to 2.4.20\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.10...v2.4.20)\n\nUpdates `org.jetbrains.kotlin.jvm` from 2.4.10 to 2.4.20\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.10...v2.4.20)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin\n  dependency-version: 2.4.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin\n  dependency-version: 2.4.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin\n  dependency-version: 2.4.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.multiplatform\n  dependency-version: 2.4.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.jvm\n  dependency-version: 2.4.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-11T06:41:34+02:00",
          "tree_id": "5b2a02838e1fdb1dff5bc637d31a3ac17806f364",
          "url": "https://github.com/diareuse/spike/commit/a44d69621e8f560814b2466f912a22806010b10c"
        },
        "date": 1789102128883,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2122.99,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 569.278,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "6e9bff35439f3aa2e913d24863fdc7074cb33cc8",
          "message": "chore(ci): enable verbose output for gradle tests\n\nThe test step in the pull-request workflow now includes `--info` and `--stacktrace` flags when running `./gradlew test`. This improves debugging capabilities by providing detailed logs and error traces when tests fail.",
          "timestamp": "2026-09-11T16:30:01+02:00",
          "tree_id": "9b366eaeb69ee895a5e752d686a57d6cb54cc56d",
          "url": "https://github.com/diareuse/spike/commit/6e9bff35439f3aa2e913d24863fdc7074cb33cc8"
        },
        "date": 1789137438673,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Build Time",
            "value": 2158.87,
            "unit": "ms"
          },
          {
            "name": "Run Time",
            "value": 565.454,
            "unit": "ms"
          }
        ]
      }
    ],
    "Spike": [
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "06432f4eb23d19f4e76aa0d131d225c81f1bc618",
          "message": "build(benchmark): run the cold-start benchmark only after the main one\n\nOn CI the main and cold-start JMH runs overlapped. The cold run took\n/tmp/jmh.lock first, so the main run stopped with \"Another JMH instance\nmight be running\". kotlinx-benchmark catches that error and still exits\nsuccessfully without writing main.json, so benchmark.sh failed later at\nthe copy step, and the workflow then found no results files.\n\nmainColdBenchmark must now run after mainBenchmark, so the two never\ncompete for the lock.",
          "timestamp": "2026-10-15T08:47:47+02:00",
          "tree_id": "7b1d8823746962f5a76eeb0d9aa27910fa59039d",
          "url": "https://github.com/diareuse/spike/commit/06432f4eb23d19f4e76aa0d131d225c81f1bc618"
        },
        "date": 1792051043635,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 2172.5,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1318.08,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1205.815,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 2.8715657405264885,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 169103.4105,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "02da4f5158273dff28a04f8f8932413647c6068b",
          "message": "build(benchmark): chart each metric once, across every framework\n\nresults-baselines.json named every measurement \"<framework> <metric>\",\nso the dashboard drew one chart per framework and metric, about 30 in\nall. Each measurement is now named by its metric alone, with the\nframework in the extra field, so the dashboard draws one chart per\nmetric with every framework's value for each commit, and the tooltip\nnames the framework.\n\nresults-spike.json keeps its \"spike <metric>\" names, because Spike's\nregression alerts compare them. parity.py can no longer find Dagger by\nname in the baselines, so report.py also writes results.json, every\nmeasurement named \"<framework> <metric>\", and parity.py reads that.",
          "timestamp": "2026-10-15T10:46:45+02:00",
          "tree_id": "4efdb3d60d57d459bb6ff3d4ede660635f1559cc",
          "url": "https://github.com/diareuse/spike/commit/02da4f5158273dff28a04f8f8932413647c6068b"
        },
        "date": 1792057618782,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 2904.215,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1476.73,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1516.845,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 5.064791787144307,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 226130.1025,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "1f144597aad143dcae42ae80f639669b0f76cfcc",
          "message": "feat(benchmark): dashboard with one chart per metric and a line per framework\n\nThe stock github-action-benchmark page draws one dataset per chart, so\nbenches sharing a name collapse into a single zig-zag line and the\nframework only shows in the tooltip. This static page reads the same\ndata.js and draws every framework as its own line, with a table of the\nlatest values relative to the fastest. The action keeps an existing\nindex.html, so the page is published once and never regenerated.",
          "timestamp": "2026-10-15T21:46:35+02:00",
          "tree_id": "5851eab431c50f41b10904af79c976712cee93e4",
          "url": "https://github.com/diareuse/spike/commit/1f144597aad143dcae42ae80f639669b0f76cfcc"
        },
        "date": 1792097619319,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 1916.395,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1106.2,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1093.9650000000001,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 4.9938299480954225,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 126950.12650000001,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "7ec2e72138ff41721b4438ff01aebee40d28f8d4",
          "message": "ci(benchmark): report only the failure when the benchmark itself fails\n\nWhen benchmark.sh failed, the summary and the Baselines upload failed again on missing output files and hid the real error. Both now run only when there is something to report. comment-on-commit is not an input of github-action-benchmark; alerts comment through comment-on-alert.",
          "timestamp": "2026-10-18T11:13:59+02:00",
          "tree_id": "528f4d6455a6750876d3e53820d3ea2c31bb50d3",
          "url": "https://github.com/diareuse/spike/commit/7ec2e72138ff41721b4438ff01aebee40d28f8d4"
        },
        "date": 1792356376292,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 3154.96,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1730.57,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1741.77,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 2.662169353975807,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 163450.622,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.003228951835171615,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "d2484e74c2f7c1dbfcd29e145503767019e40322",
          "message": "perf(compiler): speed up generating and compiling the entry point index and program\n\nThe entry point index and the settle round made a 2000-node graph build\nmarkedly slower; the generated program itself was unchanged.\n\n- Pack the entry point index into one string element. A 2000-element array\n  annotation argument added about half a second to compiling the module that\n  declares the entry point; the names joined by newlines cost about 20 ms. The\n  annotation keeps its signature, so indexes written by earlier compilers, one\n  name per element, are still read.\n- Hand program parts to KotlinPoet as one nested block. KotlinPoet scans every\n  format part of a function body several times per rendering pass to decide\n  whether it can become an expression body; parts that cannot are now scanned\n  once and render identically.\n- Resolve the bound type of an include only when it is multibound.",
          "timestamp": "2026-10-19T13:09:42+02:00",
          "tree_id": "370a44ac5f6e91f839b69727d0209b6e50ab06a5",
          "url": "https://github.com/diareuse/spike/commit/d2484e74c2f7c1dbfcd29e145503767019e40322"
        },
        "date": 1792411684336,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 3222.6800000000003,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1852.62,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1757.375,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 5.063784095686965,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 236729.71500000003,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.004007155929138183,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "6510ed3dbb275573a466ab3a009c8ef1f637def5",
          "message": "chore(deps): bump compose from 1.12.1 to 1.12.2\n\nBumps `compose` from 1.12.1 to 1.12.2.\n\nUpdates `org.jetbrains.compose:org.jetbrains.compose.gradle.plugin` from 1.12.1 to 1.12.2\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/compare/v1.12.1...v1.12.2)\n\nUpdates `org.jetbrains.compose.runtime:runtime` from 1.12.1 to 1.12.2\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/compare/v1.12.1...v1.12.2)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.compose:org.jetbrains.compose.gradle.plugin\n  dependency-version: 1.12.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.compose.runtime:runtime\n  dependency-version: 1.12.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-10-20T09:33:52+02:00",
          "tree_id": "d78dec80b0085d34878a7a97a3ece0f3476afe81",
          "url": "https://github.com/diareuse/spike/commit/6510ed3dbb275573a466ab3a009c8ef1f637def5"
        },
        "date": 1792484239541,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 1988.185,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1213.19,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1241.285,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 4.524587335500103,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 120307.467,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.003256550895656697,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "23a9e3aaa55b684a0a2e7402cfee3a8cda8eda0b",
          "message": "chore(deps): bump dev.zacsweers.metro:runtime from 1.4.5 to 1.5.0\n\nBumps [dev.zacsweers.metro:runtime](https://github.com/ZacSweers/metro) from 1.4.5 to 1.5.0.\n- [Release notes](https://github.com/ZacSweers/metro/releases)\n- [Changelog](https://github.com/ZacSweers/metro/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ZacSweers/metro/compare/1.4.5...1.5.0)\n\n---\nupdated-dependencies:\n- dependency-name: dev.zacsweers.metro:runtime\n  dependency-version: 1.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-10-29T22:35:46+01:00",
          "tree_id": "53f31e69953837960e77ea4c68f4db0a712c5e35",
          "url": "https://github.com/diareuse/spike/commit/23a9e3aaa55b684a0a2e7402cfee3a8cda8eda0b"
        },
        "date": 1793313189273,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 3151.735,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1877.85,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1864.88,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 5.131474416828608,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 254228.191,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.004069772164353324,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "ea3570c2d8481f02edc0bdd97e89f8d0377da824",
          "message": "chore(deps): bump io.github.diareuse:spike-compiler\n\nBumps [io.github.diareuse:spike-compiler](https://github.com/diareuse/spike) from 1.0.0-alpha06 to 1.0.0-alpha07.\n- [Release notes](https://github.com/diareuse/spike/releases)\n- [Changelog](https://github.com/diareuse/spike/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/diareuse/spike/compare/1.0.0-alpha06...1.0.0-alpha07)\n\n---\nupdated-dependencies:\n- dependency-name: io.github.diareuse:spike-compiler\n  dependency-version: 1.0.0-alpha07\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-01T18:56:34+01:00",
          "tree_id": "ceb3815ff1e6a47eb0dab2890987f486182ff806",
          "url": "https://github.com/diareuse/spike/commit/ea3570c2d8481f02edc0bdd97e89f8d0377da824"
        },
        "date": 1793559207569,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 3212.1800000000003,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1750.415,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1800.275,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 5.169762025493116,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 247645.817,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.004142086789044545,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "211af39169f3acfe10d933242dc21ce74c192973",
          "message": "chore(deps): bump dev.zacsweers.metro:runtime from 1.5.0 to 1.5.1\n\nBumps [dev.zacsweers.metro:runtime](https://github.com/ZacSweers/metro) from 1.5.0 to 1.5.1.\n- [Release notes](https://github.com/ZacSweers/metro/releases)\n- [Changelog](https://github.com/ZacSweers/metro/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ZacSweers/metro/compare/1.5.0...1.5.1)\n\n---\nupdated-dependencies:\n- dependency-name: dev.zacsweers.metro:runtime\n  dependency-version: 1.5.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-03T13:15:44+01:00",
          "tree_id": "14deb15e7c772a3281344d2440f9a6ef8ba3a7dd",
          "url": "https://github.com/diareuse/spike/commit/211af39169f3acfe10d933242dc21ce74c192973"
        },
        "date": 1793711513870,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 3153.215,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1780.19,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1864.645,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 5.155985185640551,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 244108.994,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.00409415753851707,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "13b41768d35002a5987bc4804c4a89e0efe1af08",
          "message": "chore(deps): bump ktor from 3.6.0 to 3.6.1\n\nBumps `ktor` from 3.6.0 to 3.6.1.\n\nUpdates `io.ktor:ktor-server-core` from 3.6.0 to 3.6.1\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/3.6.1/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.0...3.6.1)\n\nUpdates `io.ktor:ktor-client-java` from 3.6.0 to 3.6.1\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/3.6.1/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.0...3.6.1)\n\nUpdates `io.ktor:ktor-server-test-host` from 3.6.0 to 3.6.1\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/3.6.1/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.0...3.6.1)\n\n---\nupdated-dependencies:\n- dependency-name: io.ktor:ktor-server-core\n  dependency-version: 3.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-client-java\n  dependency-version: 3.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-server-test-host\n  dependency-version: 3.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-03T13:16:27+01:00",
          "tree_id": "34689bb3702ad406199c0d258c0e8dfb509034eb",
          "url": "https://github.com/diareuse/spike/commit/13b41768d35002a5987bc4804c4a89e0efe1af08"
        },
        "date": 1793714100931,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 1943.995,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1068.045,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1157.8600000000001,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 3.964764945814302,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 127779.799,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.0030708909365917796,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "27daf1d403c01b3f31f4b046720bfdd4359a8413",
          "message": "refactor(gradle): bind the KSP configuration sources as an ordered map",
          "timestamp": "2026-11-03T20:45:10+01:00",
          "tree_id": "442ca15a2fe227e96d8d9d6f8580d41850d93d5b",
          "url": "https://github.com/diareuse/spike/commit/27daf1d403c01b3f31f4b046720bfdd4359a8413"
        },
        "date": 1793742718682,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 3295.0299999999997,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1907.925,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1942.745,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 5.128515444723588,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 247329.4095,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.004066244542395694,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "ccfb4be54b5371d385a7cfef29a3d34d09c23abb",
          "message": "fix(compiler): close a replaced warm loader once its last known run is done\n\nKSP calls neither finish nor onError after a processor throws, so a crash left a reference that never recovered and the replaced loader was never closed. Runs are now tracked weakly in place of the count: a retired loader closes when its last known run releases, and a run that crashed no longer blocks that once it is collected. If a crashed run was the last, the loader is unreachable and left to the collector, which closes its jars. No thread is involved, so nothing can keep a per-run loader reachable from outside it.",
          "timestamp": "2026-11-04T16:25:00+01:00",
          "tree_id": "947b002f508bd3cb8b03090a2331d3f6e6ad2d9e",
          "url": "https://github.com/diareuse/spike/commit/ccfb4be54b5371d385a7cfef29a3d34d09c23abb"
        },
        "date": 1793812002782,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 1572.84,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 872.595,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 865.665,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 2.280666702966685,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 120999.4565,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.00199426956781097,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "bdcdd4687094c3fc3ef9382db6d5db6e37f078da",
          "message": "chore(deps): bump agp from 9.2.1 to 9.5.0\n\nBumps `agp` from 9.2.1 to 9.5.0.\n\nUpdates `com.android.kotlin.multiplatform.library:com.android.kotlin.multiplatform.library.gradle.plugin` from 9.2.1 to 9.5.0\n\nUpdates `com.android.tools.build:gradle-api` from 9.2.1 to 9.5.0\n\nUpdates `com.android.library` from 9.2.1 to 9.5.0\n\n---\nupdated-dependencies:\n- dependency-name: com.android.kotlin.multiplatform.library:com.android.kotlin.multiplatform.library.gradle.plugin\n  dependency-version: 9.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: com.android.tools.build:gradle-api\n  dependency-version: 9.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: com.android.library\n  dependency-version: 9.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-04T22:00:12+01:00",
          "tree_id": "aba0f437696dfaa38d74f38180e13fab1a3f0e3c",
          "url": "https://github.com/diareuse/spike/commit/bdcdd4687094c3fc3ef9382db6d5db6e37f078da"
        },
        "date": 1793828745037,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 1779.74,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 955.75,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1004.58,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 4.946548944798689,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 140107.153,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.0049462986767238966,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "b89eb6c36ec7c85fffb9f25ca0896d7cd85f3e62",
          "message": "chore(deps): bump kotlin from 2.4.20 to 2.4.21\n\nBumps `kotlin` from 2.4.20 to 2.4.21.\n\nUpdates `org.jetbrains.kotlin:kotlin-compiler-embeddable` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.multiplatform` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.jvm` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.android` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.kotlin.android\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.jvm\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.multiplatform\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin:kotlin-compiler-embeddable\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-09T20:39:06+01:00",
          "tree_id": "eb3c8b02018134e8c76968cdd8e68748b34b17cc",
          "url": "https://github.com/diareuse/spike/commit/b89eb6c36ec7c85fffb9f25ca0896d7cd85f3e62"
        },
        "date": 1794255947183,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 2036.895,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1021.2950000000001,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1119.6399999999999,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 2.6255463377465427,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 168135.521,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.0031153733016375936,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "e47fc9c8085f1a47d0ce8f78559d73a9a5886361",
          "message": "chore(deps): bump dev.zacsweers.metro:runtime from 1.5.1 to 1.5.2\n\nBumps [dev.zacsweers.metro:runtime](https://github.com/ZacSweers/metro) from 1.5.1 to 1.5.2.\n- [Release notes](https://github.com/ZacSweers/metro/releases)\n- [Changelog](https://github.com/ZacSweers/metro/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ZacSweers/metro/compare/1.5.1...1.5.2)\n\n---\nupdated-dependencies:\n- dependency-name: dev.zacsweers.metro:runtime\n  dependency-version: 1.5.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-09T20:39:12+01:00",
          "tree_id": "8dce5fc0d2eda88fb11cd3627d07d8cf41e76507",
          "url": "https://github.com/diareuse/spike/commit/e47fc9c8085f1a47d0ce8f78559d73a9a5886361"
        },
        "date": 1794259306876,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 2812.3599999999997,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1301.1399999999999,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1324.6149999999998,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 5.135975169970223,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 248922.56949999998,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.0037793033388195695,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "7d3caf39db60304a978aa4923178bdf6930ce710",
          "message": "chore: remove detekt",
          "timestamp": "2026-11-13T20:43:22+01:00",
          "tree_id": "2e1b3f8a5ba25b617f06e5a568e13eb436519d76",
          "url": "https://github.com/diareuse/spike/commit/7d3caf39db60304a978aa4923178bdf6930ce710"
        },
        "date": 1794603193101,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 2685.63,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1309.1599999999999,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1361.475,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 5.130606761728759,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 235260.788,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.003763061144451154,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "df98b686231bd788a722551102a2f30f58b83a3a",
          "message": "chore(deps): bump io.github.diareuse:spike-compiler\n\nBumps [io.github.diareuse:spike-compiler](https://github.com/diareuse/spike) from 1.0.0-alpha07 to 1.0.0-beta01.\n- [Release notes](https://github.com/diareuse/spike/releases)\n- [Changelog](https://github.com/diareuse/spike/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/diareuse/spike/compare/1.0.0-alpha07...1.0.0-beta01)\n\n---\nupdated-dependencies:\n- dependency-name: io.github.diareuse:spike-compiler\n  dependency-version: 1.0.0-beta01\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-13T20:58:46+01:00",
          "tree_id": "ca0812cf94887eb216cc82dd4d1126447927e886",
          "url": "https://github.com/diareuse/spike/commit/df98b686231bd788a722551102a2f30f58b83a3a"
        },
        "date": 1794606652028,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 2899.92,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1455.935,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1564.98,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 5.138296085537313,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 254728.724,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.0037632940385679556,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "cea51280e4eb418a5c010b85d1ea3db0a6239bc2",
          "message": "chore(deps): bump dev.zacsweers.metro:runtime from 1.5.2 to 1.6.0\n\nBumps [dev.zacsweers.metro:runtime](https://github.com/ZacSweers/metro) from 1.5.2 to 1.6.0.\n- [Release notes](https://github.com/ZacSweers/metro/releases)\n- [Changelog](https://github.com/ZacSweers/metro/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ZacSweers/metro/compare/1.5.2...1.6.0)\n\n---\nupdated-dependencies:\n- dependency-name: dev.zacsweers.metro:runtime\n  dependency-version: 1.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-20T07:44:56+01:00",
          "tree_id": "b3413385f142b8477065327800c3322dbf4ee633",
          "url": "https://github.com/diareuse/spike/commit/cea51280e4eb418a5c010b85d1ea3db0a6239bc2"
        },
        "date": 1795160172514,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 2270.865,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1177.22,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1181.85,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 6.216524163572905,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 170887.28100000002,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.005855298373854496,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "b56d36a3c0930b68d713d13e677b62e15d387e5b",
          "message": "chore(deps): bump agp from 9.5.2 to 9.5.3\n\nBumps `agp` from 9.5.2 to 9.5.3.\n\nUpdates `com.android.kotlin.multiplatform.library:com.android.kotlin.multiplatform.library.gradle.plugin` from 9.5.2 to 9.5.3\n\nUpdates `com.android.tools.build:gradle-api` from 9.5.2 to 9.5.3\n\nUpdates `com.android.library` from 9.5.2 to 9.5.3\n\n---\nupdated-dependencies:\n- dependency-name: com.android.kotlin.multiplatform.library:com.android.kotlin.multiplatform.library.gradle.plugin\n  dependency-version: 9.5.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: com.android.tools.build:gradle-api\n  dependency-version: 9.5.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: com.android.library\n  dependency-version: 9.5.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-25T20:47:38+01:00",
          "tree_id": "ef45e1a86b25c4a310a862f700181266b1be6676",
          "url": "https://github.com/diareuse/spike/commit/b56d36a3c0930b68d713d13e677b62e15d387e5b"
        },
        "date": 1795639271667,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 2354.535,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1283.385,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1301.185,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 3.3182732759406766,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 221000.8095,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.0040134138560982005,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "e20f46bda9f3bda15f01deaef428198347575689",
          "message": "chore(deps): bump compose from 1.12.2 to 1.13.0\n\nBumps `compose` from 1.12.2 to 1.13.0.\n\nUpdates `org.jetbrains.compose:org.jetbrains.compose.gradle.plugin` from 1.12.2 to 1.13.0\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/compare/v1.12.2...v1.13.0)\n\nUpdates `org.jetbrains.compose.runtime:runtime` from 1.12.2 to 1.13.0\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/compare/v1.12.2...v1.13.0)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.compose:org.jetbrains.compose.gradle.plugin\n  dependency-version: 1.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: org.jetbrains.compose.runtime:runtime\n  dependency-version: 1.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-04T22:03:29+01:00",
          "tree_id": "e7945e667dc694f259c8da8a97ac370c45c173e3",
          "url": "https://github.com/diareuse/spike/commit/e20f46bda9f3bda15f01deaef428198347575689"
        },
        "date": 1796421591462,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 2823.64,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1403.68,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1346.835,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 5.137054611876994,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 244741.8755,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.00377159120469317,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "76c73eb6c2507be09bc520a432dced0a4453ec21",
          "message": "chore(deps): bump ktor from 3.6.1 to 3.6.2\n\nBumps `ktor` from 3.6.1 to 3.6.2.\n\nUpdates `io.ktor:ktor-server-core` from 3.6.1 to 3.6.2\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.1...3.6.2)\n\nUpdates `io.ktor:ktor-client-java` from 3.6.1 to 3.6.2\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.1...3.6.2)\n\nUpdates `io.ktor:ktor-server-test-host` from 3.6.1 to 3.6.2\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.1...3.6.2)\n\n---\nupdated-dependencies:\n- dependency-name: io.ktor:ktor-client-java\n  dependency-version: 3.6.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-server-core\n  dependency-version: 3.6.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-server-test-host\n  dependency-version: 3.6.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-04T22:21:33+01:00",
          "tree_id": "696e1f67d25e184c7f81030d70ff1b85a718ea37",
          "url": "https://github.com/diareuse/spike/commit/76c73eb6c2507be09bc520a432dced0a4453ec21"
        },
        "date": 1796424420531,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 2144.94,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 1118.745,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 1032.77,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 2.615908897065782,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 173691.55550000002,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.0031263678399079823,
            "unit": "us"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "38465ec5c2fb7b93c714b440c821559ea36862a0",
          "message": "chore(deps): bump ktor from 3.6.2 to 3.6.3\n\nBumps `ktor` from 3.6.2 to 3.6.3.\n\nUpdates `io.ktor:ktor-server-core` from 3.6.2 to 3.6.3\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.2...3.6.3)\n\nUpdates `io.ktor:ktor-client-java` from 3.6.2 to 3.6.3\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.2...3.6.3)\n\nUpdates `io.ktor:ktor-server-test-host` from 3.6.2 to 3.6.3\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.2...3.6.3)\n\n---\nupdated-dependencies:\n- dependency-name: io.ktor:ktor-server-core\n  dependency-version: 3.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-client-java\n  dependency-version: 3.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-server-test-host\n  dependency-version: 3.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-28T18:29:24+01:00",
          "tree_id": "9d48549963697f6af5cdccdff6867ae331a3543f",
          "url": "https://github.com/diareuse/spike/commit/38465ec5c2fb7b93c714b440c821559ea36862a0"
        },
        "date": 1798481434297,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "spike clean build",
            "value": 1849.52,
            "unit": "ms"
          },
          {
            "name": "spike ABI change",
            "value": 915.7950000000001,
            "unit": "ms"
          },
          {
            "name": "spike non-ABI change",
            "value": 820.125,
            "unit": "ms"
          },
          {
            "name": "spike resolve from graph",
            "value": 2.47845522151329,
            "unit": "us"
          },
          {
            "name": "spike cold start",
            "value": 112383.5225,
            "unit": "us"
          },
          {
            "name": "spike open screen",
            "value": 0.0019420042486500435,
            "unit": "us"
          }
        ]
      }
    ],
    "Baselines": [
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "06432f4eb23d19f4e76aa0d131d225c81f1bc618",
          "message": "build(benchmark): run the cold-start benchmark only after the main one\n\nOn CI the main and cold-start JMH runs overlapped. The cold run took\n/tmp/jmh.lock first, so the main run stopped with \"Another JMH instance\nmight be running\". kotlinx-benchmark catches that error and still exits\nsuccessfully without writing main.json, so benchmark.sh failed later at\nthe copy step, and the workflow then found no results files.\n\nmainColdBenchmark must now run after mainBenchmark, so the two never\ncompete for the lock.",
          "timestamp": "2026-10-15T08:47:47+02:00",
          "tree_id": "7b1d8823746962f5a76eeb0d9aa27910fa59039d",
          "url": "https://github.com/diareuse/spike/commit/06432f4eb23d19f4e76aa0d131d225c81f1bc618"
        },
        "date": 1792051045519,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "unit": "ms",
            "value": 1414.8400000000001,
            "extra": "manual"
          },
          {
            "name": "clean build",
            "unit": "ms",
            "value": 9792.885,
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "unit": "ms",
            "value": 4992.4400000000005,
            "extra": "metro"
          },
          {
            "name": "clean build",
            "unit": "ms",
            "value": 2108.31,
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "unit": "ms",
            "value": 2314.13,
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "unit": "ms",
            "value": 456.29999999999995,
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "unit": "ms",
            "value": 5087.96,
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "unit": "ms",
            "value": 5737.67,
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "unit": "ms",
            "value": 1123.5700000000002,
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "unit": "ms",
            "value": 524.15,
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "unit": "ms",
            "value": 472.815,
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "unit": "ms",
            "value": 5138.015,
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "unit": "ms",
            "value": 5555.125,
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "unit": "ms",
            "value": 1129.9099999999999,
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "unit": "ms",
            "value": 553.775,
            "extra": "koin"
          },
          {
            "name": "create graph",
            "unit": "us",
            "value": 0.0012076089242617663,
            "extra": "manual"
          },
          {
            "name": "create graph",
            "unit": "us",
            "value": 0.0028623239968400367,
            "extra": "spike"
          },
          {
            "name": "create graph",
            "unit": "us",
            "value": 0.0015489764115747173,
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "unit": "us",
            "value": 0.0012294619618619233,
            "extra": "metro"
          },
          {
            "name": "create graph",
            "unit": "us",
            "value": 0.00124290172729541,
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "unit": "us",
            "value": 309.2518946431684,
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "unit": "us",
            "value": 3.451869787843364,
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "unit": "us",
            "value": 3.560436517951776,
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "unit": "us",
            "value": 98.48251624670371,
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "unit": "us",
            "value": 95.03389984118112,
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "unit": "us",
            "value": 1157.967864238774,
            "extra": "koin"
          },
          {
            "name": "cold start",
            "unit": "us",
            "value": 167550.468,
            "extra": "manual"
          },
          {
            "name": "cold start",
            "unit": "us",
            "value": 171486.318,
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "unit": "us",
            "value": 161775.6255,
            "extra": "metro"
          },
          {
            "name": "cold start",
            "unit": "us",
            "value": 195643.0885,
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "unit": "us",
            "value": 502200.649,
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "02da4f5158273dff28a04f8f8932413647c6068b",
          "message": "build(benchmark): chart each metric once, across every framework\n\nresults-baselines.json named every measurement \"<framework> <metric>\",\nso the dashboard drew one chart per framework and metric, about 30 in\nall. Each measurement is now named by its metric alone, with the\nframework in the extra field, so the dashboard draws one chart per\nmetric with every framework's value for each commit, and the tooltip\nnames the framework.\n\nresults-spike.json keeps its \"spike <metric>\" names, because Spike's\nregression alerts compare them. parity.py can no longer find Dagger by\nname in the baselines, so report.py also writes results.json, every\nmeasurement named \"<framework> <metric>\", and parity.py reads that.",
          "timestamp": "2026-10-15T10:46:45+02:00",
          "tree_id": "4efdb3d60d57d459bb6ff3d4ede660635f1559cc",
          "url": "https://github.com/diareuse/spike/commit/02da4f5158273dff28a04f8f8932413647c6068b"
        },
        "date": 1792057621650,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1667.99,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 2904.215,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 12124.29,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 6149.764999999999,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2331.7749999999996,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 2848.06,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 527.675,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1476.73,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 6358,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 6603.674999999999,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1492.2800000000002,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 617.855,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 542.35,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1516.845,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 6766.115,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 6915.68,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1463.0900000000001,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 720.03,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0014040364143217592,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0028965216656225983,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.001748691530544757,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.001406760670342868,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0014018374881185382,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 389.85218690046327,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.065267270193879,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 5.064791787144307,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 5.112286909223819,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 124.84579628035519,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 124.68445199749254,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1877.0740719146797,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 223547.7965,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 226130.1025,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 224261.7935,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 238741.6765,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 251694.19150000002,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 626987.1365,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "1f144597aad143dcae42ae80f639669b0f76cfcc",
          "message": "feat(benchmark): dashboard with one chart per metric and a line per framework\n\nThe stock github-action-benchmark page draws one dataset per chart, so\nbenches sharing a name collapse into a single zig-zag line and the\nframework only shows in the tooltip. This static page reads the same\ndata.js and draws every framework as its own line, with a table of the\nlatest values relative to the fastest. The action keeps an existing\nindex.html, so the page is published once and never regenerated.",
          "timestamp": "2026-10-15T21:46:35+02:00",
          "tree_id": "5851eab431c50f41b10904af79c976712cee93e4",
          "url": "https://github.com/diareuse/spike/commit/1f144597aad143dcae42ae80f639669b0f76cfcc"
        },
        "date": 1792097621984,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1153.31,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 1916.395,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 8965.415,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 4225.77,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 1956.8649999999998,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 2052.6,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 440.575,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1106.2,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 5111.23,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 4670.105,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1079.17,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 562.4200000000001,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 440.475,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1093.9650000000001,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 4796.99,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 4569.335,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1057.7849999999999,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 514.415,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0011869110474316056,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.007708440143833642,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0012553200102511956,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0011976884245331325,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0011805903777414636,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 302.68983418636606,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 7.581926368288859,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 4.9938299480954225,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 7.897112539304471,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 68.22702925663856,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 67.78938272027423,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1751.754830582346,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 132486.29350000003,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 126950.12650000001,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 131132.1195,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 138563.51799999998,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 149769.4455,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 412300.01399999997,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "7ec2e72138ff41721b4438ff01aebee40d28f8d4",
          "message": "ci(benchmark): report only the failure when the benchmark itself fails\n\nWhen benchmark.sh failed, the summary and the Baselines upload failed again on missing output files and hid the real error. Both now run only when there is something to report. comment-on-commit is not an input of github-action-benchmark; alerts comment through comment-on-alert.",
          "timestamp": "2026-10-18T11:13:59+02:00",
          "tree_id": "528f4d6455a6750876d3e53820d3ea2c31bb50d3",
          "url": "https://github.com/diareuse/spike/commit/7ec2e72138ff41721b4438ff01aebee40d28f8d4"
        },
        "date": 1792356379036,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1298.76,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 3154.96,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 8897.425,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 4508.195,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 1958.115,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 2117.26,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 413.07500000000005,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1730.57,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 4959.405000000001,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 5045.200000000001,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1098.65,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 536.935,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 425.51,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1741.77,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 4967.8150000000005,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 5218.55,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1073.655,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 515.41,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0011367183836361032,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.002598286654229999,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0014018860796588786,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0011399483438873884,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0011368379930053645,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 274.1533250084992,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 3.2021678476625954,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 2.662169353975807,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 3.244327569193798,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 88.71064680667654,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 88.31193891079194,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 2082.297911407725,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 158803.98200000002,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 163450.622,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 162832.072,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 167125.777,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 175092.738,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 469432.96349999995,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.003066185265002727,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.003228951835171615,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.005388497420375917,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.0031185351121964912,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.005645132770659977,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.34825070862097807,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "d2484e74c2f7c1dbfcd29e145503767019e40322",
          "message": "perf(compiler): speed up generating and compiling the entry point index and program\n\nThe entry point index and the settle round made a 2000-node graph build\nmarkedly slower; the generated program itself was unchanged.\n\n- Pack the entry point index into one string element. A 2000-element array\n  annotation argument added about half a second to compiling the module that\n  declares the entry point; the names joined by newlines cost about 20 ms. The\n  annotation keeps its signature, so indexes written by earlier compilers, one\n  name per element, are still read.\n- Hand program parts to KotlinPoet as one nested block. KotlinPoet scans every\n  format part of a function body several times per rendering pass to decide\n  whether it can become an expression body; parts that cannot are now scanned\n  once and render identically.\n- Resolve the bound type of an include only when it is multibound.",
          "timestamp": "2026-10-19T13:09:42+02:00",
          "tree_id": "370a44ac5f6e91f839b69727d0209b6e50ab06a5",
          "url": "https://github.com/diareuse/spike/commit/d2484e74c2f7c1dbfcd29e145503767019e40322"
        },
        "date": 1792411687354,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1682.235,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 3222.6800000000003,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 11988.145,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 6126.485000000001,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2585.33,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 3053.3,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 529.37,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1852.62,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 6520.495,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 6824.105,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1528.615,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 658.86,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 507.41999999999996,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1757.375,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 6270.71,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 6761.12,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1462.085,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 636.6800000000001,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0014042687170765292,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.002900534155585401,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0017509745083453365,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.00140566375776871,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0014059861198756742,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 380.3605498430727,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.154381003630898,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 5.063784095686965,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 5.0996917317979396,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 124.86610336440643,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 127.59958170445015,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1515.0200552364463,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 232022.15850000002,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 236729.71500000003,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 241744.1745,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 233993.182,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 263339.4035,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 632088.552,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.003404118114757323,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.004007155929138183,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.0064945410213843695,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.00379095657102733,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.00617456573884747,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.45343218252985207,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "6510ed3dbb275573a466ab3a009c8ef1f637def5",
          "message": "chore(deps): bump compose from 1.12.1 to 1.12.2\n\nBumps `compose` from 1.12.1 to 1.12.2.\n\nUpdates `org.jetbrains.compose:org.jetbrains.compose.gradle.plugin` from 1.12.1 to 1.12.2\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/compare/v1.12.1...v1.12.2)\n\nUpdates `org.jetbrains.compose.runtime:runtime` from 1.12.1 to 1.12.2\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/compare/v1.12.1...v1.12.2)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.compose:org.jetbrains.compose.gradle.plugin\n  dependency-version: 1.12.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.compose.runtime:runtime\n  dependency-version: 1.12.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-10-20T09:33:52+02:00",
          "tree_id": "d78dec80b0085d34878a7a97a3ece0f3476afe81",
          "url": "https://github.com/diareuse/spike/commit/6510ed3dbb275573a466ab3a009c8ef1f637def5"
        },
        "date": 1792484242331,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1131.1550000000002,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 1988.185,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 8327.025,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 3993.31,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 1711.0700000000002,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 1884.665,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 427.16499999999996,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1213.19,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 4554,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 4215.485000000001,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 975.765,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 478.095,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 427.85,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1241.285,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 4625.57,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 4301.355,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 955.255,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 478.8,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0010878647087829642,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.006923188551654603,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0012272267213920983,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0011401918355685775,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0011192976037949184,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 283.42896598684564,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 6.536634225830012,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 4.524587335500103,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 6.903412099398929,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 60.117474257785524,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 59.31800135142134,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1551.0460158543492,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 114734.541,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 120307.467,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 118187.044,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 122794.9235,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 144052.724,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 382289.323,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.0033410498765470897,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.003256550895656697,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.005061538958153029,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.003179980138119271,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.007616182440506588,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.2791055429746617,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "23a9e3aaa55b684a0a2e7402cfee3a8cda8eda0b",
          "message": "chore(deps): bump dev.zacsweers.metro:runtime from 1.4.5 to 1.5.0\n\nBumps [dev.zacsweers.metro:runtime](https://github.com/ZacSweers/metro) from 1.4.5 to 1.5.0.\n- [Release notes](https://github.com/ZacSweers/metro/releases)\n- [Changelog](https://github.com/ZacSweers/metro/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ZacSweers/metro/compare/1.4.5...1.5.0)\n\n---\nupdated-dependencies:\n- dependency-name: dev.zacsweers.metro:runtime\n  dependency-version: 1.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-10-29T22:35:46+01:00",
          "tree_id": "53f31e69953837960e77ea4c68f4db0a712c5e35",
          "url": "https://github.com/diareuse/spike/commit/23a9e3aaa55b684a0a2e7402cfee3a8cda8eda0b"
        },
        "date": 1793313192322,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1716.685,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 3151.735,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 12197.84,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 6149.615,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2598.865,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 3081.105,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 555.2,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1877.85,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 6555.639999999999,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 6788.625,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1461.52,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 739.3,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 547.62,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1864.88,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 6481.344999999999,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 6957.605,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1490.715,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 712.575,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.001432659057027433,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0029120241341072904,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0017679672909533314,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0014558237148186268,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0014264392165392568,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 389.3376903396487,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.170526472951584,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 5.131474416828608,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 5.1721610900099,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 127.8332952489492,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 132.2331083478819,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1727.7402501057113,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 248830.0725,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 254228.191,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 256072.9125,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 241380.709,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 275908.8665,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 677850.7485,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.003493276799517349,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.004069772164353324,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.006577200576078942,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.00384829260196713,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.006184837827612593,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.46078048688421946,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "ea3570c2d8481f02edc0bdd97e89f8d0377da824",
          "message": "chore(deps): bump io.github.diareuse:spike-compiler\n\nBumps [io.github.diareuse:spike-compiler](https://github.com/diareuse/spike) from 1.0.0-alpha06 to 1.0.0-alpha07.\n- [Release notes](https://github.com/diareuse/spike/releases)\n- [Changelog](https://github.com/diareuse/spike/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/diareuse/spike/compare/1.0.0-alpha06...1.0.0-alpha07)\n\n---\nupdated-dependencies:\n- dependency-name: io.github.diareuse:spike-compiler\n  dependency-version: 1.0.0-alpha07\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-01T18:56:34+01:00",
          "tree_id": "ceb3815ff1e6a47eb0dab2890987f486182ff806",
          "url": "https://github.com/diareuse/spike/commit/ea3570c2d8481f02edc0bdd97e89f8d0377da824"
        },
        "date": 1793559209762,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1655.745,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 3212.1800000000003,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 12110.375,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 6283.755,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2680.5299999999997,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 2932.34,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 561.64,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1750.415,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 6349.755,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 6670.43,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1422.615,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 690.605,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 552.5799999999999,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1800.275,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 6388.68,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 6657.889999999999,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1471.275,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 693.025,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.001440344977524449,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.002917492098580993,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0017855950318393563,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0014364537529227635,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0014570144135036716,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 391.47285865399226,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.159212771196248,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 5.169762025493116,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 5.177240346463057,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 126.22243796674987,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 134.48579284439856,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1569.3113321064943,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 245316.793,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 247645.817,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 247340.118,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 241975.6815,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 273966.096,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 667720.2764999999,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.0035336622163475327,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.004142086789044545,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.006611312433790831,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.003876321962854373,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.00621157322180115,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.44564176824421253,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "211af39169f3acfe10d933242dc21ce74c192973",
          "message": "chore(deps): bump dev.zacsweers.metro:runtime from 1.5.0 to 1.5.1\n\nBumps [dev.zacsweers.metro:runtime](https://github.com/ZacSweers/metro) from 1.5.0 to 1.5.1.\n- [Release notes](https://github.com/ZacSweers/metro/releases)\n- [Changelog](https://github.com/ZacSweers/metro/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ZacSweers/metro/compare/1.5.0...1.5.1)\n\n---\nupdated-dependencies:\n- dependency-name: dev.zacsweers.metro:runtime\n  dependency-version: 1.5.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-03T13:15:44+01:00",
          "tree_id": "14deb15e7c772a3281344d2440f9a6ef8ba3a7dd",
          "url": "https://github.com/diareuse/spike/commit/211af39169f3acfe10d933242dc21ce74c192973"
        },
        "date": 1793711516938,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1636.97,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 3153.215,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 12116.52,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 6268.455,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2555.8599999999997,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 2964.1099999999997,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 527.26,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1780.19,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 6305.905000000001,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 6631.43,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1447.83,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 668.0550000000001,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 543.33,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1864.645,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 6288.8,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 6636.16,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1509.6100000000001,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 628.495,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0014357741367788971,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0029112105836004176,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0017805532810073724,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0014389865267706134,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0014286956554956454,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 385.7151717779408,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.208070690117323,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 5.155985185640551,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 5.177956483473064,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 124.96092089435204,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 132.48808480918973,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1476.6479820241543,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 242315.7715,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 244108.994,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 252048.1885,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 255534.1505,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 272717.36600000004,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 677087.9005,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.0036142582723931466,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.00409415753851707,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.006623552504752165,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.0038923590331772753,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.006209269800788914,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.4592247240339592,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "13b41768d35002a5987bc4804c4a89e0efe1af08",
          "message": "chore(deps): bump ktor from 3.6.0 to 3.6.1\n\nBumps `ktor` from 3.6.0 to 3.6.1.\n\nUpdates `io.ktor:ktor-server-core` from 3.6.0 to 3.6.1\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/3.6.1/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.0...3.6.1)\n\nUpdates `io.ktor:ktor-client-java` from 3.6.0 to 3.6.1\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/3.6.1/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.0...3.6.1)\n\nUpdates `io.ktor:ktor-server-test-host` from 3.6.0 to 3.6.1\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/3.6.1/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.0...3.6.1)\n\n---\nupdated-dependencies:\n- dependency-name: io.ktor:ktor-server-core\n  dependency-version: 3.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-client-java\n  dependency-version: 3.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-server-test-host\n  dependency-version: 3.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-03T13:16:27+01:00",
          "tree_id": "34689bb3702ad406199c0d258c0e8dfb509034eb",
          "url": "https://github.com/diareuse/spike/commit/13b41768d35002a5987bc4804c4a89e0efe1af08"
        },
        "date": 1793714102855,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1090.725,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 1943.995,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 8328.825,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 3851.23,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 1667.08,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 1894.1750000000002,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 419.66999999999996,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1068.045,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 4471.405,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 4115.83,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 925.4200000000001,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 529.675,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 399.175,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1157.8600000000001,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 4301.76,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 4224.145,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 961.9200000000001,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 523.605,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0010808726479061268,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.006672100774734119,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0010997049432854115,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0010930640345962971,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.001055313646273972,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 279.26698456160386,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.033660694281668,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 3.964764945814302,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 4.924370365806887,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 62.12784033527115,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 61.55551135627208,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1587.5971413164914,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 134524.4985,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 127779.799,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 128144.4795,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 135365.726,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 150215.9145,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 402481.93299999996,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.003035438479566079,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.0030708909365917796,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.004856769984145826,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.003045036454927914,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.004741300523063546,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.29377454383147805,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "27daf1d403c01b3f31f4b046720bfdd4359a8413",
          "message": "refactor(gradle): bind the KSP configuration sources as an ordered map",
          "timestamp": "2026-11-03T20:45:10+01:00",
          "tree_id": "442ca15a2fe227e96d8d9d6f8580d41850d93d5b",
          "url": "https://github.com/diareuse/spike/commit/27daf1d403c01b3f31f4b046720bfdd4359a8413"
        },
        "date": 1793742726656,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1754.055,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 3295.0299999999997,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 12287.245,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 6095.115,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2621.165,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 3003.535,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 556.1800000000001,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1907.925,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 6526.655,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 6734.905000000001,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1497.205,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 689.5699999999999,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 521.425,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1942.745,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 6320.5,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 6760.58,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1444.57,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 663.64,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.001425771636385275,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0029103161789706886,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0017728286453775684,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.001427452789454464,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.001430119156397899,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 380.88313572548066,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.1553446082611245,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 5.128515444723588,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 5.154477400783021,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 124.55355378415098,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 129.21725870510681,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1484.8849630371787,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 242894.647,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 247329.4095,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 249234.6955,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 253017.07549999998,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 267751.4315,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 664478.753,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.0034628723439272535,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.004066244542395694,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.006557454473331853,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.0038326943668185345,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.0061841466347434355,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.45580719375199924,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "ccfb4be54b5371d385a7cfef29a3d34d09c23abb",
          "message": "fix(compiler): close a replaced warm loader once its last known run is done\n\nKSP calls neither finish nor onError after a processor throws, so a crash left a reference that never recovered and the replaced loader was never closed. Runs are now tracked weakly in place of the count: a retired loader closes when its last known run releases, and a run that crashed no longer blocks that once it is collected. If a crashed run was the last, the loader is unreachable and left to the collector, which closes its jars. No thread is involved, so nothing can keep a per-run loader reachable from outside it.",
          "timestamp": "2026-11-04T16:25:00+01:00",
          "tree_id": "947b002f508bd3cb8b03090a2331d3f6e6ad2d9e",
          "url": "https://github.com/diareuse/spike/commit/ccfb4be54b5371d385a7cfef29a3d34d09c23abb"
        },
        "date": 1793812007738,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1052.16,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 1572.84,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 6747.08,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 3398.7749999999996,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 1535.585,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 1605.135,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 339.605,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 872.595,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 3540.59,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 3680.58,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 832.255,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 412.025,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 373.63,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 865.665,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 3670.12,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 4031.6400000000003,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 915.12,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 422.69000000000005,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0006421787098867163,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0006388189701220561,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0006936719301080954,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0006377072799214208,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0006428627646279581,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 222.51898424375736,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 2.8460325222092377,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 2.280666702966685,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 2.9276638276928963,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 81.21816244173205,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 81.57077829282372,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 641.1784866879797,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 125530.626,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 120999.4565,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 120368.247,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 131874.3875,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 140466.733,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 350429.32550000004,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.001616304207778463,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.00199426956781097,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.0029117627089888867,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.002049692913735718,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.003473191645463873,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.24378940461599988,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "bdcdd4687094c3fc3ef9382db6d5db6e37f078da",
          "message": "chore(deps): bump agp from 9.2.1 to 9.5.0\n\nBumps `agp` from 9.2.1 to 9.5.0.\n\nUpdates `com.android.kotlin.multiplatform.library:com.android.kotlin.multiplatform.library.gradle.plugin` from 9.2.1 to 9.5.0\n\nUpdates `com.android.tools.build:gradle-api` from 9.2.1 to 9.5.0\n\nUpdates `com.android.library` from 9.2.1 to 9.5.0\n\n---\nupdated-dependencies:\n- dependency-name: com.android.kotlin.multiplatform.library:com.android.kotlin.multiplatform.library.gradle.plugin\n  dependency-version: 9.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: com.android.tools.build:gradle-api\n  dependency-version: 9.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: com.android.library\n  dependency-version: 9.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-04T22:00:12+01:00",
          "tree_id": "aba0f437696dfaa38d74f38180e13fab1a3f0e3c",
          "url": "https://github.com/diareuse/spike/commit/bdcdd4687094c3fc3ef9382db6d5db6e37f078da"
        },
        "date": 1793828748688,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1074.24,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 1779.74,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 8949.130000000001,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 4292.775,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 1708.33,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 1903.78,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 404.125,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 955.75,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 4965.79,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 4492.475,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1093.62,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 520.23,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 419.33500000000004,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1004.58,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 4931.005,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 4583.285,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1092.525,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 539.7349999999999,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.001771524770638929,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0017567127714172219,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0020043398092374617,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0017645986733763794,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0018175629863649068,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 327.9798283353199,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.756784847436908,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 4.946548944798689,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 5.837881695075881,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 64.44132499539595,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 64.3786237145635,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1578.4641553627762,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 142591.02850000001,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 140107.153,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 146266.0125,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 155280.82,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 171074.39500000002,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 444270.64300000004,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.004879774356498201,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.0049462986767238966,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.007439527264389623,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.005076928899291082,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.005845525575498379,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.32000808090901384,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "b89eb6c36ec7c85fffb9f25ca0896d7cd85f3e62",
          "message": "chore(deps): bump kotlin from 2.4.20 to 2.4.21\n\nBumps `kotlin` from 2.4.20 to 2.4.21.\n\nUpdates `org.jetbrains.kotlin:kotlin-compiler-embeddable` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.multiplatform` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.jvm` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\nUpdates `org.jetbrains.kotlin.android` from 2.4.20 to 2.4.21\n- [Release notes](https://github.com/JetBrains/kotlin/releases)\n- [Changelog](https://github.com/JetBrains/kotlin/blob/master/ChangeLog.md)\n- [Commits](https://github.com/JetBrains/kotlin/compare/v2.4.20...v2.4.21)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.kotlin.android\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.jvm\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.multiplatform\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.multiplatform:org.jetbrains.kotlin.multiplatform.gradle.plugin\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin.plugin.compose:org.jetbrains.kotlin.plugin.compose.gradle.plugin\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: org.jetbrains.kotlin:kotlin-compiler-embeddable\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-09T20:39:06+01:00",
          "tree_id": "eb3c8b02018134e8c76968cdd8e68748b34b17cc",
          "url": "https://github.com/diareuse/spike/commit/b89eb6c36ec7c85fffb9f25ca0896d7cd85f3e62"
        },
        "date": 1794255950018,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1288.565,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 2036.895,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 9239.225,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 4624.285,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2036.48,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 2160.165,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 440.04499999999996,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1021.2950000000001,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 4846.095,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 4966.65,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1014.9200000000001,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 534.3399999999999,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 422.45,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1119.6399999999999,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 4809.139999999999,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 5019.12,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1101.9,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 541.825,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0011300033668439138,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.001132332462492801,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0014061971972009085,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0011305970842785838,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0011324504882359318,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 283.73151418283055,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 3.259551881798589,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 2.6255463377465427,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 3.2432061289779828,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 88.27004976803109,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 89.61006565122864,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1068.611276811594,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 164976.87699999998,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 168135.521,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 168453.423,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 179679.973,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 176450.80200000003,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 490009.33999999997,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.0030437391677791566,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.0031153733016375936,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.005351892989295047,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.0030608953661821945,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.005647407390684622,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.34874501804020575,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "e47fc9c8085f1a47d0ce8f78559d73a9a5886361",
          "message": "chore(deps): bump dev.zacsweers.metro:runtime from 1.5.1 to 1.5.2\n\nBumps [dev.zacsweers.metro:runtime](https://github.com/ZacSweers/metro) from 1.5.1 to 1.5.2.\n- [Release notes](https://github.com/ZacSweers/metro/releases)\n- [Changelog](https://github.com/ZacSweers/metro/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ZacSweers/metro/compare/1.5.1...1.5.2)\n\n---\nupdated-dependencies:\n- dependency-name: dev.zacsweers.metro:runtime\n  dependency-version: 1.5.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-09T20:39:12+01:00",
          "tree_id": "8dce5fc0d2eda88fb11cd3627d07d8cf41e76507",
          "url": "https://github.com/diareuse/spike/commit/e47fc9c8085f1a47d0ce8f78559d73a9a5886361"
        },
        "date": 1794259309746,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1728.1950000000002,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 2812.3599999999997,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 12225.725,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 6108.495,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2617.415,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 3019.19,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 511.17,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1301.1399999999999,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 6242.415,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 6961.639999999999,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1433.075,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 670.285,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 555.435,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1324.6149999999998,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 6363.235000000001,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 6746.29,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1483.98,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 723.1600000000001,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0014353188315817363,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0014381448748567718,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0017748759381934407,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0014353923807663036,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.001431231022038713,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 393.0925693516699,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.160846550298406,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 5.135975169970223,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 5.162216275087772,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 123.53531577247387,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 126.84643705612866,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1513.4621818356375,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 240496.526,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 248922.56949999998,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 252730.19300000003,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 254558.803,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 260596.04700000002,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 672825.772,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.0035342797754968364,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.0037793033388195695,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.0066289098557321124,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.0039041670491065084,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.006205252189934588,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.45271006972373073,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "7d3caf39db60304a978aa4923178bdf6930ce710",
          "message": "chore: remove detekt",
          "timestamp": "2026-11-13T20:43:22+01:00",
          "tree_id": "2e1b3f8a5ba25b617f06e5a568e13eb436519d76",
          "url": "https://github.com/diareuse/spike/commit/7d3caf39db60304a978aa4923178bdf6930ce710"
        },
        "date": 1794603195323,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1702.85,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 2685.63,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 12246.185,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 6219.16,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2582.495,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 2975.885,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 551.0699999999999,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1309.1599999999999,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 6471.725,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 6699.15,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1507.685,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 661.51,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 535.255,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1361.475,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 6266.38,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 6891.555,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1468.54,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 663.655,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0014312492794821617,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0014375169419700673,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0017710188965230406,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.001427959585289362,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0014325986517365764,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 386.7657587971836,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.1706594240080905,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 5.130606761728759,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 5.166869279629321,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 124.22684600545858,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 129.47914521491344,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1486.4284708304417,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 241650.47149999999,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 235260.788,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 245703.051,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 247582.58000000002,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 250356.2335,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 650719.755,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.00345951587459602,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.003763061144451154,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.006608618209991842,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.003882443410300057,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.006475112826978221,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.4446246692047794,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "df98b686231bd788a722551102a2f30f58b83a3a",
          "message": "chore(deps): bump io.github.diareuse:spike-compiler\n\nBumps [io.github.diareuse:spike-compiler](https://github.com/diareuse/spike) from 1.0.0-alpha07 to 1.0.0-beta01.\n- [Release notes](https://github.com/diareuse/spike/releases)\n- [Changelog](https://github.com/diareuse/spike/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/diareuse/spike/compare/1.0.0-alpha07...1.0.0-beta01)\n\n---\nupdated-dependencies:\n- dependency-name: io.github.diareuse:spike-compiler\n  dependency-version: 1.0.0-beta01\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-13T20:58:46+01:00",
          "tree_id": "ca0812cf94887eb216cc82dd4d1126447927e886",
          "url": "https://github.com/diareuse/spike/commit/df98b686231bd788a722551102a2f30f58b83a3a"
        },
        "date": 1794606654795,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1791.68,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 2899.92,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 12688.165,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 6399.465,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2674.17,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 3209.785,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 550.085,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1455.935,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 6416.65,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 6909.865,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1572.5349999999999,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 671.315,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 565.8,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1564.98,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 6589.995,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 6924.88,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1471.04,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 687.255,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0014291019568879464,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0014307689949263013,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.001789005577564218,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0014349227734638747,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0014306805437076266,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 407.50143156059266,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.169761822721355,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 5.138296085537313,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 5.164162790949087,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 125.20162470450919,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 131.45583531021487,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1758.450840616506,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 250781.967,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 254728.724,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 252888.908,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 249474.995,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 280662.75800000003,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 687286.5095,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.003491977929103216,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.0037632940385679556,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.006617048591244932,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.003867756167146276,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.006209827370658613,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.4543207501020384,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "cea51280e4eb418a5c010b85d1ea3db0a6239bc2",
          "message": "chore(deps): bump dev.zacsweers.metro:runtime from 1.5.2 to 1.6.0\n\nBumps [dev.zacsweers.metro:runtime](https://github.com/ZacSweers/metro) from 1.5.2 to 1.6.0.\n- [Release notes](https://github.com/ZacSweers/metro/releases)\n- [Changelog](https://github.com/ZacSweers/metro/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ZacSweers/metro/compare/1.5.2...1.6.0)\n\n---\nupdated-dependencies:\n- dependency-name: dev.zacsweers.metro:runtime\n  dependency-version: 1.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-20T07:44:56+01:00",
          "tree_id": "b3413385f142b8477065327800c3322dbf4ee633",
          "url": "https://github.com/diareuse/spike/commit/cea51280e4eb418a5c010b85d1ea3db0a6239bc2"
        },
        "date": 1795160174676,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1333.605,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 2270.865,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 10827.8,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 5077.8,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2215.54,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 2385.75,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 487.29,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1177.22,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 5811.055,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 5401.48,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1206.025,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 680.895,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 516.435,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1181.85,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 5759.35,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 5416.445,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1264.65,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 664.64,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.002259762801256835,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0022567891787167163,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.002480325609330941,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.002265551186538973,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0022667035150218786,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 374.7923180709441,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 6.9060488198089915,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 6.216524163572905,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 6.909236092578546,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 75.93789946206131,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 75.79267884296738,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1772.7611390729307,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 173698.979,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 170887.28100000002,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 176364.04950000002,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 184414.05200000003,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 204532.05349999998,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 527443.603,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.005971172467333316,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.005855298373854496,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.00939568484350535,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.00595280722459872,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.007202347043965416,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.3868579654888109,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "b56d36a3c0930b68d713d13e677b62e15d387e5b",
          "message": "chore(deps): bump agp from 9.5.2 to 9.5.3\n\nBumps `agp` from 9.5.2 to 9.5.3.\n\nUpdates `com.android.kotlin.multiplatform.library:com.android.kotlin.multiplatform.library.gradle.plugin` from 9.5.2 to 9.5.3\n\nUpdates `com.android.tools.build:gradle-api` from 9.5.2 to 9.5.3\n\nUpdates `com.android.library` from 9.5.2 to 9.5.3\n\n---\nupdated-dependencies:\n- dependency-name: com.android.kotlin.multiplatform.library:com.android.kotlin.multiplatform.library.gradle.plugin\n  dependency-version: 9.5.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: com.android.tools.build:gradle-api\n  dependency-version: 9.5.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: com.android.library\n  dependency-version: 9.5.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-11-25T20:47:38+01:00",
          "tree_id": "ef45e1a86b25c4a310a862f700181266b1be6676",
          "url": "https://github.com/diareuse/spike/commit/b56d36a3c0930b68d713d13e677b62e15d387e5b"
        },
        "date": 1795639274622,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1501.85,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 2354.535,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 11382.19,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 5747.94,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2424.915,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 2651.33,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 496.19,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1283.385,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 6031.84,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 6099.445,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1305.685,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 698.025,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 524.09,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1301.185,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 5897.18,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 6146.84,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1418.26,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 658.2750000000001,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0014554905665779396,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0014561654140478298,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0018065947366065346,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0014533543399925981,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0014561226823499559,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 445.3649713854037,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 4.016761807311292,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 3.3182732759406766,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 3.9752720859322253,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 118.96977570331062,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 119.57292346032824,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1926.7990585912894,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 213591.2905,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 221000.8095,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 216714.3565,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 223340.515,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 243826.66999999998,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 642448.298,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.003783703196847405,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.0040134138560982005,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.006871923146112804,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.003944796552722564,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.0059586592587796035,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.4656930364004723,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "e20f46bda9f3bda15f01deaef428198347575689",
          "message": "chore(deps): bump compose from 1.12.2 to 1.13.0\n\nBumps `compose` from 1.12.2 to 1.13.0.\n\nUpdates `org.jetbrains.compose:org.jetbrains.compose.gradle.plugin` from 1.12.2 to 1.13.0\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/compare/v1.12.2...v1.13.0)\n\nUpdates `org.jetbrains.compose.runtime:runtime` from 1.12.2 to 1.13.0\n- [Release notes](https://github.com/JetBrains/compose-multiplatform/releases)\n- [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/JetBrains/compose-multiplatform/compare/v1.12.2...v1.13.0)\n\n---\nupdated-dependencies:\n- dependency-name: org.jetbrains.compose:org.jetbrains.compose.gradle.plugin\n  dependency-version: 1.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: org.jetbrains.compose.runtime:runtime\n  dependency-version: 1.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-04T22:03:29+01:00",
          "tree_id": "e7945e667dc694f259c8da8a97ac370c45c173e3",
          "url": "https://github.com/diareuse/spike/commit/e20f46bda9f3bda15f01deaef428198347575689"
        },
        "date": 1796421594461,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1727.5349999999999,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 2823.64,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 12348.69,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 6360.4349999999995,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2669.715,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 3110.0150000000003,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 524.72,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1403.68,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 6485.835,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 6614.325000000001,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1492.4,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 719.675,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 567.8299999999999,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1346.835,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 6412.63,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 6813.41,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1440.69,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 751.595,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.001443527812873646,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0014309629091334437,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0017782571626881022,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.001446252115984405,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0014331426912312455,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 416.5451598667777,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 5.166702798559909,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 5.137054611876994,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 5.160724458286586,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 126.53024297945012,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 127.35310247746796,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 3111.754249963824,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 243961.106,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 244741.8755,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 254533.6385,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 243606.675,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 277324.338,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 661823.796,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.0035154040739621287,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.00377159120469317,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.00658902726939895,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.003871891740533994,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.0062111592515753725,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.46629324011560735,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "76c73eb6c2507be09bc520a432dced0a4453ec21",
          "message": "chore(deps): bump ktor from 3.6.1 to 3.6.2\n\nBumps `ktor` from 3.6.1 to 3.6.2.\n\nUpdates `io.ktor:ktor-server-core` from 3.6.1 to 3.6.2\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.1...3.6.2)\n\nUpdates `io.ktor:ktor-client-java` from 3.6.1 to 3.6.2\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.1...3.6.2)\n\nUpdates `io.ktor:ktor-server-test-host` from 3.6.1 to 3.6.2\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.1...3.6.2)\n\n---\nupdated-dependencies:\n- dependency-name: io.ktor:ktor-client-java\n  dependency-version: 3.6.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-server-core\n  dependency-version: 3.6.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-server-test-host\n  dependency-version: 3.6.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-04T22:21:33+01:00",
          "tree_id": "696e1f67d25e184c7f81030d70ff1b85a718ea37",
          "url": "https://github.com/diareuse/spike/commit/76c73eb6c2507be09bc520a432dced0a4453ec21"
        },
        "date": 1796424423543,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1292.99,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 2144.94,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 9456.43,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 4713.530000000001,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 2063.0299999999997,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 2211.55,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 459.145,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 1118.745,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 4866.29,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 5204.45,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 1125.475,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 548.6949999999999,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 454.135,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 1032.77,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 4929.925,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 5180.6900000000005,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 1119.7199999999998,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 581.7049999999999,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0011303189236536266,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0011319514179211933,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0014042401455307317,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.001130610553291437,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0011310779084843206,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 300.51346605587264,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 3.240865272211652,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 2.615908897065782,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 3.1920965884255184,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 87.37842574435327,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 89.03269622503146,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 1120.9527045968794,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 170580.767,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 173691.55550000002,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 175827.098,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 182631.2555,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 193766.713,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 511745.25249999994,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.0030751033881341143,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.0031263678399079823,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.005342036804204808,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.0030691720100892526,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.005759487312531503,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.3484442130569175,
            "unit": "us",
            "extra": "koin"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "hello@depasquale.wiki",
            "name": "Viktor De Pasquale",
            "username": "diareuse"
          },
          "distinct": true,
          "id": "38465ec5c2fb7b93c714b440c821559ea36862a0",
          "message": "chore(deps): bump ktor from 3.6.2 to 3.6.3\n\nBumps `ktor` from 3.6.2 to 3.6.3.\n\nUpdates `io.ktor:ktor-server-core` from 3.6.2 to 3.6.3\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.2...3.6.3)\n\nUpdates `io.ktor:ktor-client-java` from 3.6.2 to 3.6.3\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.2...3.6.3)\n\nUpdates `io.ktor:ktor-server-test-host` from 3.6.2 to 3.6.3\n- [Release notes](https://github.com/ktorio/ktor/releases)\n- [Changelog](https://github.com/ktorio/ktor/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/ktorio/ktor/compare/3.6.2...3.6.3)\n\n---\nupdated-dependencies:\n- dependency-name: io.ktor:ktor-server-core\n  dependency-version: 3.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-client-java\n  dependency-version: 3.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n- dependency-name: io.ktor:ktor-server-test-host\n  dependency-version: 3.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-28T18:29:24+01:00",
          "tree_id": "9d48549963697f6af5cdccdff6867ae331a3543f",
          "url": "https://github.com/diareuse/spike/commit/38465ec5c2fb7b93c714b440c821559ea36862a0"
        },
        "date": 1798481437100,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "clean build",
            "value": 1161.1399999999999,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "clean build",
            "value": 1849.52,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "clean build",
            "value": 7463.6849999999995,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "clean build",
            "value": 3752.785,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "clean build",
            "value": 1701.65,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "clean build",
            "value": 1786.63,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "ABI change",
            "value": 394.81,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "ABI change",
            "value": 915.7950000000001,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "ABI change",
            "value": 3916.315,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "ABI change",
            "value": 4138.200000000001,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "ABI change",
            "value": 931.855,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "ABI change",
            "value": 477.36,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "non-ABI change",
            "value": 385.32,
            "unit": "ms",
            "extra": "manual"
          },
          {
            "name": "non-ABI change",
            "value": 820.125,
            "unit": "ms",
            "extra": "spike"
          },
          {
            "name": "non-ABI change",
            "value": 3773.56,
            "unit": "ms",
            "extra": "dagger"
          },
          {
            "name": "non-ABI change",
            "value": 4157.2,
            "unit": "ms",
            "extra": "metro"
          },
          {
            "name": "non-ABI change",
            "value": 877.3900000000001,
            "unit": "ms",
            "extra": "kotlin-inject"
          },
          {
            "name": "non-ABI change",
            "value": 463.34,
            "unit": "ms",
            "extra": "koin"
          },
          {
            "name": "create graph",
            "value": 0.0006765952939892339,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "create graph",
            "value": 0.0006651877061756241,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "create graph",
            "value": 0.0007261724086055977,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "create graph",
            "value": 0.0006827422946131866,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "create graph",
            "value": 0.0006754273827634034,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "create graph",
            "value": 234.21611352765956,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "resolve from graph",
            "value": 3.0329255075689163,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "resolve from graph",
            "value": 2.47845522151329,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "resolve from graph",
            "value": 2.782235275235469,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "resolve from graph",
            "value": 82.22166965993821,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "resolve from graph",
            "value": 82.00561398249258,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "resolve from graph",
            "value": 610.0325318367161,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "cold start",
            "value": 116119.6455,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "cold start",
            "value": 112383.5225,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "cold start",
            "value": 114283.45999999999,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "cold start",
            "value": 120964.0165,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "cold start",
            "value": 134244.6865,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "cold start",
            "value": 341430.448,
            "unit": "us",
            "extra": "koin"
          },
          {
            "name": "open screen",
            "value": 0.0016885399189564784,
            "unit": "us",
            "extra": "manual"
          },
          {
            "name": "open screen",
            "value": 0.0019420042486500435,
            "unit": "us",
            "extra": "spike"
          },
          {
            "name": "open screen",
            "value": 0.0030510518355071257,
            "unit": "us",
            "extra": "dagger"
          },
          {
            "name": "open screen",
            "value": 0.00214238130815397,
            "unit": "us",
            "extra": "metro"
          },
          {
            "name": "open screen",
            "value": 0.003661779672384874,
            "unit": "us",
            "extra": "kotlin-inject"
          },
          {
            "name": "open screen",
            "value": 0.25506670243136514,
            "unit": "us",
            "extra": "koin"
          }
        ]
      }
    ]
  }
}