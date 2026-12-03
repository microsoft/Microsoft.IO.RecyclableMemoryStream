window.BENCHMARK_DATA = {
  "lastUpdate": 1796317039310,
  "repoUrl": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream",
  "entries": {
    "Benchmark.Net Benchmark": [
      {
        "commit": {
          "author": {
            "email": "lechu445@users.noreply.github.com",
            "name": "Leszek B",
            "username": "lechu445"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8650db096e1b22ae63d5071298bba5c88b29b11f",
          "message": "Add continuous benchmarking (#286)\n\n* Add continuous benchmarking\r\n\r\n* add info to readme\r\n\r\n---------\r\n\r\nCo-authored-by: lechu445 <xxx@example.com>",
          "timestamp": "2023-03-23T10:42:02-07:00",
          "tree_id": "0cde90123ca2f13a98ea4b00ac118ca6e56d97e6",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/8650db096e1b22ae63d5071298bba5c88b29b11f"
        },
        "date": 1679593395914,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 71862511.66666667,
            "unit": "ns",
            "range": "± 304733.98232080264"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 204736578.13636363,
            "unit": "ns",
            "range": "± 9648306.495287245"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lechu445@users.noreply.github.com",
            "name": "Leszek B",
            "username": "lechu445"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36012b2c188139716c746099163a471b4c63a318",
          "message": "Remove redundant int overloads (#280)\n\nContributes #256\r\n\r\nCo-authored-by: lechu445 <xxx@example.com>",
          "timestamp": "2023-03-23T10:42:31-07:00",
          "tree_id": "6b56c6a1632e26bedf4fd45dc56608d61e6a2745",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/36012b2c188139716c746099163a471b4c63a318"
        },
        "date": 1679593414152,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 135508034.6,
            "unit": "ns",
            "range": "± 82347.9424470165"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 383381971.3,
            "unit": "ns",
            "range": "± 8580804.680891052"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lechu445@users.noreply.github.com",
            "name": "Leszek B",
            "username": "lechu445"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "897a510c3d5d6811bd8bd7b5393bea5104c669c5",
          "message": "Remove obsolete overloads (#279)\n\nContributes to #256\r\n\r\nCo-authored-by: lechu445 <xxx@example.com>",
          "timestamp": "2023-03-23T10:43:44-07:00",
          "tree_id": "6a74b6ab3f490043f980cb97965f21cbd986334a",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/897a510c3d5d6811bd8bd7b5393bea5104c669c5"
        },
        "date": 1679593482951,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 73230355.64285715,
            "unit": "ns",
            "range": "± 318733.9086384434"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 194573799.08333334,
            "unit": "ns",
            "range": "± 6443395.211303274"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "622a422a296157ea2fbbe89ca34dad1435095d6e",
          "message": "Bump actions/setup-dotnet from 1 to 3 (#288)\n\nBumps [actions/setup-dotnet](https://github.com/actions/setup-dotnet) from 1 to 3.\r\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\r\n- [Commits](https://github.com/actions/setup-dotnet/compare/v1...v3)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: actions/setup-dotnet\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-major\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-28T09:13:00-07:00",
          "tree_id": "2dfbe66d92d961d6bd689ca4236148d514fa8585",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/622a422a296157ea2fbbe89ca34dad1435095d6e"
        },
        "date": 1680020223835,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 70869832.28571428,
            "unit": "ns",
            "range": "± 291597.5305866286"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 195317095.42857143,
            "unit": "ns",
            "range": "± 6337312.486415837"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58041f200ce16b3f768f12e688189bbdd1c4d916",
          "message": "Bump actions/checkout from 2 to 3 (#289)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 2 to 3.\r\n- [Release notes](https://github.com/actions/checkout/releases)\r\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\r\n- [Commits](https://github.com/actions/checkout/compare/v2...v3)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: actions/checkout\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-major\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-28T10:16:43-07:00",
          "tree_id": "e8b88eea82d9ab3de38611b9c3fbd2310f740530",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/58041f200ce16b3f768f12e688189bbdd1c4d916"
        },
        "date": 1680023885416,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 133345958.26666667,
            "unit": "ns",
            "range": "± 200362.54784495983"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 379102217.90909094,
            "unit": "ns",
            "range": "± 9107940.451201143"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lechu445@users.noreply.github.com",
            "name": "Leszek B",
            "username": "lechu445"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f1d8590b987a69101e5c74785b5c62f1eb81f4a",
          "message": "Enable nullable annotations and warnings (#274)\n\n* Enable nullable annotations and warnings\r\n\r\nResolves #254\r\n\r\n* Annotate remaining tag parameters\r\n\r\n---------\r\n\r\nCo-authored-by: lechu445 <xxx@example.com>",
          "timestamp": "2023-03-30T09:29:48-07:00",
          "tree_id": "aa670708f31c78ad8a6581b774e8eaeaccb7c685",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/0f1d8590b987a69101e5c74785b5c62f1eb81f4a"
        },
        "date": 1680193869828,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 156811725.1860465,
            "unit": "ns",
            "range": "± 5788981.723887204"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 428776469.05128205,
            "unit": "ns",
            "range": "± 15008337.188845173"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "470455+paulomorgado@users.noreply.github.com",
            "name": "Paulo Morgado",
            "username": "paulomorgado"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "482acea112007d6d6bf3a96a3e693c64bb4541bd",
          "message": "Add suport policy (#291)",
          "timestamp": "2023-04-06T09:57:00-07:00",
          "tree_id": "34f765025ddc80742ec9626afd738f87f233f21f",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/482acea112007d6d6bf3a96a3e693c64bb4541bd"
        },
        "date": 1680800281904,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 73451506.28571428,
            "unit": "ns",
            "range": "± 396571.54321963695"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 198001904.7647059,
            "unit": "ns",
            "range": "± 5840282.047850196"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lechu445@users.noreply.github.com",
            "name": "Leszek B",
            "username": "lechu445"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df68bd349c97bb7bc20c02d99b2139aa09b04687",
          "message": "Change RecylableMemoryStreamManager.GetStream to return RecylableMemoryStream (#281)\n\nresolves #165\r\n\r\nCo-authored-by: lechu445 <xxx@example.com>",
          "timestamp": "2023-04-06T13:00:15-07:00",
          "tree_id": "0202b1954da4fce1f99ed1cc6927db328b01cdf9",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/df68bd349c97bb7bc20c02d99b2139aa09b04687"
        },
        "date": 1680811276188,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 74103445.8,
            "unit": "ns",
            "range": "± 593373.7072652805"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 202109189.83333334,
            "unit": "ns",
            "range": "± 5151257.251376706"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "685333cddbbe033a55a79c45765fb739ebaf6de6",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.5.0 to 17.6.0 in /UnitTests (#296)\n\nBumps [Microsoft.NET.Test.Sdk](https://github.com/microsoft/vstest) from 17.5.0 to 17.6.0.\r\n- [Release notes](https://github.com/microsoft/vstest/releases)\r\n- [Changelog](https://github.com/microsoft/vstest/blob/main/docs/releases.md)\r\n- [Commits](https://github.com/microsoft/vstest/compare/v17.5.0...v17.6.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.NET.Test.Sdk\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-05-18T14:25:28-07:00",
          "tree_id": "876971b6b6e3b912c597d4eb53750f9147ac022a",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/685333cddbbe033a55a79c45765fb739ebaf6de6"
        },
        "date": 1684445205837,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 189408100.92307693,
            "unit": "ns",
            "range": "± 3101316.797146078"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 468530251.4583333,
            "unit": "ns",
            "range": "± 11581530.366066061"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "48418168+lklein53@users.noreply.github.com",
            "name": "lklein53",
            "username": "lklein53"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "841e73dbc34d3e0bd6beea15393275e06cb88a74",
          "message": "Add possibility to zero out memory before returning it to the pool (#270)\n\n* Add possibility to zero out memory before returning it to the pool\r\n\r\n* Zero initialize buffers if ZeroOutBuffer is set\r\n\r\n* Update README\r\n\r\n* Add test cases for ZeroOutBuffer functionality\r\n\r\n* fixup! Add possibility to zero out memory before returning it to the pool\r\n\r\n* Skip VeryLarge stream tests if ZeroOutBuffer is on\r\n\r\nIncreased memory requirement made the tests fail on the current Gitlab\r\nrunner hardware.",
          "timestamp": "2023-06-08T10:10:54-07:00",
          "tree_id": "034c07fe66ce41e175141f86045443f884643a9e",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/841e73dbc34d3e0bd6beea15393275e06cb88a74"
        },
        "date": 1686244323717,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 199847711.52941176,
            "unit": "ns",
            "range": "± 3913156.1159513257"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 511024145.75,
            "unit": "ns",
            "range": "± 9311723.011227258"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9082bec9a29f122af17ebef674b553b46b9f2598",
          "message": "Bump NUnit3TestAdapter from 4.4.2 to 4.5.0 in /UnitTests (#298)\n\nBumps [NUnit3TestAdapter](https://github.com/nunit/nunit3-vs-adapter) from 4.4.2 to 4.5.0.\r\n- [Release notes](https://github.com/nunit/nunit3-vs-adapter/releases)\r\n- [Commits](https://github.com/nunit/nunit3-vs-adapter/compare/V4.4.2...V4.5.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: NUnit3TestAdapter\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-06-08T10:11:43-07:00",
          "tree_id": "fbc298e8e01999dab07e085b7c4446a5052d4ce5",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/9082bec9a29f122af17ebef674b553b46b9f2598"
        },
        "date": 1686244395591,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 171700072.41666666,
            "unit": "ns",
            "range": "± 4365338.9090462215"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 427466111.37333333,
            "unit": "ns",
            "range": "± 21423211.948783793"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aa237cd19a6cb398117b27ba4a7b9e2b421cae88",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.6.0 to 17.6.2 in /UnitTests (#300)\n\nBumps [Microsoft.NET.Test.Sdk](https://github.com/microsoft/vstest) from 17.6.0 to 17.6.2.\r\n- [Release notes](https://github.com/microsoft/vstest/releases)\r\n- [Changelog](https://github.com/microsoft/vstest/blob/main/docs/releases.md)\r\n- [Commits](https://github.com/microsoft/vstest/compare/v17.6.0...v17.6.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.NET.Test.Sdk\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-06-08T10:19:33-07:00",
          "tree_id": "00a930f986afb8d312128652dcebfb4f746c9ea2",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/aa237cd19a6cb398117b27ba4a7b9e2b421cae88"
        },
        "date": 1686244838963,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 135788685.07142857,
            "unit": "ns",
            "range": "± 100071.33412295626"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 387743114.6363636,
            "unit": "ns",
            "range": "± 9490246.521077584"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba4ace7df774bf677e174c9fae57a99e1c6c2a4d",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.6.3 to 17.7.1 in /UnitTests (#303)\n\nBumps [Microsoft.NET.Test.Sdk](https://github.com/microsoft/vstest) from 17.6.3 to 17.7.1.\r\n- [Release notes](https://github.com/microsoft/vstest/releases)\r\n- [Changelog](https://github.com/microsoft/vstest/blob/main/docs/releases.md)\r\n- [Commits](https://github.com/microsoft/vstest/compare/v17.6.3...v17.7.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.NET.Test.Sdk\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-08-17T10:16:24-07:00",
          "tree_id": "5e333479a36f59809f9490f98ae1ee0f82ec1fdf",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/ba4ace7df774bf677e174c9fae57a99e1c6c2a4d"
        },
        "date": 1692292648227,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 135896855.7142857,
            "unit": "ns",
            "range": "± 350072.6514351488"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 385223786.6666667,
            "unit": "ns",
            "range": "± 9876098.592965437"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3b3562171c13679fad5c64c74eccd3be89f34ef6",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.7.1 to 17.7.2 in /UnitTests (#304)\n\nBumps [Microsoft.NET.Test.Sdk](https://github.com/microsoft/vstest) from 17.7.1 to 17.7.2.\r\n- [Release notes](https://github.com/microsoft/vstest/releases)\r\n- [Changelog](https://github.com/microsoft/vstest/blob/main/docs/releases.md)\r\n- [Commits](https://github.com/microsoft/vstest/compare/v17.7.1...v17.7.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.NET.Test.Sdk\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-08-31T09:29:53-07:00",
          "tree_id": "ae76ae9e2e0ef5297fc7558553744b580253c826",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/3b3562171c13679fad5c64c74eccd3be89f34ef6"
        },
        "date": 1693499453265,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 72537906.8,
            "unit": "ns",
            "range": "± 300622.45720343076"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 204489533.12121212,
            "unit": "ns",
            "range": "± 9617752.32509825"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "298da03c1fbaaee1948565b8aa060b59ce488515",
          "message": "Bump actions/checkout from 3 to 4 (#305)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 3 to 4.\r\n- [Release notes](https://github.com/actions/checkout/releases)\r\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\r\n- [Commits](https://github.com/actions/checkout/compare/v3...v4)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: actions/checkout\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-major\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-09-21T09:54:24-07:00",
          "tree_id": "14db6922ad3cb549d800fff85fc88b4f9298919a",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/298da03c1fbaaee1948565b8aa060b59ce488515"
        },
        "date": 1695315331224,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 135352464,
            "unit": "ns",
            "range": "± 146475.22270482668"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 388904478.88,
            "unit": "ns",
            "range": "± 10249763.52730999"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kerams@users.noreply.github.com",
            "name": "kerams",
            "username": "kerams"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8356bf5bfb79c91a4ddd3c3f3afc51b952e5fff2",
          "message": "Remove empty array instance (#306)",
          "timestamp": "2023-09-21T10:03:38-07:00",
          "tree_id": "953067bce216ef4ed808aeac0675b97b8d362747",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/8356bf5bfb79c91a4ddd3c3f3afc51b952e5fff2"
        },
        "date": 1695315883142,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 71114464,
            "unit": "ns",
            "range": "± 437420.23376741825"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 196296434.1395349,
            "unit": "ns",
            "range": "± 7217182.69733879"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54f23c1b19cdacf52cf1f366f77a2919ae56a759",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.7.2 to 17.8.0 in /UnitTests (#309)\n\nBumps [Microsoft.NET.Test.Sdk](https://github.com/microsoft/vstest) from 17.7.2 to 17.8.0.\r\n- [Release notes](https://github.com/microsoft/vstest/releases)\r\n- [Changelog](https://github.com/microsoft/vstest/blob/main/docs/releases.md)\r\n- [Commits](https://github.com/microsoft/vstest/compare/v17.7.2...v17.8.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.NET.Test.Sdk\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-11-14T13:13:26-08:00",
          "tree_id": "1abca28edb25fb0f67e80d19b3aaf1eaf13720c2",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/54f23c1b19cdacf52cf1f366f77a2919ae56a759"
        },
        "date": 1699996461755,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 71701274.75,
            "unit": "ns",
            "range": "± 285750.2831062385"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 145859077.35714287,
            "unit": "ns",
            "range": "± 7087101.459732405"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9675dc4ec362abc4ebc8f95f8dc5eb2ccb7219ef",
          "message": "Bump nunit from 3.13.3 to 3.14.0 in /UnitTests (#308)\n\nBumps [nunit](https://github.com/nunit/nunit) from 3.13.3 to 3.14.0.\r\n- [Release notes](https://github.com/nunit/nunit/releases)\r\n- [Changelog](https://github.com/nunit/nunit/blob/master/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit/compare/v3.13.3...v3.14.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: nunit\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-11-14T13:13:49-08:00",
          "tree_id": "c63d90a4874f0322272b1de3c92c17f8b6f5fd0c",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/9675dc4ec362abc4ebc8f95f8dc5eb2ccb7219ef"
        },
        "date": 1699996485561,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 71924215.91666667,
            "unit": "ns",
            "range": "± 552682.7315254629"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 146509206.74626866,
            "unit": "ns",
            "range": "± 6930144.992772065"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ebc9cdac3bf22fa63895e9349c06656082ba5850",
          "message": "Update RMS to version 3.0.0, remove obsolete .NET targets, update package dependency versions (#310)\n\n* Update RMS to version 3.0.0, remove obsolete .NET versions, update package dependencies\r\n\r\n* Update assembly version info to 3.0.0.0\r\n\r\n---------\r\n\r\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2023-11-20T10:59:15-08:00",
          "tree_id": "0f1e3ee00a2a56ae5c6af6d5d689c0a45a7db97e",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/ebc9cdac3bf22fa63895e9349c06656082ba5850"
        },
        "date": 1700506822776,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 71706760.6923077,
            "unit": "ns",
            "range": "± 278143.9047116272"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 150578739.66393444,
            "unit": "ns",
            "range": "± 6783087.694592712"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fccb18cee90063dee5dff3bbf7e0640d75316952",
          "message": "Bump Microsoft.SourceLink.GitHub from 1.1.1 to 8.0.0 in /src (#311)\n\nBumps [Microsoft.SourceLink.GitHub](https://github.com/dotnet/sourcelink) from 1.1.1 to 8.0.0.\r\n- [Release notes](https://github.com/dotnet/sourcelink/releases)\r\n- [Commits](https://github.com/dotnet/sourcelink/commits)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.SourceLink.GitHub\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-major\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-11-20T11:44:37-08:00",
          "tree_id": "010d3dceb3a70cb0c83abc01849dfaf0ca161413",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/fccb18cee90063dee5dff3bbf7e0640d75316952"
        },
        "date": 1700509539750,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 69104180.42857143,
            "unit": "ns",
            "range": "± 126304.04951450978"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 151367958.37096775,
            "unit": "ns",
            "range": "± 6889781.088785005"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f78ff2c7ea9719d1569e274bb79834d7ac8bf4b0",
          "message": "Bump Microsoft.SourceLink.GitHub from 1.1.1 to 8.0.0 in /UnitTests (#312)\n\nBumps [Microsoft.SourceLink.GitHub](https://github.com/dotnet/sourcelink) from 1.1.1 to 8.0.0.\r\n- [Release notes](https://github.com/dotnet/sourcelink/releases)\r\n- [Commits](https://github.com/dotnet/sourcelink/commits)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.SourceLink.GitHub\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-major\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-11-20T11:45:02-08:00",
          "tree_id": "010d3dceb3a70cb0c83abc01849dfaf0ca161413",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/f78ff2c7ea9719d1569e274bb79834d7ac8bf4b0"
        },
        "date": 1700509561418,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 69407024.35714285,
            "unit": "ns",
            "range": "± 163450.15486726182"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 151259715.6451613,
            "unit": "ns",
            "range": "± 6817090.601026656"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9995e7d983ea55b2fd19f6ec19b4d97fb82001f5",
          "message": "Introduce an Options class for managing RMSManager settings (#315)\n\n* Introduce an Options struct for managing RMSManager settings. Mostly just refactoring existing code. Improve code coverage for some areas.\r\n\r\n* Make options readonly\r\n\r\n* Change Options to a class\r\n\r\n---------\r\n\r\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2023-11-29T08:58:27-08:00",
          "tree_id": "553fbb2ce8b176efab806b55cce02b9af64fbbff",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/9995e7d983ea55b2fd19f6ec19b4d97fb82001f5"
        },
        "date": 1701277174844,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 86450517.71428572,
            "unit": "ns",
            "range": "± 129898.08150722721"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 156615635.3559322,
            "unit": "ns",
            "range": "± 6924344.554362256"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e154ddedb4971ac718efff86caf934beab021d5",
          "message": "Code cleanup + NUnit4 (#317)\n\n* Fit & Finish. Use latest syntax, fix spelling, update to NUnit4 (with accompanying assert style changes)\r\n\r\n* Update documentation\r\n\r\n* Update SDK to v8.0.100\r\n\r\n* Update SDK in global.json\r\n\r\n* Remove unnecessary casts\r\n\r\n---------\r\n\r\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2023-12-06T09:49:29-08:00",
          "tree_id": "23223a132da5a1bf93c24fe04facbf04f2ef884e",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/6e154ddedb4971ac718efff86caf934beab021d5"
        },
        "date": 1701885036329,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 88800746.16666667,
            "unit": "ns",
            "range": "± 172159.3138207692"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 156248364.85,
            "unit": "ns",
            "range": "± 6965592.667966163"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de1bb71942a7de6a794a128cd957e6203d791ecb",
          "message": "Bump nunit from 3.14.0 to 4.0.1 in /UnitTests (#318)\n\nBumps [nunit](https://github.com/nunit/nunit) from 3.14.0 to 4.0.1.\r\n- [Release notes](https://github.com/nunit/nunit/releases)\r\n- [Changelog](https://github.com/nunit/nunit/blob/master/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit/compare/v3.14.0...v4.0.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: nunit\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-major\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-12-06T09:59:44-08:00",
          "tree_id": "babd90186f9fa0edfa33188f4e67fc9feeac49e8",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/de1bb71942a7de6a794a128cd957e6203d791ecb"
        },
        "date": 1701885642117,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 88769714.07142857,
            "unit": "ns",
            "range": "± 59298.89643118196"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 157143852.2761194,
            "unit": "ns",
            "range": "± 7438125.576942604"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2dbbc0713628c2a7963a04cb92b420024445e81c",
          "message": "Bump actions/setup-dotnet from 3 to 4 (#319)\n\nBumps [actions/setup-dotnet](https://github.com/actions/setup-dotnet) from 3 to 4.\r\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\r\n- [Commits](https://github.com/actions/setup-dotnet/compare/v3...v4)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: actions/setup-dotnet\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-major\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-12-11T13:02:16-08:00",
          "tree_id": "bc94a6d5213b4076ef2e45b6131252ed3f2c3ef4",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/2dbbc0713628c2a7963a04cb92b420024445e81c"
        },
        "date": 1702328590884,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 88978007.64285715,
            "unit": "ns",
            "range": "± 129009.0594091433"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 157237538.25,
            "unit": "ns",
            "range": "± 7259021.13706497"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ce325224eee6f727beab3c3f64b03102bdb63e2",
          "message": "Fix spurious path (#320)\n\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2023-12-11T15:49:09-08:00",
          "tree_id": "e71babb71e4df7072dbefcf6a0b3645679112812",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/3ce325224eee6f727beab3c3f64b03102bdb63e2"
        },
        "date": 1702338602804,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 89013346.42857143,
            "unit": "ns",
            "range": "± 105906.93530386027"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 158951091.6625,
            "unit": "ns",
            "range": "± 8272666.54748404"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e05fcc339943bfacbfccf0a4a15505284dc838e",
          "message": "Update readme, changes list, and add a project containing the readme examples for future updates. (#321)\n\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2023-12-12T13:34:10-08:00",
          "tree_id": "b4592acadc65d7b17cbbc1a9413685a747d9ae95",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/8e05fcc339943bfacbfccf0a4a15505284dc838e"
        },
        "date": 1702416910158,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 89509008.57142857,
            "unit": "ns",
            "range": "± 110516.65973784174"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 156388377.44262296,
            "unit": "ns",
            "range": "± 7014375.0024385555"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "018e5c620fe1397e95499b775b428c147053ee54",
          "message": "Bump github/codeql-action from 2 to 3 (#322)\n\nBumps [github/codeql-action](https://github.com/github/codeql-action) from 2 to 3.\r\n- [Release notes](https://github.com/github/codeql-action/releases)\r\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\r\n- [Commits](https://github.com/github/codeql-action/compare/v2...v3)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github/codeql-action\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-major\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-01-04T10:47:14-08:00",
          "tree_id": "c72ef9384d2f9c1c992b3528e33a87a7299be19f",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/018e5c620fe1397e95499b775b428c147053ee54"
        },
        "date": 1704394093353,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 89259690.53333333,
            "unit": "ns",
            "range": "± 321143.8086498381"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 160788535.58235294,
            "unit": "ns",
            "range": "± 8636400.646710357"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81c37b5a4b21084acd77fadcd2539dddcec04d55",
          "message": "Bump actions/upload-artifact from 3 to 4 (#323)\n\nBumps [actions/upload-artifact](https://github.com/actions/upload-artifact) from 3 to 4.\r\n- [Release notes](https://github.com/actions/upload-artifact/releases)\r\n- [Commits](https://github.com/actions/upload-artifact/compare/v3...v4)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: actions/upload-artifact\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-major\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-01-04T10:46:50-08:00",
          "tree_id": "41a0816c8791e3e8a2f21256bdb29e9a2ce6b32b",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/81c37b5a4b21084acd77fadcd2539dddcec04d55"
        },
        "date": 1704394163083,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 86350581.78571428,
            "unit": "ns",
            "range": "± 73984.44510782039"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 156345713.47457626,
            "unit": "ns",
            "range": "± 6868596.830335762"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d7acbe973b6c0d259654bc57318b00fc955bf8f7",
          "message": "Bump NUnit.Analyzers from 3.10.0 to 4.0.0 in /UnitTests (#327)\n\nBumps [NUnit.Analyzers](https://github.com/nunit/nunit.analyzers) from 3.10.0 to 4.0.0.\r\n- [Release notes](https://github.com/nunit/nunit.analyzers/releases)\r\n- [Changelog](https://github.com/nunit/nunit.analyzers/blob/master/CHANGES.txt)\r\n- [Commits](https://github.com/nunit/nunit.analyzers/compare/3.10.0...4.0.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: NUnit.Analyzers\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-major\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-01-30T10:03:46-08:00",
          "tree_id": "f83d9d892199c8cf3d222e5b8ed45cff249d0df8",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/d7acbe973b6c0d259654bc57318b00fc955bf8f7"
        },
        "date": 1706637887398,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 89429082.5,
            "unit": "ns",
            "range": "± 220161.3336704959"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 156759621.02307692,
            "unit": "ns",
            "range": "± 7315043.1912262365"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d61325ad4fae3cd8602b3669f6bf3209231b4819",
          "message": "Bump NUnit.Analyzers from 4.0.0 to 4.0.1 in /UnitTests (#329)\n\nBumps [NUnit.Analyzers](https://github.com/nunit/nunit.analyzers) from 4.0.0 to 4.0.1.\r\n- [Release notes](https://github.com/nunit/nunit.analyzers/releases)\r\n- [Changelog](https://github.com/nunit/nunit.analyzers/blob/master/CHANGES.txt)\r\n- [Commits](https://github.com/nunit/nunit.analyzers/compare/4.0.0...4.0.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: NUnit.Analyzers\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-02-08T09:55:37-08:00",
          "tree_id": "f6a8f4e874b51163761d4ade22b5efca86667bed",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/d61325ad4fae3cd8602b3669f6bf3209231b4819"
        },
        "date": 1707415001160,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 88772131.26666667,
            "unit": "ns",
            "range": "± 156453.69624701227"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 155499860.4,
            "unit": "ns",
            "range": "± 7213221.582222223"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a2bb1f1d0a807818e3c1e5f0a6039bbcc515e42",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.8.0 to 17.9.0 in /UnitTests (#331)\n\nBumps [Microsoft.NET.Test.Sdk](https://github.com/microsoft/vstest) from 17.8.0 to 17.9.0.\r\n- [Release notes](https://github.com/microsoft/vstest/releases)\r\n- [Changelog](https://github.com/microsoft/vstest/blob/main/docs/releases.md)\r\n- [Commits](https://github.com/microsoft/vstest/compare/v17.8.0...v17.9.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.NET.Test.Sdk\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-02-08T10:04:29-08:00",
          "tree_id": "b08766d4fabe3e4e56cacd06a8e2ee9d71915a92",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/6a2bb1f1d0a807818e3c1e5f0a6039bbcc515e42"
        },
        "date": 1707415530366,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 88820546.96666667,
            "unit": "ns",
            "range": "± 108162.79007117444"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 156584735.16101694,
            "unit": "ns",
            "range": "± 6867499.555421942"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27782968eef0bd85b984e1956ff3edfb03dd3008",
          "message": "Remove obsolete documentation (#332)\n\n* Delete obsolete docs\r\n\r\n* Update generatedocs.cmd to clean out docs folder before regenerating\r\n\r\n---------\r\n\r\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2024-02-08T10:44:29-08:00",
          "tree_id": "a98c4d257f635052944e988731fc0bdf7e0a105b",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/27782968eef0bd85b984e1956ff3edfb03dd3008"
        },
        "date": 1707417939872,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 91723747.28571428,
            "unit": "ns",
            "range": "± 817334.1780675835"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 156698405.52173913,
            "unit": "ns",
            "range": "± 7524410.508524775"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d6b2b0907d04d6ba6e3481f74424f1e05aec64c",
          "message": "Add correct permissions to code-ql workflow (#333)\n\n* Add read-all permissions to code-ql workflow\r\n\r\n* Set permissions to recommended values for codeql\r\n\r\n---------\r\n\r\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2024-02-08T11:16:45-08:00",
          "tree_id": "fbc5d89e6ef59119a684c1ed0930d9f8968073ca",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/3d6b2b0907d04d6ba6e3481f74424f1e05aec64c"
        },
        "date": 1707420009924,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 88079808.33333333,
            "unit": "ns",
            "range": "± 136338.33031242885"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 177120669.1868687,
            "unit": "ns",
            "range": "± 15774303.180366345"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e7b845b64060473491313febff16941580fdcba",
          "message": "Bump nunit from 4.0.1 to 4.1.0 in /UnitTests (#335)\n\nBumps [nunit](https://github.com/nunit/nunit) from 4.0.1 to 4.1.0.\r\n- [Release notes](https://github.com/nunit/nunit/releases)\r\n- [Changelog](https://github.com/nunit/nunit/blob/master/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit/compare/v4.0.1...4.1.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: nunit\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-02-26T09:57:23-08:00",
          "tree_id": "943b52b3a32600d6650d0c28e53a31b2622457ac",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/5e7b845b64060473491313febff16941580fdcba"
        },
        "date": 1708970307340,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 88229360.16666667,
            "unit": "ns",
            "range": "± 652524.1665343752"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 163178667.9939759,
            "unit": "ns",
            "range": "± 8684346.789279925"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sungam3r@yandex.ru",
            "name": "Ivan Maximov",
            "username": "sungam3r"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93628852a6b5775d812e986c613e3840e824ae58",
          "message": "Code cleanup (#325)\n\n* Code cleanup\r\n\r\n* spelling\r\n\r\n* codeql format\r\n\r\n* change conventions\r\n\r\n* spaces\r\n\r\n* Add this\r\n\r\n* events",
          "timestamp": "2024-02-26T10:01:52-08:00",
          "tree_id": "ce59b68d99a7f311348e2477d71ea469358aa676",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/93628852a6b5775d812e986c613e3840e824ae58"
        },
        "date": 1708970567023,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58139735.7,
            "unit": "ns",
            "range": "± 284451.6809430281"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 125358369.75581396,
            "unit": "ns",
            "range": "± 6810126.755832794"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d5d69d8c921aded24edcf9f4037d0514082fe811",
          "message": "Bump NUnit.Analyzers from 4.0.1 to 4.1.0 in /UnitTests (#337)\n\nBumps [NUnit.Analyzers](https://github.com/nunit/nunit.analyzers) from 4.0.1 to 4.1.0.\r\n- [Release notes](https://github.com/nunit/nunit.analyzers/releases)\r\n- [Changelog](https://github.com/nunit/nunit.analyzers/blob/master/CHANGES.txt)\r\n- [Commits](https://github.com/nunit/nunit.analyzers/compare/4.0.1...4.1.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: NUnit.Analyzers\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-03-18T12:45:10-07:00",
          "tree_id": "6ceac42330df8798cf8ff9b0a2a53888c42ac3b8",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/d5d69d8c921aded24edcf9f4037d0514082fe811"
        },
        "date": 1710791171849,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 59982514.07692308,
            "unit": "ns",
            "range": "± 321620.54433277465"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126715097.98888889,
            "unit": "ns",
            "range": "± 7042617.027032123"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "andre.postiga@msn.com",
            "name": "Andre Felipe Brasil Postiga",
            "username": "AndrePostiga"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe17175ce894f5974a90990b64d14fe6f6ac5734",
          "message": "Add important note to avoid memory leak by wrong usage of the lib (#338)\n\n* Add important note to avoid memory leak by wrong usage of the lib\r\n\r\n* fix: sentence with double dots",
          "timestamp": "2024-03-21T11:04:56-07:00",
          "tree_id": "b66d657b1b02e3e896015cc3f9ff094107177e66",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/fe17175ce894f5974a90990b64d14fe6f6ac5734"
        },
        "date": 1711044384454,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58234810.307692304,
            "unit": "ns",
            "range": "± 217469.46626227195"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127991506.86170213,
            "unit": "ns",
            "range": "± 7270319.787490661"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "31978c7ee7701424ecbbcc9fa52a1bc88185ee74",
          "message": "Bump NUnit.Analyzers from 4.1.0 to 4.2.0 in /UnitTests (#341)\n\nBumps [NUnit.Analyzers](https://github.com/nunit/nunit.analyzers) from 4.1.0 to 4.2.0.\r\n- [Release notes](https://github.com/nunit/nunit.analyzers/releases)\r\n- [Changelog](https://github.com/nunit/nunit.analyzers/blob/master/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit.analyzers/compare/4.1.0...4.2.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: NUnit.Analyzers\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-04-25T14:34:06-07:00",
          "tree_id": "331c3dff678903208e71965550487a3306d71520",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/31978c7ee7701424ecbbcc9fa52a1bc88185ee74"
        },
        "date": 1714080905892,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58160066.461538464,
            "unit": "ns",
            "range": "± 293620.5699931504"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126700756.65,
            "unit": "ns",
            "range": "± 7646708.945075561"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c59e931d1d41d7e43356826d568b691fe67b581",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.9.0 to 17.10.0 in /UnitTests (#343)\n\nBumps [Microsoft.NET.Test.Sdk](https://github.com/microsoft/vstest) from 17.9.0 to 17.10.0.\r\n- [Release notes](https://github.com/microsoft/vstest/releases)\r\n- [Changelog](https://github.com/microsoft/vstest/blob/main/docs/releases.md)\r\n- [Commits](https://github.com/microsoft/vstest/compare/v17.9.0...v17.10.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.NET.Test.Sdk\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-05-23T08:36:27-07:00",
          "tree_id": "c36d7bf7acc7e0a0806044b5f734021a2b5a926b",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/5c59e931d1d41d7e43356826d568b691fe67b581"
        },
        "date": 1716478653545,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58367028.28571428,
            "unit": "ns",
            "range": "± 512524.3170860554"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126301809.98314607,
            "unit": "ns",
            "range": "± 6990232.713537535"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a74201d071e5ea993e0379ba8885615fe8c0850",
          "message": "Resolving infinite loop with buffers longer than MaxArrayLength (#345)\n\n* Fix Issue 344 by resolving infinite loop with buffers longer than MaxArrayLength.\r\n\r\n* Remove unnecessary documentation (design changed)\r\n\r\n---------\r\n\r\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2024-06-11T08:57:53-07:00",
          "tree_id": "d52a6f7098cf4c97b62be627a9c1dd5277d4f159",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/7a74201d071e5ea993e0379ba8885615fe8c0850"
        },
        "date": 1718121535424,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 57904438.928571425,
            "unit": "ns",
            "range": "± 825435.3787321493"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126582095.74157304,
            "unit": "ns",
            "range": "± 7011895.511010465"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bewatson@microsoft.com",
            "name": "Ben Watson"
          },
          "committer": {
            "email": "bewatson@microsoft.com",
            "name": "Ben Watson"
          },
          "distinct": true,
          "id": "e4a19b7c62b2fae3df24a3dab4ef6fe5b26c5f71",
          "message": "Update version for 3.0.1 release",
          "timestamp": "2024-06-11T13:13:28-07:00",
          "tree_id": "05ab4e12b5f81c3231afb779c7882c0e108b4783",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/e4a19b7c62b2fae3df24a3dab4ef6fe5b26c5f71"
        },
        "date": 1718136870710,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58176523,
            "unit": "ns",
            "range": "± 199316.80871130046"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 128352730.44680852,
            "unit": "ns",
            "range": "± 7320737.3470066665"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bewatson@microsoft.com",
            "name": "Ben Watson"
          },
          "committer": {
            "email": "bewatson@microsoft.com",
            "name": "Ben Watson"
          },
          "distinct": true,
          "id": "e29a28387da9018fa9605a1dcb3f7a0435aa9974",
          "message": "fix typo in CHANGES.md",
          "timestamp": "2024-06-11T13:15:47-07:00",
          "tree_id": "f1a61796d194d85ed646abafd8cbe5f0cbc97577",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/e29a28387da9018fa9605a1dcb3f7a0435aa9974"
        },
        "date": 1718137020025,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58211118.928571425,
            "unit": "ns",
            "range": "± 216132.30492934512"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126922585.33333333,
            "unit": "ns",
            "range": "± 7038710.898951693"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "31012b5668657ca50d0ca4efc33d3f908f488359",
          "message": "Bump NUnit3TestAdapter from 4.5.0 to 4.6.0 in /UnitTests (#347)\n\nBumps [NUnit3TestAdapter](https://github.com/nunit/nunit3-vs-adapter) from 4.5.0 to 4.6.0.\r\n- [Release notes](https://github.com/nunit/nunit3-vs-adapter/releases)\r\n- [Commits](https://github.com/nunit/nunit3-vs-adapter/compare/V4.5.0...V4.6.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: NUnit3TestAdapter\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-08-01T09:26:45-07:00",
          "tree_id": "1c603b5bf9841c4633fa6d180e29934812ce9339",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/31012b5668657ca50d0ca4efc33d3f908f488359"
        },
        "date": 1722529664541,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58063619.692307696,
            "unit": "ns",
            "range": "± 198183.74418343222"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126320212,
            "unit": "ns",
            "range": "± 6781045.3822866455"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "916723bfe33be5286937e4546e23af0f74a1db99",
          "message": "Bump NUnit.Analyzers from 4.2.0 to 4.3.0 in /UnitTests (#348)\n\nBumps [NUnit.Analyzers](https://github.com/nunit/nunit.analyzers) from 4.2.0 to 4.3.0.\r\n- [Release notes](https://github.com/nunit/nunit.analyzers/releases)\r\n- [Changelog](https://github.com/nunit/nunit.analyzers/blob/master/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit.analyzers/compare/4.2.0...4.3.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: NUnit.Analyzers\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-08-12T09:22:53-07:00",
          "tree_id": "8f0d223a5faadd13ece0323132d807f24f81d0ee",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/916723bfe33be5286937e4546e23af0f74a1db99"
        },
        "date": 1723479829641,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58274868.5,
            "unit": "ns",
            "range": "± 187677.7965614309"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130977071.69,
            "unit": "ns",
            "range": "± 8904761.707470417"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c58d8bfaa83e705d3acf33730602bb9a470f0256",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.10.0 to 17.11.0 in /UnitTests (#350)\n\nBumps [Microsoft.NET.Test.Sdk](https://github.com/microsoft/vstest) from 17.10.0 to 17.11.0.\r\n- [Release notes](https://github.com/microsoft/vstest/releases)\r\n- [Changelog](https://github.com/microsoft/vstest/blob/main/docs/releases.md)\r\n- [Commits](https://github.com/microsoft/vstest/compare/v17.10.0...v17.11.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.NET.Test.Sdk\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-08-22T09:31:28-07:00",
          "tree_id": "77680ef7ad1eee7f18691303d6797f568fc82d3f",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/c58d8bfaa83e705d3acf33730602bb9a470f0256"
        },
        "date": 1724344348744,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58005923.833333336,
            "unit": "ns",
            "range": "± 331264.51165488944"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 128881472.67,
            "unit": "ns",
            "range": "± 7641116.470584066"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "720182bfea6cd588b9031cd848422ac5893bf94d",
          "message": "Bump nunit from 4.1.0 to 4.2.1 in /UnitTests (#353)\n\nBumps [nunit](https://github.com/nunit/nunit) from 4.1.0 to 4.2.1.\r\n- [Release notes](https://github.com/nunit/nunit/releases)\r\n- [Changelog](https://github.com/nunit/nunit/blob/main/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit/compare/4.1.0...4.2.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: nunit\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-08-29T09:37:38-07:00",
          "tree_id": "5b3d0fe318960ba218f1e3aa7cd8cab600e52d44",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/720182bfea6cd588b9031cd848422ac5893bf94d"
        },
        "date": 1724949518934,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 61004133.3,
            "unit": "ns",
            "range": "± 1081881.0214037402"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127993350.79787233,
            "unit": "ns",
            "range": "± 7273651.180547166"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2375b87fce2a38a0cebe6e4c037bf78b705a03a",
          "message": "Bump nunit from 4.2.1 to 4.2.2 in /UnitTests (#354)\n\nBumps [nunit](https://github.com/nunit/nunit) from 4.2.1 to 4.2.2.\r\n- [Release notes](https://github.com/nunit/nunit/releases)\r\n- [Changelog](https://github.com/nunit/nunit/blob/main/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit/compare/4.2.1...4.2.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: nunit\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-09-05T08:53:32-07:00",
          "tree_id": "3aa6567801e0eac9e50b701a33eeb31e262a92cf",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/f2375b87fce2a38a0cebe6e4c037bf78b705a03a"
        },
        "date": 1725551688748,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 60432300.854166664,
            "unit": "ns",
            "range": "± 2364007.92217997"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126616320.47191012,
            "unit": "ns",
            "range": "± 6993654.596677054"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5391f4cb873b58606f52d937bf37a2af90d36183",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.11.0 to 17.11.1 in /UnitTests (#356)\n\nBumps [Microsoft.NET.Test.Sdk](https://github.com/microsoft/vstest) from 17.11.0 to 17.11.1.\r\n- [Release notes](https://github.com/microsoft/vstest/releases)\r\n- [Changelog](https://github.com/microsoft/vstest/blob/main/docs/releases.md)\r\n- [Commits](https://github.com/microsoft/vstest/compare/v17.11.0...v17.11.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.NET.Test.Sdk\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-09-12T09:55:49-07:00",
          "tree_id": "e90642bee47daa5e58fbed1aaa117e60d6e0eaa0",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/5391f4cb873b58606f52d937bf37a2af90d36183"
        },
        "date": 1726160211691,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58202735.166666664,
            "unit": "ns",
            "range": "± 225777.7695526101"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 128378825.98,
            "unit": "ns",
            "range": "± 7573410.536461472"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87cde402a80f59791ff3362d276b1d3a60525d06",
          "message": "Bump System.Memory from 4.5.5 to 4.6.0 in /UnitTests (#360)\n\nBumps [System.Memory](https://github.com/dotnet/maintenance-packages) from 4.5.5 to 4.6.0.\r\n- [Commits](https://github.com/dotnet/maintenance-packages/commits)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: System.Memory\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-26T10:20:15-08:00",
          "tree_id": "4e655daf6d7b41a33c8bc9f34ec5bd6ab5fada1f",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/87cde402a80f59791ff3362d276b1d3a60525d06"
        },
        "date": 1732645286912,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58076305.03333333,
            "unit": "ns",
            "range": "± 152673.37902850306"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 128255935.47959183,
            "unit": "ns",
            "range": "± 7450007.127300789"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98206fc7de217c6ee46eb210500b372c8d8b97d2",
          "message": "Bump System.Memory from 4.5.5 to 4.6.0 in /src (#361)\n\nBumps [System.Memory](https://github.com/dotnet/maintenance-packages) from 4.5.5 to 4.6.0.\r\n- [Commits](https://github.com/dotnet/maintenance-packages/commits)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: System.Memory\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-26T10:20:28-08:00",
          "tree_id": "4e655daf6d7b41a33c8bc9f34ec5bd6ab5fada1f",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/98206fc7de217c6ee46eb210500b372c8d8b97d2"
        },
        "date": 1732645287916,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58442442.78571428,
            "unit": "ns",
            "range": "± 701543.7388644229"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130683073.34,
            "unit": "ns",
            "range": "± 8499682.440979993"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c0c661bc88e335443b6702d34f3381356c37603",
          "message": "Bump NUnit.Analyzers from 4.3.0 to 4.4.0 in /UnitTests (#362)\n\nBumps [NUnit.Analyzers](https://github.com/nunit/nunit.analyzers) from 4.3.0 to 4.4.0.\r\n- [Release notes](https://github.com/nunit/nunit.analyzers/releases)\r\n- [Changelog](https://github.com/nunit/nunit.analyzers/blob/master/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit.analyzers/compare/4.3.0...4.4.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: NUnit.Analyzers\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-26T10:20:49-08:00",
          "tree_id": "fccffc9a1ef5cc74e2a88f34841e0ae24fd5e6a3",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/1c0c661bc88e335443b6702d34f3381356c37603"
        },
        "date": 1732645327457,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58370570.083333336,
            "unit": "ns",
            "range": "± 194170.23043638718"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130539824.05555555,
            "unit": "ns",
            "range": "± 9036404.80621932"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "178b7c961d95927adad55df3cb31f4b09385df78",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.11.1 to 17.12.0 in /UnitTests (#363)\n\nBumps [Microsoft.NET.Test.Sdk](https://github.com/microsoft/vstest) from 17.11.1 to 17.12.0.\r\n- [Release notes](https://github.com/microsoft/vstest/releases)\r\n- [Changelog](https://github.com/microsoft/vstest/blob/main/docs/releases.md)\r\n- [Commits](https://github.com/microsoft/vstest/compare/v17.11.1...v17.12.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: Microsoft.NET.Test.Sdk\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-27T10:33:13-08:00",
          "tree_id": "1c972a51ff6c6f3308923fd7f5170497dc046020",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/178b7c961d95927adad55df3cb31f4b09385df78"
        },
        "date": 1732732451152,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58298799.28571428,
            "unit": "ns",
            "range": "± 338384.7480608719"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126736785.13131313,
            "unit": "ns",
            "range": "± 7648482.84824724"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0dae852f9ac5be987fc92312f5fb7ddb2af4a3a6",
          "message": "Bump nunit from 4.2.2 to 4.3.0 in /UnitTests (#364)\n\nBumps [nunit](https://github.com/nunit/nunit) from 4.2.2 to 4.3.0.\r\n- [Release notes](https://github.com/nunit/nunit/releases)\r\n- [Changelog](https://github.com/nunit/nunit/blob/main/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit/compare/4.2.2...4.3.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: nunit\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-19T11:24:56-08:00",
          "tree_id": "2f68a239dd4d3e3b9dd5a20addd71eb9855dfc35",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/0dae852f9ac5be987fc92312f5fb7ddb2af4a3a6"
        },
        "date": 1734636356508,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58285522,
            "unit": "ns",
            "range": "± 240455.9868586221"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130823984.1,
            "unit": "ns",
            "range": "± 8837421.313493982"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "11b31c886c387de36020ae1e013892623f57cf81",
          "message": "Bump NUnit.Analyzers from 4.4.0 to 4.5.0 in /UnitTests (#366)\n\nBumps [NUnit.Analyzers](https://github.com/nunit/nunit.analyzers) from 4.4.0 to 4.5.0.\r\n- [Release notes](https://github.com/nunit/nunit.analyzers/releases)\r\n- [Changelog](https://github.com/nunit/nunit.analyzers/blob/master/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit.analyzers/compare/4.4.0...4.5.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: NUnit.Analyzers\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-09T09:31:13-08:00",
          "tree_id": "4d5d77367f40a0c57f52759c9ad0ace233fc8661",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/11b31c886c387de36020ae1e013892623f57cf81"
        },
        "date": 1736443927654,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56205568.615384616,
            "unit": "ns",
            "range": "± 87646.3641521412"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 128554042.59375,
            "unit": "ns",
            "range": "± 7393426.281977875"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c2bbd7e918976e331a9de9ee463e598571af266",
          "message": "Bump nunit from 4.3.0 to 4.3.2 in /UnitTests (#368)\n\nBumps [nunit](https://github.com/nunit/nunit) from 4.3.0 to 4.3.2.\r\n- [Release notes](https://github.com/nunit/nunit/releases)\r\n- [Changelog](https://github.com/nunit/nunit/blob/main/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit/compare/4.3.0...4.3.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: nunit\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-09T09:31:28-08:00",
          "tree_id": "3261f23a7e0bacfc840b8dcf0d928930edd89ce8",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/5c2bbd7e918976e331a9de9ee463e598571af266"
        },
        "date": 1736443947643,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56642002.35714286,
            "unit": "ns",
            "range": "± 755766.1486335578"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 128197950.40425532,
            "unit": "ns",
            "range": "± 7279209.848943168"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "badfc85e5bc8247285d48912698a036c7e50bd10",
          "message": "Bump NUnit.Analyzers from 4.5.0 to 4.6.0 in /UnitTests (#369)\n\nBumps [NUnit.Analyzers](https://github.com/nunit/nunit.analyzers) from 4.5.0 to 4.6.0.\r\n- [Release notes](https://github.com/nunit/nunit.analyzers/releases)\r\n- [Changelog](https://github.com/nunit/nunit.analyzers/blob/master/CHANGES.md)\r\n- [Commits](https://github.com/nunit/nunit.analyzers/compare/4.5.0...4.6.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: NUnit.Analyzers\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-16T09:57:27-08:00",
          "tree_id": "74c8348f9445cf104a38769b450d19f37eb3706a",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/badfc85e5bc8247285d48912698a036c7e50bd10"
        },
        "date": 1737050307238,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56212858.2,
            "unit": "ns",
            "range": "± 185435.27332976786"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 131884677.18,
            "unit": "ns",
            "range": "± 9113073.390842406"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "campbell.reid@displayr.com",
            "name": "Campbell Reid",
            "username": "campbell-reid-displayr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7df2ef7c95979774f783d4870cb959f03c38aade",
          "message": "Add clarity for the large pool of buffers and the GetBuffer method pertaining to the .NET max array length (#370)",
          "timestamp": "2025-01-17T08:38:17-08:00",
          "tree_id": "f27d16cd37abadc4c22fb0df0df67e0ce2c04603",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/7df2ef7c95979774f783d4870cb959f03c38aade"
        },
        "date": 1737131958337,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56237154.84615385,
            "unit": "ns",
            "range": "± 275779.33820443176"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130605724.56,
            "unit": "ns",
            "range": "± 7768795.482279487"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6424a5968bd25dcd3cb3b1fa20c101582484f039",
          "message": "Bump NUnit3TestAdapter from 4.6.0 to 5.0.0 in /UnitTests (#371)\n\nBumps [NUnit3TestAdapter](https://github.com/nunit/nunit3-vs-adapter) from 4.6.0 to 5.0.0.\n- [Release notes](https://github.com/nunit/nunit3-vs-adapter/releases)\n- [Commits](https://github.com/nunit/nunit3-vs-adapter/compare/V4.6.0...V5.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit3TestAdapter\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-03-06T13:56:55-08:00",
          "tree_id": "e8536ee9e67bc28daafd54feb15454f69cb16c5a",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/6424a5968bd25dcd3cb3b1fa20c101582484f039"
        },
        "date": 1741298280086,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56500693.65384615,
            "unit": "ns",
            "range": "± 476520.38214694906"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 129739520.98,
            "unit": "ns",
            "range": "± 7690859.1745875105"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "42f834448cfefa067dcddaaed4a097b5e11738e7",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.12.0 to 17.13.0 in /UnitTests (#372)\n\nBumps [Microsoft.NET.Test.Sdk](https://github.com/microsoft/vstest) from 17.12.0 to 17.13.0.\n- [Release notes](https://github.com/microsoft/vstest/releases)\n- [Changelog](https://github.com/microsoft/vstest/blob/main/docs/releases.md)\n- [Commits](https://github.com/microsoft/vstest/compare/v17.12.0...v17.13.0)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-03T08:55:02-07:00",
          "tree_id": "5f559b609d503a7be365f17a56ffe7f47fc42ec6",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/42f834448cfefa067dcddaaed4a097b5e11738e7"
        },
        "date": 1743695760944,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56614593.93333333,
            "unit": "ns",
            "range": "± 541190.2610853581"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 129045751.15789473,
            "unit": "ns",
            "range": "± 7404345.076700612"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a5bf730899492035bcac0276c576d961562d1be1",
          "message": "Bump System.Memory from 4.6.0 to 4.6.2 in /UnitTests (#375)\n\nBumps [System.Memory](https://github.com/dotnet/maintenance-packages) from 4.6.0 to 4.6.2.\n- [Release notes](https://github.com/dotnet/maintenance-packages/releases)\n- [Commits](https://github.com/dotnet/maintenance-packages/commits)\n\n---\nupdated-dependencies:\n- dependency-name: System.Memory\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-03T08:55:40-07:00",
          "tree_id": "274b8c4f2d6724e2fdd6e7e7b58c1ae735e55052",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/a5bf730899492035bcac0276c576d961562d1be1"
        },
        "date": 1743695803412,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 60422568.67741936,
            "unit": "ns",
            "range": "± 2690972.299793616"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127139602.35416667,
            "unit": "ns",
            "range": "± 7315453.689807744"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90af64f04e1a6458b05aa907198ed22cc0d5ffb6",
          "message": "Bump System.Memory from 4.6.0 to 4.6.2 in /src (#376)\n\nBumps [System.Memory](https://github.com/dotnet/maintenance-packages) from 4.6.0 to 4.6.2.\n- [Release notes](https://github.com/dotnet/maintenance-packages/releases)\n- [Commits](https://github.com/dotnet/maintenance-packages/commits)\n\n---\nupdated-dependencies:\n- dependency-name: System.Memory\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-03T08:56:07-07:00",
          "tree_id": "274b8c4f2d6724e2fdd6e7e7b58c1ae735e55052",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/90af64f04e1a6458b05aa907198ed22cc0d5ffb6"
        },
        "date": 1743695823922,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56115863.07692308,
            "unit": "ns",
            "range": "± 173555.4677802179"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126841720.35483871,
            "unit": "ns",
            "range": "± 7179957.474819415"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7d5c3440124bb57f44d3627775e6407668a46baa",
          "message": "Bump NUnit.Analyzers from 4.6.0 to 4.7.0 in /UnitTests (#377)\n\nBumps [NUnit.Analyzers](https://github.com/nunit/nunit.analyzers) from 4.6.0 to 4.7.0.\n- [Release notes](https://github.com/nunit/nunit.analyzers/releases)\n- [Changelog](https://github.com/nunit/nunit.analyzers/blob/master/CHANGES.md)\n- [Commits](https://github.com/nunit/nunit.analyzers/compare/4.6.0...4.7.0)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit.Analyzers\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-10T09:22:27-07:00",
          "tree_id": "6570e06bf2380bc1e53a5cb6bc50e4bb269a85fe",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/7d5c3440124bb57f44d3627775e6407668a46baa"
        },
        "date": 1744302208773,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56289740.461538464,
            "unit": "ns",
            "range": "± 275235.1075697573"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130345674.03092784,
            "unit": "ns",
            "range": "± 7539838.385342338"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47184822cf7773de3cc036a056c7aea40f45d6ef",
          "message": "Bump System.Memory from 4.6.2 to 4.6.3 in /UnitTests (#379)\n\nBumps [System.Memory](https://github.com/dotnet/maintenance-packages) from 4.6.2 to 4.6.3.\n- [Release notes](https://github.com/dotnet/maintenance-packages/releases)\n- [Commits](https://github.com/dotnet/maintenance-packages/commits)\n\n---\nupdated-dependencies:\n- dependency-name: System.Memory\n  dependency-version: 4.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-10T09:23:03-07:00",
          "tree_id": "7e74adfdddd47f5d9482078c4f1b987076584ad8",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/47184822cf7773de3cc036a056c7aea40f45d6ef"
        },
        "date": 1744302243999,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56244641.5,
            "unit": "ns",
            "range": "± 153812.52766711218"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126646601.70652173,
            "unit": "ns",
            "range": "± 7110512.758113815"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e8c25ece07f7b5cfe187d35a056df03f024c1f14",
          "message": "Bump System.Memory from 4.6.2 to 4.6.3 in /src (#378)\n\nBumps [System.Memory](https://github.com/dotnet/maintenance-packages) from 4.6.2 to 4.6.3.\n- [Release notes](https://github.com/dotnet/maintenance-packages/releases)\n- [Commits](https://github.com/dotnet/maintenance-packages/commits)\n\n---\nupdated-dependencies:\n- dependency-name: System.Memory\n  dependency-version: 4.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-10T09:23:31-07:00",
          "tree_id": "7e74adfdddd47f5d9482078c4f1b987076584ad8",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/e8c25ece07f7b5cfe187d35a056df03f024c1f14"
        },
        "date": 1744302269333,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56039758.76923077,
            "unit": "ns",
            "range": "± 147234.99386137445"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126303303.42424242,
            "unit": "ns",
            "range": "± 7660157.423627104"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad19bda8995b45e394f612410d387aef5ac5898b",
          "message": "Bump Microsoft.NET.Test.Sdk and NUnit.Analyzers (#383)\n\nBumps Microsoft.NET.Test.Sdk from 17.13.0 to 17.14.1\nBumps NUnit.Analyzers from 4.7.0 to 4.9.1\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 17.14.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n- dependency-name: NUnit.Analyzers\n  dependency-version: 4.9.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-16T16:20:13-07:00",
          "tree_id": "4618f987b9e4e2ef6fd155da6c47e3d2fdb54536",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/ad19bda8995b45e394f612410d387aef5ac5898b"
        },
        "date": 1750116070884,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58335138.428571425,
            "unit": "ns",
            "range": "± 236117.02355936338"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127158031.40449437,
            "unit": "ns",
            "range": "± 7034000.198991256"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cf1f31363cd8188f2e6c02f81b3e542c711d78c7",
          "message": "Bump NUnit.Analyzers from 4.9.1 to 4.9.2 (#384)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit.Analyzers\n  dependency-version: 4.9.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-10T09:20:55-07:00",
          "tree_id": "b0ee65869bf46fce89c5ab400ff92ac132cfc4ca",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/cf1f31363cd8188f2e6c02f81b3e542c711d78c7"
        },
        "date": 1752164512063,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58688619.538461536,
            "unit": "ns",
            "range": "± 284517.3310089139"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 129404977.48958333,
            "unit": "ns",
            "range": "± 7445811.616675333"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jamie.magee@gmail.com",
            "name": "Jamie Magee",
            "username": "JamieMagee"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "716850741c3f22355e09b5fd193b1edfac782731",
          "message": "Add Dependabot configuration for .NET SDK updates (#385)",
          "timestamp": "2025-07-10T09:23:06-07:00",
          "tree_id": "e6d4cbc18099f6a5ddc44417f4082b455b62dcbb",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/716850741c3f22355e09b5fd193b1edfac782731"
        },
        "date": 1752164644710,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58376720.071428575,
            "unit": "ns",
            "range": "± 295067.7458625038"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126715310.47727273,
            "unit": "ns",
            "range": "± 6945023.178618077"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "83aef8dd0d07ad04a81dc79bec058d4e31dd5082",
          "message": "Bump NUnit from 4.3.2 to 4.4.0 (#388)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit\n  dependency-version: 4.4.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-04T09:01:56-08:00",
          "tree_id": "262591239c9065dd48135079f92bb5aec6afdee9",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/83aef8dd0d07ad04a81dc79bec058d4e31dd5082"
        },
        "date": 1764867785713,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58324904.928571425,
            "unit": "ns",
            "range": "± 228680.2724045801"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126569864.65882353,
            "unit": "ns",
            "range": "± 6827475.158908853"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df01f6595dded7947755f2748bc89083976e9e79",
          "message": "Bump actions/setup-dotnet from 4 to 5 (#392)\n\nBumps [actions/setup-dotnet](https://github.com/actions/setup-dotnet) from 4 to 5.\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-dotnet\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-04T09:03:03-08:00",
          "tree_id": "668237cdd56ebb96489df77452045f00b10be0df",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/df01f6595dded7947755f2748bc89083976e9e79"
        },
        "date": 1764867860691,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58488346.14285714,
            "unit": "ns",
            "range": "± 263171.201935709"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127592904.72580644,
            "unit": "ns",
            "range": "± 7200655.006644743"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "565f82444e745ecddc3958508b497bc648819fa2",
          "message": "Bump github/codeql-action from 3 to 4 (#397)\n\nBumps [github/codeql-action](https://github.com/github/codeql-action) from 3 to 4.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/v3...v4)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action\n  dependency-version: '4'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-04T09:03:51-08:00",
          "tree_id": "cdbf838f668f75bb86c4fca2ae3315b029cc5e6c",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/565f82444e745ecddc3958508b497bc648819fa2"
        },
        "date": 1764867893678,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58416876.416666664,
            "unit": "ns",
            "range": "± 210416.2329485659"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127955119.28723404,
            "unit": "ns",
            "range": "± 7298793.885217482"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81a9c749b297649a383f1e7507ef431481199092",
          "message": "Bump actions/upload-artifact from 4 to 5 (#399)\n\nBumps [actions/upload-artifact](https://github.com/actions/upload-artifact) from 4 to 5.\n- [Release notes](https://github.com/actions/upload-artifact/releases)\n- [Commits](https://github.com/actions/upload-artifact/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/upload-artifact\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-04T09:04:25-08:00",
          "tree_id": "db5da3b6880f9628f7d75fd4beffefed2f935216",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/81a9c749b297649a383f1e7507ef431481199092"
        },
        "date": 1764867950120,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58419229.78571428,
            "unit": "ns",
            "range": "± 204212.10247725603"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126930575.42857143,
            "unit": "ns",
            "range": "± 6507064.716458737"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "845b2e329497d62317f51f2a37cb468270cf45da",
          "message": "Bump NUnit.Analyzers from 4.9.2 to 4.11.2 (#402)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit.Analyzers\n  dependency-version: 4.11.2\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-04T09:05:00-08:00",
          "tree_id": "d49e5949ff3dce0b84f746ee762a777e5f656c86",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/845b2e329497d62317f51f2a37cb468270cf45da"
        },
        "date": 1764867981837,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58486692,
            "unit": "ns",
            "range": "± 273196.90294083045"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 129210109.3368421,
            "unit": "ns",
            "range": "± 7402982.010854259"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8e2354c7c88be1a9a4163bd35cba71dbf99f68b",
          "message": "Bump NUnit3TestAdapter from 5.0.0 to 5.2.0 (#396)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit3TestAdapter\n  dependency-version: 5.2.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-04T09:16:22-08:00",
          "tree_id": "bcb52a08b933597c9e1d38c92b1ee28c56f93cd1",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/b8e2354c7c88be1a9a4163bd35cba71dbf99f68b"
        },
        "date": 1764868647695,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58533530.57692308,
            "unit": "ns",
            "range": "± 300391.7613837696"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 128669760.19892474,
            "unit": "ns",
            "range": "± 7277810.004661785"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ef1670cd79e0e11a3f9e6324e6c057a1732d2b8",
          "message": "Bump actions/checkout from 4 to 6 (#405)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 4 to 6.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v4...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-04T09:17:06-08:00",
          "tree_id": "de26f380e523fd2d1afbed2999b33a48e29ab28a",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/5ef1670cd79e0e11a3f9e6324e6c057a1732d2b8"
        },
        "date": 1764868690410,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58584910.666666664,
            "unit": "ns",
            "range": "± 384499.5798111519"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127245706.97777778,
            "unit": "ns",
            "range": "± 7086463.149939596"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3c3c64b0754a0152dae2209182b42e97a4268e3d",
          "message": "Bump Microsoft.NET.Test.Sdk from 17.14.1 to 18.0.1 (#403)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-04T09:33:10-08:00",
          "tree_id": "101e9eaf834a07fb2573476febb138b110c3cf58",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/3c3c64b0754a0152dae2209182b42e97a4268e3d"
        },
        "date": 1764869663470,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58308115.46666667,
            "unit": "ns",
            "range": "± 238230.58701238738"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127225625.52173913,
            "unit": "ns",
            "range": "± 6075959.1537640225"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d55fe45125ce62d613dce51a6e6d681dbbfda76a",
          "message": "Bump dotnet-sdk from 8.0.100 to 8.0.416 (#404)\n\nBumps [dotnet-sdk](https://github.com/dotnet/sdk) from 8.0.100 to 8.0.416.\n- [Release notes](https://github.com/dotnet/sdk/releases)\n- [Commits](https://github.com/dotnet/sdk/compare/v8.0.100...v8.0.416)\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-sdk\n  dependency-version: 8.0.416\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-04T09:34:25-08:00",
          "tree_id": "c8c57617946f3bd3b381d95f43ed52a882916edb",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/d55fe45125ce62d613dce51a6e6d681dbbfda76a"
        },
        "date": 1764869723203,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 33356042.96153846,
            "unit": "ns",
            "range": "± 375574.0143228796"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 118225389.70212767,
            "unit": "ns",
            "range": "± 4543846.254945459"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "881b9e4eae3550fcbac9a057bc1e5610c7517622",
          "message": "Bump NUnit3TestAdapter from 5.2.0 to 6.0.0 (#407)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit3TestAdapter\n  dependency-version: 6.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-18T14:10:40-08:00",
          "tree_id": "83673c21d353c604b21e0fe5f46b5446a831546d",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/881b9e4eae3550fcbac9a057bc1e5610c7517622"
        },
        "date": 1766095904753,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58614813.928571425,
            "unit": "ns",
            "range": "± 474935.3556879269"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 128337783.96,
            "unit": "ns",
            "range": "± 7661702.293880172"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "507fe136ca5677f0005ec17ba756495bfa99f1e7",
          "message": "Bump actions/upload-artifact from 5 to 6 (#408)\n\nBumps [actions/upload-artifact](https://github.com/actions/upload-artifact) from 5 to 6.\n- [Release notes](https://github.com/actions/upload-artifact/releases)\n- [Commits](https://github.com/actions/upload-artifact/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/upload-artifact\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-18T14:11:17-08:00",
          "tree_id": "3e30bc1f8bc26c02f7a6d9742d2c4f8fcd134342",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/507fe136ca5677f0005ec17ba756495bfa99f1e7"
        },
        "date": 1766095942480,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58454151.84615385,
            "unit": "ns",
            "range": "± 372333.0244149374"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127344892.36,
            "unit": "ns",
            "range": "± 7478429.577326085"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c6d8d7ad5e097debc5ec2226e2db993908cc6db",
          "message": "Bump NUnit3TestAdapter from 6.0.0 to 6.1.0 (#411)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit3TestAdapter\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-01-12T10:19:55-08:00",
          "tree_id": "9836c82d151b1932d319807ee131a9aeb45a7faf",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/1c6d8d7ad5e097debc5ec2226e2db993908cc6db"
        },
        "date": 1768242066926,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58574556.21428572,
            "unit": "ns",
            "range": "± 323660.96080536273"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 128941626.53,
            "unit": "ns",
            "range": "± 8037499.700859655"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c9654a4341e459894317d1cf181886891084440",
          "message": "Bump Microsoft.SourceLink.GitHub from 8.0.0 to 10.0.103 (#414)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.103\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-12T15:24:50-08:00",
          "tree_id": "354194b4eb8c23f2121d0b395d935d1b85f59dee",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/6c9654a4341e459894317d1cf181886891084440"
        },
        "date": 1770938775030,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 40934609.333333336,
            "unit": "ns",
            "range": "± 166069.07448480013"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 132845578.63,
            "unit": "ns",
            "range": "± 9776892.446996065"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "inklesspen@yandex.ru",
            "name": "inklesspen_rus",
            "username": "inklesspen1rus"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "784c38443f3ee13c7c181c47a6ca18a761668d88",
          "message": "Switch MemoryStreamDoubleDispose event level from Critical to Verbose (#406)\n\n* Switch MemoryStreamDoubleDispose event level from Critical to Verbose\n\n* Avoided unnecessary stacktrace allocation on double dispose\n\n* Removed unnecessary using",
          "timestamp": "2026-02-12T15:25:57-08:00",
          "tree_id": "602b03e1e71aa0e3dbfb814c3a3643d4b1f663e5",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/784c38443f3ee13c7c181c47a6ca18a761668d88"
        },
        "date": 1770938833111,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58545954.928571425,
            "unit": "ns",
            "range": "± 216599.25829245275"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130486719.6,
            "unit": "ns",
            "range": "± 8739340.783552226"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "540a934caddd7b03686d47b174cc376626fd9577",
          "message": "Bump Microsoft.NET.Test.Sdk from 18.0.1 to 18.3.0 (#417)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-26T10:19:54-08:00",
          "tree_id": "82b78028e91577bfd42f02bd68c92bf5c10b1f7d",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/540a934caddd7b03686d47b174cc376626fd9577"
        },
        "date": 1772130083364,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58471837.64285714,
            "unit": "ns",
            "range": "± 307571.8123888011"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127957897.61,
            "unit": "ns",
            "range": "± 8251005.328080453"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3eeaa5ad78eaa8b9241cadc471e2c87070b71e0c",
          "message": "Bump actions/upload-artifact from 6 to 7 (#418)\n\nBumps [actions/upload-artifact](https://github.com/actions/upload-artifact) from 6 to 7.\n- [Release notes](https://github.com/actions/upload-artifact/releases)\n- [Commits](https://github.com/actions/upload-artifact/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/upload-artifact\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-24T14:22:15-07:00",
          "tree_id": "e889a5a0373cac76405b5c541539ab0fd5f02add",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/3eeaa5ad78eaa8b9241cadc471e2c87070b71e0c"
        },
        "date": 1777065806796,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58669423.43333333,
            "unit": "ns",
            "range": "± 494379.6639991615"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 129414467.69148937,
            "unit": "ns",
            "range": "± 7377193.713619276"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93a3c28a5b7a43f21e7edb156f7f70d6d909ed25",
          "message": "Bump NUnit.Analyzers from 4.11.2 to 4.12.0 (#420)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit.Analyzers\n  dependency-version: 4.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-24T14:25:27-07:00",
          "tree_id": "c891c76a606bde576602728bbe6346e18a4ba422",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/93a3c28a5b7a43f21e7edb156f7f70d6d909ed25"
        },
        "date": 1777065990757,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58416576.64285714,
            "unit": "ns",
            "range": "± 202453.29005395377"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 138739354.99,
            "unit": "ns",
            "range": "± 15072356.387186693"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef979f79d6ff20b8a86db04263f85332d98a0753",
          "message": "Bump NUnit3TestAdapter from 6.1.0 to 6.2.0 (#424)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit3TestAdapter\n  dependency-version: 6.2.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-24T14:26:13-07:00",
          "tree_id": "6dc7cbd4ba8a1e1b006941d189d6721d65c6db9e",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/ef979f79d6ff20b8a86db04263f85332d98a0753"
        },
        "date": 1777066064408,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58584521.083333336,
            "unit": "ns",
            "range": "± 131289.82350472375"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126665722.70481928,
            "unit": "ns",
            "range": "± 6738324.219353258"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aad21cb24a01b4a473c5a441a793a0848b1e5764",
          "message": "Bump Microsoft.NET.Test.Sdk from 18.3.0 to 18.4.0 (#425)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.4.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-27T08:48:00-07:00",
          "tree_id": "3c4f93b1ef38ecc1ad47092281c973d2f7731204",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/aad21cb24a01b4a473c5a441a793a0848b1e5764"
        },
        "date": 1777304962552,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58479140.928571425,
            "unit": "ns",
            "range": "± 286235.170809562"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127009905.8902439,
            "unit": "ns",
            "range": "± 6686082.1426490145"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22f2f7648a23b8b6868aef4d888a8efe864c0617",
          "message": "Bump Microsoft.SourceLink.GitHub from 10.0.103 to 10.0.203 (#429)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.203\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-27T08:48:40-07:00",
          "tree_id": "327e492e0c02e8930a4504f9a9d9cd1abc28640d",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/22f2f7648a23b8b6868aef4d888a8efe864c0617"
        },
        "date": 1777305007945,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 41167102.23076923,
            "unit": "ns",
            "range": "± 417832.2867876444"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 131858191.36082475,
            "unit": "ns",
            "range": "± 8706523.516152078"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6db6faff0297f55506e52ac0ded35438f67d15c",
          "message": "Bump Microsoft.NET.Test.Sdk from 18.4.0 to 18.5.1 (#430)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.5.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-29T09:20:37-07:00",
          "tree_id": "7faf573b8d30a0a32b950f3ac19b35364d2cf677",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/e6db6faff0297f55506e52ac0ded35438f67d15c"
        },
        "date": 1777479693728,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 32827828.5,
            "unit": "ns",
            "range": "± 340006.92004562065"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 118093756.87804878,
            "unit": "ns",
            "range": "± 4183511.3276006924"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "870f9200248270e1834acbf0fac504485ca5ee33",
          "message": "Bump Microsoft.SourceLink.GitHub from 10.0.203 to 10.0.300 (#433)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.300\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-06T13:03:46-07:00",
          "tree_id": "838a9acc19205ee82b94070f8c96d03dbaa2909a",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/870f9200248270e1834acbf0fac504485ca5ee33"
        },
        "date": 1783368288076,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58477741.35714286,
            "unit": "ns",
            "range": "± 171920.9433644551"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 129176781.72727273,
            "unit": "ns",
            "range": "± 7600323.8277840195"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd061e655ab1efaf9c96d7dd6f6b79f4439303db",
          "message": "Bump actions/checkout from 6 to 7 (#439)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-06T13:04:39-07:00",
          "tree_id": "c087c6d043f93a2fc5d8897413263caa1288933c",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/fd061e655ab1efaf9c96d7dd6f6b79f4439303db"
        },
        "date": 1783368348930,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58673407.071428575,
            "unit": "ns",
            "range": "± 245734.97730199073"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 129136183.2159091,
            "unit": "ns",
            "range": "± 7082848.7747996515"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb7a6a863e8d0f6dbb3fb38e3263b5eef3973870",
          "message": "Bump Microsoft.NET.Test.Sdk from 18.5.1 to 18.6.0 (#435)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-06T13:05:50-07:00",
          "tree_id": "a84fd57c4f62653f971913f9729ac7667f67b163",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/fb7a6a863e8d0f6dbb3fb38e3263b5eef3973870"
        },
        "date": 1783368420564,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58624292.92307692,
            "unit": "ns",
            "range": "± 252862.80491387076"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127327860.86666666,
            "unit": "ns",
            "range": "± 7086888.760075094"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c67eaaac0fda4afd21398dfaf385f1aa2bd8d692",
          "message": "Update workflows to use flexible .NET versions. (#431)\n\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2026-07-10T15:34:35-07:00",
          "tree_id": "c48ef649f6e63aac97c8ca098e144036c11f2ebc",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/c67eaaac0fda4afd21398dfaf385f1aa2bd8d692"
        },
        "date": 1783722936294,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 60291114.15,
            "unit": "ns",
            "range": "± 4254312.55591737"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 95455029.62121212,
            "unit": "ns",
            "range": "± 5771146.432415477"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "151d4ddbd8da6ed0d0c4b5871a0fe56dffa96aa7",
          "message": "Bump NUnit from 4.4.0 to 4.5.1 (#419)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit\n  dependency-version: 4.5.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: copilot-swe-agent[bot] <198982749+Copilot@users.noreply.github.com>\nCo-authored-by: benmwatson <9598598+benmwatson@users.noreply.github.com>",
          "timestamp": "2026-07-10T15:38:56-07:00",
          "tree_id": "facfbcc3413fdbaf8e90f9d5c2c944e394febb67",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/151d4ddbd8da6ed0d0c4b5871a0fe56dffa96aa7"
        },
        "date": 1783723254382,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58499323.75,
            "unit": "ns",
            "range": "± 156568.76031091087"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127855790.34831461,
            "unit": "ns",
            "range": "± 7059847.947766364"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0fbca21ab4e0ad38d212ce785e4109a370a5f1c1",
          "message": "Bump NUnit.Analyzers from 4.12.0 to 4.14.0 (#436)\n\n* Bump NUnit.Analyzers from 4.12.0 to 4.14.0\n\n---\nupdated-dependencies:\n- dependency-name: NUnit.Analyzers\n  dependency-version: 4.14.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* Remove obsolete use of Timeout attribute.\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2026-07-13T08:42:51-07:00",
          "tree_id": "eb0ec30e81c7d7f7fdf5e9167652090c3a51dc7e",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/0fbca21ab4e0ad38d212ce785e4109a370a5f1c1"
        },
        "date": 1783957638183,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58816431.71428572,
            "unit": "ns",
            "range": "± 241199.49489205264"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130644441.43,
            "unit": "ns",
            "range": "± 8533413.777138844"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d87c68175caf2c2c866cdfba258c38956c5937f4",
          "message": "Bump dotnet-sdk from 8.0.416 to 8.0.422 (#437)\n\nBumps [dotnet-sdk](https://github.com/dotnet/sdk) from 8.0.416 to 8.0.422.\n- [Release notes](https://github.com/dotnet/sdk/releases)\n- [Commits](https://github.com/dotnet/sdk/compare/v8.0.416...v8.0.422)\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-sdk\n  dependency-version: 8.0.422\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-13T11:05:17-07:00",
          "tree_id": "af337282ada3128a44ee68987b1b9b22a2f1f3d0",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/d87c68175caf2c2c866cdfba258c38956c5937f4"
        },
        "date": 1783966149958,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 58595833.333333336,
            "unit": "ns",
            "range": "± 286846.23602367943"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 129111845.59,
            "unit": "ns",
            "range": "± 7547871.826130074"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7aef035e282d955f3c442c5af6fa16010ecd07ca",
          "message": "Remove  net6.0 target in favor of net8.0 (#440)\n\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2026-07-13T13:49:00-07:00",
          "tree_id": "b0ecf287baae7f24423ca0d88133fd4a9c1d21c1",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/7aef035e282d955f3c442c5af6fa16010ecd07ca"
        },
        "date": 1783975792730,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 59195431.95698924,
            "unit": "ns",
            "range": "± 3346892.7078515287"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 93149738.27835052,
            "unit": "ns",
            "range": "± 5351182.942304482"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5520b0193c4df4022ea68290522e2540925c4a86",
          "message": "Bump Microsoft.SourceLink.GitHub from 10.0.300 to 10.0.301 (#442)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.301\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-15T10:54:38-07:00",
          "tree_id": "230733bd876d2a8a4aaa282034fd295025e9880e",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/5520b0193c4df4022ea68290522e2540925c4a86"
        },
        "date": 1784138142555,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 41020058.4,
            "unit": "ns",
            "range": "± 247109.64691286333"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130570144.07,
            "unit": "ns",
            "range": "± 8199447.757277715"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30b3df98cb2d5a737573ca84ba3d08db19866289",
          "message": "Bump dotnet-sdk from 8.0.422 to 8.0.423 (#441)\n\nBumps [dotnet-sdk](https://github.com/dotnet/sdk) from 8.0.422 to 8.0.423.\n- [Release notes](https://github.com/dotnet/sdk/releases)\n- [Commits](https://github.com/dotnet/sdk/compare/v8.0.422...v8.0.423)\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-sdk\n  dependency-version: 8.0.423\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-15T10:54:55-07:00",
          "tree_id": "97bbe7f17d96034c793040b39d5e5e4c7cae9721",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/30b3df98cb2d5a737573ca84ba3d08db19866289"
        },
        "date": 1784138160183,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 41017436.23076923,
            "unit": "ns",
            "range": "± 310380.5560609303"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130806858.09,
            "unit": "ns",
            "range": "± 8798993.880782206"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8c14fa19848f5f6f25444a13191a2579cc980bf",
          "message": "Bump actions/setup-dotnet from 5 to 6 (#444)\n\nBumps [actions/setup-dotnet](https://github.com/actions/setup-dotnet) from 5 to 6.\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-dotnet\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-16T09:36:53-07:00",
          "tree_id": "d9fa6e9bb9831bd33464ec827c843541b1232895",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/a8c14fa19848f5f6f25444a13191a2579cc980bf"
        },
        "date": 1784219867554,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 33273800,
            "unit": "ns",
            "range": "± 218583.31587125474"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 118799308.51219513,
            "unit": "ns",
            "range": "± 4241582.600924937"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4b8b973c1b2e96e3dbee21f23a0eb9d46e37f3af",
          "message": "Use trimming-safe EventSourcePrimitives for logging (#443)\n\n* Utilize .NET 8.0 trimming-safe EventSourcePrimitives for logging\n\n* Add IsTrimmable to csproj\n\n---------\n\nCo-authored-by: Simon Mattes <simon@skyseract.com>\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2026-07-16T09:37:29-07:00",
          "tree_id": "f0d64b8a168021d1d0b6e4d05d07daba20913ad5",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/4b8b973c1b2e96e3dbee21f23a0eb9d46e37f3af"
        },
        "date": 1784219955167,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56439615.692307696,
            "unit": "ns",
            "range": "± 116309.05559140313"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130317588.12,
            "unit": "ns",
            "range": "± 8487501.337893005"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4b23f6e5acdbe982fc80efeda6c738f11dd29781",
          "message": "Update version to 4.0.0-preview, update docs, remove NuGet bug workaround (#445)\n\n* Update CHANGES.md, change version to -preview. Update generatedocs.cmd to isntall tool if not found.\n\n* Remove nuget bug workaround. Mention in changes.md.\n\n* Add another PR link.\n\n---------\n\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2026-07-27T10:35:32-07:00",
          "tree_id": "9c948155aeaf99a7a92a8bcfa0e04bfd020bf141",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/4b23f6e5acdbe982fc80efeda6c738f11dd29781"
        },
        "date": 1785173795625,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 61501755.39726027,
            "unit": "ns",
            "range": "± 3050206.2584102526"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 106558953.27272727,
            "unit": "ns",
            "range": "± 5021766.93315365"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "scottlerch@gmail.com",
            "name": "Scott Lerch",
            "username": "scottlerch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6436162dcbe224ca884f1402a08e8df4a9fbd5e9",
          "message": "Guard finalizer against partial construction (#446) (#447)\n\nCo-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-08-10T09:29:29-07:00",
          "tree_id": "3f0939a1e6968732bb8b12a1be1ab622bb056bf7",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/6436162dcbe224ca884f1402a08e8df4a9fbd5e9"
        },
        "date": 1786379431628,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 40920013.36666667,
            "unit": "ns",
            "range": "± 234157.97886862216"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127704437.69,
            "unit": "ns",
            "range": "± 7990162.3853704175"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6fb4a901e1d01b1a8989bbc5abc9d256ed275d95",
          "message": "Bump Microsoft.SourceLink.GitHub from 10.0.301 to 10.0.400 (#448)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.400\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-13T10:04:27-07:00",
          "tree_id": "1a478c359f47b8bff49d4378d044e7b0480f1b1c",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/6fb4a901e1d01b1a8989bbc5abc9d256ed275d95"
        },
        "date": 1786640729848,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 25646964.05263158,
            "unit": "ns",
            "range": "± 566451.1721198407"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 80420068.19,
            "unit": "ns",
            "range": "± 4788994.523906554"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "151573964+danfiedler-msft@users.noreply.github.com",
            "name": "Dan Fiedler",
            "username": "danfiedler-msft"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4bf7fd79a12612462e9052680ad3b77051a12d9e",
          "message": "Pin GitHub Actions to full-length commit SHAs (#449)",
          "timestamp": "2026-08-20T09:46:49-07:00",
          "tree_id": "64a292829bf2fdb10ea0d370d62474ebd75068d8",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/4bf7fd79a12612462e9052680ad3b77051a12d9e"
        },
        "date": 1787244734207,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 21776285.307692308,
            "unit": "ns",
            "range": "± 156544.74933406134"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 68067306.31,
            "unit": "ns",
            "range": "± 5032732.088667122"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79a00b4b935730bc3a08d217d899fdcc4298fcc7",
          "message": "Bump dotnet-sdk from 8.0.423 to 8.0.424 (#450)\n\nBumps [dotnet-sdk](https://github.com/dotnet/sdk) from 8.0.423 to 8.0.424.\n- [Release notes](https://github.com/dotnet/sdk/releases)\n- [Commits](https://github.com/dotnet/sdk/compare/v8.0.423...v8.0.424)\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-sdk\n  dependency-version: 8.0.424\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-20T09:47:13-07:00",
          "tree_id": "af7bcdd09dd279c0fee9e2228d130a2be29807f7",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/79a00b4b935730bc3a08d217d899fdcc4298fcc7"
        },
        "date": 1787244739780,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 41160395,
            "unit": "ns",
            "range": "± 279001.408466747"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 133816908.92,
            "unit": "ns",
            "range": "± 8944594.56444747"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "62df1c9ba53a4be4299746b1ac9e77cb34879c9f",
          "message": "Bump Microsoft.NET.Test.Sdk from 18.6.0 to 18.9.0 (#451)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.9.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-20T11:00:11-07:00",
          "tree_id": "69234e7b6e5f1dc967c5d6b405de1cc60969223b",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/62df1c9ba53a4be4299746b1ac9e77cb34879c9f"
        },
        "date": 1787248903272,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 31780490.423076924,
            "unit": "ns",
            "range": "± 145089.80708826607"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 101073539.73,
            "unit": "ns",
            "range": "± 6690706.452140639"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8d693defb54eab84b0bd67f7e179d4c4b8052cb0",
          "message": "Update Nuget.config and DependaBot to use safe Microsoft NuGet proxy (#454)\n\n* Update Nuget.config and DependaBot to use safe Microsoft proxy for NuGet feed.\n\n* Revert NUnitTestAdaptor back to 6.2.0\n\n---------\n\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2026-09-01T08:52:21-07:00",
          "tree_id": "b2abfb66f7fbebf414ac3971995e3bd42d9f16f1",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/8d693defb54eab84b0bd67f7e179d4c4b8052cb0"
        },
        "date": 1788278012273,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 55344019.73076923,
            "unit": "ns",
            "range": "± 1933515.8669422918"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 90901872.33098592,
            "unit": "ns",
            "range": "± 4427769.335787207"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fad680daba5bd01469587a841407f8310c994253",
          "message": "Bump NUnit from 4.5.1 to 4.6.1 (#452)\n\n* Bump NUnit from 4.5.1 to 4.6.1\n\n---\nupdated-dependencies:\n- dependency-name: NUnit\n  dependency-version: 4.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* Bump NUnit from 4.5.1 to 4.6.1\n\n---\nupdated-dependencies:\n- dependency-name: NUnit\n  dependency-version: 4.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* Fix build errors\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2026-09-02T13:45:41-07:00",
          "tree_id": "c7b78a5953cce7eab0eb1d827f51150e1b622dd8",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/fad680daba5bd01469587a841407f8310c994253"
        },
        "date": 1788382017950,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56279069.083333336,
            "unit": "ns",
            "range": "± 51482.74529915706"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 128492324.06122449,
            "unit": "ns",
            "range": "± 7495400.944333878"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a616f83ce1c9f14113d47751718d39bf440301db",
          "message": "Bump NUnit3TestAdapter from 6.2.0 to 6.3.0 (#456)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit3TestAdapter\n  dependency-version: 6.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-02T13:56:38-07:00",
          "tree_id": "5b0877b78b85f8b8144da28a6a85f90839065f98",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/a616f83ce1c9f14113d47751718d39bf440301db"
        },
        "date": 1788382740751,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 64104231.925925925,
            "unit": "ns",
            "range": "± 2553200.694667987"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 106297782.7,
            "unit": "ns",
            "range": "± 5168266.561247354"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "02c7e8a7ea62f7edff1f422903c5b936e05d6a75",
          "message": "Bump github/codeql-action/analyze from 4.37.7 to 4.37.8 (#458)\n\n* Bump github/codeql-action/analyze from 4.37.7 to 4.37.8\n\nBumps [github/codeql-action/analyze](https://github.com/github/codeql-action) from 4.37.7 to 4.37.8.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/ff2f1c621b7f889edc0d3c761ac2e6a3f8cdb0dd...db488ddef3bf6cb639b32c2e9a7c0a7ea8271d28)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.37.8\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* Update CodeQL action versions to v4.37.8\n\n* Update CodeQL action versions in workflow\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Ben <benmwatson@users.noreply.github.com>",
          "timestamp": "2026-09-02T16:10:57-07:00",
          "tree_id": "435364df33cf20bf288a4776d2796a6001a58738",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/02c7e8a7ea62f7edff1f422903c5b936e05d6a75"
        },
        "date": 1788390731774,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56158621.571428575,
            "unit": "ns",
            "range": "± 240147.6719334022"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 131583139.87,
            "unit": "ns",
            "range": "± 8751918.813851412"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "778074d58b847c6abc61619226a1f64c7f543f3f",
          "message": "Bump github/codeql-action/init from 4.37.8 to 4.37.9 (#459)\n\n* Bump github/codeql-action/init from 4.37.8 to 4.37.9\n\nBumps [github/codeql-action/init](https://github.com/github/codeql-action) from 4.37.8 to 4.37.9.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/db488ddef3bf6cb639b32c2e9a7c0a7ea8271d28...cdf488f595d80d6e07e03d4674febd5ab45fa938)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.37.9\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* Upgrade CodeQL action versions\n\nUpdated CodeQL action versions from v4.37.8 to v4.37.9.\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Ben <benmwatson@users.noreply.github.com>",
          "timestamp": "2026-09-03T12:58:01-07:00",
          "tree_id": "17234236516653811ff334cbb5b1214e4927291a",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/778074d58b847c6abc61619226a1f64c7f543f3f"
        },
        "date": 1788465560211,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 40973181.14285714,
            "unit": "ns",
            "range": "± 189848.49687655078"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 137384612.72,
            "unit": "ns",
            "range": "± 11136946.376999456"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "adbb61658f6e6ac5407629b855f6acfa3837fa96",
          "message": "Bump Microsoft.SourceLink.GitHub from 10.0.400 to 10.0.401 (#464)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.401\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-10T16:03:56-07:00",
          "tree_id": "7a67e5b2348124151ac4ceaa62ca9109a19b7f8d",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/adbb61658f6e6ac5407629b855f6acfa3837fa96"
        },
        "date": 1789081503982,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56172624.71428572,
            "unit": "ns",
            "range": "± 346347.2031461245"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 136054159.72,
            "unit": "ns",
            "range": "± 12580763.908130733"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c867cd61da5ee3173041bdc5f498a7a1385873c1",
          "message": "Bump Microsoft.NET.Test.Sdk from 18.9.0 to 18.10.0 (#465)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.10.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-10T16:04:21-07:00",
          "tree_id": "84086fad0fb34b806d86f73dea11bc2fb3621891",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/c867cd61da5ee3173041bdc5f498a7a1385873c1"
        },
        "date": 1789081534812,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 31780888.769230768,
            "unit": "ns",
            "range": "± 198220.2585795886"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 102466302.75,
            "unit": "ns",
            "range": "± 6586574.162792085"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d78a69a862a18e8154d440e787b5490056569c6c",
          "message": "Bump github/codeql-action/autobuild from 4.37.9 to 4.38.0 (#468)\n\nBumps [github/codeql-action/autobuild](https://github.com/github/codeql-action) from 4.37.9 to 4.38.0.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/cdf488f595d80d6e07e03d4674febd5ab45fa938...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/autobuild\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-17T09:43:59-07:00",
          "tree_id": "63d57e064d0835aac8bfbb57470fc8490a9619a7",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/d78a69a862a18e8154d440e787b5490056569c6c"
        },
        "date": 1789663493378,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 55818765.333333336,
            "unit": "ns",
            "range": "± 966470.9250562559"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 129123274.2112676,
            "unit": "ns",
            "range": "± 6308081.845779121"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0851532ef2b7d3b0d00f32cd2e66ffd2c4ce2ab",
          "message": "Bump github/codeql-action/analyze from 4.37.9 to 4.38.0 (#469)\n\nBumps [github/codeql-action/analyze](https://github.com/github/codeql-action) from 4.37.9 to 4.38.0.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/cdf488f595d80d6e07e03d4674febd5ab45fa938...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-17T09:44:49-07:00",
          "tree_id": "cafea0b5926d55bc6f66f077328ea5fc34b01cee",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/d0851532ef2b7d3b0d00f32cd2e66ffd2c4ce2ab"
        },
        "date": 1789663555453,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 59376638.34146342,
            "unit": "ns",
            "range": "± 3122610.7002520617"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 93326355.56,
            "unit": "ns",
            "range": "± 4716377.389323289"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7cd798d79a2f355b85b64c35888c02f63c383333",
          "message": "Bump github/codeql-action/init from 4.37.9 to 4.38.0 (#470)\n\nBumps [github/codeql-action/init](https://github.com/github/codeql-action) from 4.37.9 to 4.38.0.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/cdf488f595d80d6e07e03d4674febd5ab45fa938...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-17T09:44:24-07:00",
          "tree_id": "8f5b8e71cbed90af6bf96243336fbce78d0b1846",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/7cd798d79a2f355b85b64c35888c02f63c383333"
        },
        "date": 1789663583338,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56371053.115384616,
            "unit": "ns",
            "range": "± 224373.2541984221"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 127412689.85483871,
            "unit": "ns",
            "range": "± 7205353.27056919"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4a3047d4372e2056915443c1d895d1b73c91fd88",
          "message": "Bump Microsoft.NET.Test.Sdk from 18.10.0 to 18.10.1 (#467)\n\n---\nupdated-dependencies:\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.10.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-17T09:45:14-07:00",
          "tree_id": "333a3eef43a0bba63d1c265f176dd214d411db80",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/4a3047d4372e2056915443c1d895d1b73c91fd88"
        },
        "date": 1789663588036,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 31949215.615384616,
            "unit": "ns",
            "range": "± 328566.1104038624"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 104839131.06,
            "unit": "ns",
            "range": "± 6808246.755717076"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aaa28bb8bf6f636efb902e7a0514c18179ad7d43",
          "message": "Bump dotnet-sdk from 8.0.424 to 8.0.425 (#466)\n\nBumps [dotnet-sdk](https://github.com/dotnet/sdk) from 8.0.424 to 8.0.425.\n- [Release notes](https://github.com/dotnet/sdk/releases)\n- [Commits](https://github.com/dotnet/sdk/compare/v8.0.424...v8.0.425)\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-sdk\n  dependency-version: 8.0.425\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-17T09:45:45-07:00",
          "tree_id": "438f738469bd1bf0ff0fd5d71352eea502e69b04",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/aaa28bb8bf6f636efb902e7a0514c18179ad7d43"
        },
        "date": 1789663611355,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 31824865.92857143,
            "unit": "ns",
            "range": "± 229277.17556954586"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 101124731.02,
            "unit": "ns",
            "range": "± 6548211.940817607"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc451e0b7844f868532380cc4b16a337d3c9571d",
          "message": "Bump NUnit.Analyzers from 4.14.0 to 4.15.0 (#471)\n\n---\nupdated-dependencies:\n- dependency-name: NUnit.Analyzers\n  dependency-version: 4.15.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T08:41:56-07:00",
          "tree_id": "855f27d4914ac1fdafaad30db0baeb8c1895a527",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/cc451e0b7844f868532380cc4b16a337d3c9571d"
        },
        "date": 1790264593986,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 31801359.916666668,
            "unit": "ns",
            "range": "± 152007.69868748475"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 103084935.85,
            "unit": "ns",
            "range": "± 6888056.646973789"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "49341101c92adab14a56df4952c0990b8f4e390d",
          "message": "Bump rhysd/github-action-benchmark from 1.22.1 to 1.22.2 (#472)\n\nBumps [rhysd/github-action-benchmark](https://github.com/rhysd/github-action-benchmark) from 1.22.1 to 1.22.2.\n- [Release notes](https://github.com/rhysd/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/rhysd/github-action-benchmark/compare/52576c92bccf6ac60c8223ec7eb2565637cae9ba...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\n---\nupdated-dependencies:\n- dependency-name: rhysd/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T09:22:53-07:00",
          "tree_id": "44904465b3c934e7f9835875e56d514f553b5f34",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/49341101c92adab14a56df4952c0990b8f4e390d"
        },
        "date": 1790267067645,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56458603.78571428,
            "unit": "ns",
            "range": "± 252757.5695386874"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126555918.88607594,
            "unit": "ns",
            "range": "± 6576487.317023206"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1cd98538a2e09655f82484221f770ae53a9a8115",
          "message": "Bump github/codeql-action/init from 4.38.0 to 4.38.3 (#478)\n\nBumps [github/codeql-action/init](https://github.com/github/codeql-action) from 4.38.0 to 4.38.3.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...24c54180a607b1449ed407dd24f251e4e9147c8d)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T09:40:58-07:00",
          "tree_id": "cf80e1c58cd0711e0b69dca3f73e83f2dea41019",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/1cd98538a2e09655f82484221f770ae53a9a8115"
        },
        "date": 1792082522402,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 57151053.571428575,
            "unit": "ns",
            "range": "± 694496.5374332982"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126878050.63043478,
            "unit": "ns",
            "range": "± 7134939.419378338"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "40793aa0e642137aaa76ccf0df5dac03c2b0fb35",
          "message": "Bump github/codeql-action/analyze from 4.38.0 to 4.38.3 (#477)\n\nBumps [github/codeql-action/analyze](https://github.com/github/codeql-action) from 4.38.0 to 4.38.3.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...24c54180a607b1449ed407dd24f251e4e9147c8d)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T09:41:24-07:00",
          "tree_id": "902f1f3df5fa7e3c94e80727359697803cd7e996",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/40793aa0e642137aaa76ccf0df5dac03c2b0fb35"
        },
        "date": 1792082549929,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 41315081.78571428,
            "unit": "ns",
            "range": "± 195871.00848514822"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130361466.17,
            "unit": "ns",
            "range": "± 8201013.80028477"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "609ff832daf9569a844e3c41038a5d933c90a0f5",
          "message": "Bump actions/upload-artifact from 7.0.1 to 7.0.2 (#479)\n\nBumps [actions/upload-artifact](https://github.com/actions/upload-artifact) from 7.0.1 to 7.0.2.\n- [Release notes](https://github.com/actions/upload-artifact/releases)\n- [Commits](https://github.com/actions/upload-artifact/compare/043fb46d1a93c77aae656e7c1c64a875d1fc6a0a...cf430e030ddbb5b0abf93d22962f4752f3646cd9)\n\n---\nupdated-dependencies:\n- dependency-name: actions/upload-artifact\n  dependency-version: 7.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T09:41:39-07:00",
          "tree_id": "6361e16ac91eef8503924b92f12e8c2a6a9043b3",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/609ff832daf9569a844e3c41038a5d933c90a0f5"
        },
        "date": 1792082555845,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 21614093.846153848,
            "unit": "ns",
            "range": "± 176326.98488548966"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 68193058.99,
            "unit": "ns",
            "range": "± 5115694.3958987845"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bfe2a38d3a49583f136b04ad3ded49f1eb7b0e2b",
          "message": "Bump github/codeql-action/autobuild from 4.38.0 to 4.38.3 (#476)\n\nBumps [github/codeql-action/autobuild](https://github.com/github/codeql-action) from 4.38.0 to 4.38.3.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...24c54180a607b1449ed407dd24f251e4e9147c8d)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/autobuild\n  dependency-version: 4.38.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T09:42:04-07:00",
          "tree_id": "9e5a8b43a3d626c8752a994e1a4805dc6c39dd29",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/bfe2a38d3a49583f136b04ad3ded49f1eb7b0e2b"
        },
        "date": 1792082595851,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56052087.35714286,
            "unit": "ns",
            "range": "± 551414.9136583655"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 126788574.89772727,
            "unit": "ns",
            "range": "± 6972130.9583350895"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44ff44c5c1c2f886c036de31a0b9e839d870c3b6",
          "message": "Bump dotnet-sdk from 8.0.425 to 8.0.426 (#480)\n\nBumps [dotnet-sdk](https://github.com/dotnet/sdk) from 8.0.425 to 8.0.426.\n- [Release notes](https://github.com/dotnet/sdk/releases)\n- [Commits](https://github.com/dotnet/sdk/compare/v8.0.425...v8.0.426)\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-sdk\n  dependency-version: 8.0.426\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T11:34:04-07:00",
          "tree_id": "838fd8486c2a999c68d80a7967ac401f3e558cb3",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/44ff44c5c1c2f886c036de31a0b9e839d870c3b6"
        },
        "date": 1793126134272,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56521088,
            "unit": "ns",
            "range": "± 294113.3367422611"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 130669174.02,
            "unit": "ns",
            "range": "± 8333978.274541596"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81cbdadd75580c2c27ec61d16d70941eac788bad",
          "message": "Bump github/codeql-action/autobuild from 4.38.3 to 4.39.0 (#483)\n\nBumps [github/codeql-action/autobuild](https://github.com/github/codeql-action) from 4.38.3 to 4.39.0.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/24c54180a607b1449ed407dd24f251e4e9147c8d...6f2ac81f5cd81fe351a197ba0b00d91d03cd2aee)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/autobuild\n  dependency-version: 4.39.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T11:34:53-07:00",
          "tree_id": "37ed20a1e75cde4c1366e326253bfb1a0ffb5b5a",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/81cbdadd75580c2c27ec61d16d70941eac788bad"
        },
        "date": 1793126151543,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 66664727.797619045,
            "unit": "ns",
            "range": "± 3577442.989122871"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 113799018.42307693,
            "unit": "ns",
            "range": "± 3068044.251784216"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec34b43ec6860dcc8257f88fbd817885179bc541",
          "message": "Bump github/codeql-action/analyze from 4.38.3 to 4.39.0 (#482)\n\nBumps [github/codeql-action/analyze](https://github.com/github/codeql-action) from 4.38.3 to 4.39.0.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/24c54180a607b1449ed407dd24f251e4e9147c8d...6f2ac81f5cd81fe351a197ba0b00d91d03cd2aee)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T11:35:18-07:00",
          "tree_id": "8f0a0928c4ca9305161e0e7a76db07696fde6ecd",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/ec34b43ec6860dcc8257f88fbd817885179bc541"
        },
        "date": 1793126179091,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 56268484.571428575,
            "unit": "ns",
            "range": "± 158679.7794406731"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 128462987.06521739,
            "unit": "ns",
            "range": "± 7226112.795896396"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4ea46faac56e7bf5a8e77c69de2752613ce2c8d",
          "message": "Bump github/codeql-action/init from 4.38.3 to 4.39.0 (#481)\n\nBumps [github/codeql-action/init](https://github.com/github/codeql-action) from 4.38.3 to 4.39.0.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/24c54180a607b1449ed407dd24f251e4e9147c8d...6f2ac81f5cd81fe351a197ba0b00d91d03cd2aee)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T11:34:31-07:00",
          "tree_id": "8532e6815eee77da98f7e4432bcf6cc7ca109f6b",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/a4ea46faac56e7bf5a8e77c69de2752613ce2c8d"
        },
        "date": 1793126222817,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 20698804.5,
            "unit": "ns",
            "range": "± 42773.63907439566"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 65101880.27,
            "unit": "ns",
            "range": "± 4685033.454544506"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "benmwatson@users.noreply.github.com",
            "name": "Ben",
            "username": "benmwatson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e4f9a2594930e2fdc877d20e9e81c2caf60706f3",
          "message": "Finalize RMS 4.0.1; remove preview tag; update CHANGES.md (#484)\n\nCo-authored-by: Ben Watson <bewatson@microsoft.com>",
          "timestamp": "2026-10-28T08:44:12-07:00",
          "tree_id": "a5769617ca528ac1f61c126c966a1fb6dce59b80",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/e4f9a2594930e2fdc877d20e9e81c2caf60706f3"
        },
        "date": 1793202306597,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 22553475.4,
            "unit": "ns",
            "range": "± 288083.63582493586"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 71756402.2020202,
            "unit": "ns",
            "range": "± 6317127.957194848"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c4a16b5e4fff305807dec1c587f2396f0b30edf1",
          "message": "Bump dotnet-sdk from 8.0.426 to 8.0.427 (#485)\n\nBumps [dotnet-sdk](https://github.com/dotnet/sdk) from 8.0.426 to 8.0.427.\n- [Release notes](https://github.com/dotnet/sdk/releases)\n- [Commits](https://github.com/dotnet/sdk/compare/v8.0.426...v8.0.427)\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-sdk\n  dependency-version: 8.0.427\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-28T13:43:08-07:00",
          "tree_id": "1b44144fc434a908722c6a1607f296e61bd67c8b",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/c4a16b5e4fff305807dec1c587f2396f0b30edf1"
        },
        "date": 1793220290981,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 64670318.166666664,
            "unit": "ns",
            "range": "± 2728023.047638614"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 104756074.6625,
            "unit": "ns",
            "range": "± 5467206.261762221"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "06903c0e7b965f4ff35748baba7aa0ccf791d10b",
          "message": "Bump actions/setup-dotnet from 6.0.0 to 6.1.0 (#492)\n\nBumps [actions/setup-dotnet](https://github.com/actions/setup-dotnet) from 6.0.0 to 6.1.0.\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-03T08:54:23-08:00",
          "tree_id": "31a9f23ebc99d8390fe06f09edd57ca4d02f75d5",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/06903c0e7b965f4ff35748baba7aa0ccf791d10b"
        },
        "date": 1796316915876,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 24528615.466666665,
            "unit": "ns",
            "range": "± 202886.91199457704"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 69901976.15151516,
            "unit": "ns",
            "range": "± 5374956.874032846"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3eca101d06301c6ad4223cb99cae65e440653d4",
          "message": "Bump dotnet-sdk from 8.0.427 to 8.0.428 (#493)\n\nBumps [dotnet-sdk](https://github.com/dotnet/sdk) from 8.0.427 to 8.0.428.\n- [Release notes](https://github.com/dotnet/sdk/releases)\n- [Commits](https://github.com/dotnet/sdk/compare/v8.0.427...v8.0.428)\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-sdk\n  dependency-version: 8.0.428\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-03T08:54:48-08:00",
          "tree_id": "bb807538bd97d9c8de6f41b0af4f40a0ddbcdacf",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/b3eca101d06301c6ad4223cb99cae65e440653d4"
        },
        "date": 1796316955295,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 33221315,
            "unit": "ns",
            "range": "± 197461.10689839267"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 118492479.78301887,
            "unit": "ns",
            "range": "± 4887055.913326556"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9985727e6ca12bb583bb0db6fa8ed98e044957bb",
          "message": "Bump github/codeql-action/analyze from 4.39.0 to 4.39.5 (#494)\n\nBumps [github/codeql-action/analyze](https://github.com/github/codeql-action) from 4.39.0 to 4.39.5.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/6f2ac81f5cd81fe351a197ba0b00d91d03cd2aee...915412ff23e8b7659517e607487dbeae018f2934)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-03T08:55:18-08:00",
          "tree_id": "cacae7cc0575b47cad6e8777893b06bbb32f92f8",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/9985727e6ca12bb583bb0db6fa8ed98e044957bb"
        },
        "date": 1796316998741,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 55553155.7,
            "unit": "ns",
            "range": "± 13492777.647618879"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 108188706.31333333,
            "unit": "ns",
            "range": "± 5456385.152542917"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb68dbed3fd2d4d3c67cfa9bf696eca24ed411f6",
          "message": "Bump github/codeql-action/init from 4.39.0 to 4.39.5 (#496)\n\nBumps [github/codeql-action/init](https://github.com/github/codeql-action) from 4.39.0 to 4.39.5.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/6f2ac81f5cd81fe351a197ba0b00d91d03cd2aee...915412ff23e8b7659517e607487dbeae018f2934)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-03T08:55:53-08:00",
          "tree_id": "85586f6fa252128a8af34240e7800213f6db3e9f",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/bb68dbed3fd2d4d3c67cfa9bf696eca24ed411f6"
        },
        "date": 1796317035658,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 26019585.14285714,
            "unit": "ns",
            "range": "± 337326.37459858396"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 82852991.81,
            "unit": "ns",
            "range": "± 6673319.468290226"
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
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2340a0f5fae92519d956b4e35e5a959b7a752df2",
          "message": "Bump github/codeql-action/autobuild from 4.39.0 to 4.39.5 (#495)\n\nBumps [github/codeql-action/autobuild](https://github.com/github/codeql-action) from 4.39.0 to 4.39.5.\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/6f2ac81f5cd81fe351a197ba0b00d91d03cd2aee...915412ff23e8b7659517e607487dbeae018f2934)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/autobuild\n  dependency-version: 4.39.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-03T08:56:18-08:00",
          "tree_id": "1858c318d7b7f1e56f0af57c297261fb1233fd16",
          "url": "https://github.com/microsoft/Microsoft.IO.RecyclableMemoryStream/commit/2340a0f5fae92519d956b4e35e5a959b7a752df2"
        },
        "date": 1796317037198,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "BenchmarkTests.WriteTest.WriteByte",
            "value": 32056144.42857143,
            "unit": "ns",
            "range": "± 122344.35519260586"
          },
          {
            "name": "BenchmarkTests.WriteTest.WriteSpan",
            "value": 102845313.42,
            "unit": "ns",
            "range": "± 7362222.359226284"
          }
        ]
      }
    ]
  }
}