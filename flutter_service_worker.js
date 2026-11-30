'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"guide/index.html": "dae2eb60da84661cff3d56c300000c1c",
"reading/prayer/index.html": "58867f253fd012c8d3bb2e0f92ff9ff9",
"reading/library/index.html": "30f9361fef14d1c2af126f3f623d5351",
"reading/quran/index.html": "8f77efc2792f69e1ff51a35aced17487",
"reading/hadith/index.html": "8fcc5c31e29b10c5d14e9255f8686549",
"flutter_bootstrap.js": "5c254cb5bc477fa15f1c44ee9f385e04",
"version.json": "5197b2ba77d00e9f4b15aad2cd95edce",
"contact/index.html": "b2cbfafb70e1cb0f66469ceb3cc2a589",
"index.html": "29709fcc5f6e15095ac87e521dd5a150",
"/": "29709fcc5f6e15095ac87e521dd5a150",
"privacy/index.html": "e3ee77b865274069adfcecb6be4b27fc",
"images/banner.jpg": "125eee0e193b66ab27df96fc5259030c",
"images/logo.png": "5f0781e137f5ae402064e195fe8679ae",
"main.dart.js": "2537d2d8c6eaf91214afaf5ca9b4bf8c",
"ads.txt": "2b6807f34bdff7486dbc9a3f882420cc",
"terms/index.html": "7f4dfa99d2ddb30595c6a3dc49956d80",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"about/index.html": "21d1dbb01aacfb5fdfe5795964e4e304",
"favicon.png": "ae5671f3ce1d6aaf84744e8c4c2ae5ea",
"amp/index.html": "e4b66c6a3aaa24c984b8dbcb3a37a4c6",
"icons/Icon-192.png": "75709580bf2d20bd01993873602a9b9e",
"icons/Icon-maskable-192.png": "75709580bf2d20bd01993873602a9b9e",
"icons/Icon-maskable-512.png": "47445c790e4f758c6b03ca9afaeb4ded",
"icons/Icon-512.png": "47445c790e4f758c6b03ca9afaeb4ded",
"manifest.json": "7169630290aab87c61d0640fd7ab32c9",
"sitemap.xml": "d5706da66a9ff6325d6cdaebe8eed9bf",
"site.css": "9e317a741786d4f6525b55169ab3fcca",
"robots.txt": "aebe27012da5bc0aa8ac7c4f13d306e8",
".git/index.lock": "d41d8cd98f00b204e9800998ecf8427e",
".git/config": "d12651d63a785d79388ba36243930a92",
".git/objects/61/7d1174e0dbb0c640a15e0cd119e1a0a2befbb3": "5f0b8777b6eafb04ae4ea995620b932d",
".git/objects/61/26b9d5447ec82f9840ea259c2bc2c59c1bd941": "d754dc42f56dbb6ad91dfa23fa21d5c8",
".git/objects/0d/7e644ec22788ede74699893401d47eb3ba178e": "26b570a9072629040c743ff02d611f2d",
".git/objects/0d/724f6971765445f69208f152bc974df3d4c381": "14782564f6884d1beca121558b044460",
".git/objects/95/dcd36acd25827f486b08c073d37cab1ed12e33": "7eb3b04e1821bc55232e67c9a6edff07",
".git/objects/95/ba16b5b6029a002c46e348945244fdfb230422": "f53f38def10dede8d14cc69a60927cea",
".git/objects/95/d6e9f634463af2685cce637638296e636c7627": "0c0f64e320fa835c031dc652f54f129a",
".git/objects/59/380f68eee2fd507385814afae9a20f1a013668": "cab7b8847d028747f15b0ab2b6b63578",
".git/objects/59/db123d367be7c46cb89a3ea5fe53649e2b1897": "6e58ab6c7612e5036d740027161f7c0d",
".git/objects/92/4205a8578da9fce1f1f313f0656a17ea16b61c": "ead531d1b8394a2edb860a2744fd281d",
".git/objects/92/4e0a42eb2333bf7767d551c0394ca17f17534e": "e694139ead78938ecb0397418c66f840",
".git/objects/0c/ef0602e5c454411cf7c99b483094353db5f8fd": "7d21c6ec322a820895b7111a1ba004fc",
".git/objects/0c/b74b7d45714f757aaff3d62e312ed47c05bd0a": "a7f04b99a99d198eb377685017db7113",
".git/objects/0c/305ecf4caf81f62b382f559150b42021edf03c": "9124be775c1f47e075839a0510c26bf5",
".git/objects/0c/f6b8c8fcf8a9f011122eab06fe6fe48ca8345e": "6f0beddb7feea1853fa6db638d8ad795",
".git/objects/66/d6cfebcbe88ff65c8b43855a5edf2f3bb81755": "6f457d6c081816fa68fd7972293e2357",
".git/objects/66/9093f83eed459d0073035380a353b70476d2b3": "24efc559f24d7e303e14383145334bbc",
".git/objects/3e/f9f40a1a1e3b7f603b5c7890d668dfb1c04ad9": "ff41a066a13983a8b0692f0e4cb6eef4",
".git/objects/50/3b37d5851f9b4b6cff25812f2974a2c2831e6d": "4bea4d4170c6ccea43c11adafd37395f",
".git/objects/68/5442228180143f5e568aea59db26be090bccc8": "03551378f2abc23124a874dfa35b179a",
".git/objects/68/0961f168c0068741468b0c256148abc478728d": "9911b0fb32679363aa11b1cb50f0fbb5",
".git/objects/68/116fa4dab4a4d16b36884f0abe05394170660e": "cb745a54d783cf84ce3c5aed43d9c8e8",
".git/objects/3b/258d67595e6c1c395625bf1de34c305f55cce1": "a32fc26ee68db9c7a2dd80a15d3a4878",
".git/objects/3b/bd8e4941f5be6d0f8645d54de7d945637330a1": "215baf6cf275deaf64e7a7fcb515fd5f",
".git/objects/3b/fcfd264844a1387dbe4ebb52d73db544990cc5": "3f1b7cdd6b0f63bc2abc9b2c8d1def06",
".git/objects/6f/c3dae94364a7d724f68dd5e87a3041a6a28e35": "9017f749948236000f69203ca45c1794",
".git/objects/03/05eb5a1b624fc6689baefadb7c505a9419cdf1": "7628fab18535f235c67c3ee256a426c4",
".git/objects/9b/836c7cb4eb03eca646aacd5603c9205c85cc6b": "d3270341a728947ee4bdb4f4d270b830",
".git/objects/9b/d3accc7e6a1485f4b1ddfbeeaae04e67e121d8": "784f8e1966649133f308f05f2d98214f",
".git/objects/9b/6abd61ae6ed91edbca614d2abca79df6010280": "ce7b52281f752deb70393902432fe16b",
".git/objects/04/f4c7911ed22a3b21b940c281dd5ad6dccdd9bb": "b16273c2921b51e502cdb345eb2ac4c6",
".git/objects/6a/0e7b7b9d79d69b0d2706ff18a8c3e54b461807": "717d2e1a7cb632c8a006f77af6d9f8a9",
".git/objects/6a/fae94685f50f2e95864c1e3880183513e57a8f": "d46266f3ab46841693c9d456177a191b",
".git/objects/32/5c5cc4dff568992385bef4c9bbf19eae72664b": "e928a16e1d0baf1a677b571219612612",
".git/objects/35/7f3f5d66c2467e293cee33ff290a006412b8a8": "b9196e2ff3d3fe2f50e897a00e47237a",
".git/objects/51/1fa6853ef7f2b898ed462c5e56d795f44862fd": "aeb4f4b1cb453ca8b4ea97104123437f",
".git/objects/51/b1d5c358e6f601329b46747e0903f3ca11b617": "e859a26033389cce977f0ccdd15fa139",
".git/objects/51/37f36db510baf5a0726807b13f0756a6b3d887": "9217dac5784fd1b63ad055a0e435e574",
".git/objects/3d/ae5a2076406a93e810ce68f507cafacc7b3796": "a540e6613a9a1412197c435417984031",
".git/objects/3d/ec3dc245da8a60f6c8a0eb38711d3d0666ada4": "a812531838e3703c4622e212e1e2902a",
".git/objects/58/e129f55053a6f27d857c9e3fc446b67641d641": "1de2b23e7e1b30cbff2800d803dcf94a",
".git/objects/67/73a65b87b37004d45cd723f36d1012f7792fc0": "cb2ab7ccba9e68db8f572d9a3ade5e76",
".git/objects/67/5b2206eb2184c6c97959bbe7acce66cce9699a": "f334aa752da4af85c478ddce8c7192da",
".git/objects/94/92872ddecee15606c89825d35af01f4a9042ad": "1899075b50d7dfc2d0ea792967015be4",
".git/objects/60/fff80eba842b612083bae08e7390f0d4eb3fa1": "1c68cb4ae5060041ed3bfe121a57c7ae",
".git/objects/34/c4449d68f936d96e10859cb4a66b10c4bd30e1": "87d26e1edfd20d8080d8ef93a04920e6",
".git/objects/02/30b2202548b4bedf78592bf59993da28b173ec": "7bd5e52c9e108e4f1e579fd4f984c742",
".git/objects/02/320cbbb9af818cdf8f38af59c2aa03b7fe45d4": "9af73fc77ffe6b50c7c063f2030c4934",
".git/objects/02/f6c414cbaf9a36bb7efc6350856e86b032ba8a": "867c3f1e72e2be3be1131f3c491bb8ba",
".git/objects/a4/6ce62c599b1af7f0d94a2e2632ea54279df990": "1d3343e187a0e4f9dc8a9355521cfa83",
".git/objects/a4/514d30a50a996cab16fcf9714dba447c3288de": "b3f980194bd3f85a8d876d105f6262b6",
".git/objects/a3/99299932c50009d8e1106a8f7636b09a60cf5b": "fba2ea0a21f45ff11f492866d128ecb8",
".git/objects/b2/02ed995a7d3639d60975b3d0e3d509efee3928": "448d683a38b2470fea9b9ea2b265464b",
".git/objects/b2/127289a61f5bd1decaebaee7d41682a5012c58": "ad5855ad70ae89a816aa9b21e47f48d4",
".git/objects/d9/123d879340a072b2aab4f8ff4f920ef4e073f3": "8836bd4c97ad5b79e7cac78e3b48168d",
".git/objects/d9/19ac5c3cfbcce1767e816071e6effc7f6d3484": "69aba77b458c55c1e4849925a42b075b",
".git/objects/ad/e0ffcbbb4d7fa2b7bda3c4f7eed0dfe95d2a06": "06c24ad2c8aa449f8dfb4f2bf3619a8e",
".git/objects/bb/c92debecdd0369717376270ba9aee796a33878": "4b3c4f3019ab6122349024f5b7dc2ff9",
".git/objects/d7/ef9ee1ccd38b25491426227084595568ffe811": "dc7e4826a1248d086c4456d75c268720",
".git/objects/d7/3da3a239a7f4666883d5e5f27cae0ca61c68eb": "3b78ce1044eb081d86ce567645ef206c",
".git/objects/d7/3b9b48ddbfe50141c36edc423ca3085bb16fea": "0d35c5c48666d723bb7dedcf40093669",
".git/objects/be/3c24867f98e6e5b753fc8a590ec2a8b922b31d": "b867462076e7432940672941c73db79d",
".git/objects/be/64997bbbd392ff3321fcc77a6702790e6cdf40": "f92d9d8dea33d90915121f188ff35bd5",
".git/objects/be/18d3b17bf6a781834315de3346e721c9f180a3": "734e0de661a2517877e07ac7b7b1c16d",
".git/objects/b3/6ecb884f9a1b815e711ccb7ff50c8129da14fc": "5b8d2837f2fad6aa1922ee38f5e52489",
".git/objects/df/465b01f2d14666b9142036300200abb5411f44": "ff59f2c07fdf0c416109f06daa9af5d8",
".git/objects/b4/ee3d29f123ffa11b131f2c8773cb74975d1458": "1dbfc2ea422c64fa60d232e93b877797",
".git/objects/a2/1ff97bf1b16d6ad98a45fd0be1b20b82d9bcfa": "30496ca8bd1d4615535e9d53c44b7b62",
".git/objects/a2/3639e3f00039005f89ea326f9035e1cbd59e2c": "6e3ff17b494bff3e034dbef5c728171f",
".git/objects/d1/8be7693539fb53ca893b6972c4a6ed185d905d": "d07f830cdba1b20e03f1b8ee5dd376f5",
".git/objects/d6/d4359463c0416fa2a3ddacbe41f63078b6cc4d": "e961145bb862740d99cf76d8e427efae",
".git/objects/ae/ad23ea2062b6760c14947a0fc495f698e11a9c": "5865f7463daa4c367d9cf639fe57867a",
".git/objects/d8/679ec65abe0eb1e8adc1a4256d92d547baaef5": "ddb8edb4c506de51e97a93f36ae1e700",
".git/objects/ab/de3af7e9afdfb891a6e5c9e05487ba94c27e53": "755b1e1c528d3c333e64dcb2f033db0f",
".git/objects/e2/8e79ce89b5d2fa360d51722c336eb802bcd29e": "e1dfb12822962f47a5d2ad7059ecf0a1",
".git/objects/e2/a429ba2d5640d3ac716f09cfe8030c41ca6803": "8b11dc748fbdf46d555cbf452dcd87b1",
".git/objects/f3/6b84540b96dc29b979061a16877e0e7c88dbba": "7bd1e20131a9c6eba8eb73d7a048b222",
".git/objects/eb/b3d9b4e28247f8b7cbde280ad2cee3a61a6f8a": "76b3f7089423c627bc93a3024c1b48d0",
".git/objects/c7/efeefff3e377241f55464fb15ec7581230ae33": "6dd0b9966468c3ab6ab97a44e9f138e8",
".git/objects/c7/e9cdf6ce83a6aba9a78f6ef03dfe58656c2bb5": "4b1371183b6474a9144ef0488414be0e",
".git/objects/c7/6034dd49b3d4e383a50019c377af47b05b256c": "14cf7c2cfded019edac893271abec504",
".git/objects/ee/0e319c5539dbb17d9167d3b7194b5e1a963b42": "b8904b0dc33f998f23b01fa587059178",
".git/objects/c9/3e02bc295b5e02523f84fec0d587743063b719": "988e7784c99eb963f8ad2b2850d3e0e0",
".git/objects/fc/86836fac191907e86b1a609d28e84aaf366997": "49929684399def2086975650b3616b17",
".git/objects/fd/55f175a8e113e1644617383bdda7e87860cdbb": "4774521b4d5608d652dd9154883d46c4",
".git/objects/fd/c2f793c16c5d17c9fb0d3ba2d6b13e53a586bb": "acd71e2aa5fb504f207160b01145c4fe",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f5/fb500df98178bb01633f3d51ad4133c94a72ac": "f2c7158001c355eccd68c6a21aa6c69f",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f5/63be14723a69df7638a1f4d4597cf1a532a7f1": "3d3a20bfb991d12544e527d1cd17158c",
".git/objects/e3/12dd1cc3495b1bce0673a2f83fdaaf3004f027": "c6c2fd37be5d7a70d842855cbf28d87b",
".git/objects/e3/7253919937f5f341bbf22c4f1878973c1767b3": "c49261fed497e0db6c5ce7563b3146b0",
".git/objects/ca/a65478922b5f7789e946107f0c55809645c63d": "32021200313d7b8bdd2c2d14cf60b6bf",
".git/objects/c8/08fb85f7e1f0bf2055866aed144791a1409207": "92cdd8b3553e66b1f3185e40eb77684e",
".git/objects/ed/d15ee6ee10b278396dca3a8b3c0ebae8a53331": "0c66ad841a8ca26d2486c242f65ee171",
".git/objects/c1/da6041bcb135de17cfe8698b1f9196b4f801c6": "f8daa35a4661ce831e26301066edbb33",
".git/objects/c6/d08bc468ddaa2efd777989d6da3921d9466d19": "22796007573516dba513236701a1ada7",
".git/objects/c6/0a3b39187603f870cc2216ac9db8676a2581df": "2ef626c9f66ffc95f11cfd680b654cd9",
".git/objects/4e/e71be42bf402df1354dedebf5bcee726185473": "4bd7184de9f474477b5b00b609fcaa62",
".git/objects/18/d9b20e397fd13195fbf16abb1076c68efe9ae3": "0abceeabce442dceb26d7f06adcf775c",
".git/objects/18/c9a6537546ef548ae8d503b3bf435a7bb08617": "b39b21f6464fd46051ff4e7cd13a221c",
".git/objects/18/29ea3d3e412c57feb0614791d375a8992bfaf7": "47b6c96ce8b812d2c28f22ca726e1130",
".git/objects/27/45602497ce9b996d762c4c016eefb7ae4e1f76": "522a272a4248ea027293071eb541dd34",
".git/objects/11/4d7fa84f9244c41a7ce22a1029ecf524f70f37": "4a4c3a06b4b28a09524ee3ffb2bc1b59",
".git/objects/29/62c542da187b1f1ff48dde40eeb5a1156a21d0": "84b057032e09665821c768aad3ed2aa8",
".git/objects/29/b1cc31076e0b375da54dde1e60bd1569d9c948": "a001e418ce15d9a5a16124a5e046e72b",
".git/objects/42/2cdc25b98b9948705f40c430a5f5cce2430a03": "5af5c3c37bfa0cc44ab61f5c6039f457",
".git/objects/89/9132f5e2f6472171c42000349dad1c35591759": "48e9504189d8de2255322fbf52e479ae",
".git/objects/89/6bb7953039c81192d4b62a6968cae1a52bfc52": "964105ee14694aabfa6ea1ed86c0df1a",
".git/objects/1f/4d3897fc1fbf6473b78620ef02c3588878707f": "d9847fca01b245c80d27e53bd56ebf68",
".git/objects/1f/65f0b5bb68e87abd144249c6037e21bfc3c118": "772efe8647a66cfc9add72b7042863cc",
".git/objects/73/c63bcf89a317ff882ba74ecb132b01c374a66f": "6ae390f0843274091d1e2838d9399c51",
".git/objects/80/e1be589d5d687b0764904bf5a37627587d9bd6": "5b8edcf12084ca60ef5047054fa7d63c",
".git/objects/74/8341bceab41954773a942ceda6cc601560e900": "3e3f77694d2ac942984e605fd58629a7",
".git/objects/1a/d7683b343914430a62157ebf451b9b2aa95cac": "94fdc36a022769ae6a8c6c98e87b3452",
".git/objects/1a/0ce56593977bbe0ee0a4cfb71b126b370f761e": "6a2244731e08aad1ee2759212f0f4bfa",
".git/objects/1a/201dc144d4e55670f5fe74feba9f5044ad5293": "9a8d865aef982054bf19159c92098a5f",
".git/objects/28/b1d727c4b9cbf70b2cf2f47d5376c4727f7d4b": "fe6ed4e8aba6f9914d4fba6fac3965bd",
".git/objects/17/f85ff5c4a8eb38af5986238c8f1133062a42ba": "4edb95f9e1d850a22654b748144af0c2",
".git/objects/7b/082f8d60f12cf907fd6bd8ecc2ab229a206493": "4eea6fe150fa1bb7e6af0a27020480b9",
".git/objects/7b/a7f1fbedd8413e76303628485c4d9c0a05c1b1": "5cda36ebc7c1c037d336fdc327a8acd4",
".git/objects/8f/e841d1e4784da80ce259c7b8609066a4afce0e": "85ab9a7d0fa38acd35da636e976add1b",
".git/objects/8f/438f626d993c17feb8d8f105870b61ca421b5c": "a5431e6d4c7a166cf16948f4a6e6bbd6",
".git/objects/7e/be41cf15167131c110dd49f316e5cdecf72df5": "647f4ae6bd8ab125b45d02e934a331c4",
".git/objects/19/5d5306984d60553739bfdab942c0d0c779efff": "2a44eb18695aa709cef32226b4f45ddb",
".git/objects/19/c2947cd89fc2f00045baf885c18c41890334fb": "9fd2b9386cf1e380a57af216567708af",
".git/objects/21/b6fb731ee3d29fd3e342f9e94393ee73f07fe6": "b88642a2d806620da2fc01cc226e6a6b",
".git/objects/21/80f1848fd7d6ea49acea5a5f74475836b613f5": "215ed427c00528cc01d1e2a747c48728",
".git/objects/4d/8d9c5eab1c158042b5203602237cae6b09391c": "c0db5f68a66b6d485d64caf0ec233ea6",
".git/objects/86/88a4fe2fdcec66f1ea719d4a76c9497a646002": "dbf7379b2e539609089cea395fb95db4",
".git/objects/86/8db95d845df7d6303928c64f59b416fe0a976b": "a4305bcdcda18984e61bb1e83e0a4c06",
".git/objects/72/c415b66e5243d7c575f9e33854a359c2c6858b": "d9d25cdd425a893fc4d907f0923b01de",
".git/objects/72/cc367bac3c3202749a5a95081096739ae9e82e": "054ef42dc7e65f359e7ed70a2e49e700",
".git/objects/72/e210c00379d12605ceec1275ef221200f9919b": "73190cd15eaa439a1f7348c4d34ef539",
".git/objects/2a/287f7594b8ebfe8b5a48cbd0ce9fba8ffb1956": "236757564f7ddbd54d37a3f21b5d4204",
".git/objects/2f/1598ba889d3d1f18dc22812093a5b1888920c9": "2488b81162d5e7ff41528635982bc9fe",
".git/objects/43/40b2ecc2fcbed3252766b4f994a8378bf78ca0": "5af697fd2e2295d6a8ccf9b6143346c7",
".git/objects/6b/f93100b7b55cd4b39bcce1f777ca27f4aeb50a": "ec90b46aca6cd87ecf5eeb3621f5bb00",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/38/81607faa97d8503dbb2644f32993f8eb7a7cbe": "53748018b88173be293a1baa9d5caa84",
".git/objects/00/96cb7a8c8269ce4a393815e38f7a32c35df4b7": "001476285f8886aefa46455141dbcba8",
".git/objects/36/127dcd07743c23cf7ebee4310f203958d92a56": "68fe328b2d8d21be1a01bff2e0fe9041",
".git/objects/36/6b346e1aa3a5c4260ffafb6c449f1e44de4567": "382ddd3ca5e2c14499c9763339b1ebe1",
".git/objects/09/c9498e65cda1850cae2a8b18a48501acf69ab7": "6b1592d77a3b1ea056c29ec7abd13278",
".git/objects/5d/52e7445835fff990b454bf1f5df3f1fd0246a6": "c6e2e792524511e04a3b8fc70ac97890",
".git/objects/31/7efac55fae67a471caee104597e29b71ddc1d8": "46a0cfae4ea43df54f92298c7ff7eda0",
".git/objects/91/c83c32a74598c25634ce46eecd980d42ab6a0e": "27c5ab317ad3f720def1a42f18556d44",
".git/objects/62/e632ba1c6cdb3fe42a578a989dd74504753d64": "606e0cc4923c9b70479444e853f5b27d",
".git/objects/53/4a15365095d0ae5216b47a950a04e831282b53": "22cdf38cd1c3d5b49ecc34b3b819abc9",
".git/objects/53/7d3dc70187f05927ebf7bcf2734b1ae144d7e4": "859d41cf83bb48ebe413f60530d72dfb",
".git/objects/53/18a6956a86af56edbf5d2c8fdd654bcc943e88": "a686c83ba0910f09872b90fd86a98a8f",
".git/objects/53/3d2508cc1abb665366c7c8368963561d8c24e0": "4592c949830452e9c2bb87f305940304",
".git/objects/30/4e2d5a5d081d1fe260ffafa06c5f1524f6c426": "5231043f80005e8b0e165eb03dbc4116",
".git/objects/30/b3cfbed743349ebb7501039d95baf478b0ef9d": "54af9c9a81d3454493981666c4bb7376",
".git/objects/5b/747954ce3659b9853de79061f96d62a7d2f07d": "317b01cd8adcfc83b8717dbb7e7b3f0e",
".git/objects/37/04fec6c56d3ccfe9118d9734a4353d5f350bd6": "091e934b83ebbc60e02df7720b0dfd19",
".git/objects/37/4b30bd44fee5c808136324d333af293693cfb5": "6423f9d499455831e8479c22d0dcdd1b",
".git/objects/08/9e1b1583ab93924cadd495402a547bc297d7aa": "384eb9ccfbfeee5579c152024ac932ac",
".git/objects/08/52d3cfc0627cf739b5c13c897d0d030e753ef3": "0e662fb5d97f9b1785225b5ff1381118",
".git/objects/6d/3e99221d92a28a4d85afb735fa70b5cd42ba1d": "853c46c853972847a1a31808d32714cc",
".git/objects/6d/fa10c25cb19fbff35af11737facc751f995bbb": "82d287936e71de5608f5c7880b4af845",
".git/objects/01/a91cf1f1ebec16e9e847d08f949ab031ee4180": "8e696070317f9f284098b31b5d690e92",
".git/objects/06/745cd4d71fbc39323b1a5e0a080cf4a7fcb7b4": "cc008e8dde8beb7e4f5e66784e046875",
".git/objects/39/fdae4f8d4d6b1831151cd1f41ea2aa649ff693": "37f85cd31d5be9ca513926ed391b05c5",
".git/objects/99/d18a079fc177c5cfbac0e2840d844da21f0182": "97da734ec747efe3b3ee68dda7791f0c",
".git/objects/99/33a4262dc353f9c20b51992d3d1b035d0e0f5c": "1ed9aacb3eb65b3a856c7a4a7c247a1d",
".git/objects/0f/e5f43120a20f8a707ede3e6cb7ff6ab6010483": "569de623af777aed1fbbaf08989c6973",
".git/objects/0f/394e781665569fd186a718f62257ab89183f3e": "edfce031c67acf289cb189e31c7e4331",
".git/objects/0f/b9250ba6407b29528464c3d1059b0f89ffda5c": "dad1bb7fca4243d04295c77728c591d7",
".git/objects/0f/4db7ee7c3b1f68b62f7b4edee9f2ba40283248": "950b61de64487375e4fd3c236c3c4b45",
".git/objects/0a/ae2b818d81245e3067dafe75f51916552fa90b": "63b155cc10871c61af3aa2c0bd3ff203",
".git/objects/0a/71eee441a512ef116bbf3d4fdba1afa8187aab": "ff9d73a1e45b8231c17b2fabbf14a7de",
".git/objects/64/e884b91d5bac1d39c71d0d13112b1219b2a403": "1479211ed36d13ac997564f88eaa6d50",
".git/objects/90/998160792776667cf67c74bb8ef1c20fe27060": "bf5ee8c73a6c2a38a570790c991a48d2",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/b8/fa9e4f2c9539d4787c9b89e5b34af7b1f40073": "05c564040f333d6817d431e88ba9e494",
".git/objects/dc/979bd9441cd0e5357c6b53d96b1af0c85c7eaa": "58bd1356ef981f190a3b7bddf9c31a6d",
".git/objects/dc/11fdb45a686de35a7f8c24f3ac5f134761b8a9": "761c08dfe3c67fe7f31a98f6e2be3c9c",
".git/objects/a9/bc240340703d3e3f76c3fd9a8dc9b272dacbb4": "2081ce0db51d0bd84b092c36e4a80a04",
".git/objects/a9/ea7e1a3b46f714f35ce29223b4cecb4382b46c": "3679c3b9805d1de679cdf7f592ca09a7",
".git/objects/d5/5220958aa51eeeb85048d746eabe43d2cd9f14": "64db0c29679a76bde1a10f9a37dd569a",
".git/objects/d2/e46b0f687fad4d94511de33cb88dd682e01a1c": "47968d5a5f63512d1667b19d3c58f888",
".git/objects/aa/e535ff5b495fe8aa64148954a5a670cbc43130": "cdae6888f21dade33ba94ed1faa78e64",
".git/objects/af/9a4d507d2ca23026f397bf419020cde56ad3e1": "5f0a6f639125814e83ac473779485c3a",
".git/objects/af/517f543fdfb07aa17a8d414f623ee74ecfcc85": "29cb9f9ee88eae33eea1118ee6883827",
".git/objects/b7/e32b9357105f982f8ef67bbb8445b87f8f71cd": "30344be1a5c7ffa8fd3ef8afb341f790",
".git/objects/db/600e38cff664cb4869a6c7e8a5742db62a4242": "a1a6b89e3a4253c70216d1b488149e7b",
".git/objects/a8/9250ea43454fbe9b5e682f9139d6d04a7cfaea": "67a9470983ec221ca6207b89646fc480",
".git/objects/a8/d2867262dc7bb28492ad746de5d56235735c8b": "390a402558fb80de52c2de781d0a7240",
".git/objects/de/00444eb366ef05eb4f78d0989aca1b418a5f2a": "33819ff52894796db492ca2d2869946f",
".git/objects/b0/252693aedcc2c4fe324974db22a568e9c43f6c": "9467d5146c1f749c2268db196cc94380",
".git/objects/b9/43c7ece88b469a2a9da2227dbae5915d338b22": "e1be729118159585f0a2c4ebe8f231d8",
".git/objects/b9/6a5236065a6c0fb7193cb2bb2f538b2d7b4788": "4227e5e94459652d40710ef438055fe5",
".git/objects/b9/08e772f6d34391da6cbc1df458330a4d7545fa": "3d10524307e7220d361ae0c8ffed300e",
".git/objects/a1/e695cf3beb015510b5615e29c8d78b53756392": "b68186ca55db889a2e60764ab258bdae",
".git/objects/c3/fbb2027b141470bfb0f36cc29ff7deee918675": "7fe079b88100de9074d4c92bcdeb1728",
".git/objects/c3/cbfd6b8c93d5305f25b8e8ab04efe48598415d": "0367daa89a1ba967d72dc8b7287c7264",
".git/objects/c4/1231dafeb1a39a03ffcd151650473edd31e93c": "354d63c940644eb77ccd4d8bb94f4689",
".git/objects/ea/43095b4160ec655fa440f2286447707a45b034": "f4cb7c20b67a71a89865af450afb9ae1",
".git/objects/ea/da3721e607570347137313173bb3c550d74581": "793116acc19df624e72ddc8f5d9209a9",
".git/objects/e1/fad790da52ed01421c5ff275c2be525e52f3ad": "a9afbfc62b703d194162d27396e27d22",
".git/objects/e1/fc6ee1454c75887baf6eb9901803fecb7ed2a9": "598ced846a49209724a985cab1e33b69",
".git/objects/cc/b168daace846670950ecf24b6306f4e2fa5d22": "dfbc135f2a284ef6fea7f78e03d3fba9",
".git/objects/cc/6d691dfe085de9ffb82c84568e371733630d19": "732ea9b5e99348ad302b0599d1a03c5e",
".git/objects/f9/246773cbb61fd6494798c58d1220e5a7661826": "c1c25ee272320497b142944ed939d5d6",
".git/objects/f0/a0415a526e83e1efc50e712e5fabef5b1b7bd0": "65061256c51a8882ca718e7da697c822",
".git/objects/fa/55a85ba0d255e1f4ef4b9c112a7a7704a9df80": "a61622a626fd0350c5ee5876674cbd69",
".git/objects/c2/23db0f5b9b3371307e92db186618bddaf31ea2": "df6273031da5736c811c438fa60b3c21",
".git/objects/f6/727285206183bb6aa6ad7cd280f77080c09cd7": "52a5e1b3fb68a4522a6c21bfb8c1205a",
".git/objects/f6/24cb477c65688ba42a26e643a511d74b6087c6": "eb5a819bcc18f5af38a32f0e85d95c7b",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/cb/b5daa42eb7bc66d7c35d92c1f3f77dab44f2f8": "a78abb3b3b80530abbe12be24ea3afa9",
".git/objects/e0/7ac7b837115a3d31ed52874a73bd277791e6bf": "74ebcb23eb10724ed101c9ff99cfa39f",
".git/objects/2c/24355387776cd81289ac127956d5bc1b016cf4": "0b8e4e1a57da0462ea3a74559619d65c",
".git/objects/41/32675a7f9ca189bb294ded25fb37a24af11384": "d69fd4f52b1d89c8f0d3f493cdf8424f",
".git/objects/83/afe8f114de23372bb585d8a0b34fcbd4819bb5": "11d48bbec4a2ea862d76a961b6effa22",
".git/objects/83/c80592c1473f21b3c69842b2bb70b14e3591e8": "6e26a159e5e368505e4c349290e5351f",
".git/objects/1b/9d9071c49fda9f6a6bc05fb1ab7726450694ec": "4dd8cf9b474a69aa86f111db4f6f2ac9",
".git/objects/77/0f1a884676db975e71600848366b4c27adbbea": "6c4a26ca5b6633b00b1c613b3d3d90b9",
".git/objects/77/69b277f501fe5cc1052f318056f4788c6a452c": "27606ce6538258fd35e0029afa9d5d61",
".git/objects/48/0e54008b5172b3ba30f364145a96ccfd43df43": "6f8d904bcc48dc2c0aa480a974836fbe",
".git/objects/70/a234a3df0f8c93b4c4742536b997bf04980585": "d95736cd43d2676a49e58b0ee61c1fb9",
".git/objects/70/a3b3cfcb1bbcce1fa85a38a9332b6e6e371706": "43de2665fcf2b07e67725a1224a61a86",
".git/objects/1e/bacbfcedef79139ce3b87e8f52cfc03c15ca7a": "7f9d5521caab26c054975d5773f10787",
".git/objects/23/87d35bf5a37c503fa70e956030569b3f698630": "5b8f0fabf5e318f81641a4ea4bf36039",
".git/objects/4f/b62f3a7a89e1c8ef325a9aebf0c25c8af89eb6": "42a1d71a381bc9c56b4ae2c6580b9d02",
".git/objects/4f/d8b7bc06b8942836907d1606901572c35e530c": "9909db1e3fcf12b2ac2d0fee840adc71",
".git/objects/8d/130920d1e84601de3204e7f028106096c1cd6f": "e203f1a53b7d7827b96b82beb2f265c4",
".git/objects/15/f90013362cec6635dec4c0707ad5236ffd8113": "e020ad0fa63fcc08b469d88ae4794c6e",
".git/objects/12/1ad0b2564d0c526cd82d0cea2a99ecdf30c334": "ea3a4ecafa81f8e22c904b0a43ea1f8c",
".git/objects/1d/ae71e732a04ee6f6cb297480c5dbd8582f4630": "4d5758683c58a3923da4f118d8ebb888",
".git/objects/1d/91c5e689d260bbce3de35dcbb51b6bb04e8ac3": "2eec3d0a6008661d95dc6a8e73deb737",
".git/objects/1c/e217c3d6705dca84c65b38bad83a336137f753": "fc7738b6b369e77dd3ffe8fabecf3e11",
".git/objects/1c/490d24b46786f0d1b1b69a9552dc39742c7653": "ca829db2b5ea133e741b0ee826c11f09",
".git/objects/49/2fd086a1fffb4038109a01675804b8ed3f9af8": "f3ee692e5b28e1db4eeeb804c409b573",
".git/objects/40/14cb7ad6d4658eaeaf2ced20dee44321ba5b2e": "a4d7f9a92a58acbde0f6383cd5f2700c",
".git/objects/2e/51f2bd9807b87cc683c6990f4b27221d211b2a": "9f6cfe8fad77916348ba9f4414ea4a82",
".git/objects/2b/ea69a400f54d5d6014c542354a646cc3f28b5b": "053b05bf21adbc3ef64b7f29cc6a9431",
".git/objects/47/b536bd9e33e14cc3d5f5e4c3b362ad8941a64d": "8b012dda340841b47f11b10759ce38a4",
".git/objects/78/c554895148a8f0d7bdbafe33eece5a303818ba": "272380027f67c444656ea299da4dbb71",
".git/objects/7f/79027773fabde4ec1dde4e96f160798e610703": "92a316eacd26f484409de6e0a0dc4abf",
".git/objects/25/ee993481f4096f0e1067c9ce95176d07c4c661": "606176a6a7b233de7427bd06045f0e60",
".git/objects/25/9b107d2bb9f6c38cc909eca68e1fbffb2565b9": "4d51ccfcd62ce977b32dc083874eff65",
".git/objects/25/18460255e86d01b57e50c9da681be9260ed15b": "36914e8f569512ec95d64fa6b01d6458",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "15107ad473144492abac398ec98b5af7",
".git/logs/refs/heads/main": "15107ad473144492abac398ec98b5af7",
".git/logs/refs/remotes/origin/main": "d4fbe5594cf7011f50dce9bfa4424cfb",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/refs/heads/main": "f0cf834eae6eca808128840bc2ecdcf6",
".git/refs/remotes/origin/main": "f0cf834eae6eca808128840bc2ecdcf6",
".git/index": "6ae4869156ec7dd8171cffa1ad9a0e20",
".git/COMMIT_EDITMSG": "6e2aee8eaaf41d473adf69b85bf462cd",
"assets/AssetManifest.json": "7cb092e2bd9e127a26556e14581812cd",
"assets/NOTICES": "52eb4a2381f33d033ff6030d7abafc77",
"assets/FontManifest.json": "c35d6cf2fcff5631bbd678d12226d52b",
"assets/AssetManifest.bin.json": "63b37bddd70ee4bcdcf61b0f3b2f6dab",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/pdfrx/assets/pdfium.wasm": "e45b1bd7c49fb3c1b265367302856ed6",
"assets/packages/pdfrx/assets/pdfium_client.js": "9ef7c314155dc36c966ef89df070dfd2",
"assets/packages/pdfrx/assets/pdfium_worker.js": "a8bea966b1311bc80d5bc9c559e7d3e0",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "12fca3275c1083be92ebdc3e9f47a41a",
"assets/fonts/MaterialIcons-Regular.otf": "7b8c4660a57b342c96639e7b7dc3b596",
"assets/assets/images/slider_mosque_gathering.jpg": "b0e2502d474072f3908ebaf1828f00f0",
"assets/assets/images/slider_quran_reading.jpg": "753383bfdc3cf61bd11c3690724cc3dd",
"assets/assets/images/slider_mosque_courtyard.jpg": "125eee0e193b66ab27df96fc5259030c",
"assets/assets/audio/naats_nasheeds.json": "0fe301d9e71004da61b267c04fc3d4b8",
"assets/assets/hadith_data/number_index.json": "aac3890d38fe9db49f7fd6289bd515db",
"assets/assets/hadith_data/tirmidhi/hadiths.json": "364817f3b6072ac19ab4d1542bb5aa30",
"assets/assets/hadith_data/tirmidhi/books.json": "ec3fa39e813f4378fe8bb588190149a7",
"assets/assets/hadith_data/ibnmajah/hadiths.json": "62a870516e5c797ad250ce5894434369",
"assets/assets/hadith_data/ibnmajah/books.json": "874cef3f671b53a8ac80db92036c32b5",
"assets/assets/hadith_data/urdu/nasai.json": "76bac7e12e19dbb7bc0bc6b4a335d354",
"assets/assets/hadith_data/urdu/tirmidhi.json": "88be870e76677aba99c7822a43a24eb0",
"assets/assets/hadith_data/urdu/ibnmajah.json": "b3d8535d1b0278b192995547fecfcc1e",
"assets/assets/hadith_data/urdu/muslim.json": "6dd12e705b94149b76758d3b8865eec5",
"assets/assets/hadith_data/urdu/bukhari.json": "d5366801be31f884856b7591951c766a",
"assets/assets/hadith_data/urdu/abudawud.json": "0cd1d8a514ad2aa8f6aca3b91f82d7d7",
"assets/assets/hadith_data/muslim/hadiths.json": "ff55637bd4594a188648a6e1d61ba162",
"assets/assets/hadith_data/muslim/books.json": "a692051ff5a04ae7f0bceb44013bb6e2",
"assets/assets/hadith_data/bukhari/hadiths.json": "024711eb5db9ebe1ee87a34108a1257f",
"assets/assets/hadith_data/bukhari/books.json": "8c9f4df6ba2743d3141bbd4c7aaf65f9",
"assets/assets/hadith_data/abudawud/hadiths.json": "4c0fc051117cef2178362f90d084daf0",
"assets/assets/hadith_data/abudawud/books.json": "41a21705ac0b2416bd509159fdc8b0bc",
"assets/assets/hadith_data/nasai/hadiths.json": "dff250ffab86a81376b66371ae818411",
"assets/assets/hadith_data/nasai/books.json": "a1dfd822f7aaa581463a0b1b74a6a505",
"assets/assets/icons/app_icon.png": "5f0781e137f5ae402064e195fe8679ae",
"assets/assets/icons/app_icon_foreground.png": "ce12d9df39ffb2964b206081ebec6e5f",
"assets/assets/fonts/NotoSans-Regular.ttf": "2c157a50aeb376ee5a69032d7813ffb2",
"assets/assets/fonts/ScheherazadeNew-Regular.ttf": "c0e47a64bbbe47569e478e2dfe42618e",
"assets/assets/fonts/NotoNastaliqUrdu.ttf": "3dcb619f91f4d4cbe9fab302c30e76ca",
"assets/assets/fonts/NotoNaskhArabic.ttf": "3a7ec93ba2306756b72cc0ef938c78bc",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93"};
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
