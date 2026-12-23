'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "8778f868c4d30c6b82a897675316ef54",
"assets/AssetManifest.bin.json": "f6adf4e5755f7bd9ba434f55ec8ea3bb",
"assets/AssetManifest.json": "deb623d29fb34e327e4703eab19fb5d3",
"assets/assets/data/dualar.json": "2852ba26f06d17128114eb17530ef423",
"assets/assets/data/esma.json": "6c4612b54bd2f0b5d6e54204b392524d",
"assets/assets/data/kuran_reels.json": "1aa1aa6d33d977e24ec1508e4345d0a1",
"assets/assets/data/ogren.json": "32230f0b42b5a9cff508a0cf39371550",
"assets/assets/data/soz_reels.json": "1df75520845886bf00cb848def332eaf",
"assets/assets/fonts/Amiri-Regular.ttf": "5801fed976868a25cb76c6969c7d46bd",
"assets/assets/fonts/AmiriQuran.ttf": "467332b2f8d94d79d936a75fc9922794",
"assets/assets/fonts/AmiriQuran_OFL.txt": "9c6e80ec3a9d082409984e19c9910345",
"assets/assets/fonts/Nunito-Bold.ttf": "c133c0b8cd169e7798d0cd239477cf32",
"assets/assets/fonts/Nunito-ExtraBold.ttf": "2b1bb82750274fc2d1043bf3891cb531",
"assets/assets/fonts/Nunito-Medium.ttf": "04058d9f3583d30ece037e060c5b9721",
"assets/assets/fonts/Nunito-Regular.ttf": "f04f0e9ff969fd52a75deade3a9761cd",
"assets/assets/fonts/Nunito-SemiBold.ttf": "b1364260246b29fd9393a1a071f3af61",
"assets/assets/fonts/PlayfairDisplay-Bold.ttf": "f083d3d233c60977fde5d857afec24e8",
"assets/assets/fonts/PlayfairDisplay-Medium.ttf": "5a11632ed293fcfcc40970c2b22c858f",
"assets/assets/kuran/1.json": "aebb077d13b9abcd1203f23760066728",
"assets/assets/kuran/10.json": "6433766dc886157bf5b8d3d59325c734",
"assets/assets/kuran/100.json": "428ab7f146b7eef9f713eaaa9631ccab",
"assets/assets/kuran/101.json": "27e2d9f28c6571e85b3090ad2fa1e131",
"assets/assets/kuran/102.json": "cd042250d88f9a7d9ee321c122a637bb",
"assets/assets/kuran/103.json": "74f0ecd46f4f26395c5e7916f0ae42e6",
"assets/assets/kuran/104.json": "5bbfc35f29bc25843f316913476ff0a1",
"assets/assets/kuran/105.json": "e3140753a24f11a83e0110fdbc7207b9",
"assets/assets/kuran/106.json": "e5be5d9dbae590415434c182e75e98d9",
"assets/assets/kuran/107.json": "8b9cdf7cf60d55c8ab7289fe93f688cd",
"assets/assets/kuran/108.json": "69d2c1a99b4431c0ed518c7207cb561c",
"assets/assets/kuran/109.json": "b4a859c04bf53fc922e13ab122f6a713",
"assets/assets/kuran/11.json": "4d010df75513b6cd5ab8a5dcd987006d",
"assets/assets/kuran/110.json": "a74aec289a606af4755b80d8b0445c44",
"assets/assets/kuran/111.json": "1dfbdc434a425dad6027b08449224405",
"assets/assets/kuran/112.json": "a60da540d723a548810dbb644d5dc1fa",
"assets/assets/kuran/113.json": "b0fca72893809032f73df5a57a684132",
"assets/assets/kuran/114.json": "06a0cc72e0569a1f8665acfcd6d84497",
"assets/assets/kuran/12.json": "184ae6618bcfdee39ac2af74919abd59",
"assets/assets/kuran/13.json": "da0afdb51dc59dd1c8a4fe2490fc9079",
"assets/assets/kuran/14.json": "d5159d05a8fa454f4b56c4555f20be12",
"assets/assets/kuran/15.json": "348c9b1f54460c5430404d7e609f97ac",
"assets/assets/kuran/16.json": "d313bccb8a16e40b795fc48aa131dfbf",
"assets/assets/kuran/17.json": "8bf1db64136475e97a8fdc4267cc08bf",
"assets/assets/kuran/18.json": "168a52e913fb16d0c2f2d864357a4af3",
"assets/assets/kuran/19.json": "159f49e2b6bdbc19bbd79e0a27e1ceb4",
"assets/assets/kuran/2.json": "252dc56c61afc6787cab60a245a07e5b",
"assets/assets/kuran/20.json": "066e042ad578d94c665d8ca6ebd17fba",
"assets/assets/kuran/21.json": "3663d00b28e6b9a1eaa6a4672c1db983",
"assets/assets/kuran/22.json": "1b0c0af97b5fb0744cf0ed2e393d05a0",
"assets/assets/kuran/23.json": "46d122f6e0db13faa913359519da76ba",
"assets/assets/kuran/24.json": "4cb770779eff7c21457746f3aed41119",
"assets/assets/kuran/25.json": "0e95a3eb511082b982a002e0fb81b41c",
"assets/assets/kuran/26.json": "0de69d864ebed90c764f0af6803f78d3",
"assets/assets/kuran/27.json": "29b3589e9784f29ca911756328dfb8fe",
"assets/assets/kuran/28.json": "0fd8fe10f9a998c92379f10e38e4a5c2",
"assets/assets/kuran/29.json": "f35e7a758e66e4dc6e6f8a2208f49a3d",
"assets/assets/kuran/3.json": "d107db8ed342c190e8ae88e58658304b",
"assets/assets/kuran/30.json": "5389fb980a6ccf1bf8e5337bebc30e28",
"assets/assets/kuran/31.json": "43c034628ff01d21004f5b95e9d88d0c",
"assets/assets/kuran/32.json": "074f3e988dc5dc6fc09b6bf7cfa28957",
"assets/assets/kuran/33.json": "3e8956c698b33a4868947b06c5ac393f",
"assets/assets/kuran/34.json": "5e4f612f85e9e78adf0cf6dce5f90bbe",
"assets/assets/kuran/35.json": "4a7c0a392fac95b527c0d07f2950ce43",
"assets/assets/kuran/36.json": "14da65ec97b67064002229efb995a3bb",
"assets/assets/kuran/37.json": "239e1c700b80e89df87095cada07ed37",
"assets/assets/kuran/38.json": "8550d73b05cc44e7ea152bedcb8af416",
"assets/assets/kuran/39.json": "1e4f2e243da50a6908653dee1ecc7519",
"assets/assets/kuran/4.json": "90a2ecdb608ce213b34c034d1c2f7904",
"assets/assets/kuran/40.json": "db8217e93a8fdfca635e156f87c769a9",
"assets/assets/kuran/41.json": "6bc974b7cfc67f8b03b43118189849f3",
"assets/assets/kuran/42.json": "4236eb2ba74703bdca928363d10fd0d6",
"assets/assets/kuran/43.json": "e5428cdd6b97e9eef72f0e406e112530",
"assets/assets/kuran/44.json": "a2ad61d0dfabd6c3a6ac7b0389b3f92f",
"assets/assets/kuran/45.json": "975d037be50fa81f9c10bab9d0fa3693",
"assets/assets/kuran/46.json": "730c25c6105f79d17efd496133c64d22",
"assets/assets/kuran/47.json": "c9bb777e9e965d962a63aa48ed104d84",
"assets/assets/kuran/48.json": "4f15abebeb6c762a30ea803d80b7112d",
"assets/assets/kuran/49.json": "5b3433f6568ab0faeedad5253ca7eaf6",
"assets/assets/kuran/5.json": "e8720adddebf2a09828c725c8e45b574",
"assets/assets/kuran/50.json": "5242eeef88f5abe11122749d74f78e89",
"assets/assets/kuran/51.json": "93f8545a449b2215c29ce9c8aeed0fd0",
"assets/assets/kuran/52.json": "6e3972a4e29cdeb42f3155047f3a26e9",
"assets/assets/kuran/53.json": "831eb2f4f0c62268ef9a3beb563c4562",
"assets/assets/kuran/54.json": "27e8304647415533efa532bf26568695",
"assets/assets/kuran/55.json": "40a2a32d0b84ced4741ba71049bdaf9b",
"assets/assets/kuran/56.json": "e56de734140f5df9dc391d6bce0fc1c8",
"assets/assets/kuran/57.json": "eb25df3f43ae5ff24c827fd58aae52e0",
"assets/assets/kuran/58.json": "cd0095455674494f1c3a04269066b51d",
"assets/assets/kuran/59.json": "d5a9cf0783485665cc5ea9238be2e1e5",
"assets/assets/kuran/6.json": "be904324caf8889dff2acd369d6793f6",
"assets/assets/kuran/60.json": "8540c8d47048650659e350dc046c1d93",
"assets/assets/kuran/61.json": "cc05e8c266ec4c3f38dc7ee8886f0bc9",
"assets/assets/kuran/62.json": "5eb6f73b85f5835d0f76054769474016",
"assets/assets/kuran/63.json": "fb01883628b8c123da6357691415f178",
"assets/assets/kuran/64.json": "af564420f055bbf8bc53da17706f7339",
"assets/assets/kuran/65.json": "e5520934abc73e6c5d182b5a2612bb15",
"assets/assets/kuran/66.json": "9951d2e6684a86250202105fd3f52984",
"assets/assets/kuran/67.json": "426fc6e323a17604056a4c2aed2a14d7",
"assets/assets/kuran/68.json": "15fbd902ccf7381ad141866b19f06573",
"assets/assets/kuran/69.json": "962b30ac093f6b6c2be7e3bb41245d47",
"assets/assets/kuran/7.json": "f55573ff2648dfdcb014d336892e65c2",
"assets/assets/kuran/70.json": "336fe1dda72ab05841f3c70e3c60fbec",
"assets/assets/kuran/71.json": "9b92534d5126a428c5694f408f22c5eb",
"assets/assets/kuran/72.json": "3d36c0588aa06b408d6f76a0d7c7b18c",
"assets/assets/kuran/73.json": "b7c1462f0cff672d37b068b89d8538f6",
"assets/assets/kuran/74.json": "a2cb4503441e72edd88209911d7aa4cd",
"assets/assets/kuran/75.json": "7f3b3283ea091028a5dc7d45414d8840",
"assets/assets/kuran/76.json": "37646cee52b8cdbdec8434cf40377926",
"assets/assets/kuran/77.json": "287c20e65621c6b0bb04ded6e7df61d2",
"assets/assets/kuran/78.json": "4a56406185d77822d696d93860a31a70",
"assets/assets/kuran/79.json": "3e523d21d7aa479625c15506e0a88bb9",
"assets/assets/kuran/8.json": "18d50875f5c9beee5953abb639f125e1",
"assets/assets/kuran/80.json": "2ed408d300dda734ac53ad33548211f9",
"assets/assets/kuran/81.json": "dfc2c01d8ec0c96789694abae0be3a6c",
"assets/assets/kuran/82.json": "dd94ccca0e33d1e1e859ffce2665c8d7",
"assets/assets/kuran/83.json": "3a0a0092d65a9109976d2d3a3983a4b7",
"assets/assets/kuran/84.json": "6fb3877890fb7c3dbf6cce8bac026f1f",
"assets/assets/kuran/85.json": "a791c2e9f0086a1e91d67b4edbb1e4a3",
"assets/assets/kuran/86.json": "bb99eb46c5f3dc0b8cac19c8a14051c8",
"assets/assets/kuran/87.json": "0242161288b14d7203137002827dc176",
"assets/assets/kuran/88.json": "d2ea24984366cf60ddfae9711d9d4367",
"assets/assets/kuran/89.json": "349da572c175361188ca8dcf4158afe4",
"assets/assets/kuran/9.json": "057e0db90177f40c780b720cca6108fb",
"assets/assets/kuran/90.json": "2dfd199e8663c3fba035a00de24c9cef",
"assets/assets/kuran/91.json": "e9f2aaf722015f6d4eac982448f5638c",
"assets/assets/kuran/92.json": "9b0ee9ff341d39f73c04cc196951aca0",
"assets/assets/kuran/93.json": "f09db10680a9a2a3e2f0174dc679390d",
"assets/assets/kuran/94.json": "2a46f02064d68d2de0a539b92a00d893",
"assets/assets/kuran/95.json": "a508bb709b071d302364df87374fbce1",
"assets/assets/kuran/96.json": "7945efd6c124d25fa54172e2f80f1749",
"assets/assets/kuran/97.json": "ad3097cd5c85d11052a53630147cb85f",
"assets/assets/kuran/98.json": "3cd2ff87dc6c4edeeac83212b87bd87b",
"assets/assets/kuran/99.json": "b9b385dd9381af8744a3564396bb879f",
"assets/assets/videolar/BENI_OKU.txt": "6cda76f750668b4864050406188c931e",
"assets/FontManifest.json": "9ba7641b64bcd324e312bc34c2f69e0d",
"assets/fonts/MaterialIcons-Regular.otf": "263d9fc79fc00710f6b594535f2ab1d4",
"assets/NOTICES": "3b8179cbac6e4742af09b7afd1d1a0b7",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "ad1f15e0c739ea4dfc9df90e6f8c10fc",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "9bd6ce9f6554d79fb300307493b98410",
"icons/Icon-192.png": "16b7847755162a593d5ab4533152cce9",
"icons/Icon-512.png": "e50d0edaec93e9fb113e1f7bb4b4795b",
"icons/Icon-maskable-192.png": "fafccf6d7894f46e6446b2e68f94bfe9",
"icons/Icon-maskable-512.png": "b3c064ac1a181f0154e8547b2d358992",
"index.html": "cb57bdd80c6511afd7b6dc100e5afc54",
"/": "cb57bdd80c6511afd7b6dc100e5afc54",
"main.dart.js": "35eebc4d0bb359a0fd2b91f78a04677a",
"manifest.json": "caf0fd3fb1e84eb5158477bd5e691c62",
"version.json": "d32fcf547f4237859ae2609cef0d2494"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
