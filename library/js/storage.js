(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"},
		{src:"library/images/storage_atlas_11.png", id:"storage_atlas_11"},
		{src:"library/images/storage_atlas_12.png", id:"storage_atlas_12"},
		{src:"library/images/storage_atlas_13.png", id:"storage_atlas_13"},
		{src:"library/images/storage_atlas_14.png", id:"storage_atlas_14"},
		{src:"library/images/storage_atlas_15.png", id:"storage_atlas_15"},
		{src:"library/images/storage_atlas_16.png", id:"storage_atlas_16"},
		{src:"library/images/storage_atlas_17.png", id:"storage_atlas_17"},
		{src:"library/images/storage_atlas_18.png", id:"storage_atlas_18"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,0,1200,600],[0,602,1200,600]]},
		{name:"storage_atlas_2", frames: [[0,0,1200,600],[0,602,1200,600]]},
		{name:"storage_atlas_3", frames: [[0,0,474,802],[0,804,1200,200],[476,0,450,480]]},
		{name:"storage_atlas_4", frames: [[0,894,540,380],[0,512,540,380],[422,0,540,380],[542,382,540,380],[542,764,540,380],[0,0,420,510]]},
		{name:"storage_atlas_5", frames: [[502,0,297,494],[0,0,500,300],[0,1034,464,240],[765,517,308,364],[801,0,273,515],[275,517,243,515],[520,496,243,515],[0,302,273,515],[765,883,300,350]]},
		{name:"storage_atlas_6", frames: [[302,352,300,350],[906,704,300,350],[604,704,300,350],[906,352,300,350],[604,352,300,350],[302,704,300,350],[906,0,300,350],[0,0,300,350],[0,352,300,350],[0,704,300,350],[302,0,300,350],[604,0,300,350]]},
		{name:"storage_atlas_7", frames: [[0,352,300,350],[0,0,300,350],[0,704,300,350],[302,0,300,350],[604,0,300,350],[906,0,300,350],[302,352,300,350],[302,704,300,350],[604,352,300,350],[906,352,300,350],[604,704,300,350],[906,704,300,350]]},
		{name:"storage_atlas_8", frames: [[0,713,380,260],[0,0,300,350],[302,0,208,391],[0,975,291,311],[293,975,286,311],[289,393,280,280],[0,352,287,359],[382,675,280,280],[581,957,280,280],[512,0,280,280],[571,282,280,280],[794,0,280,280],[664,564,280,280],[853,282,280,280],[946,564,280,280],[863,846,280,280]]},
		{name:"storage_atlas_9", frames: [[846,0,280,280],[846,282,201,382],[962,666,201,382],[0,0,280,280],[0,282,280,280],[0,564,280,280],[0,846,280,280],[282,0,280,280],[282,282,280,280],[282,564,280,280],[282,846,280,280],[564,0,280,280],[564,282,280,280],[564,564,280,280],[564,846,280,280],[0,1128,960,80]]},
		{name:"storage_atlas_10", frames: [[402,387,250,291],[201,765,250,291],[654,387,250,291],[453,680,250,291],[705,680,250,291],[906,385,250,291],[957,678,250,291],[453,973,250,291],[705,973,250,291],[957,971,250,291],[1000,0,199,378],[403,0,197,385],[0,0,200,383],[0,385,199,384],[202,0,199,382],[801,0,197,383],[201,385,199,378],[602,0,197,385],[0,771,199,384]]},
		{name:"storage_atlas_11", frames: [[0,0,250,291],[0,293,250,291],[0,586,250,291],[0,879,250,291],[252,0,250,291],[504,0,250,291],[756,0,250,291],[1008,0,250,291],[252,293,250,291],[252,586,250,291],[252,879,250,291],[504,293,250,291],[756,293,250,291],[1008,293,250,291],[504,586,250,291],[504,879,250,291],[756,586,250,291],[1008,586,250,291],[756,879,250,291],[1008,879,250,291]]},
		{name:"storage_atlas_12", frames: [[755,0,243,281],[0,0,250,291],[252,0,250,291],[504,0,249,283],[755,283,241,280],[504,285,241,280],[0,293,241,280],[243,293,241,280],[998,296,241,280],[747,565,241,280],[486,567,241,280],[0,575,241,280],[243,575,241,280],[990,578,241,280],[729,847,241,280],[486,849,241,280],[0,857,241,280],[1000,0,231,294],[243,857,241,280],[972,860,241,280]]},
		{name:"storage_atlas_13", frames: [[729,282,241,280],[486,282,241,280],[972,282,241,280],[729,564,241,280],[729,846,241,280],[972,846,241,280],[972,564,241,280],[486,846,241,280],[486,564,241,280],[0,0,241,280],[0,282,241,280],[0,564,241,280],[0,846,241,280],[243,0,241,280],[486,0,241,280],[729,0,241,280],[972,0,241,280],[243,282,241,280],[243,564,241,280],[243,846,241,280]]},
		{name:"storage_atlas_14", frames: [[243,0,241,280],[729,0,241,280],[243,564,241,280],[0,846,241,280],[0,564,241,280],[0,282,241,280],[0,0,241,280],[486,0,241,280],[972,0,241,280],[243,282,241,280],[243,846,241,280],[486,282,241,280],[729,282,241,280],[972,282,241,280],[486,564,241,280],[486,846,241,280],[729,564,241,280],[729,850,250,258],[972,564,237,284],[981,850,201,319]]},
		{name:"storage_atlas_15", frames: [[376,861,174,267],[360,0,200,300],[562,0,200,300],[1011,0,194,305],[977,307,150,378],[764,0,245,242],[176,861,198,244],[552,1021,197,233],[1129,307,129,437],[0,972,171,252],[0,0,180,341],[917,687,174,312],[764,244,211,279],[360,302,175,335],[182,0,176,342],[0,654,174,316],[1093,746,174,307],[0,344,183,308],[751,1021,198,217],[537,302,175,335],[689,802,224,217],[185,344,169,265],[714,525,201,275],[951,1055,188,219],[185,639,250,220],[437,639,250,220]]},
		{name:"storage_atlas_16", frames: [[408,562,180,180],[190,0,193,192],[764,515,158,170],[519,923,170,160],[137,807,164,202],[857,847,138,181],[1008,629,180,140],[532,354,180,180],[178,1011,157,211],[0,1069,176,193],[0,214,198,194],[577,172,180,180],[924,478,200,129],[878,1030,154,159],[0,0,188,212],[702,1044,174,144],[0,410,162,237],[595,0,258,124],[1210,629,78,310],[855,0,107,286],[964,0,261,113],[337,1157,228,132],[1126,478,172,149],[714,354,197,159],[385,0,208,170],[913,370,246,106],[842,687,164,158],[164,410,184,193],[691,881,164,161],[0,649,231,156],[200,194,193,184],[1034,896,163,148],[667,722,173,157],[590,536,172,184],[233,605,173,189],[337,978,180,177],[964,115,261,113],[485,744,180,177],[1008,771,200,123],[0,807,135,260],[913,288,340,80],[567,1085,133,201],[1199,941,90,255],[303,796,180,180],[350,380,180,180],[395,172,180,180],[702,1191,398,60]]},
		{name:"storage_atlas_17", frames: [[368,82,134,162],[1096,449,127,158],[771,0,147,147],[276,609,153,130],[1015,1000,181,100],[846,943,129,145],[276,741,159,124],[1015,1102,181,99],[920,122,218,99],[977,871,147,127],[1096,223,181,111],[650,0,119,184],[1096,336,181,111],[884,1090,129,145],[368,0,280,80],[0,0,90,255],[0,257,90,255],[0,514,90,255],[0,771,90,255],[0,1028,90,255],[92,0,90,255],[92,257,90,255],[92,514,90,255],[92,771,90,255],[92,1028,90,255],[184,0,90,255],[184,257,90,255],[184,514,90,255],[184,771,90,255],[1140,0,150,142],[920,0,180,120],[504,186,408,50],[504,238,408,50],[276,290,408,50],[686,290,408,50],[276,342,408,50],[686,342,408,50],[276,394,408,50],[686,394,408,50],[276,446,408,50],[686,446,408,50],[431,550,131,150],[276,867,131,150],[276,1019,131,150],[409,867,131,150],[437,702,131,150],[564,550,131,150],[409,1019,131,150],[276,1171,150,129],[276,498,408,50],[184,1028,90,255],[697,550,131,150],[428,1171,150,129],[686,498,408,50],[276,0,90,255],[830,550,150,129],[982,609,150,129],[830,681,150,129],[1134,609,150,129],[580,702,150,129],[982,740,150,129],[1134,740,150,129],[732,812,150,129],[580,833,150,129],[542,964,150,129],[580,1095,150,129],[694,964,150,129],[732,1095,150,129],[580,1237,372,50]]},
		{name:"storage_atlas_18", frames: [[361,456,153,86],[129,940,120,120],[251,940,120,120],[373,940,120,120],[1257,0,41,276],[402,544,96,116],[698,1133,90,50],[698,1185,90,50],[132,1062,120,120],[254,1062,120,120],[376,1062,120,120],[361,97,120,120],[483,97,120,120],[119,756,48,48],[402,1184,122,102],[0,203,150,118],[640,1224,49,73],[742,94,130,106],[885,1151,84,34],[602,975,103,71],[753,325,119,81],[1213,412,66,124],[1059,203,42,44],[1145,1076,95,49],[971,1151,59,40],[691,1237,84,40],[880,1187,87,28],[326,102,33,28],[707,975,91,77],[87,584,89,170],[1213,278,63,132],[0,323,140,123],[1208,1024,25,30],[979,94,120,107],[0,773,117,133],[0,1043,127,120],[152,308,175,90],[847,751,94,90],[650,679,99,100],[642,203,173,68],[1055,1076,88,68],[361,0,178,95],[1116,304,95,95],[183,0,176,100],[751,703,94,100],[132,1184,131,108],[265,1184,135,104],[87,756,30,15],[526,1143,70,106],[885,1076,83,73],[230,492,129,115],[361,544,29,27],[526,1251,68,36],[1161,690,86,37],[790,1153,88,43],[642,273,217,50],[929,1217,40,50],[230,609,170,85],[901,0,176,92],[1132,736,88,92],[1096,498,98,92],[1079,0,176,91],[943,754,92,91],[721,0,178,92],[847,657,94,92],[330,219,174,77],[495,912,98,77],[506,219,134,92],[954,563,92,95],[1196,538,101,74],[641,325,110,98],[0,448,121,134],[1055,1146,88,34],[319,456,37,34],[777,1243,85,35],[402,662,93,27],[891,995,36,27],[615,425,222,48],[123,492,45,48],[701,1054,91,77],[640,1123,56,99],[1222,775,43,41],[790,1198,85,43],[1048,592,121,70],[552,633,96,105],[330,298,173,77],[800,995,89,77],[0,101,177,100],[1103,202,94,100],[0,584,85,187],[485,823,90,87],[516,407,97,116],[602,1048,97,73],[874,94,103,131],[943,660,93,92],[1222,729,42,44],[1145,1127,95,49],[1199,202,56,35],[1145,1178,84,34],[970,1076,83,73],[552,740,85,35],[1113,1024,93,27],[1048,563,39,27],[1038,664,121,70],[1101,93,120,107],[0,908,117,133],[142,400,175,90],[541,0,178,95],[1116,401,95,95],[0,0,181,99],[854,563,98,92],[152,215,176,91],[1038,736,92,91],[552,525,96,106],[329,377,173,77],[794,1074,89,77],[605,97,135,104],[505,313,134,92],[1171,614,101,74],[577,823,90,87],[752,577,80,124],[891,1024,220,30],[123,542,40,40],[179,102,145,111],[0,1165,130,117],[669,823,50,150],[721,823,50,150],[773,805,50,150],[825,843,50,150],[877,843,50,150],[929,847,50,150],[981,847,50,150],[1033,872,50,150],[1085,872,50,150],[1137,872,50,150],[1189,872,50,150],[474,756,50,50],[598,1153,40,147],[877,1217,50,41],[500,544,50,210],[1242,1076,20,197],[178,492,50,297],[864,1260,40,40],[971,1193,40,40],[971,1235,40,40],[1013,1193,40,40],[1013,1235,40,40],[1055,1182,40,40],[1097,1182,40,40],[1055,1224,40,40],[1097,1224,40,40],[1139,1214,40,40],[891,1056,350,18],[230,696,120,120],[352,696,120,120],[119,818,120,120],[498,991,50,150],[550,991,50,150],[595,912,50,50],[241,818,120,120],[363,818,120,120],[650,475,100,100],[650,577,100,100],[817,227,240,40],[861,269,240,40],[874,311,240,40],[874,353,240,40],[874,395,240,40],[854,437,240,40],[854,479,240,40],[854,521,240,40],[1037,830,200,40],[526,781,200,40],[752,475,100,100]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.animation_for_pointer_1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyebrows1 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyebrows2 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyebrows3 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyebrows4 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyebrows5 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyebrows6 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyelashes1 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyelashes2 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyelashes3 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyelashes4 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyelashes5 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyelashes6 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.ariel_eyes = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.ariel_fringle1 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_fringle2 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ariel_fringle3 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_fringle4 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ariel_fringle5 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ariel_fringle6 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.ariel_hair1 = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_hair3 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_hair4 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.ariel_hair5 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.ariel_hair_2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ariel_head = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.ariel_lips1 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.ariel_lips2 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.ariel_lips3 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.ariel_lips4 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.ariel_lips5 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.ariel_lips6 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shadows1 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shadows2 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shadows3 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shadows4 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shadows5 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.ariel_shadows6 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_3_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_4_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banner_1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banner_2_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bg_title_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.corner_filters_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.credits_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyebrows1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyebrows2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyebrows3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyebrows4 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyebrows5 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyebrows6 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyelashes1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyelashes2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyelashes3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyelashes4 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyelashes5 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyelashes6 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.elsa_eyes5 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.elsa_face = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.elsa_fringle1 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.elsa_fringle2 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.elsa_fringle3 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.elsa_fringle4 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.elsa_fringle5 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.elsa_fringle6 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.elsa_hair1 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.elsa_hair3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.elsa_hair4 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.elsa_hair6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.elsa_lips1 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.elsa_lips2 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.elsa_lips3 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.elsa_lips4 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.elsa_lips5 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.elsa_lips6 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.elsa_rumana1 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.elsa_rumana2 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.elsa_rumana3 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.elsa_rumana4 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.elsa_rumana5 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.elsa_rumana6 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shadows1 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shadows2 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shadows3 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shadows4 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shadows5 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.elsa_shadows6 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.eyebrows1 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.eyebrows2 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.eyebrows3 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.eyebrows4 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.eyebrows5 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.eyebrows6 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.eyelashes1 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.eyelashes2 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.eyelashes3 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.eyelashes4 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.eyelashes5 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.eyelashes6 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.eyes = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.facebook_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.filters_bg_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.filters_exit_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.filters_open_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.frame_location_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.free_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.free_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.free_games_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.full_sreen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.full_sreen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.gravity_explosion_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.h_shadows1 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.h_shadows2 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.h_shadows3 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.h_shadows4 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.h_shadows5 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.h_shadows6 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hanger1 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.hanger2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.harley_face = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.harley_fringle1 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.harley_fringle2 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.harley_fringle3 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.harley_fringle4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.harley_fringle5 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.harley_fringle6 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.harley_hair1 = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.harley_hair2 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.harley_hair3 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.harley_hair5 = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory1 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory10 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory11 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory12 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory13 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory14 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory15 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory16 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory17 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory1cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory4 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory4cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory6_2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory7 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory8 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory9 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.hero1_accessory9cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.hero1_body = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hero1_bottom1 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.hero1_bottom2 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hero1_bottom3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.hero1_bottom4 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.hero1_bottom5 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.hero1_bottom6 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.hero1_hand = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.hero1_jacket1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.hero1_jacket2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero1_jacket3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.hero1_jacket4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.hero1_shoes1 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.hero1_shoes2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.hero1_shoes2cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.hero1_shoes3 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hero1_shoes3cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.hero1_shoes4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.hero1_shoes4cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.hero1_shoes5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.hero1_shoes5cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.hero1_shoes6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.hero1_shoes6cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.hero1_top1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.hero1_top2 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.hero1_top3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.hero1_top4 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.hero1_top5 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hero1_top6 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory1 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory10 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory2 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory2cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory7 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory8 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory9 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.hero2_accessory9cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.hero2_body = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hero2_bottom1 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.hero2_bottom2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.hero2_bottom3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.hero2_bottom4 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.hero2_bottom5 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hero2_bottom6 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.hero2_jacket1 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero2_jacket2 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.hero2_jacket3 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.hero2_jacket4 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.hero2_shoes1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.hero2_shoes2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.hero2_shoes2cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.hero2_shoes3 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.hero2_shoes3cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.hero2_shoes4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.hero2_shoes4cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.hero2_shoes5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.hero2_shoes5cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.hero2_shoes6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.hero2_shoes6cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.hero2_top1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.hero2_top2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.hero2_top3 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.hero2_top4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.hero2_top5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.hero2_top6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory1cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(74);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory3 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(75);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory4cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(76);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(77);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory5cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(78);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(79);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory7 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory7cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(80);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory8 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(81);
}).prototype = p = new cjs.Sprite();



(lib.hero3_accessory9 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(82);
}).prototype = p = new cjs.Sprite();



(lib.hero3_body = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.hero3_bottom1 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.hero3_bottom2 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.hero3_bottom3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(83);
}).prototype = p = new cjs.Sprite();



(lib.hero3_bottom4 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.hero3_bottom5 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.hero3_bottom6 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.hero3_jacket1 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.hero3_jacket2 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.hero3_jacket3 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.hero3_jacket4 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.hero3_shoes1 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.hero3_shoes2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.hero3_shoes2cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(84);
}).prototype = p = new cjs.Sprite();



(lib.hero3_shoes3 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.hero3_shoes3cl = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.hero3_shoes4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(85);
}).prototype = p = new cjs.Sprite();



(lib.hero3_shoes4cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(86);
}).prototype = p = new cjs.Sprite();



(lib.hero3_shoes5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(87);
}).prototype = p = new cjs.Sprite();



(lib.hero3_shoes5cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(88);
}).prototype = p = new cjs.Sprite();



(lib.hero3_shoes6 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.hero3_shoes6cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(89);
}).prototype = p = new cjs.Sprite();



(lib.hero3_top1 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.hero3_top2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(90);
}).prototype = p = new cjs.Sprite();



(lib.hero3_top3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(91);
}).prototype = p = new cjs.Sprite();



(lib.hero3_top4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(92);
}).prototype = p = new cjs.Sprite();



(lib.hero3_top5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(93);
}).prototype = p = new cjs.Sprite();



(lib.hero3_top6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(94);
}).prototype = p = new cjs.Sprite();



(lib.hero4_accessory1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(95);
}).prototype = p = new cjs.Sprite();



(lib.hero4_accessory2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(96);
}).prototype = p = new cjs.Sprite();



(lib.hero4_accessory3 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.hero4_accessory3cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(97);
}).prototype = p = new cjs.Sprite();



(lib.hero4_accessory4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(98);
}).prototype = p = new cjs.Sprite();



(lib.hero4_accessory5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(99);
}).prototype = p = new cjs.Sprite();



(lib.hero4_accessory6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(100);
}).prototype = p = new cjs.Sprite();



(lib.hero4_accessory7 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(101);
}).prototype = p = new cjs.Sprite();



(lib.hero4_accessory7cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(102);
}).prototype = p = new cjs.Sprite();



(lib.hero4_body = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.hero4_bottom1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.hero4_bottom2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.hero4_bottom3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.hero4_bottom4 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hero4_bottom5 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.hero4_bottom6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(103);
}).prototype = p = new cjs.Sprite();



(lib.hero4_jacket1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(104);
}).prototype = p = new cjs.Sprite();



(lib.hero4_jacket2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(105);
}).prototype = p = new cjs.Sprite();



(lib.hero4_jacket3 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hero4_jacket4 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.hero4_shoes1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(106);
}).prototype = p = new cjs.Sprite();



(lib.hero4_shoes2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(107);
}).prototype = p = new cjs.Sprite();



(lib.hero4_shoes2cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(108);
}).prototype = p = new cjs.Sprite();



(lib.hero4_shoes3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(109);
}).prototype = p = new cjs.Sprite();



(lib.hero4_shoes3cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(110);
}).prototype = p = new cjs.Sprite();



(lib.hero4_shoes4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(111);
}).prototype = p = new cjs.Sprite();



(lib.hero4_shoes4cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(112);
}).prototype = p = new cjs.Sprite();



(lib.hero4_shoes5 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.hero4_shoes5cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(113);
}).prototype = p = new cjs.Sprite();



(lib.hero4_shoes6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(114);
}).prototype = p = new cjs.Sprite();



(lib.hero4_shoes6cl = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(115);
}).prototype = p = new cjs.Sprite();



(lib.hero4_top1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(116);
}).prototype = p = new cjs.Sprite();



(lib.hero4_top2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.hero4_top3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(117);
}).prototype = p = new cjs.Sprite();



(lib.hero4_top4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(118);
}).prototype = p = new cjs.Sprite();



(lib.hero4_top5 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.hero4_top6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(119);
}).prototype = p = new cjs.Sprite();



(lib.hint_1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.hint_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(120);
}).prototype = p = new cjs.Sprite();



(lib.indicator_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.indicator_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(121);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(122);
}).prototype = p = new cjs.Sprite();



(lib.instruction_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyebrows_1 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyebrows_2 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyebrows_3 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyebrows_4 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyebrows_5 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyebrows_6 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyelashes1 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyelashes2 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyelashes_3 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyelashes_4 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyelashes_5 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyelashes_6 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_eyes = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_fringe1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(123);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_fringe2 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_fringe3 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_fringe4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(124);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_fringle5 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_fringle6 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_hair1 = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_hair3 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_hair4 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_hair5 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_hair6 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_head = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_lips_1 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_lips_2 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_lips_3 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_lips_4 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_lips_5 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_lips_6 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_shadows_1 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_shadows_2 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_shadows_3 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_shadows_4 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_shadows_5 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.jasmine_shadows_6 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.lips1 = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.lips2 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.lips3 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.lips4 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.lips5 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.lips6 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.lipstick0 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(125);
}).prototype = p = new cjs.Sprite();



(lib.lipstick13 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(126);
}).prototype = p = new cjs.Sprite();



(lib.lipstick14 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(127);
}).prototype = p = new cjs.Sprite();



(lib.lipstick19 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(128);
}).prototype = p = new cjs.Sprite();



(lib.lipstick2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(129);
}).prototype = p = new cjs.Sprite();



(lib.lipstick21 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(130);
}).prototype = p = new cjs.Sprite();



(lib.lipstick22 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(131);
}).prototype = p = new cjs.Sprite();



(lib.lipstick27 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(132);
}).prototype = p = new cjs.Sprite();



(lib.lipstick29 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(133);
}).prototype = p = new cjs.Sprite();



(lib.lipstick3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(134);
}).prototype = p = new cjs.Sprite();



(lib.lipstick6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(135);
}).prototype = p = new cjs.Sprite();



(lib.location_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.location_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.location_0_3_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.location_0_4_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.location_0_5_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.location_0_6_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.location_0_7_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.location_0_8_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.location_1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.location_1_5_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.location_1_6_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.location_1_7_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.location_1_8_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.logotype_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.lower_shadow_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.maneken1 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.mascara1 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.mascara10 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.mascara11 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.mascara12 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.mascara13 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.mascara14 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.mascara16 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.mascara18 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.mascara2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.mascara3 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.mascara5 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.mascara6 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.mascara7 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.mascara8 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.mascara9 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.more_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(136);
}).prototype = p = new cjs.Sprite();



(lib.more_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(137);
}).prototype = p = new cjs.Sprite();



(lib.more_games_3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(138);
}).prototype = p = new cjs.Sprite();



(lib.more_games_4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(139);
}).prototype = p = new cjs.Sprite();



(lib.more_games_5_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(140);
}).prototype = p = new cjs.Sprite();



(lib.more_games_6_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(141);
}).prototype = p = new cjs.Sprite();



(lib.more_games_7_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.more_games_8_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.more_games_9_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.more_games_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.nav_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.next_1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.next_2_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_0_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(142);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(143);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(144);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(145);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(146);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_5_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(147);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_6_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(148);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_7_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(149);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_8_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(150);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_9_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(151);
}).prototype = p = new cjs.Sprite();



(lib.pencil0 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.pencil10 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.pencil11 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.pencil13 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.pencil14 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.pencil2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.pencil4 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.pencil5 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.pencil6 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.pencil8 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.photo_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.pipe_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(152);
}).prototype = p = new cjs.Sprite();



(lib.play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(153);
}).prototype = p = new cjs.Sprite();



(lib.play_again_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.play_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.pointer_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(154);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_0_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(155);
}).prototype = p = new cjs.Sprite();



(lib.rouge1 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.rouge2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.rouge3 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.rouge4 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.rouge5 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.rouge6 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.set_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.set_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(156);
}).prototype = p = new cjs.Sprite();



(lib.set_0_3_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.set_0_4_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.set_0_5_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.set_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.set_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(157);
}).prototype = p = new cjs.Sprite();



(lib.set_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.set_1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.set_1_5_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.shadows1 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.shadows11 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.shadows15 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.shadows19 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.shadows20 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.shadows25 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.shadows26 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.shadows3 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.shadows30 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.shadows4 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.shadows5 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.shadows6 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.shadows7 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.shelf_1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.shelf_2_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.shine_1_6_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(158);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(159);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(160);
}).prototype = p = new cjs.Sprite();



(lib.sound_3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(161);
}).prototype = p = new cjs.Sprite();



(lib.sound_4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(162);
}).prototype = p = new cjs.Sprite();



(lib.table_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.title_en_2_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.title_en_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_en_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(163);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(164);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_en_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(165);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(166);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_en_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(167);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(168);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_en_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(169);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(170);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(171);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(172);
}).prototype = p = new cjs.Sprite();



(lib.title_ru_2_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.title_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.track_move_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(173);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_1_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_2_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.preloader_20_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("AiVAAICVhiICWBiIiWBjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F82991").s().p("AkqAAIEqjGIErDGIkrDHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-20,60,40);
p.frameBounds = [rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#9B27B0","#9325AD","#691A99"],[0,0.325,1],0,4,0,0,4,130).s().p("AtyNzQlulugBoFQABoEFuluQFuluIEgBQIFABFuFuQFvFuAAIEQAAIFlvFuQluFvoFAAQoEAAlulvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-125,250,250);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#9B27B0","#9325AD","#691A99"],[0,0.325,1],4.6,124.8,0,4.6,124.8,255.8).s().p("AuWOWQl8l8AAoaQAAoZF8l9QF9l8IZAAQIaAAF8F8QF9F9AAIZQAAIal9F8Ql8F9oaAAQoZAAl9l9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-130,260,260);
p.frameBounds = [rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFFFF","#FFCCFF"],[0,1],0,-49.9,0,50).s().p("AlhHmQgVgOgMgWQgMgZAAgbIAAsbQAAgbAMgZQAMgWAVgOQAVgOAYAAQAYAAAWAOIJoGPQAVANAMAYQAMAYAAAZQAAAagMAYQgMAYgVANIpoGPQgWAOgYAAQgYAAgVgOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A07FeQigAAAAihIAAl5QAAihCgAAMAp3AAAQCgAAAAChIAAF5QAAChigAAg");
	this.shape.setTransform(150,35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,70);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("A0TgGIAAhkMAonAAAIAABkQqGBxqKAAQqIAAqPhxg");
	this.shape.setTransform(130,10.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,21.5);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#F77EBB","#F82991"],[0,1],0,17,0,-17).s().p("Ax8CqQhHAAgygyQgygyABhGQgBhFAygyQAygyBHABMAj5AAAQBHgBAyAyQAxAyAABFQAABGgxAyQgyAyhHAAg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#F77EBB","#F82991"],[0,1],0,-25,0,25).s().p("AyvD5QhTABg6g7Qg6g7AAhTIAAhiQAAhTA6g6QA6g6BTAAMAlfAAAQBTAAA6A6QA6A6ABBTIAABiQgBBTg6A7Qg6A7hTgBg");
	this.shape_1.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,280,50);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#66CCFF","#6699FF","#66CCFF"],[0,0.494,1],20,15,20,-15).s().p("A0TCVIAAkqMAonAAAIAAEqg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,30);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A3bXcMAAAgu3MAu3AAAMAAAAu3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F82991").s().p("AAADWIgDADIAAgHQhihIhJgjQhMgkgZguQgZgsACg0QABg2AygvQAxgvBIAIQBFAHA5BQQA6hQBFgHQBIgIAxAvQAyAvACA2QABA0gZAsQgZAuhMAkQhJAkhiBHIAAAHIgEgDg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-21.7,60,43.6);
p.frameBounds = [rect];


(lib.preloader_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.instruction_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.text = new cjs.Text("text", "100px 'Arial'");
	this.text.lineHeight = 114;
	this.text.lineWidth = 317;
	this.text.setTransform(-158.4,-55.8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160.4,-57.8,321,115.8);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCCFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.weapon_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory17();
	this.instance.setTransform(41.6,-31.2,0.723,0.723,0,-2.7,177.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoFFIIgUndIDsjxINHFRIjHG8g");
	this.shape.setTransform(2.9,-2.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.9,-41.8,107.6,78.3);
p.frameBounds = [rect];


(lib.weapon_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory17();
	this.instance.setTransform(-32.3,-40.4,0.723,0.723,17.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmeDPIg3nhIMQhCICbBxIgOI4g");
	this.shape.setTransform(-3.2,4.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.3,-40.4,100.1,81.4);
p.frameBounds = [rect];


(lib.weapon_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory16();
	this.instance.setTransform(82,-83.1,0.512,0.513,0,28.2,-151.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArpOZIFkueIQRwgIBeBAInBWlIrtJmg");
	this.shape.setTransform(-11.3,0.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85.9,-114.3,167.9,228.7);
p.frameBounds = [rect];


(lib.weapon_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory16();
	this.instance.setTransform(-45.4,-107.5,0.512,0.513,-6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Al5EVIBy2XIB+gNIHnUlIAcP6IkrAAg");
	this.shape.setTransform(4,-1.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45.4,-118.7,90.9,233.8);
p.frameBounds = [rect];


(lib.weapon_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory15();
	this.instance.setTransform(-46.7,-28.4,0.874,0.874,-3.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An6DkIg2obIO9hsICkIuIm+EZg");
	this.shape.setTransform(0.7,0.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.5,-41.3,112.4,84.2);
p.frameBounds = [rect];


(lib.weapon_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory16();
	this.instance.setTransform(100.9,-119.5,0.686,0.686,0,23.7,-156.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AupUUIFCzoISv4DIFhB/InrddIu/PTg");
	this.shape.setTransform(-6.3,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100.8,-155.1,201.6,310.3);
p.frameBounds = [rect];


(lib.weapon_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory15();
	this.instance.setTransform(-45,-31,0.874,0.874);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An7CSIgrnXIO7gwICSIvIk5C8g");
	this.shape.setTransform(0,0.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.2,-36.8,110.4,75);
p.frameBounds = [rect];


(lib.weapon_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory14();
	this.instance.setTransform(-75.3,-83.8,0.738,0.738,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am9B3IlHv2IB7heIRdNeIExORIkIDMg");
	this.shape.setTransform(1,4.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76.3,-112.7,154.7,225.5);
p.frameBounds = [rect];


(lib.weapon_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory14();
	this.instance.setTransform(-88.6,-124.2,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArLAUIja1hIDIhZIU9UlIFGWQIomCYg");
	this.shape.setTransform(1.9,4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91.6,-151.9,187,304);
p.frameBounds = [rect];


(lib.weapon_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory14();
	this.instance.setTransform(-34.4,-107.3,0.738,0.738,2.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am1haIA7v/IC9ggIIbReIBXRFInDBQg");
	this.shape.setTransform(1.5,-0.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.5,-115.4,89.9,229.3);
p.frameBounds = [rect];


(lib.weapon_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory13();
	this.instance.setTransform(-1.8,-120,0.751,0.751,13.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aiiy6IFRgCMgArAl2IkyADg");
	this.shape.setTransform(-3.1,1.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.2,-120,110.4,242.9);
p.frameBounds = [rect];


(lib.weapon_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory1();
	this.instance.setTransform(-124.5,-141.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A1nPdMAc1gnHIMLAAICPDFMgiAAsQg");
	this.shape.setTransform(-0.7,11);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-139,-141.5,276.8,304.1);
p.frameBounds = [rect];


(lib.weapon_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory13();
	this.instance.setTransform(-39.9,-109.1,0.727,0.727,-6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ADCSkMgLQgiTIEojMMAL1AjzIhZCEg");
	this.shape.setTransform(-4.1,-2.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.9,-123.6,105.6,242.5);
p.frameBounds = [rect];


(lib.wardrobe_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_2_img();
	this.instance.setTransform(-210,-255);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-255,420,510);
p.frameBounds = [rect];


(lib.wardrobe_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_1_img();
	this.instance.setTransform(-225,-240);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-225,-240,450,480);
p.frameBounds = [rect];


(lib.title_filter_body_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_en_img();
	this.instance.setTransform(-100,-20);

	this.instance_1 = new lib.title_filter_ru_img();
	this.instance_1.setTransform(-100,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-20,200,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_3_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_3_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.title_filter_body_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_2_en_img();

	this.instance_1 = new lib.title_filter_2_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,240,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_1_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_1_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, new cjs.Rectangle(0,0,240,40)];


(lib.title_filter_body_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_0_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_0_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.table_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.table_img();
	this.instance.setTransform(-480,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-480,-40,960,80);
p.frameBounds = [rect];


(lib.shoes_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_shoes6cl();
	this.instance.setTransform(-39.7,-34.3,0.893,0.893);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.shoes_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_shoes6cl();
	this.instance.setTransform(-36,-80,0.85,0.85);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBNRIAA6hIODAAIAAahg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-85,90,170);
p.frameBounds = [rect];


(lib.shoes_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_shoes6cl();
	this.instance.setTransform(-49,-38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.shoes_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_shoes6cl();
	this.instance.setTransform(-38.9,-41.4,0.829,0.829);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-55,90,110);
p.frameBounds = [rect];


(lib.shoes_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_shoes5cl();
	this.instance.setTransform(-42.8,-47.3,0.893,0.893);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.shoes_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_shoes5cl();
	this.instance.setTransform(-43.8,-46.6,0.933,0.933);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBImIAAxKIODAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-55,90,110);
p.frameBounds = [rect];


(lib.shoes_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_shoes5cl();
	this.instance.setTransform(-47,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.shoes_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_shoes5cl();
	this.instance.setTransform(-39.4,-39.3,0.829,0.829);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-55,90,110);
p.frameBounds = [rect];


(lib.shoes_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_shoes4cl();
	this.instance.setTransform(-41.1,-40.6,0.893,0.893);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.shoes_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_shoes4cl();
	this.instance.setTransform(-41.5,-35.9,0.933,0.933);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBImIAAxKIODAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-55,90,110);
p.frameBounds = [rect];


(lib.shoes_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_shoes4cl();
	this.instance.setTransform(-46,-45.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.shoes_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_shoes4cl();
	this.instance.setTransform(-36.5,-28.2,0.829,0.829);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-55,90,110);
p.frameBounds = [rect];


(lib.shoes_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_shoes3cl();
	this.instance.setTransform(-44.7,-42,0.913,0.913);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.shoes_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_shoes3cl();
	this.instance.setTransform(-45.5,-70.3,0.765,0.765);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzLuIAA3bIPnAAIAAXbg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-75,100,150);
p.frameBounds = [rect];


(lib.shoes_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_shoes3cl();
	this.instance.setTransform(-49,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.shoes_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_shoes3cl();
	this.instance.setTransform(-41,-41.4,0.829,0.829);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-55,90,110);
p.frameBounds = [rect];


(lib.shoes_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_shoes2cl();
	this.instance.setTransform(-43.4,-43.4,0.913,0.913);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.shoes_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_shoes2cl();
	this.instance.setTransform(-38,-41.6,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBImIAAxKIODAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-55,90,110);
p.frameBounds = [rect];


(lib.shoes_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_shoes2cl();
	this.instance.setTransform(-44,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.shoes_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_shoes2cl();
	this.instance.setTransform(-39,-37.3,0.829,0.829);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-55,90,110);
p.frameBounds = [rect];


(lib.shelf_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shelf_2_img();
	this.instance.setTransform(-185,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-25,372,50);
p.frameBounds = [rect];


(lib.shelf_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shelf_1_img();
	this.instance.setTransform(-199,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-30,398,60);
p.frameBounds = [rect];


(lib.shadows_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.h_shadows1();
	this.instance.setTransform(-54,-63,0.36,0.36);

	this.instance_1 = new lib.h_shadows2();
	this.instance_1.setTransform(-54,-63,0.36,0.36);

	this.instance_2 = new lib.h_shadows3();
	this.instance_2.setTransform(-54,-63,0.36,0.36);

	this.instance_3 = new lib.h_shadows4();
	this.instance_3.setTransform(-54,-63,0.36,0.36);

	this.instance_4 = new lib.h_shadows5();
	this.instance_4.setTransform(-54,-63,0.36,0.36);

	this.instance_5 = new lib.h_shadows6();
	this.instance_5.setTransform(-54,-63,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54,-63,108,126);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.shadows_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows4();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows4();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows6();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows20();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows25();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows15();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows3();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows4();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows1();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows6();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows19();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows15();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows7();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows5();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows26();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows26();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows15();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows7();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows25();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows11();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows3();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows1();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows15();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.shadows_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows30();
	this.instance.setTransform(-48.4,-41.6,0.646,0.646);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.set_1_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_1_5_img();
	this.instance.setTransform(-25.7,-73,0.573,0.573);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.7,-73,51.6,146);
p.frameBounds = [rect];


(lib.set_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_1_4_img();
	this.instance.setTransform(-9,71,0.35,0.35,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-9,-72,17.6,143);
p.frameBounds = [rect];


(lib.set_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_1_3_img();
	this.instance.setTransform(-49,-42,0.651,0.651);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49,-42,97.7,84);
p.frameBounds = [rect];


(lib.set_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_1_2_img();
	this.instance.setTransform(-20,-59,0.786,0.787);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-59,39.3,118);
p.frameBounds = [rect];


(lib.set_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_1_1_img();
	this.instance.setTransform(-42,-48,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42,-48,83.9,96);
p.frameBounds = [rect];


(lib.set_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AlgFgQiTiSAAjOQAAjNCTiTQCTiTDNAAQDOAACTCTQCTCTAADNQAADOiTCSQiTCUjOAAQjNAAiTiUg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.set_0_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_0_5_img();
	this.instance.setTransform(-26,-73,0.573,0.573);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-26,-73,51.6,146);
p.frameBounds = [rect];


(lib.set_0_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_0_4_img();
	this.instance.setTransform(-9,71,0.35,0.35,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-9,-72,17.5,143);
p.frameBounds = [rect];


(lib.set_0_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_0_3_img();
	this.instance.setTransform(-49,-42,0.651,0.651);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49,-42,97.7,84);
p.frameBounds = [rect];


(lib.set_0_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_0_2_img();
	this.instance.setTransform(-20,-59,0.787,0.787);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-59,39.4,118);
p.frameBounds = [rect];


(lib.set_0_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_0_1_img();
	this.instance.setTransform(-42,-48,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42,-48,83.9,96);
p.frameBounds = [rect];


(lib.pipe_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pipe_img();
	this.instance.setTransform(-175,-9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-9,350,18);
p.frameBounds = [rect];


(lib.lower_shadow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.lower_shadow_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.lips_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lips1();
	this.instance.setTransform(-54,-63,0.36,0.36);

	this.instance_1 = new lib.lips2();
	this.instance_1.setTransform(-54,-63,0.36,0.36);

	this.instance_2 = new lib.lips3();
	this.instance_2.setTransform(-54,-63,0.36,0.36);

	this.instance_3 = new lib.lips4();
	this.instance_3.setTransform(-54,-63,0.36,0.36);

	this.instance_4 = new lib.lips5();
	this.instance_4.setTransform(-54,-63,0.36,0.36);

	this.instance_5 = new lib.lips6();
	this.instance_5.setTransform(-54,-63,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54,-63,108,126);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.lips_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick29();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick22();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick19();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick22();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick13();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick3();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick14();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick0();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick2();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick19();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick2();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick3();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick27();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick6();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick3();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick2();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick0();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick21();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick6();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.lips_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick21();
	this.instance.setTransform(-17.6,-52.8,0.704,0.704);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.jasmine_shadows_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_shadows_1();
	this.instance.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_1 = new lib.jasmine_shadows_2();
	this.instance_1.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_2 = new lib.jasmine_shadows_3();
	this.instance_2.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_3 = new lib.jasmine_shadows_4();
	this.instance_3.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_4 = new lib.jasmine_shadows_5();
	this.instance_4.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_5 = new lib.jasmine_shadows_6();
	this.instance_5.setTransform(-44.9,-52.2,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-52.2,89.9,104.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.jasmine_rumana_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_rumana1();
	this.instance.setTransform(-45,-52.4,0.36,0.36);

	this.instance_1 = new lib.elsa_rumana2();
	this.instance_1.setTransform(-45,-52.4,0.36,0.36);

	this.instance_2 = new lib.elsa_rumana3();
	this.instance_2.setTransform(-45,-52.4,0.36,0.36);

	this.instance_3 = new lib.elsa_rumana4();
	this.instance_3.setTransform(-45,-52.4,0.36,0.36);

	this.instance_4 = new lib.elsa_rumana5();
	this.instance_4.setTransform(-45,-52.4,0.36,0.36);

	this.instance_5 = new lib.elsa_rumana6();
	this.instance_5.setTransform(-45,-52.4,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-52.4,90,104.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.jasmine_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.hero2_accessory4();
	this.instance.setTransform(-67,-290.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 8
	this.instance_1 = new lib.hero2_accessory3();
	this.instance_1.setTransform(-44.4,-221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// jasmine_fringle_all
	this.instance_2 = new lib.jasmine_fringle5();
	this.instance_2.setTransform(-90.9,-277,0.68,0.68);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// jasmine_eyelashes_all
	this.instance_3 = new lib.jasmine_eyelashes1();
	this.instance_3.setTransform(-46.4,-263.9,0.368,0.368);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// jasmine_eyes.png
	this.instance_4 = new lib.jasmine_eyes();
	this.instance_4.setTransform(-46.4,-263.9,0.368,0.368);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// jasmine_shadows_all
	this.instance_5 = new lib.jasmine_shadows_1();
	this.instance_5.setTransform(-46.4,-263.9,0.368,0.368);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// jasmine_eyebrows_all
	this.instance_6 = new lib.jasmine_eyebrows_1();
	this.instance_6.setTransform(-46.4,-263.9,0.368,0.368);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// jasmine_rumana_all
	this.instance_7 = new lib.elsa_rumana1();
	this.instance_7.setTransform(-48.3,-268.8,0.372,0.372);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// jasmine_head.png
	this.instance_8 = new lib.jasmine_head();
	this.instance_8.setTransform(-46.4,-263.9,0.368,0.368);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 9
	this.instance_9 = new lib.hero2_jacket1();
	this.instance_9.setTransform(-155,-149.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 3
	this.instance_10 = new lib.hero2_top2();
	this.instance_10.setTransform(-66.8,-156.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 5
	this.instance_11 = new lib.hero2_shoes2();
	this.instance_11.setTransform(-60.9,252.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 4
	this.instance_12 = new lib.hero2_bottom2();
	this.instance_12.setTransform(-88,-46.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// jasmine_body.png
	this.instance_13 = new lib.hero2_body();
	this.instance_13.setTransform(-126.7,-178.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// jasmine_hair_all
	this.instance_14 = new lib.jasmine_hair5();
	this.instance_14.setTransform(-64.1,-249.5,0.654,0.654);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 12
	this.instance_15 = new lib.hero2_accessory1();
	this.instance_15.setTransform(-156.5,-147.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-156.5,-290.2,292.5,634.5);
p.frameBounds = [rect];


(lib.jasmine_lips_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_lips_1();
	this.instance.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_1 = new lib.jasmine_lips_2();
	this.instance_1.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_2 = new lib.jasmine_lips_3();
	this.instance_2.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_3 = new lib.jasmine_lips_4();
	this.instance_3.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_4 = new lib.jasmine_lips_5();
	this.instance_4.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_5 = new lib.jasmine_lips_6();
	this.instance_5.setTransform(-44.9,-52.2,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-52.2,89.9,104.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.jasmine_hairstyle6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.jasmine_fringle6();
	this.instance.setTransform(-85.2,-121.1,0.55,0.55);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-55.2,-106.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.jasmine_hair6();
	this.instance_2.setTransform(-78.3,-97.3,0.55,0.55);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85.2,-121.1,133.9,185.5);
p.frameBounds = [rect];


(lib.jasmine_hairstyle5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.jasmine_fringle5();
	this.instance.setTransform(-83.3,-114.8,0.55,0.55);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-55.2,-106.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.jasmine_hair5();
	this.instance_2.setTransform(-67.3,-87.3,0.55,0.55);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83.3,-114.8,130.4,156.2);
p.frameBounds = [rect];


(lib.jasmine_hairstyle4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.jasmine_fringe4();
	this.instance.setTransform(-51.4,-114.2,0.602,0.602);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-55.2,-106.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.jasmine_hair4();
	this.instance_2.setTransform(-64.4,-126.3,0.55,0.55);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.4,-126.3,110.6,175.5);
p.frameBounds = [rect];


(lib.jasmine_hairstyle3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.jasmine_fringe3();
	this.instance.setTransform(-50.4,-114.2,0.602,0.602);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-55.2,-106.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.jasmine_hair3();
	this.instance_2.setTransform(-82.3,-119.2,0.55,0.55);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-82.3,-119.2,157.9,197.5);
p.frameBounds = [rect];


(lib.jasmine_hairstyle2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.jasmine_fringe2();
	this.instance.setTransform(-63.2,-121.5,0.602,0.602);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-55.2,-106.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.2,-121.5,103.8,159.5);
p.frameBounds = [rect];


(lib.jasmine_hair_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_hair1();
	this.instance.setTransform(-87.7,-148.4,0.37,0.37);

	this.instance_1 = new lib.jasmine_hair3();
	this.instance_1.setTransform(-120.2,-186.7,0.76,0.76);

	this.instance_2 = new lib.jasmine_hair4();
	this.instance_2.setTransform(-89.2,-193.3,0.76,0.76);

	this.instance_3 = new lib.jasmine_hair5();
	this.instance_3.setTransform(-97.2,-160.1,0.769,0.769);

	this.instance_4 = new lib.jasmine_hair6();
	this.instance_4.setTransform(-96.5,-152.9,0.69,0.69);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.7,-148.4,175.4,296.8);
p.frameBounds = [rect, null, new cjs.Rectangle(-120.2,-186.7,218.1,272.9), new cjs.Rectangle(-89.2,-193.3,152.8,242.5), new cjs.Rectangle(-97.2,-160.1,144.6,168.4), new cjs.Rectangle(-96.5,-152.9,159.4,202.9)];


(lib.jasmine_fringle_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_fringe1();
	this.instance.setTransform(-58.9,-45.4,0.82,0.82);

	this.instance_1 = new lib.jasmine_fringe2();
	this.instance_1.setTransform(-61.9,-45.8,0.76,0.76);

	this.instance_2 = new lib.jasmine_fringe3();
	this.instance_2.setTransform(-47.9,-39.1,0.76,0.76);

	this.instance_3 = new lib.jasmine_fringe4();
	this.instance_3.setTransform(-47.2,-32.4,0.76,0.76);

	this.instance_4 = new lib.jasmine_fringle5();
	this.instance_4.setTransform(-88.7,-42.3,0.69,0.69);

	this.instance_5 = new lib.jasmine_fringle6();
	this.instance_5.setTransform(-87.3,-49.6,0.69,0.69);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.9,-45.4,118.9,91);
p.frameBounds = [rect, new cjs.Rectangle(-61.9,-45.8,128.5,201.4), new cjs.Rectangle(-47.9,-39.1,102.6,197.6), new cjs.Rectangle(-47.2,-32.4,98.8,88.9), new cjs.Rectangle(-88.7,-42.3,163.5,196), new cjs.Rectangle(-87.3,-49.6,138.7,189.8)];


(lib.jasmine_eyelashes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_eyelashes1();
	this.instance.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_1 = new lib.jasmine_eyelashes2();
	this.instance_1.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_2 = new lib.jasmine_eyelashes_3();
	this.instance_2.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_3 = new lib.jasmine_eyelashes_4();
	this.instance_3.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_4 = new lib.jasmine_eyelashes_5();
	this.instance_4.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_5 = new lib.jasmine_eyelashes_6();
	this.instance_5.setTransform(-44.9,-52.2,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-52.2,89.9,104.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.jasmine_eyebrows_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_eyebrows_1();
	this.instance.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_1 = new lib.jasmine_eyebrows_2();
	this.instance_1.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_2 = new lib.jasmine_eyebrows_3();
	this.instance_2.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_3 = new lib.jasmine_eyebrows_4();
	this.instance_3.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_4 = new lib.jasmine_eyebrows_5();
	this.instance_4.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_5 = new lib.jasmine_eyebrows_6();
	this.instance_5.setTransform(-44.9,-52.2,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-52.2,89.9,104.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.indicator_part_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_4_img();
	this.instance.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.indicator_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,220,30);
p.frameBounds = [rect];


(lib.indicator_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.indicator_1_img();
	this.instance.setTransform(-140,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-40,280,80);
p.frameBounds = [rect];


(lib.hint_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hint_2_img();
	this.instance.setTransform(-33,-51.1,0.825,0.825);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33,-51.1,66,102.3);
p.frameBounds = [rect];


(lib.hero4_top = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_top1();
	this.instance.setTransform(-67.5,-52);

	this.instance_1 = new lib.hero4_top2();
	this.instance_1.setTransform(-66,-100.6);

	this.instance_2 = new lib.hero4_top3();
	this.instance_2.setTransform(-68.9,-63.8);

	this.instance_3 = new lib.hero4_top4();
	this.instance_3.setTransform(-65.6,-51.7);

	this.instance_4 = new lib.hero4_top5();
	this.instance_4.setTransform(-67.1,-62.2);

	this.instance_5 = new lib.hero4_top6();
	this.instance_5.setTransform(-66.3,-60.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.5,-52,135,104);
p.frameBounds = [rect, new cjs.Rectangle(-66,-100.6,129,145), new cjs.Rectangle(-68.9,-63.8,134,92), new cjs.Rectangle(-65.6,-51.7,101,74), new cjs.Rectangle(-67.1,-62.2,180,177), new cjs.Rectangle(-66.3,-60.6,90,87)];


(lib.hero4_shoes = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_shoes1();
	this.instance.setTransform(-87.5,-45);

	this.instance_1 = new lib.hero4_shoes2();
	this.instance_1.setTransform(-86.9,-53.5);

	this.instance_2 = new lib.hero4_shoes3();
	this.instance_2.setTransform(-89.9,-53.5);

	this.instance_3 = new lib.hero4_shoes4();
	this.instance_3.setTransform(-87.4,-45.5);

	this.instance_4 = new lib.hero4_shoes5();
	this.instance_4.setTransform(-91.4,-63.5);

	this.instance_5 = new lib.hero4_shoes6();
	this.instance_5.setTransform(-87.4,-35.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.5,-45,175,90);
p.frameBounds = [rect, new cjs.Rectangle(-86.9,-53.5,178,95), new cjs.Rectangle(-89.9,-53.5,181,99), new cjs.Rectangle(-87.4,-45.5,176,91), new cjs.Rectangle(-91.4,-63.5,181,111), new cjs.Rectangle(-87.4,-35.5,173,77)];


(lib.hero4_jacket = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_jacket1();
	this.instance.setTransform(-60,-53.5);

	this.instance_1 = new lib.hero4_jacket2();
	this.instance_1.setTransform(-64.5,-52.4);

	this.instance_2 = new lib.hero4_jacket3();
	this.instance_2.setTransform(-140.3,-46.8);

	this.instance_3 = new lib.hero4_jacket4();
	this.instance_3.setTransform(-112.1,-65.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-53.5,120,107);
p.frameBounds = [rect, new cjs.Rectangle(-64.5,-52.4,117,133), new cjs.Rectangle(-140.3,-46.8,286,311), new cjs.Rectangle(-112.1,-65.1,224,217), null];


(lib.hero4_bottom = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_bottom1();
	this.instance.setTransform(-99.5,-189);

	this.instance_1 = new lib.hero4_bottom2();
	this.instance_1.setTransform(-96,-195);

	this.instance_2 = new lib.hero4_bottom3();
	this.instance_2.setTransform(-98,-194.5);

	this.instance_3 = new lib.hero4_bottom4();
	this.instance_3.setTransform(-100,-192);

	this.instance_4 = new lib.hero4_bottom5();
	this.instance_4.setTransform(-95.5,-210);

	this.instance_5 = new lib.hero4_bottom6();
	this.instance_5.setTransform(-95,-190.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-189,199,378);
p.frameBounds = [rect, new cjs.Rectangle(-96,-195,197,385), new cjs.Rectangle(-98,-194.5,199,384), new cjs.Rectangle(-100,-192,201,382), new cjs.Rectangle(-95.5,-210,175,335), new cjs.Rectangle(-95,-190.9,121,70)];


(lib.hero4_accessory_all6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_hand();
	this.instance.setTransform(8,112.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:true},1).wait(1));

	// Слой 1
	this.instance_1 = new lib.hero1_accessory13();
	this.instance_1.setTransform(-40.5,-155);

	this.instance_2 = new lib.hero1_accessory14();
	this.instance_2.setTransform(-24,-1.5);

	this.instance_3 = new lib.hero1_accessory15();
	this.instance_3.setTransform(-60,74);

	this.instance_4 = new lib.hero1_accessory16();
	this.instance_4.setTransform(-41.5,75.5);

	this.instance_5 = new lib.hero1_accessory17();
	this.instance_5.setTransform(-73.5,77.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40.5,-155,78,310);
p.frameBounds = [rect, new cjs.Rectangle(-24,-1.5,107,286), new cjs.Rectangle(-60,74,103,71), new cjs.Rectangle(-41.5,75.5,129,437), new cjs.Rectangle(-73.5,77.5,119,81), null];


(lib.hero4_accessory_all5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory3();
	this.instance.setTransform(-130.5,-56.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130.5,-56.5,261,113);
p.frameBounds = [rect, null];


(lib.hero4_accessory_all4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory7();
	this.instance.setTransform(-46.5,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.5,-13.5,93,27);
p.frameBounds = [rect, null];


(lib.hero4_accessory_all3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory2();
	this.instance.setTransform(-47,-24.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47,-24.5,95,49);
p.frameBounds = [rect, null];


(lib.hero4_accessory_all2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory4();
	this.instance.setTransform(-42,-17);

	this.instance_1 = new lib.hero4_accessory6();
	this.instance_1.setTransform(-42.5,-15.7);

	this.instance_2 = new lib.hero4_accessory5();
	this.instance_2.setTransform(-42,-24.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42,-17,84,34);
p.frameBounds = [rect, new cjs.Rectangle(-42.5,-15.7,85,35), new cjs.Rectangle(-42,-24.7,83,73), null];


(lib.hero4_accessory_all1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory1();
	this.instance.setTransform(-21,-22);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-21,-22,42,44);
p.frameBounds = [rect, null];


(lib.hero3_top = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top1();
	this.instance.setTransform(-90,-88.5);

	this.instance_1 = new lib.hero3_top2();
	this.instance_1.setTransform(-88,-90);

	this.instance_2 = new lib.hero3_top3();
	this.instance_2.setTransform(-88,-81);

	this.instance_3 = new lib.hero3_top4();
	this.instance_3.setTransform(-87,-79);

	this.instance_4 = new lib.hero3_top5();
	this.instance_4.setTransform(-93,-80);

	this.instance_5 = new lib.hero3_top6();
	this.instance_5.setTransform(-89,-80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-88.5,180,177);
p.frameBounds = [rect, new cjs.Rectangle(-88,-90,90,87), new cjs.Rectangle(-88,-81,97,116), new cjs.Rectangle(-87,-79,97,73), new cjs.Rectangle(-93,-80,103,131), new cjs.Rectangle(-89,-80.5,93,92)];


(lib.hero3_shoes = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_shoes1();
	this.instance.setTransform(-86.5,-78.5);

	this.instance_1 = new lib.hero3_shoes2();
	this.instance_1.setTransform(-94,-26);

	this.instance_2 = new lib.hero3_shoes3();
	this.instance_2.setTransform(-86.4,-112.5);

	this.instance_3 = new lib.hero3_shoes4();
	this.instance_3.setTransform(-88,-3);

	this.instance_4 = new lib.hero3_shoes5();
	this.instance_4.setTransform(-90,-23);

	this.instance_5 = new lib.hero3_shoes6();
	this.instance_5.setTransform(-85,-110);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86.5,-78.5,173,157);
p.frameBounds = [rect, new cjs.Rectangle(-94,-26,181,111), new cjs.Rectangle(-86.4,-112.5,172,184), new cjs.Rectangle(-88,-3,173,77), new cjs.Rectangle(-90,-23,177,100), new cjs.Rectangle(-85,-110,173,189)];


(lib.hero3_jacket = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket1();
	this.instance.setTransform(-99,-108.5);

	this.instance_1 = new lib.hero3_jacket2();
	this.instance_1.setTransform(-96.9,-90);

	this.instance_2 = new lib.hero3_jacket3();
	this.instance_2.setTransform(-82.5,-99);

	this.instance_3 = new lib.hero3_jacket4();
	this.instance_3.setTransform(-78.5,-106.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99,-108.5,198,217);
p.frameBounds = [rect, new cjs.Rectangle(-96.9,-90,193,184), new cjs.Rectangle(-82.5,-99,163,148), new cjs.Rectangle(-78.5,-106.2,147,127), null];


(lib.hero3_bottom = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom1();
	this.instance.setTransform(-87.5,-167.5);

	this.instance_1 = new lib.hero3_bottom2();
	this.instance_1.setTransform(-87.7,-174);

	this.instance_2 = new lib.hero3_bottom3();
	this.instance_2.setTransform(-87,-153);

	this.instance_3 = new lib.hero3_bottom4();
	this.instance_3.setTransform(-88,-158.9);

	this.instance_4 = new lib.hero3_bottom5();
	this.instance_4.setTransform(-87,-148.5);

	this.instance_5 = new lib.hero3_bottom6();
	this.instance_5.setTransform(-96,-147.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.5,-167.5,175,335);
p.frameBounds = [rect, new cjs.Rectangle(-87.7,-174,176,342), new cjs.Rectangle(-87,-153,121,70), new cjs.Rectangle(-88,-158.9,174,316), new cjs.Rectangle(-87,-148.5,174,307), new cjs.Rectangle(-96,-147.5,183,308)];


(lib.hero3_accessory_all5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory8();
	this.instance.setTransform(-21.5,-20.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-21.5,-20.5,43,41);
p.frameBounds = [rect, null];


(lib.hero3_accessory_all4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory3();
	this.instance.setTransform(-115.5,-78);

	this.instance_1 = new lib.hero3_accessory6();
	this.instance_1.setTransform(-44,-39.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115.5,-78,231,156);
p.frameBounds = [rect, new cjs.Rectangle(-44,-39.2,91,77), null];


(lib.hero3_accessory_all3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory2();
	this.instance.setTransform(-42.5,-17.5);

	this.instance_1 = new lib.hero3_accessory9();
	this.instance_1.setTransform(-43.5,-25.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42.5,-17.5,85,35);
p.frameBounds = [rect, new cjs.Rectangle(-43.5,-25.7,85,43), null];


(lib.hero3_accessory_all2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory1();
	this.instance.setTransform(-44,-17);

	this.instance_1 = new lib.hero3_accessory4();
	this.instance_1.setTransform(-45.5,-17.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44,-17,88,34);
p.frameBounds = [rect, new cjs.Rectangle(-45.5,-17.2,93,27), null];


(lib.hero3_accessory_all1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory5();
	this.instance.setTransform(-111,-24);

	this.instance_1 = new lib.hero3_accessory7();
	this.instance_1.setTransform(-109.5,-75.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111,-24,222,48);
p.frameBounds = [rect, new cjs.Rectangle(-109.5,-75.2,218,99), null];


(lib.hero2_top = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top1();
	this.instance.setTransform(-67,-46);

	this.instance_1 = new lib.hero2_top2();
	this.instance_1.setTransform(-64.5,-41);

	this.instance_2 = new lib.hero2_top3();
	this.instance_2.setTransform(-86.5,-37.5);

	this.instance_3 = new lib.hero2_top4();
	this.instance_3.setTransform(-63.5,-34.5);

	this.instance_4 = new lib.hero2_top5();
	this.instance_4.setTransform(-63.5,-39);

	this.instance_5 = new lib.hero2_top6();
	this.instance_5.setTransform(-64.5,-50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67,-46,134,92);
p.frameBounds = [rect, new cjs.Rectangle(-64.5,-41,92,95), new cjs.Rectangle(-86.5,-37.5,164,161), new cjs.Rectangle(-63.5,-34.5,101,74), new cjs.Rectangle(-63.5,-39,110,98), new cjs.Rectangle(-64.5,-50,121,134)];


(lib.hero2_shoes = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_shoes1();
	this.instance.setTransform(-85,-42.5);

	this.instance_1 = new lib.hero2_shoes2();
	this.instance_1.setTransform(-86.9,-44.5);

	this.instance_2 = new lib.hero2_shoes3();
	this.instance_2.setTransform(-92.4,-54);

	this.instance_3 = new lib.hero2_shoes4();
	this.instance_3.setTransform(-90.4,-46.5);

	this.instance_4 = new lib.hero2_shoes5();
	this.instance_4.setTransform(-91.4,-49.5);

	this.instance_5 = new lib.hero2_shoes6();
	this.instance_5.setTransform(-86.9,-30.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-42.5,170,85);
p.frameBounds = [rect, new cjs.Rectangle(-86.9,-44.5,176,92), new cjs.Rectangle(-92.4,-54,181,99), new cjs.Rectangle(-90.4,-46.5,176,91), new cjs.Rectangle(-91.4,-49.5,178,92), new cjs.Rectangle(-86.9,-30.5,174,77)];


(lib.hero2_jacket = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket1();
	this.instance.setTransform(-145.5,-156);

	this.instance_1 = new lib.hero2_jacket2();
	this.instance_1.setTransform(-97.9,-183);

	this.instance_2 = new lib.hero2_jacket3();
	this.instance_2.setTransform(-76.9,-181.5);

	this.instance_3 = new lib.hero2_jacket4();
	this.instance_3.setTransform(-82.4,-175.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-145.5,-156,291,311);
p.frameBounds = [rect, new cjs.Rectangle(-97.9,-183,211,279), new cjs.Rectangle(-76.9,-181.5,164,158), new cjs.Rectangle(-82.4,-175.5,184,193), null];


(lib.hero2_bottom_all2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom2();
	this.instance.setTransform(-91.5,-152);

	this.instance_1 = new lib.hero2_bottom3();
	this.instance_1.setTransform(-91,-149);

	this.instance_2 = new lib.hero2_bottom4();
	this.instance_2.setTransform(-88,-146);

	this.instance_3 = new lib.hero2_bottom5();
	this.instance_3.setTransform(-93.5,-150);

	this.instance_4 = new lib.hero2_bottom6();
	this.instance_4.setTransform(-89.4,-151);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, new cjs.Rectangle(-91.5,-152,199,384), new cjs.Rectangle(-91,-149,199,382), new cjs.Rectangle(-88,-146,174,312), new cjs.Rectangle(-93.5,-150,201,382), new cjs.Rectangle(-89.4,-151,197,383), null];


(lib.hero2_bottom_all1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom1();
	this.instance.setTransform(-90,-170.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-170.5,180,341);
p.frameBounds = [rect, rect=null, rect, rect, rect, rect, rect];


(lib.hero2_accessory_all5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory2();
	this.instance.setTransform(-123,-53);

	this.instance_1 = new lib.hero2_accessory5();
	this.instance_1.setTransform(67.5,-13.2);

	this.instance_2 = new lib.hero2_accessory9();
	this.instance_2.setTransform(-108,-8.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-123,-53,246,106);
p.frameBounds = [rect, new cjs.Rectangle(67.5,-13.2,29,27), new cjs.Rectangle(-108,-8.7,217,50), null];


(lib.hero2_accessory_all4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory4();
	this.instance.setTransform(-64.5,-57.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.5,-57.5,129,115);
p.frameBounds = [rect, null];


(lib.hero2_accessory_all3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory3();
	this.instance.setTransform(-41.5,-36.5);

	this.instance_1 = new lib.hero2_accessory7();
	this.instance_1.setTransform(-40.5,-36.7);

	this.instance_2 = new lib.hero2_accessory8();
	this.instance_2.setTransform(-41.5,-39.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41.5,-36.5,83,73);
p.frameBounds = [rect, new cjs.Rectangle(-40.5,-36.7,86,37), new cjs.Rectangle(-41.5,-39.7,88,43), null];


(lib.hero2_accessory_all2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory1();
	this.instance.setTransform(-124.5,-141.5);

	this.instance_1 = new lib.hero1_accessory14();
	this.instance_1.setTransform(-58.5,118.8,1,1,-130.3);

	this.instance_2 = new lib.hero1_accessory16();
	this.instance_2.setTransform(-53.4,187.6,0.833,0.833,-144.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.5,-141.5,249,283);
p.frameBounds = [rect, new cjs.Rectangle(-127.7,-147.7,287.4,266.6), new cjs.Rectangle(-140.6,-170.8,300.1,358.4), null];


(lib.hero2_accessory_all1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory6();
	this.instance.setTransform(-34,-18);

	this.instance_1 = new lib.hero2_accessory10();
	this.instance_1.setTransform(-9.5,-29.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-34,-18,68,36);
p.frameBounds = [rect, new cjs.Rectangle(-9.5,-29.2,30,15), null];


(lib.hero1_top = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top1();
	this.instance.setTransform(-65.5,-54);

	this.instance_1 = new lib.hero1_top2();
	this.instance_1.setTransform(-107.4,-60.5);

	this.instance_2 = new lib.hero1_top3();
	this.instance_2.setTransform(-65,-55);

	this.instance_3 = new lib.hero1_top4();
	this.instance_3.setTransform(-119.4,-65.5);

	this.instance_4 = new lib.hero1_top5();
	this.instance_4.setTransform(-63.5,-103.5);

	this.instance_5 = new lib.hero1_top6();
	this.instance_5.setTransform(-78,-55.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.5,-54,131,108);
p.frameBounds = [rect, new cjs.Rectangle(-107.4,-60.5,197,159), new cjs.Rectangle(-65,-55,135,104), new cjs.Rectangle(-119.4,-65.5,208,170), new cjs.Rectangle(-63.5,-103.5,129,145), new cjs.Rectangle(-78,-55.5,159,124)];


(lib.hero1_shoes = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_shoes1();
	this.instance.setTransform(-86,-74.5);

	this.instance_1 = new lib.hero1_shoes2();
	this.instance_1.setTransform(-86.5,-19.5);

	this.instance_2 = new lib.hero1_shoes3();
	this.instance_2.setTransform(-92,-26);

	this.instance_3 = new lib.hero1_shoes4();
	this.instance_3.setTransform(-87,1);

	this.instance_4 = new lib.hero1_shoes5();
	this.instance_4.setTransform(-88.9,-25.5);

	this.instance_5 = new lib.hero1_shoes6();
	this.instance_5.setTransform(-89.4,-31);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-74.5,172,149);
p.frameBounds = [rect, new cjs.Rectangle(-86.5,-19.5,175,90), new cjs.Rectangle(-92,-26,181,100), new cjs.Rectangle(-87,1,173,68), new cjs.Rectangle(-88.9,-25.5,178,95), new cjs.Rectangle(-89.4,-31,176,100), null];


(lib.hero1_jacket = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket1();
	this.instance.setTransform(-60,-53.5);

	this.instance_1 = new lib.hero1_jacket2();
	this.instance_1.setTransform(-67.5,-49.2);

	this.instance_2 = new lib.hero1_jacket3();
	this.instance_2.setTransform(-63,-47);

	this.instance_3 = new lib.hero1_jacket4();
	this.instance_3.setTransform(-60,-61);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-53.5,120,107);
p.frameBounds = [rect, new cjs.Rectangle(-67.5,-49.2,153,130), new cjs.Rectangle(-63,-47,117,133), new cjs.Rectangle(-60,-61,127,120), null];


(lib.hero1_bottom = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom1();
	this.instance.setTransform(-85.5,-126);

	this.instance_1 = new lib.hero1_bottom2();
	this.instance_1.setTransform(-93,-132.5);

	this.instance_2 = new lib.hero1_bottom3();
	this.instance_2.setTransform(-82,-125);

	this.instance_3 = new lib.hero1_bottom4();
	this.instance_3.setTransform(-85.5,-121);

	this.instance_4 = new lib.hero1_bottom5();
	this.instance_4.setTransform(-81.9,-128.5);

	this.instance_5 = new lib.hero1_bottom6();
	this.instance_5.setTransform(-86.5,-126.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85.5,-126,171,252);
p.frameBounds = [rect, new cjs.Rectangle(-93,-132.5,208,391), new cjs.Rectangle(-82,-125,140,123), new cjs.Rectangle(-85.5,-121,199,378), new cjs.Rectangle(-81.9,-128.5,197,385), new cjs.Rectangle(-86.5,-126.5,200,383)];


(lib.hero1_accessory_all7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_hand();
	this.instance.setTransform(8,112.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:true},1).wait(1));

	// Слой 1
	this.instance_1 = new lib.hero1_accessory13();
	this.instance_1.setTransform(-40.5,-155);

	this.instance_2 = new lib.hero1_accessory14();
	this.instance_2.setTransform(-24,-1.5);

	this.instance_3 = new lib.hero1_accessory15();
	this.instance_3.setTransform(-60,74);

	this.instance_4 = new lib.hero1_accessory16();
	this.instance_4.setTransform(-41.5,75.5);

	this.instance_5 = new lib.hero1_accessory17();
	this.instance_5.setTransform(-73.5,77.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40.5,-155,78,310);
p.frameBounds = [rect, new cjs.Rectangle(-24,-1.5,107,286), new cjs.Rectangle(-60,74,103,71), new cjs.Rectangle(-41.5,75.5,129,437), new cjs.Rectangle(-73.5,77.5,119,81), null];


(lib.hero1_accessory_all6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory12();
	this.instance.setTransform(-42,-17);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42,-17,84,34);
p.frameBounds = [rect, null];


(lib.hero1_accessory_all5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory8();
	this.instance.setTransform(-44.5,-85);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.5,-85,89,170);
p.frameBounds = [rect, null];


(lib.hero1_accessory_all4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory6();
	this.instance.setTransform(-43.5,-14);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43.5,-14,87,28);
p.frameBounds = [rect, null];


(lib.hero1_accessory_all3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory3();
	this.instance.setTransform(-47.5,-31.5);

	this.instance_1 = new lib.hero1_accessory7();
	this.instance_1.setTransform(-45.5,-41.5);

	this.instance_2 = new lib.hero1_accessory11();
	this.instance_2.setTransform(-66,-36.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.5,-31.5,95,49);
p.frameBounds = [rect, new cjs.Rectangle(-45.5,-41.5,91,77), new cjs.Rectangle(-66,-36.2,130,106), null];


(lib.hero1_accessory_all2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_1 = new cjs.Graphics().p("AC+FRQhMgfgWgTQgogkAFg2QACgYgSgYQgTgYAAgVQAAgZAhg3IAXgjQgbgzAGhgIg7gDIhRgFQgpAAgkAKIgnANQAXBZgZA2QAfAxASAfQAkA/AAApQAABLg8A1Qg4AyhFAAQhLAAhpiMQhkiFAAhLQAAiNCCiBIATgSQAeASAcAAQAfAAAghjQAYgLAQAAQAoAAARA8QAMAmABA5QAWAAASAFIAPAFQAfAABKgSQBJgRAoAAQArAABQgIQBPgHAZAAQCPAABLB4QBBBpAACrQAABvhpA9QhWAyhwAAQgRAAhIgeg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(1).to({graphics:mask_graphics_1,x:11.3,y:-15.2}).wait(1).to({graphics:null,x:0,y:0}).wait(1));

	// Слой 1
	this.instance = new lib.hero1_accessory2();
	this.instance.setTransform(-21,-22);

	this.instance_1 = new lib.hero1_accessory5();
	this.instance_1.setTransform(-39,-31.5);

	this.instance.mask = this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-21,-22,42,44);
p.frameBounds = [rect, new cjs.Rectangle(-39,-31.5,84,40), null];


(lib.hero1_accessory_all1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory1();
	this.instance.setTransform(-129,-62);

	this.instance_1 = new lib.hero1_accessory4();
	this.instance_1.setTransform(-130,-48);

	this.instance_2 = new lib.hero1_accessory9();
	this.instance_2.setTransform(-99,-69.2);

	this.instance_3 = new lib.hero1_accessory10();
	this.instance_3.setTransform(79.5,-12.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-129,-62,258,124);
p.frameBounds = [rect, new cjs.Rectangle(-130,-48,261,113), new cjs.Rectangle(-99,-69.2,228,132), new cjs.Rectangle(79.5,-12.5,49,73), null];


(lib.headdress_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory11();
	this.instance.setTransform(-55,-44.8,0.846,0.846);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokHzIAAvmIRJAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-50,110,100);
p.frameBounds = [rect];


(lib.headdress_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory6();
	this.instance.setTransform(-45.5,-38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqIKKIAA0TIURAAIAAUTg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-65,130,130);
p.frameBounds = [rect];


(lib.headdress_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory7();
	this.instance.setTransform(-45.5,-38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvmIPnAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.headdress_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory2();
	this.instance.setTransform(-47.5,-24.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXGPIAAsdISvAAIAAMdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-40,120,80);
p.frameBounds = [rect];


(lib.headdress_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory3();
	this.instance.setTransform(-115.5,-78);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AzhO2IAA9rMAnDAAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-95,250,190);
p.frameBounds = [rect];


(lib.headdress_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory4();
	this.instance.setTransform(-64.5,-57.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqIKJIAA0RIURAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-65,130,130);
p.frameBounds = [rect];


(lib.headdress_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory3();
	this.instance.setTransform(-47.5,-24.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzGPIAAseIPnAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-40,100,80);
p.frameBounds = [rect];


(lib.harley_rumana_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_rumana1();
	this.instance.setTransform(-45,-52.4,0.36,0.36);

	this.instance_1 = new lib.elsa_rumana2();
	this.instance_1.setTransform(-45,-52.4,0.36,0.36);

	this.instance_2 = new lib.elsa_rumana3();
	this.instance_2.setTransform(-45,-52.4,0.36,0.36);

	this.instance_3 = new lib.elsa_rumana4();
	this.instance_3.setTransform(-45,-52.4,0.36,0.36);

	this.instance_4 = new lib.elsa_rumana5();
	this.instance_4.setTransform(-45,-52.4,0.36,0.36);

	this.instance_5 = new lib.elsa_rumana6();
	this.instance_5.setTransform(-45,-52.4,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-52.4,90,104.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.harley_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 9
	this.instance = new lib.hero1_hand();
	this.instance.setTransform(-142.6,-99.5);

	this.instance_1 = new lib.hero1_accessory15();
	this.instance_1.setTransform(-210.6,-138.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 2
	this.instance_2 = new lib.hero1_accessory12();
	this.instance_2.setTransform(-30,-264.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 3
	this.instance_3 = new lib.hero1_accessory11();
	this.instance_3.setTransform(-53.2,-326.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// челка
	this.instance_4 = new lib.harley_fringle5();
	this.instance_4.setTransform(-48.9,-316.4,0.675,0.675);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 27
	this.instance_5 = new lib.hero1_jacket4();
	this.instance_5.setTransform(-54.5,-212.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 26
	this.instance_6 = new lib.hero1_top6();
	this.instance_6.setTransform(-66.1,-193.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 25
	this.instance_7 = new lib.hero1_shoes6();
	this.instance_7.setTransform(-49.3,198.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 24
	this.instance_8 = new lib.hero1_bottom6();
	this.instance_8.setTransform(-76,-88.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 20
	this.instance_9 = new lib.hero1_accessory10();
	this.instance_9.setTransform(67,-76.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 8
	this.instance_10 = new lib.eyelashes1();
	this.instance_10.setTransform(-32.6,-307.2,0.296,0.296);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 1
	this.instance_11 = new lib.eyes();
	this.instance_11.setTransform(-32.6,-307.2,0.296,0.296);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 4
	this.instance_12 = new lib.h_shadows4();
	this.instance_12.setTransform(-32.6,-307.2,0.296,0.296);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 5
	this.instance_13 = new lib.lips5();
	this.instance_13.setTransform(-32.6,-307.2,0.296,0.296);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 7
	this.instance_14 = new lib.eyebrows3();
	this.instance_14.setTransform(-32.6,-307.2,0.296,0.296);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 6
	this.instance_15 = new lib.elsa_rumana4();
	this.instance_15.setTransform(-31,-301.8,0.34,0.34);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

	// harley_face.png
	this.instance_16 = new lib.harley_face();
	this.instance_16.setTransform(-32.6,-307.2,0.296,0.296);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(1));

	// body1harley.png
	this.instance_17 = new lib.hero1_body();
	this.instance_17.setTransform(-142.2,-221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(1));

	// Слой 10
	this.instance_18 = new lib.harley_hair5();
	this.instance_18.setTransform(-85.5,-302,0.656,0.656);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210.6,-326.9,341.4,625.2);
p.frameBounds = [rect];


(lib.harley_hairstyle6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// harley_fringle1.png
	this.instance = new lib.harley_fringle6();
	this.instance.setTransform(-44.7,-70.4,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// maneken1.png
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-42.7,-64.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.7,-70.4,97.8,150.4);
p.frameBounds = [rect];


(lib.harley_hairstyle5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// harley_fringle1.png
	this.instance = new lib.harley_fringle5();
	this.instance.setTransform(-44.7,-70.9,0.518,0.518);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// maneken1.png
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-42.7,-64.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// harley_hair1.png
	this.instance_2 = new lib.harley_hair5();
	this.instance_2.setTransform(-70,-52.2,0.487,0.487);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70.9,150,196.1);
p.frameBounds = [rect];


(lib.harley_hairstyle4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// harley_fringle1.png
	this.instance = new lib.harley_fringle4();
	this.instance.setTransform(-41.7,-75.4,0.545,0.545);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// maneken1.png
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-42.7,-64.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42.7,-75.4,95.8,155.5);
p.frameBounds = [rect];


(lib.harley_hairstyle3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// harley_fringle1.png
	this.instance = new lib.harley_fringle3();
	this.instance.setTransform(-34.1,-73.4,0.519,0.519);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// maneken1.png
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-42.7,-64.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// harley_hair1.png
	this.instance_2 = new lib.harley_hair3();
	this.instance_2.setTransform(-40.8,-45.1,0.488,0.488);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42.7,-73.4,95.8,153.5);
p.frameBounds = [rect];


(lib.harley_hairstyle2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// harley_fringle1.png
	this.instance = new lib.harley_fringle2();
	this.instance.setTransform(-50.5,-69.4,0.476,0.476);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// maneken1.png
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-42.7,-64.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// harley_hair1.png
	this.instance_2 = new lib.harley_hair2();
	this.instance_2.setTransform(-37.3,-19.7,0.447,0.447);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.5,-69.4,103.6,149.5);
p.frameBounds = [rect];


(lib.harley_hair_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.harley_hair1();
	this.instance.setTransform(-127.6,-66,0.55,0.55);

	this.instance_1 = new lib.harley_hair2();
	this.instance_1.setTransform(-75.5,24,0.956,0.956);

	this.instance_2 = new lib.harley_hair3();
	this.instance_2.setTransform(-69.2,3.9,0.803,0.803);

	this.instance_3 = new lib.harley_hair5();
	this.instance_3.setTransform(-115.5,-21.2,0.797,0.797);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-127.6,-66,255.2,132);
p.frameBounds = [rect, new cjs.Rectangle(-75.5,24,166.3,137.7), new cjs.Rectangle(-69.2,3.9,130,190.2), null, new cjs.Rectangle(-115.5,-21.2,245.6,290.2), null];


(lib.harley_fringle_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.harley_fringle1();
	this.instance.setTransform(-70.6,-69.8,0.577,0.577);

	this.instance_1 = new lib.harley_fringle2();
	this.instance_1.setTransform(-86.6,-56.6,0.806,0.806);

	this.instance_2 = new lib.harley_fringle3();
	this.instance_2.setTransform(-57.3,-57.4,0.753,0.753);

	this.instance_3 = new lib.harley_fringle4();
	this.instance_3.setTransform(-67.9,-68.6,0.851,0.851);

	this.instance_4 = new lib.harley_fringle5();
	this.instance_4.setTransform(-74.8,-63.3,0.82,0.82);

	this.instance_5 = new lib.harley_fringle6();
	this.instance_5.setTransform(-78,-60.5,0.78,0.78);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.6,-69.8,141.3,139.6);
p.frameBounds = [rect, new cjs.Rectangle(-86.6,-56.6,159.5,196.5), new cjs.Rectangle(-57.3,-57.4,116,119.8), new cjs.Rectangle(-67.9,-68.6,127.7,100.5), new cjs.Rectangle(-74.8,-63.3,161.5,191), new cjs.Rectangle(-78,-60.5,146.8,165.5)];


(lib.hanger2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hanger2();
	this.instance.setTransform(-35,-29.3,0.575,0.575);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-29.3,70.2,58.7);
p.frameBounds = [rect];


(lib.hanger1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hanger1();
	this.instance.setTransform(-57.5,-37.1,0.575,0.575);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.5,-37.1,115,74.2);
p.frameBounds = [rect];


(lib.hair_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_hair1();
	this.instance.setTransform(-33.3,-84.1,0.445,0.445);

	this.instance_1 = new lib.elsa_hair3();
	this.instance_1.setTransform(-6.8,-119.1,0.69,0.69);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AgYAfIAAg9IAxAAIAAA9g");
	this.shape.setTransform(6.7,-20.3);

	this.instance_2 = new lib.elsa_hair4();
	this.instance_2.setTransform(-92.9,-95.7,0.69,0.69);

	this.instance_3 = new lib.elsa_hair6();
	this.instance_3.setTransform(-83.5,-93.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[]},1).to({state:[{t:this.shape},{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).to({state:[{t:this.instance_3}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33.3,-84.1,66.8,168.3);
p.frameBounds = [rect, null, new cjs.Rectangle(-6.8,-119.1,28.3,190.5), new cjs.Rectangle(-92.9,-95.7,101.5,101.5), null, new cjs.Rectangle(-83.5,-93.3,96,116)];


(lib.glasses_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory5();
	this.instance.setTransform(-41.5,-36.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.glasses_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory8();
	this.instance.setTransform(-44,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBFdIAAq5IODAAIAAK5g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-35,90,70);
p.frameBounds = [rect];


(lib.glasses_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory6();
	this.instance.setTransform(-42.5,-17.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBErIAApWIODAAIAAJWg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-30,90,60);
p.frameBounds = [rect];


(lib.glasses_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory9();
	this.instance.setTransform(-42.5,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokGQIAAseIRJAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-40,110,80);
p.frameBounds = [rect];


(lib.glasses_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory7();
	this.instance.setTransform(-43,-18.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBFdIAAq5IODAAIAAK5g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-35,90,70);
p.frameBounds = [rect];


(lib.glasses_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory4();
	this.instance.setTransform(-42,-17);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBErIAApWIODAAIAAJWg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-30,90,60);
p.frameBounds = [rect];


(lib.glasses_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory2();
	this.instance.setTransform(-42.5,-17.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokGQIAAseIRJAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-40,110,80);
p.frameBounds = [rect];


(lib.glasses_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory3();
	this.instance.setTransform(-41.5,-36.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuDIODAAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.glasses_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory12();
	this.instance.setTransform(-42,-17);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzFeIAAq7IPnAAIAAK7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-35,100,70);
p.frameBounds = [rect];


(lib.fringle_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_fringle1();
	this.instance.setTransform(-55.6,-57.4,0.445,0.445);

	this.instance_1 = new lib.elsa_fringle2();
	this.instance_1.setTransform(-53,-50.5,0.69,0.69);

	this.instance_2 = new lib.elsa_fringle3();
	this.instance_2.setTransform(-67.4,-53.8,0.69,0.69);

	this.instance_3 = new lib.elsa_fringle4();
	this.instance_3.setTransform(-77.2,-50,0.69,0.69);

	this.instance_4 = new lib.elsa_fringle5();
	this.instance_4.setTransform(-96.9,-71.7);

	this.instance_5 = new lib.elsa_fringle6();
	this.instance_5.setTransform(-72,-47.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.6,-57.4,111.3,114.9);
p.frameBounds = [rect, new cjs.Rectangle(-53,-50.5,108.4,145.6), new cjs.Rectangle(-67.4,-53.8,133.9,210.5), new cjs.Rectangle(-77.2,-50,121.5,133.2), new cjs.Rectangle(-96.9,-71.7,198,194), new cjs.Rectangle(-72,-47.6,127,158)];


(lib.frame_location_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.frame_location_img();
	this.instance.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.filters_body_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_open_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_body_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_exit_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_bg_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_bg_img();
	this.instance.setTransform(-190,-130);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-130,380,260);
p.frameBounds = [rect];


(lib.eyelashes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.eyelashes1();
	this.instance.setTransform(-54,-63,0.36,0.36);

	this.instance_1 = new lib.eyelashes2();
	this.instance_1.setTransform(-54,-63,0.36,0.36);

	this.instance_2 = new lib.eyelashes3();
	this.instance_2.setTransform(-54,-63,0.36,0.36);

	this.instance_3 = new lib.eyelashes4();
	this.instance_3.setTransform(-54,-63,0.36,0.36);

	this.instance_4 = new lib.eyelashes5();
	this.instance_4.setTransform(-54,-63,0.36,0.36);

	this.instance_5 = new lib.eyelashes6();
	this.instance_5.setTransform(-54,-63,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54,-63,108,126);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.eyelash_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara7();
	this.instance.setTransform(-21.1,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara3();
	this.instance.setTransform(-21.1,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara9();
	this.instance.setTransform(-21.1,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara12();
	this.instance.setTransform(-21,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara6();
	this.instance.setTransform(-21.2,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara13();
	this.instance.setTransform(-21.2,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara3();
	this.instance.setTransform(-21.2,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara8();
	this.instance.setTransform(-21,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara5();
	this.instance.setTransform(-21.2,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara14();
	this.instance.setTransform(-21.2,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara11();
	this.instance.setTransform(-21.2,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara11();
	this.instance.setTransform(-21,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara12();
	this.instance.setTransform(-21.1,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara12();
	this.instance.setTransform(-21.1,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara2();
	this.instance.setTransform(-21.1,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara16();
	this.instance.setTransform(-21,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara11();
	this.instance.setTransform(-23.4,-66.3,0.52,0.52);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara10();
	this.instance.setTransform(-23.4,-66.3,0.52,0.52);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara10();
	this.instance.setTransform(-23.3,-66,0.518,0.518);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara18();
	this.instance.setTransform(-23.4,-66.3,0.52,0.52);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara1();
	this.instance.setTransform(-21.2,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara1();
	this.instance.setTransform(-21.2,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara1();
	this.instance.setTransform(-21.2,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyelash_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara1();
	this.instance.setTransform(-21,-60,0.471,0.471);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOK7IAA12IMdAAIAAV2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.eyebrows_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.eyebrows1();
	this.instance.setTransform(-54,-63,0.36,0.36);

	this.instance_1 = new lib.eyebrows2();
	this.instance_1.setTransform(-54,-63,0.36,0.36);

	this.instance_2 = new lib.eyebrows3();
	this.instance_2.setTransform(-54,-63,0.36,0.36);

	this.instance_3 = new lib.eyebrows4();
	this.instance_3.setTransform(-54,-63,0.36,0.36);

	this.instance_4 = new lib.eyebrows5();
	this.instance_4.setTransform(-54,-63,0.36,0.36);

	this.instance_5 = new lib.eyebrows6();
	this.instance_5.setTransform(-54,-63,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54,-63,108,126);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.eyebrows_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil8();
	this.instance.setTransform(65,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil10();
	this.instance.setTransform(64.9,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil5();
	this.instance.setTransform(65,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil2();
	this.instance.setTransform(65,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil5();
	this.instance.setTransform(64.9,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil6();
	this.instance.setTransform(64.9,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil13();
	this.instance.setTransform(64.9,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil4();
	this.instance.setTransform(65,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil14();
	this.instance.setTransform(64.9,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil11();
	this.instance.setTransform(64.9,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil11();
	this.instance.setTransform(64.9,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil10();
	this.instance.setTransform(64.9,50.8,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil0();
	this.instance.setTransform(65,50.7,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil4();
	this.instance.setTransform(64.9,50.7,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil14();
	this.instance.setTransform(65,50.7,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil5();
	this.instance.setTransform(65,50.7,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil10();
	this.instance.setTransform(64.9,50.7,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil2();
	this.instance.setTransform(64.9,50.7,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil0();
	this.instance.setTransform(64.9,50.7,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.eyebrows_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil8();
	this.instance.setTransform(64.9,50.7,0.401,0.401,0,45,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtznyIGAmCIVnVoImAGBg");
	this.shape.setTransform(2.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-87.5,177,177);
p.frameBounds = [rect];


(lib.elsa_shadows_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_shadows1();
	this.instance.setTransform(-45,-52.4,0.36,0.36);

	this.instance_1 = new lib.elsa_shadows2();
	this.instance_1.setTransform(-45,-52.4,0.36,0.36);

	this.instance_2 = new lib.elsa_shadows3();
	this.instance_2.setTransform(-45,-52.4,0.36,0.36);

	this.instance_3 = new lib.elsa_shadows4();
	this.instance_3.setTransform(-45,-52.4,0.36,0.36);

	this.instance_4 = new lib.elsa_shadows5();
	this.instance_4.setTransform(-45,-52.4,0.36,0.36);

	this.instance_5 = new lib.elsa_shadows6();
	this.instance_5.setTransform(-45,-52.4,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-52.4,90,104.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.elsa_rumana_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_rumana1();
	this.instance.setTransform(-45,-52.4,0.36,0.36);

	this.instance_1 = new lib.elsa_rumana2();
	this.instance_1.setTransform(-45,-52.4,0.36,0.36);

	this.instance_2 = new lib.elsa_rumana3();
	this.instance_2.setTransform(-45,-52.4,0.36,0.36);

	this.instance_3 = new lib.elsa_rumana4();
	this.instance_3.setTransform(-45,-52.4,0.36,0.36);

	this.instance_4 = new lib.elsa_rumana5();
	this.instance_4.setTransform(-45,-52.4,0.36,0.36);

	this.instance_5 = new lib.elsa_rumana6();
	this.instance_5.setTransform(-45,-52.4,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-52.4,90,104.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.elsa_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 14
	this.instance = new lib.hero3_accessory2();
	this.instance.setTransform(-54.4,-240.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 20
	this.instance_1 = new lib.hero3_accessory3();
	this.instance_1.setTransform(-127.5,-354.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// челка
	this.instance_2 = new lib.elsa_fringle2();
	this.instance_2.setTransform(-62.9,-300.3,0.69,0.69);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 19
	this.instance_3 = new lib.hero3_accessory1();
	this.instance_3.setTransform(-57.9,-212.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 9
	this.instance_4 = new lib.elsa_eyelashes1();
	this.instance_4.setTransform(-57.9,-289.1,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 11
	this.instance_5 = new lib.elsa_eyebrows4();
	this.instance_5.setTransform(-57.9,-289.1,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 8
	this.instance_6 = new lib.elsa_eyes5();
	this.instance_6.setTransform(-57.9,-289.1,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 7
	this.instance_7 = new lib.elsa_shadows2();
	this.instance_7.setTransform(-57.9,-289.1,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 6
	this.instance_8 = new lib.elsa_lips3();
	this.instance_8.setTransform(-57.9,-289.1,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 3
	this.instance_9 = new lib.elsa_rumana1();
	this.instance_9.setTransform(-57.9,-289.1,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 2
	this.instance_10 = new lib.elsa_face();
	this.instance_10.setTransform(-57.9,-289.1,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 12
	this.instance_11 = new lib.hero3_jacket1();
	this.instance_11.setTransform(-105,-195.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 16
	this.instance_12 = new lib.hero3_top2();
	this.instance_12.setTransform(-75.5,-184.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 18
	this.instance_13 = new lib.hero3_shoes1();
	this.instance_13.setTransform(-68.5,163.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 17
	this.instance_14 = new lib.hero3_bottom1();
	this.instance_14.setTransform(-93.5,-83);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 10
	this.instance_15 = new lib.hero3_accessory5();
	this.instance_15.setTransform(-125,-27.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

	// Слой 13
	this.instance_16 = new lib.hero3_body();
	this.instance_16.setTransform(-135.3,-202.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135.3,-354.7,243,675.5);
p.frameBounds = [rect];


(lib.elsa_lips_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_lips1();
	this.instance.setTransform(-45,-52.4,0.36,0.36);

	this.instance_1 = new lib.elsa_lips2();
	this.instance_1.setTransform(-45,-52.4,0.36,0.36);

	this.instance_2 = new lib.elsa_lips3();
	this.instance_2.setTransform(-45,-52.4,0.36,0.36);

	this.instance_3 = new lib.elsa_lips4();
	this.instance_3.setTransform(-45,-52.4,0.36,0.36);

	this.instance_4 = new lib.elsa_lips5();
	this.instance_4.setTransform(-45,-52.4,0.36,0.36);

	this.instance_5 = new lib.elsa_lips6();
	this.instance_5.setTransform(-45,-52.4,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-52.4,90,104.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.elsa_hairstyle6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.elsa_fringle6();
	this.instance.setTransform(-57,-77.3,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-47.9,-71.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.elsa_hair6();
	this.instance_2.setTransform(-40,-42.3,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57,-77.3,104.9,150.7);
p.frameBounds = [rect];


(lib.elsa_hairstyle5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.elsa_fringle5();
	this.instance.setTransform(-74,-97.3,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-47.9,-71.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74,-97.3,148.5,170.7);
p.frameBounds = [rect];


(lib.elsa_hairstyle4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.elsa_fringle4();
	this.instance.setTransform(-59.3,-77.8,0.499,0.499);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-47.9,-71.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.elsa_hair4();
	this.instance_2.setTransform(-44.8,-42.3,0.499,0.499);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.3,-77.8,107.2,151.2);
p.frameBounds = [rect];


(lib.elsa_hairstyle3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.elsa_fringle3();
	this.instance.setTransform(-51.3,-78.8,0.499,0.499);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-47.9,-71.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.elsa_hair3();
	this.instance_2.setTransform(20.7,-62.3,0.499,0.499);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51.3,-78.8,99.2,154.2);
p.frameBounds = [rect];


(lib.elsa_hairstyle2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.elsa_fringle2();
	this.instance.setTransform(-40.3,-78.7,0.499,0.499);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-47.9,-71.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.9,-78.7,95.8,152.1);
p.frameBounds = [rect];


(lib.elsa_eyelashes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_eyelashes1();
	this.instance.setTransform(-45,-52.4,0.36,0.36);

	this.instance_1 = new lib.elsa_eyelashes2();
	this.instance_1.setTransform(-45,-52.4,0.36,0.36);

	this.instance_2 = new lib.elsa_eyelashes3();
	this.instance_2.setTransform(-45,-52.4,0.36,0.36);

	this.instance_3 = new lib.elsa_eyelashes4();
	this.instance_3.setTransform(-45,-52.4,0.36,0.36);

	this.instance_4 = new lib.elsa_eyelashes5();
	this.instance_4.setTransform(-45,-52.4,0.36,0.36);

	this.instance_5 = new lib.elsa_eyelashes6();
	this.instance_5.setTransform(-45,-52.4,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-52.4,90,104.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.elsa_eyebrows_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_eyebrows1();
	this.instance.setTransform(-45,-52.4,0.36,0.36);

	this.instance_1 = new lib.elsa_eyebrows2();
	this.instance_1.setTransform(-45,-52.4,0.36,0.36);

	this.instance_2 = new lib.elsa_eyebrows3();
	this.instance_2.setTransform(-45,-52.4,0.36,0.36);

	this.instance_3 = new lib.elsa_eyebrows4();
	this.instance_3.setTransform(-45,-52.4,0.36,0.36);

	this.instance_4 = new lib.elsa_eyebrows5();
	this.instance_4.setTransform(-45,-52.4,0.36,0.36);

	this.instance_5 = new lib.elsa_eyebrows6();
	this.instance_5.setTransform(-45,-52.4,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-52.4,90,104.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.earrings_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory4cl();
	this.instance.setTransform(-18,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGQIAAsfIMdAAIAAMfg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.earrings_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory7cl();
	this.instance.setTransform(-19.5,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqErIAApVIJVAAIAAJVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect];


(lib.earrings_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory1cl();
	this.instance.setTransform(-18.5,-17);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGPIAAseIMdAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.earrings_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory6_2();
	this.instance.setTransform(-17,-14);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqErIAApVIJVAAIAAJVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect];


(lib.body_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_en_img();
	this.instance.setTransform(-270,-190);

	this.instance_1 = new lib.title_ru_img();
	this.instance_1.setTransform(-270,-190);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-190,540,380);
p.frameBounds = [rect, rect];


(lib.body_title_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_en_2_img();
	this.instance.setTransform(-270,-190);

	this.instance_1 = new lib.title_ru_2_img();
	this.instance_1.setTransform(-270,-190);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-190,540,380);
p.frameBounds = [rect, rect];


(lib.body_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_img();
	this.instance.setTransform(-90,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-60,180,120);
p.frameBounds = [rect];


(lib.blush_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge6();
	this.instance.setTransform(-44.8,-51.3,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.blush_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge5();
	this.instance.setTransform(-44.8,-51.3,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.blush_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge4();
	this.instance.setTransform(-44.8,-51.3,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.blush_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge3();
	this.instance.setTransform(-44.8,-51.3,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.blush_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge2();
	this.instance.setTransform(-44.8,-51.3,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.blush_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge1();
	this.instance.setTransform(-44.8,-51.3,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJXIAAytIPnAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.bg_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_title_img();
	this.instance.setTransform(-270,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-190,540,380);
p.frameBounds = [rect];


(lib.beads_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory10();
	this.instance.setTransform(-8,15,1,1,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AjGEsIAApXIGNAAIAAJXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-30,40,60);
p.frameBounds = [rect];


(lib.beads_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory5();
	this.instance.setTransform(-42,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBErIAApVIODAAIAAJVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-30,90,60);
p.frameBounds = [rect];


(lib.beads_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory1();
	this.instance.setTransform(-21,-22);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHBIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.beads_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory8();
	this.instance.setTransform(-21.5,-20.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGPIAAseIMdAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.beads_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory6();
	this.instance.setTransform(-24.5,-13,0.722,0.722);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqEsIAApXIJVAAIAAJXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect];


(lib.beads_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory2();
	this.instance.setTransform(-21,-22);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqErIAApVIJVAAIAAJVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect];


(lib.bag_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory8();
	this.instance.setTransform(-42,-80,0.941,0.941);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkYLdIjK0bIBpkWICsgKIKwT1IhXHIg");
	this.shape.setTransform(0.5,2.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.8,-83.7,96.6,172.8);
p.frameBounds = [rect];


(lib.background_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.background_1_img();
	this.instance.setTransform(1000,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.background_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.ariel_shadows_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_shadows1();
	this.instance.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_1 = new lib.ariel_shadows2();
	this.instance_1.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_2 = new lib.ariel_shadows3();
	this.instance_2.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_3 = new lib.ariel_shadows4();
	this.instance_3.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_4 = new lib.ariel_shadows5();
	this.instance_4.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_5 = new lib.ariel_shadows6();
	this.instance_5.setTransform(-44.9,-52.2,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-52.2,89.9,104.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.ariel_rumana_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_rumana1();
	this.instance.setTransform(-45,-52.4,0.36,0.36);

	this.instance_1 = new lib.elsa_rumana2();
	this.instance_1.setTransform(-45,-52.4,0.36,0.36);

	this.instance_2 = new lib.elsa_rumana3();
	this.instance_2.setTransform(-45,-52.4,0.36,0.36);

	this.instance_3 = new lib.elsa_rumana4();
	this.instance_3.setTransform(-45,-52.4,0.36,0.36);

	this.instance_4 = new lib.elsa_rumana5();
	this.instance_4.setTransform(-45,-52.4,0.36,0.36);

	this.instance_5 = new lib.elsa_rumana6();
	this.instance_5.setTransform(-45,-52.4,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-52.4,90,104.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.ariel_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 15
	this.instance = new lib.hero1_hand();
	this.instance.setTransform(-141.5,-91);

	this.instance_1 = new lib.hero1_accessory16();
	this.instance_1.setTransform(-191,-128.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 10
	this.instance_2 = new lib.hero4_accessory2();
	this.instance_2.setTransform(-35.4,-319.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// челка
	this.instance_3 = new lib.ariel_fringle5();
	this.instance_3.setTransform(-44.6,-306.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 11
	this.instance_4 = new lib.hero4_accessory7();
	this.instance_4.setTransform(-33.4,-221.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 16
	this.instance_5 = new lib.hero4_jacket1();
	this.instance_5.setTransform(-55.4,-192.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 4
	this.instance_6 = new lib.hero4_accessory1();
	this.instance_6.setTransform(-9,-193.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 13
	this.instance_7 = new lib.hero4_top6();
	this.instance_7.setTransform(-52,-192.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 8
	this.instance_8 = new lib.ariel_lips4();
	this.instance_8.setTransform(-32.6,-298.1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 2
	this.instance_9 = new lib.ariel_eyelashes3();
	this.instance_9.setTransform(-32.6,-298.1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Глаза
	this.instance_10 = new lib.ariel_eyes();
	this.instance_10.setTransform(-32.6,-298.1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 6
	this.instance_11 = new lib.ariel_shadows1();
	this.instance_11.setTransform(-32.3,-297.8,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 3
	this.instance_12 = new lib.ariel_eyebrows2();
	this.instance_12.setTransform(-32.6,-298.1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// румяна
	this.instance_13 = new lib.elsa_rumana3();
	this.instance_13.setTransform(-32.7,-298.4,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// ariel_head.png
	this.instance_14 = new lib.ariel_head();
	this.instance_14.setTransform(-32.6,-298.1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 9
	this.instance_15 = new lib.hero4_shoes1();
	this.instance_15.setTransform(-48,219.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

	// Слой 7
	this.instance_16 = new lib.hero4_bottom3();
	this.instance_16.setTransform(-72.5,-80.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(1));

	// Слой 12
	this.instance_17 = new lib.hero4_accessory3();
	this.instance_17.setTransform(-141.5,-104.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(1));

	// body5_3.PNG
	this.instance_18 = new lib.hero4_body();
	this.instance_18.setTransform(-141.5,-213);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(1));

	// Слой 5
	this.instance_19 = new lib.ariel_hair5();
	this.instance_19.setTransform(-53.9,-279.9,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-191,-319.7,322.6,629.2);
p.frameBounds = [rect];


(lib.ariel_lips_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_lips1();
	this.instance.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_1 = new lib.ariel_lips2();
	this.instance_1.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_2 = new lib.ariel_lips3();
	this.instance_2.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_3 = new lib.ariel_lips4();
	this.instance_3.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_4 = new lib.ariel_lips5();
	this.instance_4.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_5 = new lib.ariel_lips6();
	this.instance_5.setTransform(-44.9,-52.2,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-52.2,89.9,104.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.ariel_hairstyle6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_fringle6();
	this.instance.setTransform(-31.4,-107.5,0.532,0.532);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-43.9,-87.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43.9,-107.5,99.8,164.9);
p.frameBounds = [rect];


(lib.ariel_hairstyle5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_fringle5();
	this.instance.setTransform(-43.9,-90.5,0.532,0.532);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-43.9,-87.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.ariel_hair5();
	this.instance_2.setTransform(-48.2,-64.3,0.532,0.532);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.2,-90.5,100.1,147.9);
p.frameBounds = [rect];


(lib.ariel_hairstyle4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_fringle4();
	this.instance.setTransform(-43.9,-91.5,0.532,0.532);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-43.9,-87.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.ariel_hair4();
	this.instance_2.setTransform(-39.9,-72.3,0.532,0.532);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43.9,-91.5,95.8,148.9);
p.frameBounds = [rect];


(lib.ariel_hairstyle3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_fringle3();
	this.instance.setTransform(-35.6,-95.5,0.532,0.532);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-43.9,-87.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.ariel_hair3();
	this.instance_2.setTransform(-40.2,-107.3,0.532,0.532);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43.9,-107.3,96.3,164.7);
p.frameBounds = [rect];


(lib.ariel_hairstyle2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.ariel_fringle2();
	this.instance.setTransform(-42.4,-89.3,0.45,0.45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.maneken1();
	this.instance_1.setTransform(-43.9,-87.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.ariel_hair_2();
	this.instance_2.setTransform(-31.2,-46.3,0.45,0.45);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43.9,-89.3,95.8,146.7);
p.frameBounds = [rect];


(lib.ariel_hair_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_hair1();
	this.instance.setTransform(-81.4,-135.5,0.549,0.549);

	this.instance_1 = new lib.ariel_hair_2();
	this.instance_1.setTransform(-41,-93.5,0.6,0.6,-1.5);

	this.instance_2 = new lib.ariel_hair3();
	this.instance_2.setTransform(-47.2,-162,0.72,0.72);

	this.instance_3 = new lib.ariel_hair4();
	this.instance_3.setTransform(-47.9,-119.7,0.72,0.72);

	this.instance_4 = new lib.ariel_hair5();
	this.instance_4.setTransform(-62.1,-126.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.4,-135.5,163,271.1);
p.frameBounds = [rect, new cjs.Rectangle(-41,-95.9,93.1,54), new cjs.Rectangle(-47.2,-162,125.3,192.3), new cjs.Rectangle(-47.9,-119.7,99.4,130.3), new cjs.Rectangle(-62.1,-126.5,129.6,100.8), null];


(lib.ariel_fringle_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_fringle1();
	this.instance.setTransform(-58.9,-68.2,0.485,0.485);

	this.instance_1 = new lib.ariel_fringle2();
	this.instance_1.setTransform(-58.4,-67.1,0.6,0.6,-1.5);

	this.instance_2 = new lib.ariel_fringle3();
	this.instance_2.setTransform(-44.7,-71.3,0.72,0.72);

	this.instance_3 = new lib.ariel_fringle4();
	this.instance_3.setTransform(-56.2,-65.3,0.72,0.72);

	this.instance_4 = new lib.ariel_fringle5();
	this.instance_4.setTransform(-55.6,-67.2,0.72,0.72);

	this.instance_5 = new lib.ariel_fringle6();
	this.instance_5.setTransform(-40.2,-87.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.9,-68.2,117.9,136.4);
p.frameBounds = [rect, new cjs.Rectangle(-58.4,-70.1,118.8,118.2), new cjs.Rectangle(-44.7,-71.3,96.5,116.7), new cjs.Rectangle(-56.2,-65.3,113.8,122.4), new cjs.Rectangle(-55.6,-67.2,122.4,115.2), new cjs.Rectangle(-40.2,-87.1,118.1,145.5)];


(lib.ariel_eyelashes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_eyelashes1();
	this.instance.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_1 = new lib.ariel_eyelashes2();
	this.instance_1.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_2 = new lib.ariel_eyelashes3();
	this.instance_2.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_3 = new lib.ariel_eyelashes4();
	this.instance_3.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_4 = new lib.ariel_eyelashes5();
	this.instance_4.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_5 = new lib.ariel_eyelashes6();
	this.instance_5.setTransform(-44.9,-52.2,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-52.2,89.9,104.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.ariel_eyebrows_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_eyebrows1();
	this.instance.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_1 = new lib.ariel_eyebrows2();
	this.instance_1.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_2 = new lib.ariel_eyebrows3();
	this.instance_2.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_3 = new lib.ariel_eyebrows4();
	this.instance_3.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_4 = new lib.ariel_eyebrows5();
	this.instance_4.setTransform(-44.9,-52.2,0.373,0.373);

	this.instance_5 = new lib.ariel_eyebrows6();
	this.instance_5.setTransform(-44.9,-52.2,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-52.2,89.9,104.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.animation_for_pointer_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.animation_for_pointer_1_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.accessory_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory10();
	this.instance.setTransform(-29.2,-25.5,0.882,0.882,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlsjhIFGi2IGTJoIhCC8Il1ALg");
	this.shape.setTransform(-0.6,-2.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.1,-43.5,73,81.7);
p.frameBounds = [rect];


(lib.accessory_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory9cl();
	this.instance.setTransform(-20,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AjXENIgooLIE1heIDKIPIhbCqg");
	this.shape.setTransform(0,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.6,-33.9,51.3,69.8);
p.frameBounds = [rect];


(lib.accessory_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory9cl();
	this.instance.setTransform(-41.7,-48.9,0.879,0.879,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnNkYIA5lCIFVCHIINNmIhECvIkbAZg");
	this.shape.setTransform(0.2,1.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-63.2,92.5,126.5);
p.frameBounds = [rect];


(lib.accessory_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory7cl();
	this.instance.setTransform(-28,-49.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AiUImIjrvlIGph5IFWPDIhaCug");
	this.shape.setTransform(-1.2,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.6,-57.1,76.8,114);
p.frameBounds = [rect];


(lib.accessory_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory5();
	this.instance.setTransform(-14.5,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AjGDIIAAmPIGNAAIAAGPg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.accessory_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory4cl();
	this.instance.setTransform(-20,29,1,1,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkZCiIAloZIFrg0ICjHUIiSFYIiOArg");
	this.shape.setTransform(-0.8,5.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-29.1,-37,56.5,85.8);
p.frameBounds = [rect];


(lib.accessory_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_accessory3cl();
	this.instance.setTransform(-18,28,1,1,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuDIODAAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.accessory_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_accessory5cl();
	this.instance.setTransform(-22.5,-24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkmESIgYogIFohVIEVIVIixCzg");
	this.shape.setTransform(3.3,0.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-28.6,-34.8,63.9,71.4);
p.frameBounds = [rect];


(lib.accessory_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_accessory2cl();
	this.instance.setTransform(-35,-53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AjPIJIjOwEIF3hiIHEQfIicCcg");
	this.shape.setTransform(1.4,3.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-57,82.9,121.4);
p.frameBounds = [rect];


(lib.accessory_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_accessory1cl();
	this.instance.setTransform(-51.7,-32.3,0.868,0.868,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aodi1IB7lgID5gsILHL5IgMDlIl5Clg");
	this.shape.setTransform(-0.3,-1.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.5,-60.9,108.5,121.9);
p.frameBounds = [rect];


(lib.curtain_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF9900").s().p("EgBiB1MMAAAjqXIDGAAMAAADqXg");
	this.shape.setTransform(70,-750);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#660099").s().p("EgK7B1MMAAAjqXIV3AAMAAADqXg");
	this.shape_1.setTransform(-10,-750);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-1500,160,1500);
p.frameBounds = [rect];


(lib.curtain_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF9900").s().p("EgBiB1MMAAAjqXIDGAAMAAADqXg");
	this.shape.setTransform(70,750);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC33CC").s().p("EgK7B1MMAAAjqXIV3AAMAAADqXg");
	this.shape_1.setTransform(-10,750);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,0,160,1500);
p.frameBounds = [rect];


(lib.copyright_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.shine_3_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shine_1_6_img();
	this.instance.setTransform(-25,-24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-24,50,50);
p.frameBounds = [rect];


(lib.radio_button_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.radio_button_0_img();
	this.instance.setTransform(-20,-20,0.222,0.222);

	this.instance_1 = new lib.radio_button_1_img();
	this.instance_1.setTransform(-20,-20,0.222,0.222);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect];


(lib.output_numbers_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// numbers
	this.instance = new lib.output_numbers_0_img();
	this.instance.setTransform(-20,-20);

	this.instance_1 = new lib.output_numbers_1_img();
	this.instance_1.setTransform(-20,-20);

	this.instance_2 = new lib.output_numbers_2_img();
	this.instance_2.setTransform(-20,-20);

	this.instance_3 = new lib.output_numbers_3_img();
	this.instance_3.setTransform(-20,-20);

	this.instance_4 = new lib.output_numbers_4_img();
	this.instance_4.setTransform(-20,-20);

	this.instance_5 = new lib.output_numbers_5_img();
	this.instance_5.setTransform(-20,-20);

	this.instance_6 = new lib.output_numbers_6_img();
	this.instance_6.setTransform(-20,-20);

	this.instance_7 = new lib.output_numbers_7_img();
	this.instance_7.setTransform(-20,-20);

	this.instance_8 = new lib.output_numbers_8_img();
	this.instance_8.setTransform(-20,-20);

	this.instance_9 = new lib.output_numbers_9_img();
	this.instance_9.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.ParticleGravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.gravity_explosion_img();
	this.instance.setTransform(-18,-18,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.track_move_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.track_move_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_4_img();
	this.instance.setTransform(-9.2,-8.6,0.18,0.18,-4.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.sound_3_img();
	this.instance_1.setTransform(-25,-25,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.sound_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_3_img();
	this.instance.setTransform(-25,-25,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// bg
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-30,-30,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect, null];


(lib.play_again_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.play_again_img();
	this.instance.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.play_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_1_img();
	this.instance.setTransform(-40,-40,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.next_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.next_2_img();
	this.instance.setTransform(-62,-62,0.687,0.687);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62,-62,123.8,123.8);
p.frameBounds = [rect];


(lib.more_games_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_8_img();
	this.instance.setTransform(-29.2,-27.7,0.39,0.39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-29.2,-27.7,58.5,55.4);
p.frameBounds = [rect];


(lib.more_games_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_6_img();
	this.instance.setTransform(-6.5,-38.6,0.26,0.26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-6.5,-38.6,13,77.3);
p.frameBounds = [rect];


(lib.more_games_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_5_img();
	this.instance.setTransform(-3.9,-38.4,0.39,0.39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-3.9,-38.4,7.8,76.9);
p.frameBounds = [rect];


(lib.more_games_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_4_img();
	this.instance.setTransform(-6.2,-26.2,0.25,0.25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-6.2,-26.2,12.5,52.4);
p.frameBounds = [rect];


(lib.more_games_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_3_img();
	this.instance.setTransform(-25,-20.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-20.5,50,41);
p.frameBounds = [rect];


(lib.more_games_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_2_img();
	this.instance.setTransform(-7.8,-28.7,0.39,0.39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-7.8,-28.7,15.6,57.4);
p.frameBounds = [rect];


(lib.more_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_1_img();
	this.instance.setTransform(-25,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.more_games_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_img();
	this.instance.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.logotype_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logotype_img();
	this.instance.setTransform(-170,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A4CGPQihABAAigIAAnfQAAigChABMAwFAAAQChgBAACgIAAHfQAACgihgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-40,340,80);
p.frameBounds = [rect];


(lib.logo_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#DDDDDD","#FFFFFF"],[0,1],-4.4,51.8,4.8,-47.6).s().p("AEFGGQgTgNgIgiQhLA3hPAAQhnAAhYhMQgsgmgbhAQgag/AAhOQAAiQBohZQBohaCVAAQBZAABJAhQBOAkAABMQAABGg3AAQgQAAgQgIIgTgJQgLgHgMgFQgxgWgsAAQg8AAgyAoQgzAoAABMQAABUArArQAqAsA4AAQApAAAngOQAAg4AGgkQAGgmATgQQATgQAnAAQAnAAASAQQATAPAJAnQAIArAAA1QAAA/gIAiQgJAngSAPQgSAQgnAAQgmAAgSgOgA9fFYQhegSgLhMQgKhBAAibQAAiZAKhBQAKhLBfgTQBMgOBWAAQCgAABfBWQBgBXAACZQAACbhgBXQhfBWigAAQhWAAhMgOgA7xiUQgNAMgDAfQgHA1AABNQAABYAHA2QADAgANAKQAOAMAmAAQA/AAAlg0QAlg0AAhXQAAhVglg0Qglgzg/AAQgmAAgOAKgAMMEMQgJgqAAiHQAAh7AJgrQAKhPBcAAQAwAAAWASQAWASgCAxIADAAQA6hVBMAAQApAAAaAcQAaAcAAArQAAAqgYAZQgYAbgjAAQgYAAgYgSQgYgSgTAAQg4AAAABoIAACXQAAApgZAZQgaAYgqAAQhZAAgKhQgAY2EsQgzgZAAg1QAAhAAzAAQAGAAA7AbQA7AbAsAAQAuAAAAgbQAAgYhAgUQgUgGg/gaQhygwAAhdQAAg5AognQBDhACHAAQDJAAAABhQAAA+grAAQgRAAgygWQgzgXglAAQgyAAAAAaQAAAbA2ARIBeAfQB1AoAABmQAAAvgYAjQgYAigoARQhHAchBAAQiCAAg7gagAUZCzQgIg7AAivQAAioAIg9QAJhDBFAAQBFAAAIBDQAIA9AACoQAACvgIA7QgIBFhEAAQhGAAgJhFgAx8DDQghgCgSgQQgRgQgFgiQgIg4AAiSQAAhoAIgmQAIhEBBAAQBCAAAIBEQAIAmAABoQAAAWgDArIgCA6QAAAWAJAKQAJAKAVAAQAkAAApgMQAsgOAIAAQA2AAAAA/QAABBhPAEQgxAEgoAAQhOAAg1gFgAIPBUQgJgrAAhXQAAhVAJgoQAHg7A8AAQA8AAAIA7QAIAoAABVQAABXgIArQgIA8g7AAQg9AAgHg8gAphByQhcAAAAhKQAAhJBcAAICpAAQBcAAAABIQAABLhcAAgAIfkkQgTgRAAgdQAAgeATgRQAUgSAfAAQAfAAATASQATARAAAeQAAAdgTARQgTASgfAAQgfAAgUgSg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200.3,-40.4,400.8,80.9);
p.frameBounds = [rect];


(lib.logo_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0.502)","rgba(255,255,255,0)"],[0,1],-0.3,-34.4,0.3,34.5).s().p("AlyEJQiZhuAAibQAAiaCZhuQCahuDYAAQDZAACZBuQCbBugBCaQABCbibBuQiZBujZAAQjYAAiahug");
	this.shape.setTransform(-0.4,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#F38EB0","#F38EB0","#EB3F79"],[0,0.325,1],-0.4,15.9,0,-0.4,15.9,46.9).s().p("AnZHZQjDjEAAkVQAAkUDDjFQDFjDEUAAQEVAADEDDQDFDFgBEUQABEVjFDEQjEDFkVgBQkUABjFjFg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67,-67,134,134);
p.frameBounds = [rect];


(lib.logo_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0.502)","rgba(255,255,255,0)"],[0,1],-0.3,-34.4,0.3,34.5).s().p("AlyEJQiZhuAAibQAAiaCZhuQCahuDYAAQDZAACZBuQCbBugBCaQABCbibBuQiZBujZAAQjYAAiahug");
	this.shape.setTransform(-0.4,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#EB3F79","#EB3F79","#AC1356"],[0,0.325,1],-0.4,15.9,0,-0.4,15.9,46.9).s().p("AnZHZQjDjEAAkVQAAkUDDjFQDFjDEUAAQEVAADEDDQDFDFgBEUQABEVjFDEQjEDFkVgBQkUABjFjFg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67,-67,134,134);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0.502)","rgba(255,255,255,0)"],[0,1],-0.3,-34.4,0.3,34.5).s().p("AlyEJQiZhuAAibQAAiaCZhuQCahuDYAAQDZAACZBuQCbBugBCaQABCbibBuQiZBujZAAQjYAAiahug");
	this.shape.setTransform(-0.4,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#9B27B0","#9325AD","#691A99"],[0,0.325,1],-0.4,15.9,0,-0.4,15.9,46.9).s().p("AnZHZQjDjEAAkVQAAkUDDjFQDFjDEUAAQEVAADEDDQDFDFgBEUQABEVjFDEQjEDFkVgBQkUABjFjFg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67,-67,134,134);
p.frameBounds = [rect];


(lib.instruction_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.instruction_img();
	this.instance.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// graph
	this.instance = new lib.full_sreen_1_img();
	this.instance.setTransform(-35,-35,0.583,0.583);

	this.instance_1 = new lib.full_sreen_2_img();
	this.instance_1.setTransform(-35,-35,0.583,0.583);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, rect];


(lib.free_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_2_img();
	this.instance.setTransform(-40,-40,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.free_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_1_img();
	this.instance.setTransform(-40,-40,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.facebook_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.facebook_img();
	this.instance.setTransform(-60,-60,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.beam_light_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0.024,0.494,0.984],-75.1,0,74.9,0).s().p("EgLsAnEMAAAhOHIXZAAMAAABOHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.banner_play_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_13_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.25,scaleY:1.25,x:-10},5).to({x:10},10).to({scaleX:1,scaleY:1,x:0},5).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-44,-52.5,84,105), new cjs.Rectangle(-48,-55,88,110), new cjs.Rectangle(-52,-57.5,92,115), new cjs.Rectangle(-56,-60,96,120), new cjs.Rectangle(-60,-62.5,100,125), new cjs.Rectangle(-57.9,-62.5,100,125), new cjs.Rectangle(-55.9,-62.5,100,125), new cjs.Rectangle(-53.9,-62.5,100,125), new cjs.Rectangle(-51.9,-62.5,100,125), new cjs.Rectangle(-50,-62.5,100,125), new cjs.Rectangle(-48,-62.5,100,125), new cjs.Rectangle(-46,-62.5,100,125), new cjs.Rectangle(-44,-62.5,100,125), new cjs.Rectangle(-42,-62.5,100,125), new cjs.Rectangle(-40,-62.5,100,125), new cjs.Rectangle(-40,-60,96,120), new cjs.Rectangle(-40,-57.5,92,115), new cjs.Rectangle(-40,-55,88,110), new cjs.Rectangle(-40,-52.5,84,105), rect=new cjs.Rectangle(-40,-50,80,100), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_17_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.078)").s().p("AvlEeQAAmdElklQElklGcABQGegBElElQEHEIAbFnQyhpHrNRGQhdjDAAjpg");
	this.shape.setTransform(-0.1,-28.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.instance = new lib.preloader_16_mc();
	this.instance.setTransform(0,0,0.8,0.8);
	this.instance.alpha = 0.301;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.preloader_15_mc();
	this.instance_1.setTransform(0,0,0.769,0.769);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.preloader_16_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.preloader_15_mc();
	this.instance_3.setTransform(0,0,1.077,1.077);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(8,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_17_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_14_mc();
	this.instance.setTransform(0,0.1,0.462,0.462,0,0,0,0,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("AntHuQjOjNAAkhQAAkgDOjOQAygyA5gmQCph1DZAAQDaAACqB1QA4AmAzAyQDMDOABEgQgBEhjMDNQjODOkhAAQkgAAjNjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkHkIgBl0QABlzEHkIQBChBBHgxQDbiWEXAAQEYAADbCWQBIAxBBBBQEIEIAAFzQAAF0kIEIQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// decor
	this.instance = new lib.preloader_20_mc();
	this.instance.setTransform(130,32,0.4,0.4);

	this.instance_1 = new lib.preloader_20_mc();
	this.instance_1.setTransform(130,-2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(100));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAVCVIgVgYIgUAYIxtAAQg7gBgqgrQgrgqgCg8IAAgFQACg8ArgqQAqgrA7gCIRtAAIAUAaIAVgaIRtAAQA7ACArArQAqAqACA8IAAAFQgCA8gqAqQgrArg7ABg");
	mask.setTransform(130,15);

	// shadow
	this.instance_2 = new lib.preloader_10_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// animation
	this.instance_3 = new lib.preloader_7_mc();
	this.instance_3.setTransform(0,0,0.003,1);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1},99).wait(1));

	// bg
	this.instance_4 = new lib.preloader_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// shadow
	this.instance_5 = new lib.preloader_11_mc();
	this.instance_5.setTransform(-20,-20);
	this.instance_5.alpha = 0.102;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,70);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-525,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-455,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-385,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-315,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-245,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-105.5,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-175,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(525,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(455,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(385,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(315,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(245,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(175,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(105,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(35,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(-35,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-555,-21.7,1110,43.6);
p.frameBounds = [rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-560,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-490,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-420,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-350,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-280,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-210,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-140,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(-70,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(560,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(490,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(420,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(350,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(280,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(210,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(140,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(70,0);

	this.instance_16 = new lib.preloader_2_mc();
	this.instance_16.setTransform(0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-590,-21.7,1180,43.6);
p.frameBounds = [rect];


(lib.preloader_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_4_mc();
	this.instance.setTransform(400,50);
	this.instance.alpha = 0.199;

	this.instance_1 = new lib.preloader_4_mc();
	this.instance_1.setTransform(400,550);
	this.instance_1.alpha = 0.199;

	this.instance_2 = new lib.preloader_3_mc();
	this.instance_2.setTransform(400,500);
	this.instance_2.alpha = 0.148;

	this.instance_3 = new lib.preloader_3_mc();
	this.instance_3.setTransform(400,100);
	this.instance_3.alpha = 0.148;

	this.instance_4 = new lib.preloader_4_mc();
	this.instance_4.setTransform(400,450);
	this.instance_4.alpha = 0.102;

	this.instance_5 = new lib.preloader_4_mc();
	this.instance_5.setTransform(400,150);
	this.instance_5.alpha = 0.102;

	this.instance_6 = new lib.preloader_3_mc();
	this.instance_6.setTransform(400,400);
	this.instance_6.alpha = 0.051;

	this.instance_7 = new lib.preloader_3_mc();
	this.instance_7.setTransform(400,200);
	this.instance_7.alpha = 0.051;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_8 = new lib.preloader_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.weapon_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-190,540,380);
p.frameBounds = [rect];


(lib.title_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-19.5,200,40);
p.frameBounds = [rect];


(lib.title_filter_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_3_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_2_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0.5,240,40);
p.frameBounds = [rect];


(lib.title_filter_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_1_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_0_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_2_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-190,540,380);
p.frameBounds = [rect];


(lib.shoes_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.shadows_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ApAECIiygXQA3jcg3j5ICogIIAokCIUVH0I0JH1g");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},20).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF0AAEIEIQEIEHAAF0QAAF1kIEHQkIEIl0AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180.1,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.lips_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.jasmine = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// headdress
	this.headdress = new lib.hero2_accessory_all4();
	this.headdress.setTransform(-2.5,-232.7);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// glasses
	this.glasses = new lib.hero2_accessory_all3();
	this.glasses.setTransform(-2.9,-185.2);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// fringe
	this.fringe = new lib.jasmine_fringle_all();
	this.fringe.setTransform(-3.4,-235.2,0.985,0.985);

	this.timeline.addTween(cjs.Tween.get(this.fringe).wait(1));

	// lips
	this.lips = new lib.jasmine_lips_all();
	this.lips.setTransform(-2.1,-212.4,0.985,0.985);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// eyelash
	this.eyelash = new lib.jasmine_eyelashes_all();
	this.eyelash.setTransform(-2.1,-212.4,0.985,0.985);

	this.timeline.addTween(cjs.Tween.get(this.eyelash).wait(1));

	// body
	this.instance = new lib.jasmine_eyes();
	this.instance.setTransform(-46.4,-263.9,0.368,0.368);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadows
	this.shadows = new lib.jasmine_shadows_all();
	this.shadows.setTransform(-2.1,-212.4,0.985,0.985);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// eyebrows
	this.eyebrows = new lib.jasmine_eyebrows_all();
	this.eyebrows.setTransform(-2.1,-212.4,0.985,0.985);

	this.timeline.addTween(cjs.Tween.get(this.eyebrows).wait(1));

	// blush
	this.blush = new lib.jasmine_rumana_all();
	this.blush.setTransform(-1.8,-214.7,1.034,1.034,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// body
	this.instance_1 = new lib.jasmine_head();
	this.instance_1.setTransform(-46.4,-263.9,0.368,0.368);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// jacket
	this.jacket = new lib.hero2_jacket();
	this.jacket.setTransform(-9.5,6.8);

	this.timeline.addTween(cjs.Tween.get(this.jacket).wait(1));

	// beads
	this.beads = new lib.hero2_accessory_all1();
	this.beads.setTransform(-5,-137.2);

	this.timeline.addTween(cjs.Tween.get(this.beads).wait(1));

	// top
	this.top = new lib.hero2_top();
	this.top.setTransform(-2.3,-115.5);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// bottom
	this.bottom = new lib.hero2_bottom_all1();
	this.bottom.setTransform(3.5,105.8);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// shoes
	this.shoes = new lib.hero2_shoes();
	this.shoes.setTransform(26,296.8);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// bottomSecond
	this.bottomSecond = new lib.hero2_bottom_all2();
	this.bottomSecond.setTransform(3.5,105.8);

	this.timeline.addTween(cjs.Tween.get(this.bottomSecond).wait(1));

	// accessory
	this.accessory = new lib.hero2_accessory_all5();
	this.accessory.setTransform(-5.2,3.3);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// body
	this.instance_2 = new lib.hero2_body();
	this.instance_2.setTransform(-126.7,-178.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// hair
	this.hair = new lib.jasmine_hair_all();
	this.hair.setTransform(16.6,-95.4,0.985,0.985);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

	// weapon
	this.weapon = new lib.hero2_accessory_all2();
	this.weapon.setTransform(-32,-6.2);

	this.timeline.addTween(cjs.Tween.get(this.weapon).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-156.5,-290.2,292.5,629.5);
p.frameBounds = [rect];


(lib.jacket_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.hint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.hint_1_mc();
	this.instance.setTransform(-59.6,-12.6,1,1,-55.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-33.5,x:-36.6,y:-31.6},7).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:65.5,x:46.4,y:-15.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:-33.5,x:-36.6,y:-31.6},8).to({rotation:-55.9,x:-59.6,y:-12.6},7).wait(1));

	// graph
	this.instance_1 = new lib.hint_1_img();
	this.instance_1.setTransform(-100,-61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120.5,-68.6,220.5,130.2);
p.frameBounds = [rect, new cjs.Rectangle(-116.9,-72.5,216.9,134), new cjs.Rectangle(-113.3,-76.3,213.3,137.9), new cjs.Rectangle(-109.5,-79.9,209.5,141.4), new cjs.Rectangle(-105.4,-83.2,205.5,144.8), new cjs.Rectangle(-101.2,-86.5,201.2,148), new cjs.Rectangle(-100,-89.5,200,151.1), new cjs.Rectangle(-100,-92.5,200,154.1), new cjs.Rectangle(-100,-93.5,200,155.1), new cjs.Rectangle(-100,-94.2,200,155.7), new cjs.Rectangle(-100,-94.5,200,156.1), new cjs.Rectangle(-100,-94.3,200,155.9), new cjs.Rectangle(-100,-93.9,200,155.4), new cjs.Rectangle(-100,-92.9,200,154.5), new cjs.Rectangle(-100,-91.7,200,153.3), new cjs.Rectangle(-100,-93.2,200,154.8), new cjs.Rectangle(-100,-94.3,200,155.9), new cjs.Rectangle(-100,-94.9,200,156.5), new cjs.Rectangle(-100,-95.1,200,156.6), new cjs.Rectangle(-100,-94.7,200,156.3), new cjs.Rectangle(-100,-93.8,200,155.4), new cjs.Rectangle(-100,-92.4,200,154), new cjs.Rectangle(-100,-90.6,200,152.2), new cjs.Rectangle(-100,-87.7,200,149.3), new cjs.Rectangle(-100,-84.8,200,146.3), new cjs.Rectangle(-100,-81.5,200,143), new cjs.Rectangle(-100,-78,200.8,139.6), new cjs.Rectangle(-100,-74.4,202.9,136), new cjs.Rectangle(-100,-70.7,204.8,132.3), new cjs.Rectangle(-100,-66.9,206.6,128.4), new cjs.Rectangle(-100,-70.2,205.1,131.7), new cjs.Rectangle(-100,-73.6,203.4,135.1), new cjs.Rectangle(-100,-76.7,201.6,138.3), new cjs.Rectangle(-100,-79.8,200,141.3), new cjs.Rectangle(-100,-82.7,200,144.2), new cjs.Rectangle(-100,-85.4,200,147), new cjs.Rectangle(-100,-88.1,200,149.6), new cjs.Rectangle(-100,-90.6,200,152.2), new cjs.Rectangle(-100,-92.7,200,154.3), new cjs.Rectangle(-100,-94.2,200,155.7), new cjs.Rectangle(-100,-95,200,156.5), new cjs.Rectangle(-100,-95.1,200,156.6), new cjs.Rectangle(-100,-94.6,200,156.1), new cjs.Rectangle(-100,-93.4,200,155), new cjs.Rectangle(-100,-91.7,200,153.3), new cjs.Rectangle(-100,-92.8,200,154.3), new cjs.Rectangle(-100,-93.6,200,155.2), new cjs.Rectangle(-100,-94.3,200,155.8), rect=new cjs.Rectangle(-100,-94.4,200,156), rect, new cjs.Rectangle(-100,-94.1,200,155.7), new cjs.Rectangle(-100,-93.4,200,154.9), new cjs.Rectangle(-100,-92.5,200,154.1), new cjs.Rectangle(-100,-89.5,200,151.1), new cjs.Rectangle(-101.2,-86.5,201.3,148.1), new cjs.Rectangle(-105.4,-83.3,205.5,144.8), new cjs.Rectangle(-109.5,-79.9,209.5,141.4), new cjs.Rectangle(-113.3,-76.3,213.4,137.9), new cjs.Rectangle(-117,-72.5,217,134), new cjs.Rectangle(-120.5,-68.6,220.5,130.2)];


(lib.heroes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.instance = new lib.ariel_main();
	this.instance.setTransform(630,335,0.876,0.876,0,0,180);

	this.instance_1 = new lib.jasmine_main();
	this.instance_1.setTransform(325,306,0.876,0.876);

	this.instance_2 = new lib.elsa_main();
	this.instance_2.setTransform(485,327,0.876,0.876);

	this.instance_3 = new lib.harley_main();
	this.instance_3.setTransform(168,343,0.876,0.876);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-16.4,16.3,813.8,591.6);
p.frameBounds = [rect];


(lib.hero4_top6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_top6();
	this.instance.setTransform(-69.5,-48);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.5,-68.9,114.4,107.9);
p.frameBounds = [rect];


(lib.hero4_top5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_top5();
	this.instance.setTransform(-71.5,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.5,-68.9,180,195.9);
p.frameBounds = [rect];


(lib.hero4_top4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_top4();
	this.instance.setTransform(-64.5,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.5,-68.9,109.4,103.9);
p.frameBounds = [rect];


(lib.hero4_top3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_top3();
	this.instance.setTransform(-74.5,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.5,-68.9,134,110.9);
p.frameBounds = [rect];


(lib.hero4_top2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_top2();
	this.instance.setTransform(-70.5,-84.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.5,-84.9,129,145);
p.frameBounds = [rect];


(lib.hero4_top1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_top1();
	this.instance.setTransform(-69.5,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.5,-68.9,135,132.9);
p.frameBounds = [rect];


(lib.hero4_jacket4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_jacket4();
	this.instance.setTransform(-111.5,-56.4,0.893,0.893);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111.5,-68.9,200,206.3);
p.frameBounds = [rect];


(lib.hero4_jacket3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_jacket3();
	this.instance.setTransform(-124.5,-39.9,0.832,0.832);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.5,-68.9,238,287.9);
p.frameBounds = [rect];


(lib.hero4_jacket2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_jacket2();
	this.instance.setTransform(-73.5,-41);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.5,-68.9,118.4,160.9);
p.frameBounds = [rect];


(lib.hero4_jacket1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_jacket1();
	this.instance.setTransform(-71.5,-47);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.5,-68.9,120,128.9);
p.frameBounds = [rect];


(lib.hero4_bottom6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_bottom6();
	this.instance.setTransform(-57.5,-71.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.5,-99.4,82.8,75.4);
p.frameBounds = [rect];


(lib.hero4_bottom5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_bottom5();
	this.instance.setTransform(-55.5,-73.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.5,-99.4,119.8,254.7);
p.frameBounds = [rect];


(lib.hero4_bottom4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_bottom4();
	this.instance.setTransform(-58.5,-72.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-99.4,137.6,287.8);
p.frameBounds = [rect];


(lib.hero4_bottom3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_bottom3();
	this.instance.setTransform(-58.5,-72.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-99.4,136.2,289.2);
p.frameBounds = [rect];


(lib.hero4_bottom2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_bottom2();
	this.instance.setTransform(-55.5,-72.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.5,-99.4,134.8,289.9);
p.frameBounds = [rect];


(lib.hero4_bottom1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero4_bottom1();
	this.instance.setTransform(-58.5,-72.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-99.4,136.2,285.1);
p.frameBounds = [rect];


(lib.hero3_top6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_top6();
	this.instance.setTransform(-70.5,-37);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.5,-68.9,115.4,123.9);
p.frameBounds = [rect];


(lib.hero3_top5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_top5();
	this.instance.setTransform(-72.5,-38);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.5,-68.9,117.4,161.9);
p.frameBounds = [rect];


(lib.hero3_top4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_top4();
	this.instance.setTransform(-63.5,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.5,-68.9,108.4,102.9);
p.frameBounds = [rect];


(lib.hero3_top3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_top3();
	this.instance.setTransform(-68.5,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.5,-68.9,113.4,144.9);
p.frameBounds = [rect];


(lib.hero3_top2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_top2();
	this.instance.setTransform(-68.5,-49);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.5,-68.9,113.4,106.9);
p.frameBounds = [rect];


(lib.hero3_top1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_top1();
	this.instance.setTransform(-73.5,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.5,-68.9,180,195.9);
p.frameBounds = [rect];


(lib.hero3_jacket4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_jacket4();
	this.instance.setTransform(-73.5,-53.4,0.939,0.939);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.5,-68.9,138.1,134.8);
p.frameBounds = [rect];


(lib.hero3_jacket3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_jacket3();
	this.instance.setTransform(-71.5,-42.4,0.939,0.939);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.5,-68.9,153.1,165.6);
p.frameBounds = [rect];


(lib.hero3_jacket2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_jacket2();
	this.instance.setTransform(-91.5,-39.4,0.939,0.939);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91.5,-68.9,181.3,202.4);
p.frameBounds = [rect];


(lib.hero3_jacket1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_jacket1();
	this.instance.setTransform(-94.5,-54.4,0.939,0.939);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94.5,-68.9,186,218.4);
p.frameBounds = [rect];


(lib.hero3_bottom6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_bottom6();
	this.instance.setTransform(-61.9,-75.6,0.713,0.713);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61.9,-99.4,130.5,243.4);
p.frameBounds = [rect];


(lib.hero3_bottom5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_bottom5();
	this.instance.setTransform(-58.9,-70.6,0.713,0.713);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.9,-99.4,124.1,247.7);
p.frameBounds = [rect];


(lib.hero3_bottom4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_bottom4();
	this.instance.setTransform(-57.9,-74.6,0.713,0.713);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.9,-99.4,124.1,250.1);
p.frameBounds = [rect];


(lib.hero3_bottom3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_bottom3();
	this.instance.setTransform(-55.9,-70.6,0.713,0.713);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.9,-99.4,86.3,78.7);
p.frameBounds = [rect];


(lib.hero3_bottom2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_bottom2();
	this.instance.setTransform(-58.9,-76.6,0.713,0.713);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.9,-99.4,125.5,266.7);
p.frameBounds = [rect];


(lib.hero3_bottom1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero3_bottom1();
	this.instance.setTransform(-58.9,-76.6,0.713,0.713);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.9,-99.4,124.8,261.7);
p.frameBounds = [rect];


(lib.hero2_top6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_top6();
	this.instance.setTransform(-73.5,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.5,-68.9,121,152.9);
p.frameBounds = [rect];


(lib.hero2_top5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_top5();
	this.instance.setTransform(-68.5,-41);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.5,-68.9,113.4,125.9);
p.frameBounds = [rect];


(lib.hero2_top4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_top4();
	this.instance.setTransform(-66.1,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-68.9,111,103.9);
p.frameBounds = [rect];


(lib.hero2_top3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_top3();
	this.instance.setTransform(-85.5,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85.5,-68.9,164,184.9);
p.frameBounds = [rect];


(lib.hero2_top2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_top2();
	this.instance.setTransform(-69.5,-48);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.5,-68.9,114.4,115.9);
p.frameBounds = [rect];


(lib.hero2_top1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_top1();
	this.instance.setTransform(-73.5,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.5,-68.9,134,110.9);
p.frameBounds = [rect];


(lib.hero2_jacket4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_jacket4();
	this.instance.setTransform(-77.7,-46,0.781,0.781);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.7,-68.9,143.8,173.7);
p.frameBounds = [rect];


(lib.hero2_jacket3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_jacket3();
	this.instance.setTransform(-75.6,-58.9,0.843,0.843);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.6,-68.9,138.3,143.2);
p.frameBounds = [rect];


(lib.hero2_jacket2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_jacket2();
	this.instance.setTransform(-84.7,-58,0.781,0.781);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84.7,-68.9,164.9,228.9);
p.frameBounds = [rect];


(lib.hero2_jacket1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_jacket1();
	this.instance.setTransform(-116.7,-45,0.781,0.781);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-116.7,-68.9,227.4,266.9);
p.frameBounds = [rect];


(lib.hero2_bottom6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_bottom6();
	this.instance.setTransform(-54.5,-74.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.5,-99.4,134.8,286.5);
p.frameBounds = [rect];


(lib.hero2_bottom5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_bottom5();
	this.instance.setTransform(-54.5,-74.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.5,-99.4,137.6,285.8);
p.frameBounds = [rect];


(lib.hero2_bottom4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_bottom4();
	this.instance.setTransform(-54.5,-74.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.5,-99.4,119.1,237.9);
p.frameBounds = [rect];


(lib.hero2_bottom3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_bottom3();
	this.instance.setTransform(-54.5,-74.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.5,-99.4,136.2,285.8);
p.frameBounds = [rect];


(lib.hero2_bottom2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_bottom2();
	this.instance.setTransform(-54.5,-74.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.5,-99.4,136.2,287.2);
p.frameBounds = [rect];


(lib.hero2_bottom1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero2_bottom1();
	this.instance.setTransform(-54.5,-74.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.5,-99.4,123.2,257.8);
p.frameBounds = [rect];


(lib.hero1_top6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_top6();
	this.instance.setTransform(-79.5,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79.5,-68.9,159,152.9);
p.frameBounds = [rect];


(lib.hero1_top5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_top5();
	this.instance.setTransform(-65.5,-87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.5,-87,129,145);
p.frameBounds = [rect];


(lib.hero1_top4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_top4();
	this.instance.setTransform(-126.5,-49);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126.5,-68.9,208,189.9);
p.frameBounds = [rect];


(lib.hero1_top3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_top3();
	this.instance.setTransform(-72.5,-42);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.5,-68.9,135,130.9);
p.frameBounds = [rect];


(lib.hero1_top2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_top2();
	this.instance.setTransform(-113.5,-44);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-113.5,-68.9,197,183.9);
p.frameBounds = [rect];


(lib.hero1_top1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_top1();
	this.instance.setTransform(-65.5,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.5,-68.9,131,137.9);
p.frameBounds = [rect];


(lib.hero1_jacket4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_jacket4();
	this.instance.setTransform(-71.5,-54);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.5,-68.9,127,134.9);
p.frameBounds = [rect];


(lib.hero1_jacket3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_jacket3();
	this.instance.setTransform(-69.5,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.5,-68.9,117,158.9);
p.frameBounds = [rect];


(lib.hero1_jacket2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_jacket2();
	this.instance.setTransform(-83.5,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83.5,-68.9,153,158.9);
p.frameBounds = [rect];


(lib.hero1_jacket1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_jacket1();
	this.instance.setTransform(-71.5,-47);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger1_1();
	this.instance_1.setTransform(-1.6,-38.9,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.5,-68.9,120,128.9);
p.frameBounds = [rect];


(lib.hero1_bottom6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_bottom6();
	this.instance.setTransform(-58.5,-72.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-99.4,136.9,288.5);
p.frameBounds = [rect];


(lib.hero1_bottom5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_bottom5();
	this.instance.setTransform(-52.5,-68.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52.5,-99.4,134.8,293.9);
p.frameBounds = [rect];


(lib.hero1_bottom4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_bottom4();
	this.instance.setTransform(-59.5,-76.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.5,-99.4,136.2,281.1);
p.frameBounds = [rect];


(lib.hero1_bottom3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_bottom3();
	this.instance.setTransform(-55.5,-62.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.5,-99.4,95.8,120.6);
p.frameBounds = [rect];


(lib.hero1_bottom2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_bottom2();
	this.instance.setTransform(-58.5,-72.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-99.4,142.3,294);
p.frameBounds = [rect];


(lib.hero1_bottom1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero1_bottom1();
	this.instance.setTransform(-58.5,-72.9,0.684,0.684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2_1();
	this.instance_1.setTransform(-12.6,-75.6,0.809,0.809);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-99.4,117,198.9);
p.frameBounds = [rect];


(lib.headdress_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.harley = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// weapon
	this.weapon = new lib.hero1_accessory_all7();
	this.weapon.setTransform(-150.5,-212.2);

	this.timeline.addTween(cjs.Tween.get(this.weapon).wait(1));

	// glasses
	this.glasses = new lib.hero1_accessory_all6();
	this.glasses.setTransform(12,-247.2);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// bag
	this.bag = new lib.hero1_accessory_all5();
	this.bag.setTransform(9.5,-102.7);

	this.timeline.addTween(cjs.Tween.get(this.bag).wait(1));

	// headdress
	this.headdress = new lib.hero1_accessory_all3();
	this.headdress.setTransform(12.9,-290.7);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// fringe
	this.fringe = new lib.harley_fringle_all();
	this.fringe.setTransform(12.7,-264.2,0.823,0.823);

	this.timeline.addTween(cjs.Tween.get(this.fringe).wait(1));

	// jacket
	this.jacket = new lib.hero1_jacket();
	this.jacket.setTransform(5.5,-151.2);

	this.timeline.addTween(cjs.Tween.get(this.jacket).wait(1));

	// top
	this.top = new lib.hero1_top();
	this.top.setTransform(11.9,-138.2);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// shoes
	this.shoes = new lib.hero1_shoes();
	this.shoes.setTransform(40.1,229.3);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// bottom
	this.bottom = new lib.hero1_bottom();
	this.bottom.setTransform(10.5,37.8);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// earrings
	this.earrings = new lib.hero1_accessory_all4();
	this.earrings.setTransform(12.4,-218.8);

	this.timeline.addTween(cjs.Tween.get(this.earrings).wait(1));

	// beads
	this.beads = new lib.hero1_accessory_all2();
	this.beads.setTransform(11,-178.2);

	this.timeline.addTween(cjs.Tween.get(this.beads).wait(1));

	// accessory
	this.accessory = new lib.hero1_accessory_all1();
	this.accessory.setTransform(-12.5,-64);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// eyelash
	this.eyelash = new lib.eyelashes_all();
	this.eyelash.setTransform(11.8,-255.3,0.823,0.823);

	this.timeline.addTween(cjs.Tween.get(this.eyelash).wait(1));

	// body
	this.instance = new lib.eyes();
	this.instance.setTransform(-32.6,-307.2,0.296,0.296);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadows
	this.shadows = new lib.shadows_all();
	this.shadows.setTransform(11.8,-255.3,0.823,0.823);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// lips
	this.lips = new lib.lips_all();
	this.lips.setTransform(11.8,-255.3,0.823,0.823);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// eyebrows
	this.eyebrows = new lib.eyebrows_all();
	this.eyebrows.setTransform(11.8,-255.3,0.823,0.823);

	this.timeline.addTween(cjs.Tween.get(this.eyebrows).wait(1));

	// blush
	this.blush = new lib.harley_rumana_all();
	this.blush.setTransform(11.6,-252.2,0.946,0.946);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// body
	this.instance_1 = new lib.harley_face();
	this.instance_1.setTransform(-32.6,-307.2,0.296,0.296);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// body
	this.instance_2 = new lib.hero1_body();
	this.instance_2.setTransform(-142.2,-221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// hair
	this.hair = new lib.harley_hair_all();
	this.hair.setTransform(9.6,-284.5,0.823,0.823);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-191,-367.2,321.9,671);
p.frameBounds = [rect];


(lib.hair_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_hairstyle6();
	this.instance.setTransform(-0.9,20.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzMgIAA4/IPnAAIAAY/g");
	this.shape.setTransform(2.5,2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.5,-87.4,102.4,169.4);
p.frameBounds = [rect];


(lib.hair_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_hairstyle6();
	this.instance.setTransform(3.1,4.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzMgIAA4/IPnAAIAAY/g");
	this.shape.setTransform(3,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.9,-80,107,160);
p.frameBounds = [rect];


(lib.hair_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_hairstyle6();
	this.instance.setTransform(10.3,40.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokNRIAA6hIRJAAIAAahg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.9,-85,133.9,189.8);
p.frameBounds = [rect];


(lib.hair_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.harley_hairstyle6();
	this.instance.setTransform(-2,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXMgIAA4/ISvAAIAAY/g");
	this.shape.setTransform(0,5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,160);
p.frameBounds = [rect];


(lib.hair_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_hairstyle5();
	this.instance.setTransform(-0.7,20.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzMgIAA4/IPnAAIAAY/g");
	this.shape.setTransform(2.5,2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49,-78,101.5,160);
p.frameBounds = [rect];


(lib.hair_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_hairstyle5();
	this.instance.setTransform(2.3,5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzMgIAA4/IPnAAIAAY/g");
	this.shape.setTransform(3,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.7,-92.3,148.5,172.4);
p.frameBounds = [rect];


(lib.hair_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_hairstyle5();
	this.instance.setTransform(10.1,40.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokNRIAA6hIRJAAIAAahg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.2,-85,130.4,170);
p.frameBounds = [rect];


(lib.hair_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.harley_hairstyle5();
	this.instance.setTransform(-2,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXMgIAA4/ISvAAIAAY/g");
	this.shape.setTransform(0,5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72,-75,150,200.1);
p.frameBounds = [rect];


(lib.hair_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_hairstyle4();
	this.instance.setTransform(-0.9,20.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzMgIAA4/IPnAAIAAY/g");
	this.shape.setTransform(2.5,2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.5,-78,100,160);
p.frameBounds = [rect];


(lib.hair_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_hairstyle4();
	this.instance.setTransform(3.2,4.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzMgIAA4/IPnAAIAAY/g");
	this.shape.setTransform(3,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.1,-80,109.1,160);
p.frameBounds = [rect];


(lib.hair_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_hairstyle4();
	this.instance.setTransform(10.1,40.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokNRIAA6hIRJAAIAAahg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-86.2,111.3,175.5);
p.frameBounds = [rect];


(lib.hair_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.harley_hairstyle4();
	this.instance.setTransform(-2,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXMgIAA4/ISvAAIAAY/g");
	this.shape.setTransform(0,5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75.4,120,160.5);
p.frameBounds = [rect];


(lib.hair_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_hairstyle3();
	this.instance.setTransform(-1.2,20.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzMgIAA4/IPnAAIAAY/g");
	this.shape.setTransform(2.5,2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.5,-86.8,100,168.9);
p.frameBounds = [rect];


(lib.hair_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_hairstyle3();
	this.instance.setTransform(2.8,4.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzMgIAA4/IPnAAIAAY/g");
	this.shape.setTransform(3,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.5,-80,101.6,160);
p.frameBounds = [rect];


(lib.hair_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_hairstyle3();
	this.instance.setTransform(10,40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokNRIAA6hIRJAAIAAahg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.4,-85,157.9,203.2);
p.frameBounds = [rect];


(lib.hair_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.harley_hairstyle3();
	this.instance.setTransform(-2,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXMgIAA4/ISvAAIAAY/g");
	this.shape.setTransform(0,5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,160);
p.frameBounds = [rect];


(lib.hair_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ariel_hairstyle2();
	this.instance.setTransform(-0.4,20.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzMgIAA4/IPnAAIAAY/g");
	this.shape.setTransform(2.5,2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.5,-78,100,160);
p.frameBounds = [rect];


(lib.hair_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.elsa_hairstyle2();
	this.instance.setTransform(3,4.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzMgIAA4/IPnAAIAAY/g");
	this.shape.setTransform(3,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47,-80,100,160);
p.frameBounds = [rect];


(lib.hair_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.jasmine_hairstyle2();
	this.instance.setTransform(10.3,40.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokNRIAA6hIRJAAIAAahg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-85,110,170);
p.frameBounds = [rect];


(lib.hair_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.harley_hairstyle2();
	this.instance.setTransform(-2,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXMgIAA4/ISvAAIAAY/g");
	this.shape.setTransform(0,5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-75,120,160);
p.frameBounds = [rect];


(lib.hair_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.glasses_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.filters_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.filters_body_open_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.801},19).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.filters_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.filters_body_exit_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.9,scaleY:0.9},19).to({scaleX:1,scaleY:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect, new cjs.Rectangle(-44.7,-24.8,89.6,49.8), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.2,-24.6,88.6,49.2), new cjs.Rectangle(-44,-24.4,88.1,49), new cjs.Rectangle(-43.8,-24.3,87.7,48.7), new cjs.Rectangle(-43.5,-24.2,87.2,48.4), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.1,-23.9,86.2,47.9), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-42.6,-23.6,85.3,47.3), new cjs.Rectangle(-42.3,-23.5,84.8,47.1), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-41.9,-23.2,83.9,46.6), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.4,-23,82.9,46.1), new cjs.Rectangle(-41.2,-22.8,82.4,45.8), new cjs.Rectangle(-40.9,-22.7,82,45.6), new cjs.Rectangle(-40.7,-22.6,81.5,45.3), new cjs.Rectangle(-40.5,-22.5,81,45), new cjs.Rectangle(-40.6,-22.5,81.3,45.2), new cjs.Rectangle(-40.7,-22.6,81.6,45.3), new cjs.Rectangle(-40.9,-22.7,81.9,45.5), new cjs.Rectangle(-41,-22.8,82.2,45.7), new cjs.Rectangle(-41.2,-22.9,82.5,45.8), new cjs.Rectangle(-41.3,-22.9,82.8,46), new cjs.Rectangle(-41.5,-23,83.1,46.2), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.8,-23.2,83.7,46.5), new cjs.Rectangle(-41.9,-23.3,84,46.7), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-42.2,-23.4,84.6,47), new cjs.Rectangle(-42.4,-23.5,84.9,47.2), new cjs.Rectangle(-42.5,-23.6,85.2,47.3), new cjs.Rectangle(-42.7,-23.7,85.5,47.5), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-43,-23.9,86.1,47.8), new cjs.Rectangle(-43.1,-23.9,86.4,48), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.4,-24.1,87,48.3), new cjs.Rectangle(-43.6,-24.2,87.3,48.5), new cjs.Rectangle(-43.7,-24.3,87.6,48.7), new cjs.Rectangle(-43.9,-24.4,87.9,48.8), new cjs.Rectangle(-44,-24.4,88.2,49), new cjs.Rectangle(-44.2,-24.5,88.5,49.2), new cjs.Rectangle(-44.3,-24.6,88.8,49.3), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.6,-24.8,89.4,49.7), new cjs.Rectangle(-44.8,-24.9,89.7,49.8), new cjs.Rectangle(-45,-25,90,50)];


(lib.eyelash_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.eyebrows_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.elsa = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// glasses
	this.glasses = new lib.hero3_accessory_all3();
	this.glasses.setTransform(-11.9,-223.3);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// headdress
	this.headdress = new lib.hero3_accessory_all4();
	this.headdress.setTransform(-12,-276.7);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// fringe
	this.fringe = new lib.fringle_all();
	this.fringe.setTransform(-9.9,-249.8);

	this.timeline.addTween(cjs.Tween.get(this.fringe).wait(1));

	// earrings
	this.earrings = new lib.hero3_accessory_all2();
	this.earrings.setTransform(-13.9,-195.7);

	this.timeline.addTween(cjs.Tween.get(this.earrings).wait(1));

	// eyelash
	this.eyelash = new lib.elsa_eyelashes_all();
	this.eyelash.setTransform(-12.9,-236.7);

	this.timeline.addTween(cjs.Tween.get(this.eyelash).wait(1));

	// eyebrows
	this.eyebrows = new lib.elsa_eyebrows_all();
	this.eyebrows.setTransform(-12.9,-236.7);

	this.timeline.addTween(cjs.Tween.get(this.eyebrows).wait(1));

	// body
	this.instance = new lib.elsa_eyes5();
	this.instance.setTransform(-57.9,-289.1,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadows
	this.shadows = new lib.elsa_shadows_all();
	this.shadows.setTransform(-12.9,-236.7);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// lips
	this.lips = new lib.elsa_lips_all();
	this.lips.setTransform(-12.9,-236.7);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// blush
	this.blush = new lib.elsa_rumana_all();
	this.blush.setTransform(-12.9,-236.7);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// body
	this.instance_1 = new lib.elsa_face();
	this.instance_1.setTransform(-57.9,-289.1,0.36,0.36);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// jacket
	this.jacket = new lib.hero3_jacket();
	this.jacket.setTransform(-6,-86.9);

	this.timeline.addTween(cjs.Tween.get(this.jacket).wait(1));

	// beads
	this.beads = new lib.hero3_accessory_all5();
	this.beads.setTransform(-12,-166.7);

	this.timeline.addTween(cjs.Tween.get(this.beads).wait(1));

	// top
	this.top = new lib.hero3_top();
	this.top.setTransform(12.5,-94.2);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// shoes
	this.shoes = new lib.hero3_shoes();
	this.shoes.setTransform(18,242.3);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// bottom
	this.bottom = new lib.hero3_bottom();
	this.bottom.setTransform(-6,84.5);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// accessory
	this.accessory = new lib.hero3_accessory_all1();
	this.accessory.setTransform(-14,-3.5);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// body
	this.instance_2 = new lib.hero3_body();
	this.instance_2.setTransform(-135.3,-202.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// hair
	this.hair = new lib.hair_all();
	this.hair.setTransform(27.8,-156.1);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135.3,-354.7,243,675.5);
p.frameBounds = [rect];


(lib.earrings_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.corner_filters_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_filter_mc();
	this.instance.setTransform(14.9,-14.7,1,1,45,0,0,0.6,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.corner_filters_img();
	this.instance_1.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-99.3,189.4,189.3);
p.frameBounds = [rect];


(lib.bottom_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_bottom6_1();
	this.instance.setTransform(13.1,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnKFsICHtJIKegDIBwL6Il7DHg");
	this.shape.setTransform(-3.5,40.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.4,-7.8,91.9,96.3);
p.frameBounds = [rect];


(lib.bottom_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom6_1();
	this.instance.setTransform(13.2,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArSpDIECquILDgCMAHgAlpIgiB5IwkAFg");
	this.shape.setTransform(19.1,121.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.2,-5.4,144.8,253.8);
p.frameBounds = [rect];


(lib.bottom_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom6_1();
	this.instance.setTransform(14.1,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnSWdMgC/gnGIBhl/IIqAAMAKYAtRg");
	this.shape.setTransform(29.2,140.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40.4,-4,135.5,290.6);
p.frameBounds = [rect];


(lib.bottom_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom6_1();
	this.instance.setTransform(14.1,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArcsdIESq3IHrACMAK8AuTIytAUg");
	this.shape.setTransform(25.1,143.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.2,-5.4,146.7,298.7);
p.frameBounds = [rect];


(lib.bottom_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_bottom5_1();
	this.instance.setTransform(13.7,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqLo+IEwr5IHkAAMAIDApjIwAAMg");
	this.shape.setTransform(17.4,125.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.8,-8,130.5,267.4);
p.frameBounds = [rect];


(lib.bottom_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom5_1();
	this.instance.setTransform(12.9,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Al4T5Ike9kICkqWIKJAAMAIAAmcIgzBng");
	this.shape.setTransform(16.1,123.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.2,-5,132.7,256.5);
p.frameBounds = [rect];


(lib.bottom_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom5_1();
	this.instance.setTransform(13.3,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An0WsMgC4gknIDCosIJHgLMAJQAtlg");
	this.shape.setTransform(28.2,140.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41.2,-5.7,138,292);
p.frameBounds = [rect];


(lib.bottom_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom5_1();
	this.instance.setTransform(13.1,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnAXeMgENgjoIDrrXIIXgDMAKZAvJg");
	this.shape.setTransform(28,144.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43.8,-6.7,143.7,302);
p.frameBounds = [rect];


(lib.bottom_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_bottom4_1();
	this.instance.setTransform(13.2,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AntXLMgDcggcICJuIIJXAAIFxNDMAFCAhwg");
	this.shape.setTransform(22.8,143.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.6,-6,142.9,299.8);
p.frameBounds = [rect];


(lib.bottom_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom4_1();
	this.instance.setTransform(12.9,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlpUBIk39EIDGrEIKKAAMAHxAoPg");
	this.shape.setTransform(16.9,123.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.4,-5,134.7,257.8);
p.frameBounds = [rect];


(lib.bottom_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom4_1();
	this.instance.setTransform(13,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap5qyICsoXIJRgHMAH2AmMIvjAVg");
	this.shape.setTransform(18.3,119.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45.1,-4,127,246.7);
p.frameBounds = [rect];


(lib.bottom_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom4_1();
	this.instance.setTransform(12.9,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqpuHICAosIJpgDMAJqAtaIymATg");
	this.shape.setTransform(23.8,139.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.6,-6.8,138.7,292.7);
p.frameBounds = [rect];


(lib.bottom_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_bottom3_1();
	this.instance.setTransform(13.5,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnbXmMgDrgllIDmpfIIagHMAKNAvLg");
	this.shape.setTransform(24.7,142.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.5,-8.6,142.4,302.1);
p.frameBounds = [rect];


(lib.bottom_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom3_1();
	this.instance.setTransform(13.3,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnTF0IBltWIJygHIDQLdIlCD2g");
	this.shape.setTransform(-0.9,39.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.7,-9.3,93.7,98.1);
p.frameBounds = [rect];


(lib.bottom_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom3_1();
	this.instance.setTransform(13.9,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqxszICOpiII2gGMAKfAswIySAHg");
	this.shape.setTransform(27.8,141.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41.2,-2.3,138.1,288.1);
p.frameBounds = [rect];


(lib.bottom_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom3_1();
	this.instance.setTransform(13.1,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnpKOIgFqxIEIpwIFtAAIFoRWIhlDRg");
	this.shape.setTransform(7,58.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42.6,-7.5,99.2,132.1);
p.frameBounds = [rect];


(lib.bottom_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_bottom2_1();
	this.instance.setTransform(13.6,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnoXYMgDngkQIDMqfIJkgEMAJvAu3g");
	this.shape.setTransform(24.4,145.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.6,-4.7,144.1,300.1);
p.frameBounds = [rect];


(lib.bottom_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom2_1();
	this.instance.setTransform(14.2,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmSVGIkO+qIEBr8IIoAAMAIYAopIhQCYg");
	this.shape.setTransform(19.2,132.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.1,-5.5,134.7,275.6);
p.frameBounds = [rect];


(lib.bottom_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom2_1();
	this.instance.setTransform(13.5,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An6WjMgDKgjhIDrpuIJegCMAJAAtdg");
	this.shape.setTransform(25.7,140.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45.2,-4.8,141.9,292.1);
p.frameBounds = [rect];


(lib.bottom_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom2_1();
	this.instance.setTransform(13.4,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArioSIFBvSIFzAAIErLTIAAABMAHmAjjIy0ASg");
	this.shape.setTransform(26.7,145.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.1,-5,147.8,301.9);
p.frameBounds = [rect];


(lib.bottom_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_bottom1_1();
	this.instance.setTransform(13.4,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnEW8MgD1giGICzrxIKDAHMAI9Atwg");
	this.shape.setTransform(23,140.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.8,-6.3,139.8,293.8);
p.frameBounds = [rect];


(lib.bottom_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom1_1();
	this.instance.setTransform(13.1,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aqep+IEWrUIG/gCMAJoAqcIxGANg");
	this.shape.setTransform(19.3,130.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.8,-6.4,134.2,273.2);
p.frameBounds = [rect];


(lib.bottom_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom1_1();
	this.instance.setTransform(13.9,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqOpCIE6ruIFxAAMAJyAl6IglDCIvaAlg");
	this.shape.setTransform(21.5,127.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44,-5,131.1,266);
p.frameBounds = [rect];


(lib.bottom_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom1_1();
	this.instance.setTransform(13,99.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap2meIHHqCIEHgCIIfeIIhVCdIuyAgg");
	this.shape.setTransform(12.7,98.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.5,-7.8,126.4,211.9);
p.frameBounds = [rect];


(lib.blush_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.beads_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.bag_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.ariel = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// weapon
	this.weapon = new lib.hero4_accessory_all6();
	this.weapon.setTransform(-149.5,-203.7);

	this.timeline.addTween(cjs.Tween.get(this.weapon).wait(1));

	// glasses
	this.glasses = new lib.hero4_accessory_all2();
	this.glasses.setTransform(13.2,-235.2);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// headdress
	this.headdress = new lib.hero4_accessory_all3();
	this.headdress.setTransform(11.6,-295.2);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// fringe
	this.fringe = new lib.ariel_fringle_all();
	this.fringe.setTransform(11,-239.5);

	this.timeline.addTween(cjs.Tween.get(this.fringe).wait(1));

	// earrings
	this.earrings = new lib.hero4_accessory_all4();
	this.earrings.setTransform(13.1,-207.7);

	this.timeline.addTween(cjs.Tween.get(this.earrings).wait(1));

	// jacket
	this.jacket = new lib.hero4_jacket();
	this.jacket.setTransform(4.6,-138.8);

	this.timeline.addTween(cjs.Tween.get(this.jacket).wait(1));

	// beads
	this.beads = new lib.hero4_accessory_all1();
	this.beads.setTransform(12,-171.7);

	this.timeline.addTween(cjs.Tween.get(this.beads).wait(1));

	// top
	this.top = new lib.hero4_top();
	this.top.setTransform(14.3,-132);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// lips
	this.lips = new lib.ariel_lips_all();
	this.lips.setTransform(12.3,-245.8);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// eyelash
	this.eyelash = new lib.ariel_eyelashes_all();
	this.eyelash.setTransform(12.3,-245.8);

	this.timeline.addTween(cjs.Tween.get(this.eyelash).wait(1));

	// body
	this.instance = new lib.ariel_eyes();
	this.instance.setTransform(-32.6,-298.1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadows
	this.shadows = new lib.ariel_shadows_all();
	this.shadows.setTransform(12.6,-245.5);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// eyebrows
	this.eyebrows = new lib.ariel_eyebrows_all();
	this.eyebrows.setTransform(12.3,-245.8);

	this.timeline.addTween(cjs.Tween.get(this.eyebrows).wait(1));

	// blush
	this.blush = new lib.ariel_rumana_all();
	this.blush.setTransform(12.3,-246);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// body
	this.instance_1 = new lib.ariel_head();
	this.instance_1.setTransform(-32.6,-298.1,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// shoes
	this.shoes = new lib.hero4_shoes();
	this.shoes.setTransform(39.5,264.4);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// bottom
	this.bottom = new lib.hero4_bottom();
	this.bottom.setTransform(25.5,113.6);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// accessory
	this.accessory = new lib.hero4_accessory_all5();
	this.accessory.setTransform(-11,-47.7);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// body
	this.instance_2 = new lib.hero4_body();
	this.instance_2.setTransform(-141.5,-213);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// hair
	this.hair = new lib.ariel_hair_all();
	this.hair.setTransform(8.2,-153.4);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-358.7,321.5,668.2);
p.frameBounds = [rect];


(lib.animation_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(69).to({alpha:0.5},5).to({alpha:1},5).to({alpha:0.5},5).to({alpha:1},5).wait(1));

	// title
	this.instance_1 = new lib.title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39).to({alpha:0.5},5).to({alpha:1},5).to({alpha:0.5},5).to({alpha:1},5).wait(31));

	// bg
	this.instance_2 = new lib.bg_title_mc();
	this.instance_2.setTransform(165,-90,1,1,0,0,0,165,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-190,540,380);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_set_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// animation
	this.instance = new lib.set_1_5_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.1,scaleY:1.1},4).to({scaleX:1,scaleY:1,alpha:0.012},10).wait(1));

	// animation
	this.instance_1 = new lib.set_0_5_mc();
	this.instance_1.setTransform(0.2,0);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},4).wait(11));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.8,-73,51.6,146);
p.frameBounds = [rect, new cjs.Rectangle(-26.3,-74.7,52.8,149.5), new cjs.Rectangle(-26.9,-76.4,54,153), new cjs.Rectangle(-27.5,-78.2,55.2,156.5), new cjs.Rectangle(-28.2,-80,56.5,160), new cjs.Rectangle(-27.9,-79.2,56,158.6), new cjs.Rectangle(-27.7,-78.5,55.5,157.2), new cjs.Rectangle(-27.4,-77.8,55,155.8), new cjs.Rectangle(-27.2,-77.1,54.5,154.4), new cjs.Rectangle(-26.9,-76.4,54,153), new cjs.Rectangle(-26.7,-75.7,53.5,151.6), new cjs.Rectangle(-26.4,-75,53,150.2), new cjs.Rectangle(-26.2,-74.3,52.5,148.8), new cjs.Rectangle(-25.9,-73.6,52,147.4), new cjs.Rectangle(-25.8,-73,51.6,146)];


(lib.animation_set_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// animation
	this.instance = new lib.set_1_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.12,scaleY:1.12},4).to({scaleX:1,scaleY:1,alpha:0.012},10).wait(1));

	// animation
	this.instance_1 = new lib.set_0_4_mc();
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.12,scaleY:1.12,alpha:1},4).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-9,-72,17.6,143);
p.frameBounds = [rect, new cjs.Rectangle(-9.2,-74.1,18.1,147.3), new cjs.Rectangle(-9.5,-76.3,18.6,151.5), new cjs.Rectangle(-9.7,-78.4,19.1,155.8), new cjs.Rectangle(-10,-80.5,19.6,160), new cjs.Rectangle(-9.9,-79.7,19.4,158.3), new cjs.Rectangle(-9.8,-78.8,19.2,156.6), new cjs.Rectangle(-9.7,-78,19,154.9), new cjs.Rectangle(-9.6,-77.1,18.8,153.2), new cjs.Rectangle(-9.5,-76.3,18.6,151.5), new cjs.Rectangle(-9.4,-75.4,18.4,149.8), new cjs.Rectangle(-9.3,-74.6,18.2,148.1), new cjs.Rectangle(-9.2,-73.7,18,146.4), new cjs.Rectangle(-9.1,-72.9,17.8,144.7), new cjs.Rectangle(-9,-72,17.6,143)];


(lib.animation_set_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// animation
	this.instance = new lib.set_1_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.19,scaleY:1.19},4).to({scaleX:1,scaleY:1,alpha:0.012},10).wait(1));

	// animation
	this.instance_1 = new lib.set_0_3_mc();
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.19,scaleY:1.19,alpha:1},4).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49,-42,97.7,84);
p.frameBounds = [rect, new cjs.Rectangle(-51.3,-44,102.3,88), new cjs.Rectangle(-53.6,-46,107,92), new cjs.Rectangle(-55.9,-47.9,111.6,96), new cjs.Rectangle(-58.3,-50,116.3,100), new cjs.Rectangle(-57.3,-49.1,114.4,98.4), new cjs.Rectangle(-56.4,-48.3,112.6,96.8), new cjs.Rectangle(-55.5,-47.5,110.7,95.2), new cjs.Rectangle(-54.5,-46.7,108.9,93.6), new cjs.Rectangle(-53.6,-45.9,107,92), new cjs.Rectangle(-52.7,-45.1,105.1,90.4), new cjs.Rectangle(-51.7,-44.3,103.3,88.8), new cjs.Rectangle(-50.8,-43.5,101.4,87.2), new cjs.Rectangle(-49.9,-42.7,99.6,85.6), new cjs.Rectangle(-49,-42,97.7,84)];


(lib.animation_set_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// animation
	this.instance = new lib.set_1_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.1,scaleY:1.1},4).to({scaleX:1,scaleY:1,alpha:0.012},10).wait(1));

	// animation
	this.instance_1 = new lib.set_0_2_mc();
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.1,scaleY:1.1,alpha:1},4).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-59,39.4,118);
p.frameBounds = [rect, new cjs.Rectangle(-20.5,-60.4,40.4,121), new cjs.Rectangle(-21,-61.9,41.4,124), new cjs.Rectangle(-21.5,-63.4,42.4,127), new cjs.Rectangle(-22,-65,43.4,130), new cjs.Rectangle(-21.8,-64.3,43,128.8), new cjs.Rectangle(-21.6,-63.7,42.6,127.6), new cjs.Rectangle(-21.4,-63.1,42.2,126.4), new cjs.Rectangle(-21.2,-62.5,41.8,125.2), new cjs.Rectangle(-21,-61.9,41.4,124), new cjs.Rectangle(-20.8,-61.3,41,122.8), new cjs.Rectangle(-20.6,-60.7,40.6,121.6), new cjs.Rectangle(-20.4,-60.1,40.2,120.4), new cjs.Rectangle(-20.2,-59.5,39.8,119.2), new cjs.Rectangle(-20,-59,39.4,118)];


(lib.animation_set_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// animation
	this.instance = new lib.set_1_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.15,scaleY:1.15},4).to({scaleX:1,scaleY:1,alpha:0.012},10).wait(1));

	// animation
	this.instance_1 = new lib.set_0_1_mc();
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.15,scaleY:1.15,alpha:1},4).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42,-48,83.9,96);
p.frameBounds = [rect, new cjs.Rectangle(-43.5,-49.7,86.9,99.5), new cjs.Rectangle(-45,-51.4,89.9,103), new cjs.Rectangle(-46.5,-53.2,93,106.5), new cjs.Rectangle(-48.1,-55,96.1,110), new cjs.Rectangle(-47.4,-54.2,94.9,108.6), new cjs.Rectangle(-46.8,-53.5,93.6,107.2), new cjs.Rectangle(-46.2,-52.8,92.4,105.8), new cjs.Rectangle(-45.6,-52.1,91.2,104.4), new cjs.Rectangle(-45,-51.4,89.9,103), new cjs.Rectangle(-44.4,-50.7,88.8,101.6), new cjs.Rectangle(-43.8,-50,87.5,100.2), new cjs.Rectangle(-43.2,-49.3,86.3,98.8), new cjs.Rectangle(-42.6,-48.6,85.1,97.4), new cjs.Rectangle(-42,-48,83.9,96)];


(lib.animation_for_pointer_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_for_pointer_2_mc();
	this.instance.setTransform(0,0,0.111,0.111);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(35));

	// animation
	this.instance_1 = new lib.animation_for_pointer_2_mc();
	this.instance_1.setTransform(0,0,0.111,0.111);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(30));

	// animation
	this.instance_2 = new lib.animation_for_pointer_2_mc();
	this.instance_2.setTransform(0,0,0.111,0.111);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, new cjs.Rectangle(-10,-10,20,20), new cjs.Rectangle(-11.9,-11.9,24,24), new cjs.Rectangle(-13.9,-13.9,28,28), new cjs.Rectangle(-15.9,-15.9,32,32), new cjs.Rectangle(-17.9,-17.9,36,36), new cjs.Rectangle(-20,-20,40,40), new cjs.Rectangle(-23.9,-23.9,48,48), new cjs.Rectangle(-27.9,-27.9,56,56), new cjs.Rectangle(-31.9,-31.9,64,64), new cjs.Rectangle(-35.9,-35.9,72,72), new cjs.Rectangle(-39.9,-39.9,80,80), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-47.9,-47.9,96,96), new cjs.Rectangle(-51.9,-51.9,104,104), new cjs.Rectangle(-55.9,-55.9,112,112), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), rect=null, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_for_pointer_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.animation_for_pointer_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect];


(lib.animated_frame_location_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.frame_location_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.602},29).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.accessory_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.curtain_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{mid:40,end:77});

	// timeline functions:
	this.frame_77 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(77).call(this.frame_77).wait(1));

	// curtain
	this.instance = new lib.curtain_2_mc();
	this.instance.setTransform(749.9,750.1,1,0.003,0,0,0,-0.1,15.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({regX:1,regY:0.1,scaleY:1,x:751},9).wait(26).to({regX:0,regY:0,x:750,y:750},0).wait(31).to({regX:-0.1,regY:15.1,scaleY:0,x:749.9},9).to({_off:true},1).wait(1));

	// curtain
	this.instance_1 = new lib.curtain_2_mc();
	this.instance_1.setTransform(-750.1,750.1,1,0.003,0,0,0,-0.1,15.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).to({regY:0.1,scaleY:1},9).wait(26).to({regX:0,regY:0,x:-750,y:750},0).wait(31).to({regX:-0.1,regY:15.1,scaleY:0,x:-750.1},9).to({_off:true},1).wait(1));

	// curtain
	this.instance_2 = new lib.curtain_1_mc();
	this.instance_2.setTransform(600,-750,1,0.003,0,0,0,0,-15.1);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).wait(5).to({regX:1,regY:-0.1,scaleY:1,x:601,y:-750.1},9).wait(21).to({regX:0,x:600},0).wait(27).to({regY:-15.1,scaleY:0,y:-750},9).wait(4).to({_off:true},1).wait(1));

	// curtain
	this.instance_3 = new lib.curtain_1_mc();
	this.instance_3.setTransform(-600,-750,1,0.003,0,0,0,0,-15.1);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).wait(5).to({regX:-1,regY:-0.1,scaleY:1,x:-601,y:-750.1},9).wait(21).to({regX:0,x:-600},0).wait(27).to({regY:-15.1,scaleY:0,y:-750},9).wait(4).to({_off:true},1).wait(1));

	// curtain
	this.instance_4 = new lib.curtain_2_mc();
	this.instance_4.setTransform(449.9,750.1,1,0.003,0,0,0,-0.1,15.1);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1).to({_off:false},0).wait(10).to({regY:-0.9,scaleY:1,y:749.1},9).wait(16).to({regX:0,regY:0,x:450,y:750},0).wait(23).to({regX:-0.1,regY:15.1,scaleY:0,x:449.9},9).wait(8).to({_off:true},1).wait(1));

	// curtain
	this.instance_5 = new lib.curtain_2_mc();
	this.instance_5.setTransform(-450.1,750.1,1,0.003,0,0,0,-0.1,15.1);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).wait(10).to({regX:1,regY:-0.9,scaleY:1,x:-449,y:749.1},9).wait(16).to({regX:0,regY:0,x:-450,y:750},0).wait(23).to({regX:-0.1,regY:15.1,scaleY:0,x:-450.1},9).wait(8).to({_off:true},1).wait(1));

	// curtain
	this.instance_6 = new lib.curtain_1_mc();
	this.instance_6.setTransform(300,-750,1,0.003,0,0,0,0,-15.1);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).wait(15).to({regX:1.4,regY:0,x:301.4},0).to({regY:0.6,scaleY:1,y:-749.4},9).wait(11).to({regX:0,regY:-0.1,x:300,y:-750.1},0).wait(19).to({regY:-15.1,scaleY:0,y:-750},9).wait(12).to({_off:true},1).wait(1));

	// curtain
	this.instance_7 = new lib.curtain_1_mc();
	this.instance_7.setTransform(-300,-750,1,0.003,0,0,0,0,-15.1);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1).to({_off:false},0).wait(15).to({regX:-1,regY:-1.1,scaleY:1,x:-301,y:-751.1},9).wait(11).to({regX:0,regY:-0.1,x:-300,y:-750.1},0).wait(19).to({regY:-15.1,scaleY:0,y:-750},9).wait(12).to({_off:true},1).wait(1));

	// curtain
	this.instance_8 = new lib.curtain_2_mc();
	this.instance_8.setTransform(-150.1,750.1,1,0.003,0,0,0,-0.1,15.1);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1).to({_off:false},0).wait(20).to({regX:1,regY:-0.9,scaleY:1,x:-149,y:749.1},9).wait(6).to({regX:0,regY:0,x:-150,y:750},0).wait(15).to({regX:-0.1,regY:15.1,scaleY:0,x:-150.1,y:750.1},9).wait(16).to({y:750},0).to({_off:true},1).wait(1));

	// curtain
	this.instance_9 = new lib.curtain_2_mc();
	this.instance_9.setTransform(149.9,750.1,1,0.003,0,0,0,-0.1,15.1);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1).to({_off:false},0).wait(20).to({regY:0.1,scaleY:1},9).wait(6).to({regX:0,regY:0,x:150,y:750},0).wait(15).to({regX:-0.1,regY:15.1,scaleY:0,x:149.9},9).wait(16).to({_off:true},1).wait(1));

	// curtain
	this.instance_10 = new lib.curtain_1_mc();
	this.instance_10.setTransform(0,-750,1,0.003,0,0,0,0,-15.1);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1).to({_off:false},0).wait(25).to({regY:-0.1,scaleY:1,y:-750.1},10).wait(10).to({regY:-5,y:-754.9},0).to({regY:-15.1,scaleY:0,y:-750},9).wait(21).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, new cjs.Rectangle(-830,-750,1660,1500), new cjs.Rectangle(-829.9,-750,1660,1500), new cjs.Rectangle(-829.9,-750,1660.1,1500), new cjs.Rectangle(-829.9,-750,1660.3,1500), new cjs.Rectangle(-829.9,-750,1660.4,1500), new cjs.Rectangle(-829.9,-750,1660.5,1500), new cjs.Rectangle(-829.9,-750,1660.6,1500), new cjs.Rectangle(-829.9,-750,1660.7,1500), new cjs.Rectangle(-829.9,-750,1660.8,1500), rect=new cjs.Rectangle(-830,-750,1660,1500), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-830,-750,1660,1500.1), rect=new cjs.Rectangle(-830,-750,1660,1500), rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-830,-750,1660,1500.1), rect, rect, rect, rect=new cjs.Rectangle(-830,-750,1660,1500), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-830,-749.9,1660,1500), rect, rect, rect, new cjs.Rectangle(-830,-749.9,1660,1499.9), null];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_3_mc();
	this.instance.setTransform(-200,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-350,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(-348.7,106.8,302.5,181.5), new cjs.Rectangle(-345,97.1,309.9,186), new cjs.Rectangle(-338.9,81.1,322.2,193.4), new cjs.Rectangle(-330.2,58.6,339.5,203.7), new cjs.Rectangle(-319,29.7,361.7,217.1), new cjs.Rectangle(-305.5,-5.5,388.9,233.4), new cjs.Rectangle(-289.4,-47.2,421,252.6), new cjs.Rectangle(-270.9,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.shine_2_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.shine_3_6_mc("synched",0);
	this.instance.setTransform(0,0,0.44,0.44,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,rotation:0},9).to({scaleX:0.14,scaleY:0.14,rotation:135},20).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10.5,-11,22,22);
p.frameBounds = [rect, new cjs.Rectangle(-14,-14.4,29.1,29.1), new cjs.Rectangle(-17.5,-17.8,36.1,36.1), new cjs.Rectangle(-20.8,-21.1,42.8,42.8), new cjs.Rectangle(-23.6,-23.8,48.5,48.5), new cjs.Rectangle(-25.9,-25.8,52.9,52.9), new cjs.Rectangle(-27.3,-27,55.5,55.5), new cjs.Rectangle(-27.7,-27.1,56.1,56.1), new cjs.Rectangle(-26.9,-26.2,54.3,54.3), new cjs.Rectangle(-25,-24,50,50), new cjs.Rectangle(-26.6,-25.6,53.1,53.1), new cjs.Rectangle(-27.7,-26.6,55.1,55.1), new cjs.Rectangle(-28.2,-27,55.8,55.8), new cjs.Rectangle(-28.1,-27,55.6,55.6), new cjs.Rectangle(-27.6,-26.5,54.4,54.4), new cjs.Rectangle(-26.5,-25.5,52.2,52.2), new cjs.Rectangle(-25.2,-24.1,49.3,49.3), new cjs.Rectangle(-23.4,-22.4,45.7,45.7), new cjs.Rectangle(-21.3,-20.5,41.6,41.6), new cjs.Rectangle(-19.1,-18.3,37.2,37.2), new cjs.Rectangle(-16.7,-16,32.4,32.4), new cjs.Rectangle(-14.2,-13.7,27.6,27.6), new cjs.Rectangle(-11.9,-11.4,22.9,22.9), new cjs.Rectangle(-11,-10.6,21.3,21.3), new cjs.Rectangle(-10.7,-10.4,20.8,20.8), new cjs.Rectangle(-10.1,-9.8,19.6,19.6), new cjs.Rectangle(-9.1,-8.9,17.8,17.8), new cjs.Rectangle(-7.9,-7.8,15.5,15.5), new cjs.Rectangle(-6.5,-6.4,12.8,12.8), new cjs.Rectangle(-5,-4.9,9.8,9.8)];


(lib.shine_1_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.instance = new lib.shine_2_6_mc();
	this.instance.setTransform(0,0.1,0.765,0.765,30,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-11.2,-11.3,23,23);
p.frameBounds = [rect];


(lib.radio_button_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_3_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_2_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40.5);
p.frameBounds = [rect];


(lib.radio_button_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_1_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_0_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.output_numbers_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// chars
	this.char_2 = new lib.output_numbers_3_mc();
	this.char_2.setTransform(26,0);

	this.char_1 = new lib.output_numbers_3_mc();

	this.char_0 = new lib.output_numbers_3_mc();
	this.char_0.setTransform(-26,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.char_0},{t:this.char_1},{t:this.char_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,92,40);
p.frameBounds = [rect];


(lib.output_numbers_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 3.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.chars_mc.gotoAndStop(0);
		/*
		
		*/
		var _INTERVAL = 100;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _value_str = "0";
		var _startValue_num = 0;
		var _finalValue_num = 0;
		var _duration_num = 0;
		var _partValue_num = 0;
		var _maxChars_num = Number(this.chars_mc.numChildren);
		var _idInterval;
		/*
		
		*/
		_updateValueFunc();
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		this.setAnimatedValueFunc = function(startValue_num, finalValue_num, duration_num, delay_num)
		{
			/*
			
			*/
			if(startValue_num === undefined)
			{
				startValue_num = 0;
			}
			else
			{
				startValue_num = Number(startValue_num);
			}
			/*
			
			*/
			if(finalValue_num === undefined)
			{
				finalValue_num = 0;
			}
			else
			{
				finalValue_num = Number(finalValue_num);
			}
			/*
			
			*/
			if(duration_num === undefined)
			{
				duration_num = 1;
			}
			else
			{
				duration_num = Number(duration_num);
			}
			/*
			
			*/
			if(delay_num === undefined)
			{
				delay_num = 0;
			}
			else
			{
				delay_num = Number(delay_num);
			}
			/*
			
			*/
			_value_num = startValue_num;
			_startValue_num = startValue_num;
			_finalValue_num = finalValue_num;
			_duration_num = duration_num;
			/*
			
			*/
			if(delay_num > 0)
			{
				setTimeout(_onStartIntervalFunc, delay_num * 1000);
			}
			else
			{
				_onStartIntervalFunc();
			}
		}
		/*
		
		*/
		function _onStartIntervalFunc()
		{
			var tick_num = (_duration_num * 1000) / _INTERVAL;
			_partValue_num = Math.ceil((_finalValue_num - _startValue_num) / tick_num);
			_idInterval = setInterval(_onTickIntervalFunc, _INTERVAL);
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			/*
			
			*/
			_value_num += _partValue_num;
			/*
			
			*/
			if(_value_num > _finalValue_num)
			{
				/*
				
				*/
				_value_num = _finalValue_num;
				/*
				
				*/
				clearInterval(_idInterval);
				/*
				
				*/
				var user_event = new createjs.Event("completed_animation");
				user_event.numberValue = _value_num;
				_that.dispatchEvent(user_event);
			}
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		function _updateValueFunc()
		{
			/*
			
			*/
			_value_str = _value_num.toString();
			_value_str = String(_value_str).trim();
			/*
			
			*/
			if(_value_str.length > _maxChars_num)
			{
				_value_str = _value_str.substr(0, _maxChars_num);
			}
			/*
			
			*/
			var i = _maxChars_num - 1;
			var j = _value_str.length - 1;
			var char_mc;
			while(i >= 0)
			{
				/*
				
				*/
				if(_that.chars_mc["char_" + i])
				{
					/*
					
					*/
					char_mc = _that.chars_mc["char_" + i];
					char_mc.name = "char_" + i;
					/*
					
					*/
					if(j >= 0)
					{
						char_mc.visible = true;
						char_mc.gotoAndStop(parseInt(_value_str.charAt(j)));
					}
					else
					{
						char_mc.visible = false;
						char_mc.gotoAndStop(0);
					}
				}
				/*
				
				*/
				i--;
				j--;
			}
		}
		/*
		
		*/
		function _getNumberValueFunc()
		{
			/*
			
			*/
			var result_num = parseInt(_value_str);
			/*
			
			*/
			if(isNaN(result_num))
			{
				result_num = 0;
			}
			/*
			
			*/
			return result_num;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// text
	this.chars_mc = new lib.output_numbers_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.chars_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_5_mc();
	this.instance.setTransform(60,0,0.899,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,124,40);
p.frameBounds = [rect];


(lib.gravity_explosion_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// container
	this.example_mc = new lib.ParticleGravityExplosionMC();

	this.timeline.addTween(cjs.Tween.get(this.example_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.TrackMove = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.parent.removeChild(this);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// animation
	this.instance = new lib.track_move_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-49.1,-49.1,98.3,98.3), new cjs.Rectangle(-48.2,-48.2,96.6,96.6), new cjs.Rectangle(-47.4,-47.4,94.9,94.9), new cjs.Rectangle(-46.5,-46.5,93.1,93.1), new cjs.Rectangle(-45.6,-45.6,91.4,91.4), new cjs.Rectangle(-44.8,-44.8,89.7,89.7), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-43.1,-43.1,86.2,86.2), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-41.3,-41.3,82.8,82.8), new cjs.Rectangle(-40.5,-40.5,81.1,81.1), new cjs.Rectangle(-39.6,-39.6,79.3,79.3), new cjs.Rectangle(-38.7,-38.7,77.6,77.6), new cjs.Rectangle(-37.9,-37.9,75.9,75.9), new cjs.Rectangle(-37,-37,74.2,74.2), new cjs.Rectangle(-36.2,-36.2,72.4,72.4), new cjs.Rectangle(-35.3,-35.3,70.7,70.7), new cjs.Rectangle(-34.4,-34.4,69,69), new cjs.Rectangle(-33.6,-33.6,67.3,67.3), new cjs.Rectangle(-32.7,-32.7,65.5,65.5), new cjs.Rectangle(-31.8,-31.8,63.8,63.8), new cjs.Rectangle(-31,-31,62.1,62.1), new cjs.Rectangle(-30.1,-30.1,60.4,60.4), new cjs.Rectangle(-29.3,-29.3,58.6,58.6), new cjs.Rectangle(-28.4,-28.4,56.9,56.9), new cjs.Rectangle(-27.5,-27.5,55.2,55.2), new cjs.Rectangle(-26.7,-26.7,53.5,53.5), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-25,-25,50,50)];


(lib.sound_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-28.9,-28.9,57.9,57.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-24.9,-24.9,50,50), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-27.4,-27.4,54.9,54.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-28.9,-28.9,57.9,57.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), rect=new cjs.Rectangle(-25,-25,50,50), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.sound_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-28.9,-28.9,57.9,57.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-24.9,-24.9,50,50), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-27.4,-27.4,54.9,54.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-28.9,-28.9,57.9,57.9), new cjs.Rectangle(-28.2,-28.2,56.5,56.5), new cjs.Rectangle(-27.4,-27.4,55,55), new cjs.Rectangle(-26.6,-26.6,53.4,53.4), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), rect=new cjs.Rectangle(-25,-25,50,50), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();
	this.instance.setTransform(0,0,1.167,1.167);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40,-40,80,80)];


(lib.play_again_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.play_again_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({scaleX:1.06,scaleY:1.06},5).to({scaleX:1,scaleY:1},10).wait(26));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-83,-83,166,166), new cjs.Rectangle(-84,-84,168,168), new cjs.Rectangle(-85,-85,170,170), new cjs.Rectangle(-84.4,-84.4,169,169), new cjs.Rectangle(-83.9,-83.9,168,168), new cjs.Rectangle(-83.4,-83.4,167,167), new cjs.Rectangle(-82.9,-82.9,166,166), new cjs.Rectangle(-82.4,-82.4,165,165), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-81.4,-81.4,163,163), new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-80.4,-80.4,161,161), rect=new cjs.Rectangle(-80,-80,160,160), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.play_2_mc();
	this.instance.setTransform(5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({scaleX:1.13,scaleY:1.13,x:15},5).to({scaleX:0.88,scaleY:0.88,x:-5},5).to({scaleX:1,scaleY:1,x:5},5).wait(26));

	// bg
	this.instance_1 = new lib.play_img();
	this.instance_1.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.photo_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.shine_mc = new lib.shine_1_6_mc();
	this.shine_mc.setTransform(20.3,-19.5);

	this.timeline.addTween(cjs.Tween.get(this.shine_mc).wait(1));

	// graph
	this.instance = new lib.photo_img();
	this.instance.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.13,scaleY:1.13},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.13,scaleY:1.13,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.next_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.next_2_mc();
	this.instance.setTransform(10,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.17,scaleY:1.17,x:15,y:-8},5).to({scaleX:1,scaleY:1,x:10,y:-5},10).wait(56));

	// bg
	this.instance_1 = new lib.next_1_img();
	this.instance_1.setTransform(-80,-80,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-80,-80,161,160), new cjs.Rectangle(-80,-80,164.1,160), new cjs.Rectangle(-80,-80.3,167.1,160.4), new cjs.Rectangle(-80,-80,165.6,160), new cjs.Rectangle(-80,-80,164,160), new cjs.Rectangle(-80,-80,162.5,160), new cjs.Rectangle(-80,-80,161,160), rect=new cjs.Rectangle(-80,-80,160,160), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.more_games_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_17 = function() {
		/* this.stop();
		*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(17).call(this.frame_17).wait(1));

	// Слой 1
	this.instance = new lib.more_games_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.45,scaleY:1.45,y:-179.9,alpha:0},16).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-20.5,50,41);
p.frameBounds = [rect, new cjs.Rectangle(-25.7,-32.3,51.4,42.2), new cjs.Rectangle(-26.4,-44.1,52.8,43.3), new cjs.Rectangle(-27.1,-55.9,54.2,44.5), new cjs.Rectangle(-27.8,-67.8,55.7,45.6), new cjs.Rectangle(-28.5,-79.6,57.1,46.7), new cjs.Rectangle(-29.2,-91.4,58.5,47.9), new cjs.Rectangle(-29.9,-103.2,59.9,49.1), new cjs.Rectangle(-30.6,-115.1,61.3,50.3), new cjs.Rectangle(-31.3,-126.8,62.7,51.4), new cjs.Rectangle(-32,-138.7,64.1,52.5), new cjs.Rectangle(-32.7,-150.5,65.5,53.7), new cjs.Rectangle(-33.4,-162.3,66.9,54.9), new cjs.Rectangle(-34.1,-174.1,68.3,56), new cjs.Rectangle(-34.8,-186,69.7,57.2), new cjs.Rectangle(-35.5,-197.8,71.1,58.3), new cjs.Rectangle(-36.2,-209.6,72.5,59.4), null];


(lib.more_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.more_games_2_mc("synched",0);
	this.instance.setTransform(0.5,0.5,0.44,0.44,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,rotation:0},9).to({scaleX:0.14,scaleY:0.14,rotation:135},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10.4,-10.6,22,22);
p.frameBounds = [rect, new cjs.Rectangle(-14,-14,29.1,29.1), new cjs.Rectangle(-17.4,-17.5,36.1,36.1), new cjs.Rectangle(-20.9,-20.9,42.8,42.8), new cjs.Rectangle(-23.7,-23.7,48.5,48.5), new cjs.Rectangle(-25.9,-25.9,52.9,52.9), new cjs.Rectangle(-27.3,-27.2,55.5,55.5), new cjs.Rectangle(-27.6,-27.5,56.1,56.1), new cjs.Rectangle(-26.7,-26.6,54.3,54.3), new cjs.Rectangle(-24.5,-24.5,50,50), new cjs.Rectangle(-27,-27,55.1,55.1), new cjs.Rectangle(-27.2,-27.2,55.6,55.6), new cjs.Rectangle(-25.6,-25.6,52.2,52.2), new cjs.Rectangle(-22.4,-22.3,45.7,45.7), new cjs.Rectangle(-18.1,-18.1,37.2,37.2), new cjs.Rectangle(-13.3,-13.2,27.6,27.6), new cjs.Rectangle(-10.2,-10.1,21.3,21.3), new cjs.Rectangle(-9.4,-9.3,19.6,19.6), new cjs.Rectangle(-7.3,-7.2,15.5,15.5), new cjs.Rectangle(-4.4,-4.4,9.8,9.8)];


(lib.logo_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.logo_3_mc();
	this.instance.setTransform(0,0,1.269,1.269);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.34,scaleY:1.34},5).to({scaleX:1.27,scaleY:1.27},10).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-86,-86,172,172), new cjs.Rectangle(-87,-87,174,174), new cjs.Rectangle(-88,-88,176,176), new cjs.Rectangle(-89,-89,178,178), new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-89.5,-89.5,179,179), new cjs.Rectangle(-89,-89,178,178), new cjs.Rectangle(-88.5,-88.5,177,177), new cjs.Rectangle(-88,-88,176,176), new cjs.Rectangle(-87.5,-87.5,175,175), new cjs.Rectangle(-87,-87,174,174), new cjs.Rectangle(-86.5,-86.5,173,173), new cjs.Rectangle(-86,-86,172,172), new cjs.Rectangle(-85.5,-85.5,171,171), rect=new cjs.Rectangle(-85,-85,170,170), rect, rect, rect, rect, rect];


(lib.logo_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(0,0,0.97,0.97);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(14).to({scaleX:1.04,scaleY:1.04},5).to({scaleX:0.97,scaleY:0.97},10).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-65,130,130);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-66,-66,132,132), new cjs.Rectangle(-67,-67,134,134), new cjs.Rectangle(-68,-68,136,136), new cjs.Rectangle(-69,-69,138,138), new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-69,-69,138,138), new cjs.Rectangle(-68.5,-68.5,137,137), new cjs.Rectangle(-68,-68,136,136), new cjs.Rectangle(-67.5,-67.5,135,135), new cjs.Rectangle(-67,-67,134,134), new cjs.Rectangle(-66.5,-66.5,133,133), new cjs.Rectangle(-66,-66,132,132), new cjs.Rectangle(-65.5,-65.5,131,131), rect=new cjs.Rectangle(-65,-65,130,130), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.logo_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.logo_1_mc();
	this.instance.setTransform(0,0,1.455,1.455);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.57,scaleY:1.57},4).to({scaleX:1.46,scaleY:1.46},10).wait(36));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-97.5,-97.5,195,195);
p.frameBounds = [rect, new cjs.Rectangle(-99.3,-99.3,198.7,198.7), new cjs.Rectangle(-101.2,-101.2,202.5,202.5), new cjs.Rectangle(-103.1,-103.1,206.2,206.2), new cjs.Rectangle(-105,-105,210,210), new cjs.Rectangle(-104.2,-104.2,208.5,208.5), new cjs.Rectangle(-103.5,-103.5,207,207), new cjs.Rectangle(-102.7,-102.7,205.5,205.5), new cjs.Rectangle(-102,-102,204,204), new cjs.Rectangle(-101.2,-101.2,202.5,202.5), new cjs.Rectangle(-100.5,-100.5,201,201), new cjs.Rectangle(-99.7,-99.7,199.5,199.5), new cjs.Rectangle(-99,-99,198,198), new cjs.Rectangle(-98.2,-98.2,196.5,196.5), rect=new cjs.Rectangle(-97.5,-97.5,195,195), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.logo_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200.3,-40.4,400.8,80.9);
p.frameBounds = [rect];


(lib.logo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.logo_4_mc();
	this.instance.setTransform(20,-3.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.logo_5_mc();
	this.instance_1.setTransform(-34,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.logo_6_mc();
	this.instance_2.setTransform(-155,0);

	this.instance_3 = new lib.logo_6_mc();
	this.instance_3.setTransform(90,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// graph
	this.instance_4 = new lib.logo_7_mc();
	this.instance_4.setTransform(-240.1,0,0.353,0.353,0,0,0,-0.3,0);

	this.instance_5 = new lib.logo_7_mc();
	this.instance_5.setTransform(185,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,0,0,0.008)").s().p("EgjJAPnQjOAAiTiSQiTiTAAjOIAAvnQAAjOCTiTQCTiSDOAAMBGTAAAQDOAACTCSQCTCTAADOIAAPnQAADOiTCTQiTCSjOAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-275,-100,550,200);
p.frameBounds = [rect];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.13,scaleY:1.13},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.13,scaleY:1.13,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.free_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.free_games_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({y:-5},5).to({y:0},5).to({y:-5},5).to({y:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-40,-41,80,80), new cjs.Rectangle(-40,-42,80,80), new cjs.Rectangle(-40,-43,80,80), new cjs.Rectangle(-40,-44,80,80), new cjs.Rectangle(-40,-45,80,80), new cjs.Rectangle(-40,-44,80,80), new cjs.Rectangle(-40,-43,80,80), new cjs.Rectangle(-40,-42,80,80), new cjs.Rectangle(-40,-41,80,80), new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-40,-41,80,80), new cjs.Rectangle(-40,-42,80,80), new cjs.Rectangle(-40,-43,80,80), new cjs.Rectangle(-40,-44,80,80), new cjs.Rectangle(-40,-45,80,80), new cjs.Rectangle(-40,-44,80,80), new cjs.Rectangle(-40,-43,80,80), new cjs.Rectangle(-40,-42,80,80), new cjs.Rectangle(-40,-41,80,80), new cjs.Rectangle(-40,-40,80,80)];


(lib.facebook_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.17,scaleY:1.17,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-70,-70,140,140)];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92},0).wait(1).to({scaleX:1,scaleY:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.banner_play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_play_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:0.83,scaleY:0.83,x:-5},10).to({x:5},10).to({scaleX:1,scaleY:1,x:0},10).wait(21));

	// bg
	this.instance_1 = new lib.banner_play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.banner_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_2_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUUMAAAgomIcHAAMAAAAomg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.banner_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_1_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUTMAAAgolIcHAAMAAAAolg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_6_mc();
	this.indicator_mc.setTransform(-130,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-35,300,70);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.instance = new lib.instruction_2_mc();
	this.instance.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.instruction_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.top_6_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_top6_1();
	this.instance.setTransform(1.4,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap0A9IJ0qzIEdgBIFYIuIiyK3IuYAKg");
	this.shape.setTransform(-13.2,58.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76.1,-4.7,125.9,126.5);
p.frameBounds = [rect];


(lib.top_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top6_1();
	this.instance.setTransform(2.4,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao3KsIhLqbIJWrgIDuAAIHCJnIniM4g");
	this.shape.setTransform(-7.1,64.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.5,-7.5,128.8,144.1);
p.frameBounds = [rect];


(lib.top_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top6_1();
	this.instance.setTransform(2.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aplh2IINqtIFnACIFeIsIkkQWIu1ADg");
	this.shape.setTransform(-9.1,74.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.2,-5.9,124.4,160.9);
p.frameBounds = [rect];


(lib.top_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top6_1();
	this.instance.setTransform(1,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArdJQIhLkJIBJmhIJyreIHUACIHCW2IhxC5g");
	this.shape.setTransform(2,74.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78.8,-8.4,161.8,165.1);
p.frameBounds = [rect];


(lib.top_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_top5_1();
	this.instance.setTransform(2,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtKEqIhTp3IImq3IHuABIMnbrIiUEeg");
	this.shape.setTransform(20.8,97.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.8,-5.9,185.3,206);
p.frameBounds = [rect];


(lib.top_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top5_1();
	this.instance.setTransform(1.8,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AptNKIBJvxIImqiID8AAIFwHqIj2Spg");
	this.shape.setTransform(-13,78.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-6,124.5,168.5);
p.frameBounds = [rect];


(lib.top_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top5_1();
	this.instance.setTransform(1.8,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7AnIJrr+IDCABIHKKQIluMFIs3AZg");
	this.shape.setTransform(-7.5,63.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.1,-9.1,127.3,145.8);
p.frameBounds = [rect];


(lib.top_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top5_1();
	this.instance.setTransform(1.5,69.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao/NIIiTp5IERvxIOMgvIEIKEIk5Qfg");
	this.shape.setTransform(0.1,57);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.2,-28,144.7,170.2);
p.frameBounds = [rect];


(lib.top_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_top4_1();
	this.instance.setTransform(1.8,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApjBJIH/qTIEQgBIG5I+IkWJXIs4ACg");
	this.shape.setTransform(-5,53.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.3,-5.3,122.6,117.7);
p.frameBounds = [rect];


(lib.top_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top4_1();
	this.instance.setTransform(1.8,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnLJsIiaorIJJqrIDYAAIGqJGIkKKQg");
	this.shape.setTransform(-7.2,56);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.7,-6,123,124);
p.frameBounds = [rect];


(lib.top_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top4_1();
	this.instance.setTransform(1.7,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AncJ+IiIpEIJYq3IEGADIFrIsIjdLMg");
	this.shape.setTransform(-9.4,58.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.7,-5.2,122.8,127.7);
p.frameBounds = [rect];


(lib.top_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top4_1();
	this.instance.setTransform(1,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AvRGlIgjh9IRN0SII+AFIFedcIi+B0g");
	this.shape.setTransform(-18.6,92.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125.5,-8.2,208.3,200.7);
p.frameBounds = [rect];


(lib.top_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_top3_1();
	this.instance.setTransform(2,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AouJ4IiLoLIJirtIDwgCIGTHNICOIkIk6EUg");
	this.shape.setTransform(-5.7,56.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.6,-7.9,139.8,128.7);
p.frameBounds = [rect];


(lib.top_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top3_1();
	this.instance.setTransform(1.9,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoxLqIgvtqIJHptICZgCIHgILIktPUg");
	this.shape.setTransform(-6.8,70.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.7,-4.9,121.8,150.5);
p.frameBounds = [rect];


(lib.top_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top3_1();
	this.instance.setTransform(2.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("As6N/IDtzmIIdpSICGgBIHpGCID8L5I43L6g");
	this.shape.setTransform(-1,91.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83.7,-4.2,165.5,191.1);
p.frameBounds = [rect];


(lib.top_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top3_1();
	this.instance.setTransform(1.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqfhVIJap5IGkAAIFBNZIkcJCIv1ACg");
	this.shape.setTransform(-3.5,65.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71,-6,135,144);
p.frameBounds = [rect];


(lib.top_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_top2_1();
	this.instance.setTransform(1,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AocLkIiQnqID5v5IODgYIDdJ4ImbO3g");
	this.shape.setTransform(-6.2,60);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.7,-19.2,137.1,158.4);
p.frameBounds = [rect];


(lib.top_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top2_1();
	this.instance.setTransform(1.8,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoAJOIhgn+IJiqjICmgBIG5ImIipKDg");
	this.shape.setTransform(-9.2,54);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.2,-5.7,122,119.5);
p.frameBounds = [rect];


(lib.top_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top2_1();
	this.instance.setTransform(1.8,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoKKPIhYqBIJBqiIEFgCIF/JPIlYLeg");
	this.shape.setTransform(-9,61.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.1,-4.8,122.3,132.7);
p.frameBounds = [rect];


(lib.top_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top2_1();
	this.instance.setTransform(1,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AugHBIgli2IQDzPIFCAAIJHczIjIBWg");
	this.shape.setTransform(-12.7,88);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.5,-8.5,197,193.2);
p.frameBounds = [rect];


(lib.top_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_top1_1();
	this.instance.setTransform(1.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqLLLIgir+IIiqcIHVAAIFkN3Im1Iog");
	this.shape.setTransform(-1.2,64.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.9,-7.5,137.4,144.1);
p.frameBounds = [rect];


(lib.top_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top1_1();
	this.instance.setTransform(2,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsQFXIiSqbIK9qbIEtAAINcaLIinE0g");
	this.shape.setTransform(16.6,93.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76.5,-5.5,186.4,201.5);
p.frameBounds = [rect];


(lib.top_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top1_1();
	this.instance.setTransform(1.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AppHDIhQmMIKwquICDAAIHHH4IB5IyIlQDFg");
	this.shape.setTransform(-3.9,56.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.7,-7,139.8,126.5);
p.frameBounds = [rect];


(lib.top_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top1_1();
	this.instance.setTransform(1,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArAAAIJ8r9ID4AAIINHvIiAQCIykAKg");
	this.shape.setTransform(-1.6,68.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.2,-8.5,141.2,153.4);
p.frameBounds = [rect];


(lib.prev_mini_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(0,0,0.666,0.666,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-169.2,319.9,338.5);
p.frameBounds = [rect];


(lib.prev_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(133.3,0,0.889,0.889,0,0,180,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.next_mini_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(0,0,0.666,0.666);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-259.8,-169.2,319.9,338.5);
p.frameBounds = [rect];


(lib.next_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(-133.3,0,0.889,0.889,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346.5,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.location_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// frame
	this.instance = new lib.frame_location_mc();

	this.instance_1 = new lib.animated_frame_location_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).wait(1));

	// graph
	this.instance_2 = new lib.location_0_8_img();
	this.instance_2.setTransform(-140,-140);

	this.instance_3 = new lib.location_1_8_img();
	this.instance_3.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxKRLMAAAgiVMAiVAAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.location_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// frame
	this.instance = new lib.frame_location_mc();

	this.instance_1 = new lib.animated_frame_location_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).wait(1));

	// graph
	this.instance_2 = new lib.location_0_7_img();
	this.instance_2.setTransform(-140,-140);

	this.instance_3 = new lib.location_1_7_img();
	this.instance_3.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxKRLMAAAgiVMAiVAAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.location_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// frame
	this.instance = new lib.frame_location_mc();

	this.instance_1 = new lib.animated_frame_location_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).wait(1));

	// graph
	this.instance_2 = new lib.location_0_6_img();
	this.instance_2.setTransform(-140,-140);

	this.instance_3 = new lib.location_1_6_img();
	this.instance_3.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxKRLMAAAgiVMAiVAAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.location_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// frame
	this.instance = new lib.frame_location_mc();

	this.instance_1 = new lib.animated_frame_location_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).wait(1));

	// graph
	this.instance_2 = new lib.location_0_5_img();
	this.instance_2.setTransform(-140,-140);

	this.instance_3 = new lib.location_1_5_img();
	this.instance_3.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxKRLMAAAgiVMAiVAAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.location_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// frame
	this.instance = new lib.frame_location_mc();

	this.instance_1 = new lib.animated_frame_location_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).wait(1));

	// graph
	this.instance_2 = new lib.location_0_4_img();
	this.instance_2.setTransform(-140,-140);

	this.instance_3 = new lib.location_1_4_img();
	this.instance_3.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxKRLMAAAgiVMAiVAAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// frame
	this.instance = new lib.frame_location_mc();

	this.instance_1 = new lib.animated_frame_location_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).wait(1));

	// graph
	this.instance_2 = new lib.location_0_3_img();
	this.instance_2.setTransform(-140,-140);

	this.instance_3 = new lib.location_1_3_img();
	this.instance_3.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxKRLMAAAgiVMAiVAAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// frame
	this.instance = new lib.frame_location_mc();

	this.instance_1 = new lib.animated_frame_location_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).wait(1));

	// graph
	this.instance_2 = new lib.location_0_2_img();
	this.instance_2.setTransform(-140,-140);

	this.instance_3 = new lib.location_1_2_img();
	this.instance_3.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxKRLMAAAgiVMAiVAAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// frame
	this.instance = new lib.frame_location_mc();

	this.instance_1 = new lib.animated_frame_location_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).wait(1));

	// graph
	this.instance_2 = new lib.location_0_1_img();
	this.instance_2.setTransform(-140,-140);

	this.instance_3 = new lib.location_1_1_img();
	this.instance_3.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxKRLMAAAgiVMAiVAAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.jacket_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_jacket4_1();
	this.instance.setTransform(1.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArlPQIkzvkIPpwiIIHAAIJBaHInLHmg");
	this.shape.setTransform(-8.3,103.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-113.2,-4.5,209.8,215.9);
p.frameBounds = [rect];


(lib.jacket_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket4_1();
	this.instance.setTransform(2,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqQL1IhOqBIHutuIK6AAIEVVIIhpCtg");
	this.shape.setTransform(-2,68.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.5,-8,147.2,152.7);
p.frameBounds = [rect];


(lib.jacket_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket4_1();
	this.instance.setTransform(1.9,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArNNeIgVuHIJes7IFNgBIHUJ0IBGRXg");
	this.shape.setTransform(-4.6,79.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78.6,-7.3,148,181);
p.frameBounds = [rect];


(lib.jacket_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket4_1();
	this.instance.setTransform(1.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AonLrIiIrbIIusMIFhAAIGbFEIA1FuIlxNHg");
	this.shape.setTransform(-7.8,69);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76.6,-7.5,137.6,153.2);
p.frameBounds = [rect];


(lib.jacket_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_jacket3_1();
	this.instance.setTransform(1.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AjQStIwH4oIRqxSIEhgDIJfMbIHFZHIj5I/g");
	this.shape.setTransform(-9.1,141.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-133.1,-7.3,248.2,297.9);
p.frameBounds = [rect];


(lib.jacket_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket3_1();
	this.instance.setTransform(2,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("As0LLIBouYIImq4IJGAAIGVYnIiyDkg");
	this.shape.setTransform(7.3,82.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.8,-7.5,164.4,180.6);
p.frameBounds = [rect];


(lib.jacket_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket3_1();
	this.instance.setTransform(1.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArAMFIAHt5IJHquIFYAAIHbKQIgLO1g");
	this.shape.setTransform(-2.6,74.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.1,-6,142.1,160.8);
p.frameBounds = [rect];


(lib.jacket_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket3_1();
	this.instance.setTransform(1.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap/gYIH7sfIFvAAIGcGZIhpTIIykAOg");
	this.shape.setTransform(-8,77.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.7,-5,129.5,164.9);
p.frameBounds = [rect];


(lib.jacket_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_jacket2_1();
	this.instance.setTransform(1.9,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap3MzIgwtlIJysNIEKAAIHTICIihR9g");
	this.shape.setTransform(-11.2,75.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79.1,-7.5,136,168.5);
p.frameBounds = [rect];


(lib.jacket_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket2_1();
	this.instance.setTransform(1.9,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArFmOII5qaICmAAIIPGqIFzVPIobE5I0cAfg");
	this.shape.setTransform(1.4,101);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91,-5.5,184.9,213.2);
p.frameBounds = [rect];


(lib.jacket_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket2_1();
	this.instance.setTransform(2.3,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtDO2IBW22IHpqtIHaAAIJua/IsYKcg");
	this.shape.setTransform(7.6,114.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-82.4,-5,173.7,239.7);
p.frameBounds = [rect];


(lib.jacket_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket2_1();
	this.instance.setTransform(1.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsRLqIgrs4IKAr7IEPABILqIWIlRR8g");
	this.shape.setTransform(-2.8,78.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85.7,-5.4,165.9,168.5);
p.frameBounds = [rect];


(lib.jacket_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero4_jacket1_1();
	this.instance.setTransform(1.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqugdIKJqrIDzgBIHhHIIkmO1IvoAWg");
	this.shape.setTransform(-6.6,64.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-7.2,137.5,142.9);
p.frameBounds = [rect];


(lib.jacket_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket1_1();
	this.instance.setTransform(1.5,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsUQiIiUmgIDZv+IKyr3IDegDIFKEpIGeS/IgzFcIoDGpg");
	this.shape.setTransform(-4.8,108.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98.5,-5.8,191.6,228.7);
p.frameBounds = [rect];


(lib.jacket_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket1_1();
	this.instance.setTransform(2,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxDQAIhQkgMAMxghHIIbAAILgPeID7SyIj3I/g");
	this.shape.setTransform(-1.9,132.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-119.2,-5.5,234.6,276.8);
p.frameBounds = [rect];


(lib.jacket_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket1_1();
	this.instance.setTransform(1,69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqpgVIKAqqIEIAAIHLHOIjsOlIwdAMg");
	this.shape.setTransform(-8.9,65.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77,-5,136.4,140.9);
p.frameBounds = [rect];


(lib.indicator_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuqCLQg2ABgngmQglgmgBg2QABg0AlgnQAnglA2gBIdqAAQA1ABAmAlQAnAngBA0QABA2gnAmQgmAmg1gBg");
	mask.setTransform(109,14);

	// text
	this.output_numbers_comp = new lib.output_numbers_1_mc();
	this.output_numbers_comp.setTransform(110.1,-19.4,0.6,0.6,0,0,0,0.1,1);

	this.output_numbers_comp.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.output_numbers_comp).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_2_mc();

	this.indicator_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2,2,216,26);
p.frameBounds = [rect];


(lib.heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.hero_3 = new lib.elsa();
	this.hero_3.setTransform(485,317,0.876,0.876);

	this.hero_2 = new lib.jasmine();
	this.hero_2.setTransform(325,296,0.876,0.876);

	this.hero_1 = new lib.harley();
	this.hero_1.setTransform(170,327,0.849,0.849);

	this.hero_4 = new lib.ariel();
	this.hero_4.setTransform(630,319,0.853,0.853,0,0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hero_4,p:{regX:0,regY:0,scaleX:0.853,scaleY:0.853,skewY:180,x:630,y:319}},{t:this.hero_1,p:{scaleX:0.849,scaleY:0.849,x:170,y:327}},{t:this.hero_2,p:{scaleX:0.876,scaleY:0.876,x:325,y:296}},{t:this.hero_3,p:{scaleX:0.876,scaleY:0.876,x:485,y:317}}]}).to({state:[{t:this.hero_1,p:{scaleX:0.998,scaleY:0.999,x:387,y:361}}]},1).to({state:[{t:this.hero_2,p:{scaleX:0.993,scaleY:0.993,x:400,y:317}}]},1).to({state:[{t:this.hero_3,p:{scaleX:0.992,scaleY:0.992,x:411,y:340}}]},1).to({state:[{t:this.hero_4,p:{regX:-0.1,regY:0.1,scaleX:0.995,scaleY:0.995,skewY:0,x:384.9,y:352.1}}]},1).to({state:[{t:this.hero_4,p:{regX:0,regY:0,scaleX:0.853,scaleY:0.853,skewY:180,x:630,y:334}},{t:this.hero_1,p:{scaleX:0.849,scaleY:0.849,x:170,y:342}},{t:this.hero_2,p:{scaleX:0.876,scaleY:0.876,x:325,y:311}},{t:this.hero_3,p:{scaleX:0.876,scaleY:0.876,x:485,y:332}}]},1).to({state:[{t:this.hero_1,p:{scaleX:0.998,scaleY:0.999,x:387,y:361}}]},1).to({state:[{t:this.hero_2,p:{scaleX:0.993,scaleY:0.993,x:400,y:317}}]},1).to({state:[{t:this.hero_3,p:{scaleX:0.992,scaleY:0.992,x:411,y:340}}]},1).to({state:[{t:this.hero_4,p:{regX:-0.1,regY:0.1,scaleX:0.995,scaleY:0.995,skewY:0,x:384.9,y:352.1}}]},1).to({state:[{t:this.hero_4,p:{regX:0,regY:0,scaleX:0.853,scaleY:0.853,skewY:180,x:630,y:319}},{t:this.hero_1,p:{scaleX:0.849,scaleY:0.849,x:170,y:327}},{t:this.hero_2,p:{scaleX:0.876,scaleY:0.876,x:325,y:296}},{t:this.hero_3,p:{scaleX:0.876,scaleY:0.876,x:485,y:317}}]},1).to({state:[{t:this.hero_1,p:{scaleX:0.998,scaleY:0.999,x:387,y:361}}]},1).to({state:[{t:this.hero_2,p:{scaleX:0.993,scaleY:0.993,x:400,y:317}}]},1).to({state:[{t:this.hero_3,p:{scaleX:0.992,scaleY:0.992,x:411,y:340}}]},1).to({state:[{t:this.hero_4,p:{regX:-0.1,regY:0.1,scaleX:0.995,scaleY:0.995,skewY:0,x:384.9,y:352.1}}]},1).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.instance_1 = new lib.background_3_img();
	this.instance_1.setTransform(-200,0);

	this.instance_2 = new lib.background_4_img();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},5).to({state:[{t:this.instance_2}]},5).wait(5));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect, new cjs.Rectangle(-200,-5.7,1200,670), new cjs.Rectangle(-200,0,1200,653.8), new cjs.Rectangle(-200,-11.9,1200,670), new cjs.Rectangle(-200,-5,1200,664.9), new cjs.Rectangle(-200,0,1200,612.9), new cjs.Rectangle(-200,-5.7,1200,670), new cjs.Rectangle(-200,0,1200,653.8), new cjs.Rectangle(-200,-11.9,1200,670), new cjs.Rectangle(-200,-5,1200,664.9), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-200,-5.7,1200,670), new cjs.Rectangle(-200,0,1200,653.8), new cjs.Rectangle(-200,-11.9,1200,670), new cjs.Rectangle(-200,-5,1200,664.9)];


(lib.closet_for_clothes4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.hair_1 = new lib.hair_1_mc();
	this.hair_1.setTransform(193,-125);

	this.jacket_0 = new lib.jacket_0_mc();
	this.jacket_0.setTransform(193,-200);

	this.shoes_1 = new lib.shoes_1_mc();
	this.shoes_1.setTransform(193,-125);

	this.headdress_0 = new lib.headdress_0_mc();
	this.headdress_0.setTransform(-193,-70);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(193,90);

	this.bag_0 = new lib.bag_0_mc();
	this.bag_0.setTransform(-193,90);

	this.earrings_0 = new lib.earrings_0_mc();
	this.earrings_0.setTransform(193,-70);

	this.beads_0 = new lib.beads_0_mc();
	this.beads_0.setTransform(-193,-200);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(193,-200);

	this.weapon_0 = new lib.weapon_0_mc();
	this.weapon_0.setTransform(193,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hair_1}]}).to({state:[]},1).to({state:[{t:this.jacket_0}]},2).to({state:[{t:this.shoes_1}]},1).to({state:[{t:this.accessory_0},{t:this.beads_0},{t:this.earrings_0},{t:this.bag_0},{t:this.glasses_0},{t:this.headdress_0}]},1).to({state:[{t:this.weapon_0}]},1).wait(1));

	// options
	this.hair_6 = new lib.hair_6_4_mc();
	this.hair_6.setTransform(0,-115);

	this.hair_5 = new lib.hair_5_4_mc();
	this.hair_5.setTransform(115,-115);

	this.hair_4 = new lib.hair_4_4_mc();
	this.hair_4.setTransform(-115,-115);

	this.hair_3 = new lib.hair_3_4_mc();
	this.hair_3.setTransform(60,72);

	this.hair_2 = new lib.hair_2_4_mc();
	this.hair_2.setTransform(-60,72);

	this.top_3 = new lib.top_3_4_mc();
	this.top_3.setTransform(125,-209);

	this.top_1 = new lib.top_1_4_mc();
	this.top_1.setTransform(5,-209);

	this.top_2 = new lib.top_2_4_mc();
	this.top_2.setTransform(-115,-209);

	this.bottom_3 = new lib.bottom_3_4_mc();
	this.bottom_3.setTransform(120,-39);

	this.bottom_2 = new lib.bottom_2_4_mc();
	this.bottom_2.setTransform(0,-39);

	this.bottom_1 = new lib.bottom_1_4_mc();
	this.bottom_1.setTransform(-120,-39);

	this.top_4 = new lib.top_4_4_mc();
	this.top_4.setTransform(125,-209);

	this.top_5 = new lib.top_5_4_mc();
	this.top_5.setTransform(5,-209);

	this.top_6 = new lib.top_6_4_mc();
	this.top_6.setTransform(-115,-209);

	this.bottom_6 = new lib.bottom_6_4_mc();
	this.bottom_6.setTransform(0,-19.9,1,1,0,0,0,0,19.1);

	this.bottom_5 = new lib.bottom_5_4_mc();
	this.bottom_5.setTransform(-100,-39);

	this.bottom_4 = new lib.bottom_4_4_mc();
	this.bottom_4.setTransform(100,-39);

	this.jacket_4 = new lib.jacket_4_4_mc();
	this.jacket_4.setTransform(95,-39);

	this.jacket_3 = new lib.jacket_3_4_mc();
	this.jacket_3.setTransform(-85,-39);

	this.jacket_2 = new lib.jacket_2_4_mc();
	this.jacket_2.setTransform(85,-209);

	this.jacket_1 = new lib.jacket_1_4_mc();
	this.jacket_1.setTransform(-75,-209);

	this.shoes_6 = new lib.shoes_6_4_mc();
	this.shoes_6.setTransform(105,95);

	this.shoes_5 = new lib.shoes_5_4_mc();
	this.shoes_5.setTransform(0,82);

	this.shoes_4 = new lib.shoes_4_4_mc();
	this.shoes_4.setTransform(-105,89);

	this.shoes_3 = new lib.shoes_3_4_mc();
	this.shoes_3.setTransform(70,-78);

	this.shoes_2 = new lib.shoes_2_4_mc();
	this.shoes_2.setTransform(-70,-78);

	this.glasses_3 = new lib.glasses_3_4_mc();
	this.glasses_3.setTransform(0,95);

	this.glasses_2 = new lib.glasses_2_4_mc();
	this.glasses_2.setTransform(100,106);

	this.glasses_1 = new lib.glasses_1_4_mc();
	this.glasses_1.setTransform(-100,106);

	this.headdress_1 = new lib.headdress_1_4_mc();
	this.headdress_1.setTransform(-50,-54);

	this.earrings_1 = new lib.earrings_1_4_mc();
	this.earrings_1.setTransform(90,-49);

	this.beads_1 = new lib.beads_1_4_mc();
	this.beads_1.setTransform(-80,-187);

	this.accessory_1 = new lib.accessory_1_4_mc();
	this.accessory_1.setTransform(80,-183);

	this.weapon_5 = new lib.weapon_5_4_mc();
	this.weapon_5.setTransform(73,-147);

	this.weapon_4 = new lib.weapon_4_4_mc();
	this.weapon_4.setTransform(116,31);

	this.weapon_3 = new lib.weapon_3_4_mc();
	this.weapon_3.setTransform(-67,-149);

	this.weapon_2 = new lib.weapon_2_4_mc();
	this.weapon_2.setTransform(-100,34);

	this.weapon_1 = new lib.weapon_1_4_mc();
	this.weapon_1.setTransform(12,12);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hair_2},{t:this.hair_3},{t:this.hair_4},{t:this.hair_5},{t:this.hair_6}]}).to({state:[{t:this.bottom_1},{t:this.bottom_2},{t:this.bottom_3},{t:this.top_2},{t:this.top_1},{t:this.top_3}]},1).to({state:[{t:this.bottom_4},{t:this.bottom_5},{t:this.bottom_6},{t:this.top_6},{t:this.top_5},{t:this.top_4}]},1).to({state:[{t:this.jacket_1},{t:this.jacket_2},{t:this.jacket_3},{t:this.jacket_4}]},1).to({state:[{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4},{t:this.shoes_5},{t:this.shoes_6}]},1).to({state:[{t:this.accessory_1},{t:this.beads_1},{t:this.earrings_1},{t:this.headdress_1},{t:this.glasses_1},{t:this.glasses_2},{t:this.glasses_3}]},1).to({state:[{t:this.weapon_1},{t:this.weapon_2},{t:this.weapon_3},{t:this.weapon_4},{t:this.weapon_5}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_2_mc();
	this.instance.setTransform(0,-40);

	this.instance_1 = new lib.shelf_2_mc();
	this.instance_1.setTransform(0,150);

	this.instance_2 = new lib.pipe_mc();
	this.instance_2.setTransform(0,-30);

	this.instance_3 = new lib.pipe_mc();
	this.instance_3.setTransform(0,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1,p:{y:150}},{t:this.instance,p:{y:-40}}]}).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_1,p:{y:130}},{t:this.instance,p:{y:-40}}]},1).to({state:[{t:this.instance_2,p:{y:-200}},{t:this.instance_1,p:{y:-30}},{t:this.instance,p:{y:130}}]},1).to({state:[{t:this.instance_1,p:{y:130}},{t:this.instance,p:{y:-120}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-202.4,398,377.4);
p.frameBounds = [rect, new cjs.Rectangle(-189.7,-228.2,405.6,484.6), new cjs.Rectangle(-191.1,-214.9,385.3,469.6), new cjs.Rectangle(-218.1,-220,431.2,471.6), new cjs.Rectangle(-185,-145,398,300), new cjs.Rectangle(-213,-232,426,387), new cjs.Rectangle(-185,-190.3,398,345.3)];


(lib.closet_for_clothes3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.hair_1 = new lib.hair_1_mc();
	this.hair_1.setTransform(193,-125);

	this.jacket_0 = new lib.jacket_0_mc();
	this.jacket_0.setTransform(193,-200);

	this.shoes_1 = new lib.shoes_1_mc();
	this.shoes_1.setTransform(193,-145);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(193,90);

	this.earrings_0 = new lib.earrings_0_mc();
	this.earrings_0.setTransform(193,-70);

	this.beads_0 = new lib.beads_0_mc();
	this.beads_0.setTransform(-193,-70);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(193,-200);

	this.headdress_0 = new lib.headdress_0_mc();
	this.headdress_0.setTransform(193,-150);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hair_1}]}).to({state:[]},1).to({state:[{t:this.jacket_0}]},2).to({state:[{t:this.shoes_1}]},1).to({state:[{t:this.accessory_0},{t:this.beads_0},{t:this.earrings_0},{t:this.glasses_0}]},1).to({state:[{t:this.headdress_0}]},1).wait(1));

	// options
	this.hair_6 = new lib.hair_6_3_mc();
	this.hair_6.setTransform(115,-117);

	this.hair_5 = new lib.hair_5_3_mc();
	this.hair_5.setTransform(0,-117);

	this.hair_4 = new lib.hair_4_3_mc();
	this.hair_4.setTransform(-115,-117);

	this.hair_3 = new lib.hair_3_3_mc();
	this.hair_3.setTransform(66,72,1,1,0,0,0,6,0);

	this.hair_2 = new lib.hair_2_3_mc();
	this.hair_2.setTransform(-60,72);

	this.top_3 = new lib.top_3_3_mc();
	this.top_3.setTransform(130,-209);

	this.top_2 = new lib.top_2_3_mc();
	this.top_2.setTransform(10,-209);

	this.top_1 = new lib.top_1_3_mc();
	this.top_1.setTransform(-110,-209);

	this.bottom_3 = new lib.bottom_3_3_mc();
	this.bottom_3.setTransform(0,-19.1,1,1,0,0,0,0,19.9);

	this.bottom_2 = new lib.bottom_2_3_mc();
	this.bottom_2.setTransform(100,-39);

	this.bottom_1 = new lib.bottom_1_3_mc();
	this.bottom_1.setTransform(-100,-39);

	this.top_6 = new lib.top_6_3_mc();
	this.top_6.setTransform(130,-209);

	this.top_5 = new lib.top_5_3_mc();
	this.top_5.setTransform(10,-209);

	this.top_4 = new lib.top_4_3_mc();
	this.top_4.setTransform(-110,-209);

	this.bottom_6 = new lib.bottom_6_3_mc();
	this.bottom_6.setTransform(110,-39);

	this.bottom_5 = new lib.bottom_5_3_mc();
	this.bottom_5.setTransform(0,-39);

	this.bottom_4 = new lib.bottom_4_3_mc();
	this.bottom_4.setTransform(-110,-39);

	this.jacket_4 = new lib.jacket_4_3_mc();
	this.jacket_4.setTransform(80,-209);

	this.jacket_3 = new lib.jacket_3_3_mc();
	this.jacket_3.setTransform(-80,-209);

	this.jacket_2 = new lib.jacket_2_3_mc();
	this.jacket_2.setTransform(90,-39);

	this.jacket_1 = new lib.jacket_1_3_mc();
	this.jacket_1.setTransform(-90,-39);

	this.shoes_6 = new lib.shoes_6_3_mc();
	this.shoes_6.setTransform(60,53);

	this.shoes_5 = new lib.shoes_5_3_mc();
	this.shoes_5.setTransform(-100,-102);

	this.shoes_4 = new lib.shoes_4_3_mc();
	this.shoes_4.setTransform(0,-92);

	this.shoes_3 = new lib.shoes_3_3_mc();
	this.shoes_3.setTransform(-60,60);

	this.shoes_2 = new lib.shoes_2_3_mc();
	this.shoes_2.setTransform(100,-97);

	this.glasses_2 = new lib.glasses_2_3_mc();
	this.glasses_2.setTransform(70,105);

	this.glasses_1 = new lib.glasses_1_3_mc();
	this.glasses_1.setTransform(-70,105);

	this.earrings_2 = new lib.earrings_2_3_mc();
	this.earrings_2.setTransform(0,-48);

	this.earrings_1 = new lib.earrings_1_3_mc();
	this.earrings_1.setTransform(86,-52);

	this.beads_1 = new lib.beads_1_3_mc();
	this.beads_1.setTransform(-107,-34.5);

	this.accessory_2 = new lib.accessory_2_3_mc();
	this.accessory_2.setTransform(38,-166);

	this.accessory_1 = new lib.accessory_1_3_mc();
	this.accessory_1.setTransform(115,-188);

	this.headdress_2 = new lib.headdress_2_3_mc();
	this.headdress_2.setTransform(0,-135);

	this.headdress_1 = new lib.headdress_1_3_mc();
	this.headdress_1.setTransform(0,45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hair_2},{t:this.hair_3},{t:this.hair_4},{t:this.hair_5},{t:this.hair_6}]}).to({state:[{t:this.bottom_1},{t:this.bottom_2},{t:this.bottom_3},{t:this.top_1},{t:this.top_2},{t:this.top_3}]},1).to({state:[{t:this.bottom_4},{t:this.bottom_5},{t:this.bottom_6},{t:this.top_4},{t:this.top_5},{t:this.top_6}]},1).to({state:[{t:this.jacket_1},{t:this.jacket_2},{t:this.jacket_3},{t:this.jacket_4}]},1).to({state:[{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4},{t:this.shoes_5},{t:this.shoes_6}]},1).to({state:[{t:this.accessory_1},{t:this.accessory_2},{t:this.beads_1},{t:this.earrings_1},{t:this.earrings_2},{t:this.glasses_1},{t:this.glasses_2}]},1).to({state:[{t:this.headdress_1},{t:this.headdress_2}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_2_mc();
	this.instance.setTransform(0,-40);

	this.instance_1 = new lib.shelf_2_mc();
	this.instance_1.setTransform(0,150);

	this.instance_2 = new lib.pipe_mc();
	this.instance_2.setTransform(0,-30);

	this.instance_3 = new lib.pipe_mc();
	this.instance_3.setTransform(0,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1,p:{y:150}},{t:this.instance,p:{y:-40}}]}).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_1,p:{y:130}},{t:this.instance,p:{y:-60}}]},1).to({state:[{t:this.instance_2,p:{y:-200}},{t:this.instance_1,p:{y:-30}},{t:this.instance,p:{y:130}}]},1).to({state:[{t:this.instance_1,p:{y:130}},{t:this.instance,p:{y:-100}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-209.3,398,384.4);
p.frameBounds = [rect, new cjs.Rectangle(-186.5,-214.7,373.1,445.8), new cjs.Rectangle(-178.7,-216.5,380.2,430.3), new cjs.Rectangle(-188.5,-220,401.6,403.8), new cjs.Rectangle(-185,-165,398,320), new cjs.Rectangle(-213,-223.1,426,378.1), new cjs.Rectangle(-185,-200,398,355)];


(lib.closet_for_clothes2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.hair_1 = new lib.hair_1_mc();
	this.hair_1.setTransform(193,-125);

	this.jacket_0 = new lib.jacket_0_mc();
	this.jacket_0.setTransform(193,-200);

	this.shoes_1 = new lib.shoes_1_mc();
	this.shoes_1.setTransform(193,-125);

	this.headdress_0 = new lib.headdress_0_mc();
	this.headdress_0.setTransform(193,80);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(193,-80);

	this.beads_0 = new lib.beads_0_mc();
	this.beads_0.setTransform(-193,-200);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(193,-200);

	this.weapon_0 = new lib.weapon_0_mc();
	this.weapon_0.setTransform(193,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hair_1}]}).to({state:[]},1).to({state:[{t:this.jacket_0}]},2).to({state:[{t:this.shoes_1}]},1).to({state:[{t:this.accessory_0},{t:this.beads_0},{t:this.glasses_0},{t:this.headdress_0}]},1).to({state:[{t:this.weapon_0}]},1).wait(1));

	// options
	this.hair_6 = new lib.hair_6_2_mc();
	this.hair_6.setTransform(71.7,99.4,1,1,0,0,0,1.7,29.4);

	this.hair_5 = new lib.hair_5_2_mc();
	this.hair_5.setTransform(-62,116,1,1,0,0,0,8,46);

	this.hair_3 = new lib.hair_3_2_mc();
	this.hair_3.setTransform(0,-104.5,1,1,0,0,0,0,11.5);

	this.hair_4 = new lib.hair_4_2_mc();
	this.hair_4.setTransform(129.8,-93.4,1,1,0,0,0,9.8,22.6);

	this.hair_2 = new lib.hair_2_2_mc();
	this.hair_2.setTransform(-120,-116);

	this.top_2 = new lib.top_2_2_mc();
	this.top_2.setTransform(130,-209);

	this.top_3 = new lib.top_3_2_mc();
	this.top_3.setTransform(10,-209);

	this.top_1 = new lib.top_1_2_mc();
	this.top_1.setTransform(-110,-209);

	this.bottom_1 = new lib.bottom_1_2_mc();
	this.bottom_1.setTransform(110,-39);

	this.bottom_3 = new lib.bottom_3_2_mc();
	this.bottom_3.setTransform(0,-39);

	this.bottom_2 = new lib.bottom_2_2_mc();
	this.bottom_2.setTransform(-110,-39);

	this.top_6 = new lib.top_6_2_mc();
	this.top_6.setTransform(10,-209);

	this.top_5 = new lib.top_5_2_mc();
	this.top_5.setTransform(130,-209);

	this.top_4 = new lib.top_4_2_mc();
	this.top_4.setTransform(-110,-209);

	this.bottom_4 = new lib.bottom_4_2_mc();
	this.bottom_4.setTransform(0,-39);

	this.bottom_6 = new lib.bottom_6_2_mc();
	this.bottom_6.setTransform(110,-39);

	this.bottom_5 = new lib.bottom_5_2_mc();
	this.bottom_5.setTransform(-110,-39);

	this.jacket_4 = new lib.jacket_4_2_mc();
	this.jacket_4.setTransform(80,-209);

	this.jacket_3 = new lib.jacket_3_2_mc();
	this.jacket_3.setTransform(-80,-209);

	this.jacket_2 = new lib.jacket_2_2_mc();
	this.jacket_2.setTransform(90,-39);

	this.jacket_1 = new lib.jacket_1_2_mc();
	this.jacket_1.setTransform(-90,-39);

	this.shoes_6 = new lib.shoes_6_2_mc();
	this.shoes_6.setTransform(0,89);

	this.shoes_5 = new lib.shoes_5_2_mc();
	this.shoes_5.setTransform(110,80);

	this.shoes_4 = new lib.shoes_4_2_mc();
	this.shoes_4.setTransform(-110,81);

	this.shoes_3 = new lib.shoes_3_2_mc();
	this.shoes_3.setTransform(70,-92);

	this.shoes_2 = new lib.shoes_2_2_mc();
	this.shoes_2.setTransform(-70,-92);

	this.headdress_1 = new lib.headdress_1_2_mc();
	this.headdress_1.setTransform(0,70);

	this.glasses_3 = new lib.glasses_3_2_mc();
	this.glasses_3.setTransform(100,-50);

	this.glasses_2 = new lib.glasses_2_2_mc();
	this.glasses_2.setTransform(-100,-50);

	this.glasses_1 = new lib.glasses_1_2_mc();
	this.glasses_1.setTransform(0,-60);

	this.beads_2 = new lib.beads_2_2_mc();
	this.beads_2.setTransform(-131,-194);

	this.beads_1 = new lib.beads_1_2_mc();
	this.beads_1.setTransform(-68,-195);

	this.accessory_3 = new lib.accessory_3_2_mc();
	this.accessory_3.setTransform(77,-188);

	this.accessory_2 = new lib.accessory_2_2_mc();
	this.accessory_2.setTransform(131,-200);

	this.accessory_1 = new lib.accessory_1_2_mc();
	this.accessory_1.setTransform(17,-172);

	this.weapon_3 = new lib.weapon_3_2_mc();
	this.weapon_3.setTransform(108,-8);

	this.weapon_2 = new lib.weapon_2_2_mc();
	this.weapon_2.setTransform(-93,-4);

	this.weapon_1 = new lib.weapon_1_2_mc();
	this.weapon_1.setTransform(20,-78);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hair_2},{t:this.hair_4},{t:this.hair_3},{t:this.hair_5},{t:this.hair_6}]}).to({state:[{t:this.bottom_2},{t:this.bottom_3},{t:this.bottom_1},{t:this.top_1},{t:this.top_3},{t:this.top_2}]},1).to({state:[{t:this.bottom_5},{t:this.bottom_6},{t:this.bottom_4},{t:this.top_4},{t:this.top_5},{t:this.top_6}]},1).to({state:[{t:this.jacket_1},{t:this.jacket_2},{t:this.jacket_3},{t:this.jacket_4}]},1).to({state:[{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4},{t:this.shoes_5},{t:this.shoes_6}]},1).to({state:[{t:this.accessory_1},{t:this.accessory_2},{t:this.accessory_3},{t:this.beads_1},{t:this.beads_2},{t:this.glasses_1},{t:this.glasses_2},{t:this.glasses_3},{t:this.headdress_1}]},1).to({state:[{t:this.weapon_1},{t:this.weapon_2},{t:this.weapon_3}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_2_mc();
	this.instance.setTransform(0,-40);

	this.instance_1 = new lib.shelf_2_mc();
	this.instance_1.setTransform(0,150);

	this.instance_2 = new lib.pipe_mc();
	this.instance_2.setTransform(0,-30);

	this.instance_3 = new lib.pipe_mc();
	this.instance_3.setTransform(0,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1,p:{y:150}},{t:this.instance,p:{y:-40}}]}).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_1,p:{y:130}},{t:this.instance,p:{y:-50}}]},1).to({state:[{t:this.instance_2,p:{y:-200}},{t:this.instance_1,p:{y:-30}},{t:this.instance,p:{y:130}}]},1).to({state:[{t:this.instance,p:{y:130}},{t:this.instance_2,p:{y:-200}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-202.2,398,377.2);
p.frameBounds = [rect, new cjs.Rectangle(-183.7,-216,380.9,464.3), new cjs.Rectangle(-180.7,-218.1,385.9,465.7), new cjs.Rectangle(-209.2,-220,422.2,452.3), new cjs.Rectangle(-185,-152,398,307), new cjs.Rectangle(-213,-229,426,384), new cjs.Rectangle(-185,-220,398,375)];


(lib.closet_for_clothes = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.hair_1 = new lib.hair_1_mc();
	this.hair_1.setTransform(193,-125);

	this.jacket_0 = new lib.jacket_0_mc();
	this.jacket_0.setTransform(193,-200);

	this.shoes_1 = new lib.shoes_1_mc();
	this.shoes_1.setTransform(193,-125);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(-193,90);

	this.bag_0 = new lib.bag_0_mc();
	this.bag_0.setTransform(193,90);

	this.earrings_0 = new lib.earrings_0_mc();
	this.earrings_0.setTransform(193,-70);

	this.beads_0 = new lib.beads_0_mc();
	this.beads_0.setTransform(-193,-70);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(193,-200);

	this.headdress_0 = new lib.headdress_0_mc();
	this.headdress_0.setTransform(193,-160);

	this.weapon_0 = new lib.weapon_0_mc();
	this.weapon_0.setTransform(193,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hair_1}]}).to({state:[]},1).to({state:[{t:this.jacket_0}]},2).to({state:[{t:this.shoes_1}]},1).to({state:[{t:this.accessory_0},{t:this.beads_0},{t:this.earrings_0},{t:this.bag_0},{t:this.glasses_0}]},1).to({state:[{t:this.weapon_0},{t:this.headdress_0}]},1).wait(1));

	// options
	this.hair_6 = new lib.hair_6_1_mc();
	this.hair_6.setTransform(120,70);

	this.hair_5 = new lib.hair_5_1_mc();
	this.hair_5.setTransform(2.3,70);

	this.hair_4 = new lib.hair_4_1_mc();
	this.hair_4.setTransform(-116.5,70);

	this.hair_3 = new lib.hair_3_1_mc();
	this.hair_3.setTransform(79.7,-118.1,1,1,0,0,0,9.7,-0.1);

	this.hair_2 = new lib.hair_2_1_mc();
	this.hair_2.setTransform(-63.4,-118.1,1,1,0,0,0,6.6,-0.1);

	this.top_1 = new lib.top_1_1_mc();
	this.top_1.setTransform(-120,-209);

	this.top_3 = new lib.top_3_1_mc();
	this.top_3.setTransform(0,-209);

	this.top_2 = new lib.top_2_1_mc();
	this.top_2.setTransform(120,-209);

	this.bottom_3 = new lib.bottom_3_1_mc();
	this.bottom_3.setTransform(120,-38,1,1,0,0,0,0,1);

	this.bottom_2 = new lib.bottom_2_1_mc();
	this.bottom_2.setTransform(0,-39);

	this.bottom_1 = new lib.bottom_1_1_mc();
	this.bottom_1.setTransform(-120,-39);

	this.top_6 = new lib.top_6_1_mc();
	this.top_6.setTransform(120,-209);

	this.top_5 = new lib.top_5_1_mc();
	this.top_5.setTransform(-120,-209);

	this.top_4 = new lib.top_4_1_mc();
	this.top_4.setTransform(0,-209);

	this.bottom_5 = new lib.bottom_5_1_mc();
	this.bottom_5.setTransform(110,-39);

	this.bottom_6 = new lib.bottom_6_1_mc();
	this.bottom_6.setTransform(0,-39);

	this.bottom_4 = new lib.bottom_4_1_mc();
	this.bottom_4.setTransform(-110,-39);

	this.jacket_4 = new lib.jacket_4_1_mc();
	this.jacket_4.setTransform(80,-39);

	this.jacket_3 = new lib.jacket_3_1_mc();
	this.jacket_3.setTransform(-80,-39);

	this.jacket_2 = new lib.jacket_2_1_mc();
	this.jacket_2.setTransform(80,-209);

	this.jacket_1 = new lib.jacket_1_1_mc();
	this.jacket_1.setTransform(-80,-209);

	this.shoes_6 = new lib.shoes_6_1_mc();
	this.shoes_6.setTransform(100,82);

	this.shoes_5 = new lib.shoes_5_1_mc();
	this.shoes_5.setTransform(-100,84);

	this.shoes_4 = new lib.shoes_4_1_mc();
	this.shoes_4.setTransform(0,98);

	this.shoes_3 = new lib.shoes_3_1_mc();
	this.shoes_3.setTransform(60,-89);

	this.shoes_2 = new lib.shoes_2_1_mc();
	this.shoes_2.setTransform(-60,-85);

	this.earrings_1 = new lib.earrings_1_1_mc();
	this.earrings_1.setTransform(101,-48);

	this.glasses_1 = new lib.glasses_1_1_mc();
	this.glasses_1.setTransform(-70,106);

	this.bag_1 = new lib.bag_1_1_mc();
	this.bag_1.setTransform(78,53);

	this.beads_2 = new lib.beads_2_1_mc();
	this.beads_2.setTransform(3,-48);

	this.beads_1 = new lib.beads_1_1_mc();
	this.beads_1.setTransform(-100,-34);

	this.accessory_4 = new lib.accessory_4_1_mc();
	this.accessory_4.setTransform(126,-176);

	this.accessory_3 = new lib.accessory_3_1_mc();
	this.accessory_3.setTransform(58,-163);

	this.accessory_2 = new lib.accessory_2_1_mc();
	this.accessory_2.setTransform(-29,-183);

	this.accessory_1 = new lib.accessory_1_1_mc();
	this.accessory_1.setTransform(-109,-170);

	this.weapon_5 = new lib.weapon_5_1_mc();
	this.weapon_5.setTransform(109,58);

	this.weapon_4 = new lib.weapon_4_1_mc();
	this.weapon_4.setTransform(12,29);

	this.weapon_3 = new lib.weapon_3_1_mc();
	this.weapon_3.setTransform(102,-18);

	this.weapon_2 = new lib.weapon_2_1_mc();
	this.weapon_2.setTransform(-69,33);

	this.weapon_1 = new lib.weapon_1_1_mc();
	this.weapon_1.setTransform(-135,28);

	this.headdress_3 = new lib.headdress_3_1_mc();
	this.headdress_3.setTransform(4,-155);

	this.headdress_2 = new lib.headdress_2_1_mc();
	this.headdress_2.setTransform(115,-148);

	this.headdress_1 = new lib.headdress_1_1_mc();
	this.headdress_1.setTransform(-105,-138);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hair_2},{t:this.hair_3},{t:this.hair_4},{t:this.hair_5},{t:this.hair_6}]}).to({state:[{t:this.bottom_1},{t:this.bottom_2},{t:this.bottom_3},{t:this.top_2},{t:this.top_3},{t:this.top_1}]},1).to({state:[{t:this.bottom_4},{t:this.bottom_6},{t:this.bottom_5},{t:this.top_4},{t:this.top_5},{t:this.top_6}]},1).to({state:[{t:this.jacket_1},{t:this.jacket_2},{t:this.jacket_3},{t:this.jacket_4}]},1).to({state:[{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4},{t:this.shoes_5},{t:this.shoes_6}]},1).to({state:[{t:this.accessory_1},{t:this.accessory_2},{t:this.accessory_3},{t:this.accessory_4},{t:this.beads_1},{t:this.beads_2},{t:this.bag_1},{t:this.glasses_1},{t:this.earrings_1}]},1).to({state:[{t:this.headdress_1},{t:this.headdress_2},{t:this.headdress_3},{t:this.weapon_1},{t:this.weapon_2},{t:this.weapon_3},{t:this.weapon_4},{t:this.weapon_5}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_2_mc();
	this.instance.setTransform(0,-40);

	this.instance_1 = new lib.shelf_2_mc();
	this.instance_1.setTransform(0,150);

	this.instance_2 = new lib.pipe_mc();
	this.instance_2.setTransform(0,-30);

	this.instance_3 = new lib.pipe_mc();
	this.instance_3.setTransform(0,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1,p:{y:150}},{t:this.instance,p:{y:-40}}]}).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-30}}]},1).to({state:[{t:this.instance_1,p:{y:130}},{t:this.instance,p:{y:-50}}]},1).to({state:[{t:this.instance_2,p:{y:-200}},{t:this.instance_1,p:{y:-30}},{t:this.instance,p:{y:130}}]},1).to({state:[{t:this.instance_1,p:{y:140}},{t:this.instance,p:{y:-110}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-193,398,388.1);
p.frameBounds = [rect, new cjs.Rectangle(-192.2,-217.5,396.7,475.4), new cjs.Rectangle(-192.2,-237,402,493.3), new cjs.Rectangle(-175,-220,388,340.8), new cjs.Rectangle(-185,-145,398,300), new cjs.Rectangle(-213,-230.9,426,386), new cjs.Rectangle(-191.9,-205,404.9,370)];


(lib.close_fog_makeup4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.blush_0 = new lib.blush_0_mc();
	this.blush_0.setTransform(-208,-120);

	this.lips_1 = new lib.lips_1_mc();
	this.lips_1.setTransform(-208,-120);

	this.shadows_0 = new lib.shadows_0_mc();
	this.shadows_0.setTransform(-208,-120);

	this.eyebrows_1 = new lib.eyebrows_1_mc();
	this.eyebrows_1.setTransform(-208,-120);

	this.eyelash_0 = new lib.eyelash_0_mc();
	this.eyelash_0.setTransform(-208,-120);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_0}]}).to({state:[{t:this.lips_1}]},1).to({state:[{t:this.shadows_0}]},1).to({state:[{t:this.eyebrows_1}]},1).to({state:[{t:this.eyelash_0}]},1).wait(1));

	// options
	this.blush_6 = new lib.blush_6_mc();
	this.blush_6.setTransform(125,71);

	this.blush_5 = new lib.blush_5_mc();
	this.blush_5.setTransform(5,63);

	this.blush_4 = new lib.blush_4_mc();
	this.blush_4.setTransform(-115,71);

	this.blush_3 = new lib.blush_3_mc();
	this.blush_3.setTransform(125,-89);

	this.blush_2 = new lib.blush_2_mc();
	this.blush_2.setTransform(5,-97);

	this.blush_1 = new lib.blush_1_mc();
	this.blush_1.setTransform(-115,-89);

	this.lips_6 = new lib.lips_6_4_mc();
	this.lips_6.setTransform(110,64);

	this.lips_5 = new lib.lips_5_4_mc();
	this.lips_5.setTransform(0,64);

	this.lips_4 = new lib.lips_4_4_mc();
	this.lips_4.setTransform(-110,64);

	this.lips_3 = new lib.lips_3_4_mc();
	this.lips_3.setTransform(60,-95);

	this.lips_2 = new lib.lips_2_4_mc();
	this.lips_2.setTransform(-60,-95);

	this.shadows_6 = new lib.shadows_6_4_mc();
	this.shadows_6.setTransform(120,77);

	this.shadows_5 = new lib.shadows_5_4_mc();
	this.shadows_5.setTransform(0,71);

	this.shadows_4 = new lib.shadows_4_4_mc();
	this.shadows_4.setTransform(-120,77);

	this.shadows_3 = new lib.shadows_3_4_mc();
	this.shadows_3.setTransform(120,-82);

	this.shadows_2 = new lib.shadows_2_4_mc();
	this.shadows_2.setTransform(0,-88);

	this.shadows_1 = new lib.shadows_1_4_mc();
	this.shadows_1.setTransform(-120,-82);

	this.eyebrows_6 = new lib.eyebrows_6_4_mc();
	this.eyebrows_6.setTransform(110,55);

	this.eyebrows_5 = new lib.eyebrows_5_4_mc();
	this.eyebrows_5.setTransform(0,55);

	this.eyebrows_4 = new lib.eyebrows_4_4_mc();
	this.eyebrows_4.setTransform(-110,55);

	this.eyebrows_3 = new lib.eyebrows_3_4_mc();
	this.eyebrows_3.setTransform(60,-105);

	this.eyebrows_2 = new lib.eyebrows_2_4_mc();
	this.eyebrows_2.setTransform(-60,-105);

	this.eyelash_6 = new lib.eyelash_6_4_mc();
	this.eyelash_6.setTransform(110,56);

	this.eyelash_5 = new lib.eyelash_5_4_mc();
	this.eyelash_5.setTransform(0,56);

	this.eyelash_4 = new lib.eyelash_4_4_mc();
	this.eyelash_4.setTransform(-110,56);

	this.eyelash_3 = new lib.eyelash_3_4_mc();
	this.eyelash_3.setTransform(110,-104);

	this.eyelash_2 = new lib.eyelash_2_4_mc();
	this.eyelash_2.setTransform(0,-110);

	this.eyelash_1 = new lib.eyelash_1_4_mc();
	this.eyelash_1.setTransform(-110,-104);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_1},{t:this.blush_2},{t:this.blush_3},{t:this.blush_4},{t:this.blush_5},{t:this.blush_6}]}).to({state:[{t:this.lips_2},{t:this.lips_3},{t:this.lips_4},{t:this.lips_5},{t:this.lips_6}]},1).to({state:[{t:this.shadows_1},{t:this.shadows_2},{t:this.shadows_3},{t:this.shadows_4},{t:this.shadows_5},{t:this.shadows_6}]},1).to({state:[{t:this.eyebrows_2},{t:this.eyebrows_3},{t:this.eyebrows_4},{t:this.eyebrows_5},{t:this.eyebrows_6}]},1).to({state:[{t:this.eyelash_1},{t:this.eyelash_2},{t:this.eyelash_3},{t:this.eyelash_4},{t:this.eyelash_5},{t:this.eyelash_6}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_1_mc();
	this.instance.setTransform(0,120);

	this.instance_1 = new lib.shelf_1_mc();
	this.instance_1.setTransform(0,-40);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228,-157,427,307);
p.frameBounds = [rect, new cjs.Rectangle(-228,-155,427,305), new cjs.Rectangle(-228,-143,427,293), new cjs.Rectangle(-228,-192.5,429,342.5), new cjs.Rectangle(-228,-180,427,330)];


(lib.close_fog_makeup3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.blush_0 = new lib.blush_0_mc();
	this.blush_0.setTransform(-208,-120);

	this.lips_1 = new lib.lips_1_mc();
	this.lips_1.setTransform(-208,-120);

	this.shadows_0 = new lib.shadows_0_mc();
	this.shadows_0.setTransform(-208,-120);

	this.eyebrows_1 = new lib.eyebrows_1_mc();
	this.eyebrows_1.setTransform(-208,-120);

	this.eyelash_0 = new lib.eyelash_0_mc();
	this.eyelash_0.setTransform(-208,-120);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_0}]}).to({state:[{t:this.lips_1}]},1).to({state:[{t:this.shadows_0}]},1).to({state:[{t:this.eyebrows_1}]},1).to({state:[{t:this.eyelash_0}]},1).wait(1));

	// options
	this.blush_6 = new lib.blush_6_mc();
	this.blush_6.setTransform(125,71);

	this.blush_5 = new lib.blush_5_mc();
	this.blush_5.setTransform(5,63);

	this.blush_4 = new lib.blush_4_mc();
	this.blush_4.setTransform(-115,71);

	this.blush_3 = new lib.blush_3_mc();
	this.blush_3.setTransform(125,-89);

	this.blush_2 = new lib.blush_2_mc();
	this.blush_2.setTransform(5,-97);

	this.blush_1 = new lib.blush_1_mc();
	this.blush_1.setTransform(-115,-89);

	this.lips_6 = new lib.lips_6_3_mc();
	this.lips_6.setTransform(110,64);

	this.lips_5 = new lib.lips_5_3_mc();
	this.lips_5.setTransform(0,64);

	this.lips_4 = new lib.lips_4_3_mc();
	this.lips_4.setTransform(-110,64);

	this.lips_3 = new lib.lips_3_3_mc();
	this.lips_3.setTransform(60,-95);

	this.lips_2 = new lib.lips_2_3_mc();
	this.lips_2.setTransform(-60,-95);

	this.shadows_6 = new lib.shadows_6_3_mc();
	this.shadows_6.setTransform(123.5,77);

	this.shadows_5 = new lib.shadows_5_3_mc();
	this.shadows_5.setTransform(0,71);

	this.shadows_4 = new lib.shadows_4_3_mc();
	this.shadows_4.setTransform(-121.5,77);

	this.shadows_3 = new lib.shadows_3_3_mc();
	this.shadows_3.setTransform(120,-82);

	this.shadows_2 = new lib.shadows_2_3_mc();
	this.shadows_2.setTransform(0,-88);

	this.shadows_1 = new lib.shadows_1_3_mc();
	this.shadows_1.setTransform(-120,-82);

	this.eyebrows_6 = new lib.eyebrows_6_3_mc();
	this.eyebrows_6.setTransform(110,55);

	this.eyebrows_5 = new lib.eyebrows_5_3_mc();
	this.eyebrows_5.setTransform(0,55);

	this.eyebrows_4 = new lib.eyebrows_4_3_mc();
	this.eyebrows_4.setTransform(-110,55);

	this.eyebrows_3 = new lib.eyebrows_3_3_mc();
	this.eyebrows_3.setTransform(60,-105);

	this.eyebrows_2 = new lib.eyebrows_2_3_mc();
	this.eyebrows_2.setTransform(-60,-105);

	this.eyelash_6 = new lib.eyelash_6_3_mc();
	this.eyelash_6.setTransform(110,56);

	this.eyelash_5 = new lib.eyelash_5_3_mc();
	this.eyelash_5.setTransform(0,56);

	this.eyelash_4 = new lib.eyelash_4_3_mc();
	this.eyelash_4.setTransform(-110,56);

	this.eyelash_3 = new lib.eyelash_3_3_mc();
	this.eyelash_3.setTransform(110,-104);

	this.eyelash_2 = new lib.eyelash_2_3_mc();
	this.eyelash_2.setTransform(0,-110);

	this.eyelash_1 = new lib.eyelash_1_3_mc();
	this.eyelash_1.setTransform(-110,-104);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_1},{t:this.blush_2},{t:this.blush_3},{t:this.blush_4},{t:this.blush_5},{t:this.blush_6}]}).to({state:[{t:this.lips_2},{t:this.lips_3},{t:this.lips_4},{t:this.lips_5},{t:this.lips_6}]},1).to({state:[{t:this.shadows_1},{t:this.shadows_2},{t:this.shadows_3},{t:this.shadows_4},{t:this.shadows_5},{t:this.shadows_6}]},1).to({state:[{t:this.eyebrows_2},{t:this.eyebrows_3},{t:this.eyebrows_4},{t:this.eyebrows_5},{t:this.eyebrows_6}]},1).to({state:[{t:this.eyelash_1},{t:this.eyelash_2},{t:this.eyelash_3},{t:this.eyelash_4},{t:this.eyelash_5},{t:this.eyelash_6}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_1_mc();
	this.instance.setTransform(0,120);

	this.instance_1 = new lib.shelf_1_mc();
	this.instance_1.setTransform(0,-40);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228,-157,427,307);
p.frameBounds = [rect, new cjs.Rectangle(-228,-155,427,305), new cjs.Rectangle(-228,-143,427,293), new cjs.Rectangle(-228,-192.5,429,342.5), new cjs.Rectangle(-228,-180,427,330)];


(lib.close_fog_makeup2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.blush_0 = new lib.blush_0_mc();
	this.blush_0.setTransform(-208,-120);

	this.lips_1 = new lib.lips_1_mc();
	this.lips_1.setTransform(-208,-120);

	this.shadows_0 = new lib.shadows_0_mc();
	this.shadows_0.setTransform(-208,-120);

	this.eyebrows_1 = new lib.eyebrows_1_mc();
	this.eyebrows_1.setTransform(-208,-120);

	this.eyelash_0 = new lib.eyelash_0_mc();
	this.eyelash_0.setTransform(-208,-120);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_0}]}).to({state:[{t:this.lips_1}]},1).to({state:[{t:this.shadows_0}]},1).to({state:[{t:this.eyebrows_1}]},1).to({state:[{t:this.eyelash_0}]},1).wait(1));

	// options
	this.blush_6 = new lib.blush_6_mc();
	this.blush_6.setTransform(125,71);

	this.blush_5 = new lib.blush_5_mc();
	this.blush_5.setTransform(5,63);

	this.blush_4 = new lib.blush_4_mc();
	this.blush_4.setTransform(-115,71);

	this.blush_3 = new lib.blush_3_mc();
	this.blush_3.setTransform(125,-89);

	this.blush_2 = new lib.blush_2_mc();
	this.blush_2.setTransform(5,-97);

	this.blush_1 = new lib.blush_1_mc();
	this.blush_1.setTransform(-115,-89);

	this.lips_6 = new lib.lips_6_2_mc();
	this.lips_6.setTransform(110,64);

	this.lips_5 = new lib.lips_5_2_mc();
	this.lips_5.setTransform(0,64);

	this.lips_4 = new lib.lips_4_2_mc();
	this.lips_4.setTransform(-110,64);

	this.lips_3 = new lib.lips_3_2_mc();
	this.lips_3.setTransform(60,-95);

	this.lips_2 = new lib.lips_2_2_mc();
	this.lips_2.setTransform(-60,-95);

	this.shadows_6 = new lib.shadows_6_2_mc();
	this.shadows_6.setTransform(120,77);

	this.shadows_5 = new lib.shadows_5_2_mc();
	this.shadows_5.setTransform(0,71);

	this.shadows_4 = new lib.shadows_4_2_mc();
	this.shadows_4.setTransform(-120,77);

	this.shadows_3 = new lib.shadows_3_2_mc();
	this.shadows_3.setTransform(120,-82);

	this.shadows_2 = new lib.shadows_2_2_mc();
	this.shadows_2.setTransform(0,-88);

	this.shadows_1 = new lib.shadows_1_2_mc();
	this.shadows_1.setTransform(-120,-82);

	this.eyebrows_6 = new lib.eyebrows_6_2_mc();
	this.eyebrows_6.setTransform(110,55);

	this.eyebrows_5 = new lib.eyebrows_5_2_mc();
	this.eyebrows_5.setTransform(0,55);

	this.eyebrows_4 = new lib.eyebrows_4_2_mc();
	this.eyebrows_4.setTransform(-110,55);

	this.eyebrows_3 = new lib.eyebrows_3_2_mc();
	this.eyebrows_3.setTransform(60,-105);

	this.eyebrows_2 = new lib.eyebrows_2_2_mc();
	this.eyebrows_2.setTransform(-60,-105);

	this.eyelash_6 = new lib.eyelash_6_2_mc();
	this.eyelash_6.setTransform(110,56);

	this.eyelash_5 = new lib.eyelash_5_2_mc();
	this.eyelash_5.setTransform(0,56);

	this.eyelash_4 = new lib.eyelash_4_2_mc();
	this.eyelash_4.setTransform(-110,56);

	this.eyelash_3 = new lib.eyelash_3_2_mc();
	this.eyelash_3.setTransform(110,-104);

	this.eyelash_2 = new lib.eyelash_2_2_mc();
	this.eyelash_2.setTransform(0,-110);

	this.eyelash_1 = new lib.eyelash_1_2_mc();
	this.eyelash_1.setTransform(-110,-104);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_1},{t:this.blush_2},{t:this.blush_3},{t:this.blush_4},{t:this.blush_5},{t:this.blush_6}]}).to({state:[{t:this.lips_2},{t:this.lips_3},{t:this.lips_4},{t:this.lips_5},{t:this.lips_6}]},1).to({state:[{t:this.shadows_1},{t:this.shadows_2},{t:this.shadows_3},{t:this.shadows_4},{t:this.shadows_5},{t:this.shadows_6}]},1).to({state:[{t:this.eyebrows_2},{t:this.eyebrows_3},{t:this.eyebrows_4},{t:this.eyebrows_5},{t:this.eyebrows_6}]},1).to({state:[{t:this.eyelash_1},{t:this.eyelash_2},{t:this.eyelash_3},{t:this.eyelash_4},{t:this.eyelash_5},{t:this.eyelash_6}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_1_mc();
	this.instance.setTransform(0,120);

	this.instance_1 = new lib.shelf_1_mc();
	this.instance_1.setTransform(0,-40);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228,-157,427,307);
p.frameBounds = [rect, new cjs.Rectangle(-228,-155,427,305), new cjs.Rectangle(-228,-143,427,293), new cjs.Rectangle(-228,-192.5,429,342.5), new cjs.Rectangle(-228,-180,427,330)];


(lib.close_fog_makeup1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.blush_0 = new lib.blush_0_mc();
	this.blush_0.setTransform(-208,-120);

	this.lips_1 = new lib.lips_1_mc();
	this.lips_1.setTransform(-208,-120);

	this.shadows_0 = new lib.shadows_0_mc();
	this.shadows_0.setTransform(-208,-120);

	this.eyebrows_1 = new lib.eyebrows_1_mc();
	this.eyebrows_1.setTransform(-208,-120);

	this.eyelash_0 = new lib.eyelash_0_mc();
	this.eyelash_0.setTransform(-208,-120);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_0}]}).to({state:[{t:this.lips_1}]},1).to({state:[{t:this.shadows_0}]},1).to({state:[{t:this.eyebrows_1}]},1).to({state:[{t:this.eyelash_0}]},1).wait(1));

	// options
	this.blush_6 = new lib.blush_6_mc();
	this.blush_6.setTransform(125,71);

	this.blush_5 = new lib.blush_5_mc();
	this.blush_5.setTransform(5,63);

	this.blush_4 = new lib.blush_4_mc();
	this.blush_4.setTransform(-115,71);

	this.blush_3 = new lib.blush_3_mc();
	this.blush_3.setTransform(125,-89);

	this.blush_2 = new lib.blush_2_mc();
	this.blush_2.setTransform(5,-97);

	this.blush_1 = new lib.blush_1_mc();
	this.blush_1.setTransform(-115,-89);

	this.lips_6 = new lib.lips_6_mc();
	this.lips_6.setTransform(110,64);

	this.lips_5 = new lib.lips_5_mc();
	this.lips_5.setTransform(0,64);

	this.lips_4 = new lib.lips_4_mc();
	this.lips_4.setTransform(-110,64);

	this.lips_3 = new lib.lips_3_mc();
	this.lips_3.setTransform(60,-95);

	this.lips_2 = new lib.lips_2_mc();
	this.lips_2.setTransform(-60,-95);

	this.shadows_6 = new lib.shadows_6_1_mc();
	this.shadows_6.setTransform(120,77);

	this.shadows_5 = new lib.shadows_5_1_mc();
	this.shadows_5.setTransform(0,71);

	this.shadows_4 = new lib.shadows_4_1_mc();
	this.shadows_4.setTransform(-120,77);

	this.shadows_3 = new lib.shadows_3_1_mc();
	this.shadows_3.setTransform(120,-82);

	this.shadows_2 = new lib.shadows_2_1_mc();
	this.shadows_2.setTransform(0,-88);

	this.shadows_1 = new lib.shadows_1_1_mc();
	this.shadows_1.setTransform(-120,-82);

	this.eyebrows_6 = new lib.eyebrows_6_1_mc();
	this.eyebrows_6.setTransform(110,55);

	this.eyebrows_5 = new lib.eyebrows_5_1_mc();
	this.eyebrows_5.setTransform(0,55);

	this.eyebrows_4 = new lib.eyebrows_4_1_mc();
	this.eyebrows_4.setTransform(-110,55);

	this.eyebrows_3 = new lib.eyebrows_3_1_mc();
	this.eyebrows_3.setTransform(60,-105);

	this.eyebrows_2 = new lib.eyebrows_2_1_mc();
	this.eyebrows_2.setTransform(-60,-105);

	this.eyelash_6 = new lib.eyelash_6_1_mc();
	this.eyelash_6.setTransform(110,56);

	this.eyelash_5 = new lib.eyelash_5_1_mc();
	this.eyelash_5.setTransform(0,56);

	this.eyelash_4 = new lib.eyelash_4_1_mc();
	this.eyelash_4.setTransform(-110,56);

	this.eyelash_3 = new lib.eyelash_3_1_mc();
	this.eyelash_3.setTransform(110,-104);

	this.eyelash_2 = new lib.eyelash_2_1_mc();
	this.eyelash_2.setTransform(0,-110);

	this.eyelash_1 = new lib.eyelash_1_1_mc();
	this.eyelash_1.setTransform(-110,-104);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_1},{t:this.blush_2},{t:this.blush_3},{t:this.blush_4},{t:this.blush_5},{t:this.blush_6}]}).to({state:[{t:this.lips_2},{t:this.lips_3},{t:this.lips_4},{t:this.lips_5},{t:this.lips_6}]},1).to({state:[{t:this.shadows_1},{t:this.shadows_2},{t:this.shadows_3},{t:this.shadows_4},{t:this.shadows_5},{t:this.shadows_6}]},1).to({state:[{t:this.eyebrows_2},{t:this.eyebrows_3},{t:this.eyebrows_4},{t:this.eyebrows_5},{t:this.eyebrows_6}]},1).to({state:[{t:this.eyelash_1},{t:this.eyelash_2},{t:this.eyelash_3},{t:this.eyelash_4},{t:this.eyelash_5},{t:this.eyelash_6}]},1).wait(1));

	// decor
	this.instance = new lib.shelf_1_mc();
	this.instance.setTransform(0,120);

	this.instance_1 = new lib.shelf_1_mc();
	this.instance_1.setTransform(0,-40);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228,-157,427,307);
p.frameBounds = [rect, new cjs.Rectangle(-228,-155,427,305), new cjs.Rectangle(-228,-143,427,293), new cjs.Rectangle(-228,-192.5,429,342.5), new cjs.Rectangle(-228,-180,427,330)];


(lib.bodyDressupPanel_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_4
	this.hero_4 = new lib.closet_for_clothes4();

	this.timeline.addTween(cjs.Tween.get(this.hero_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-202.4,398,377.4);
p.frameBounds = [rect];


(lib.bodyDressupPanel_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_4
	this.hero_4 = new lib.close_fog_makeup4();

	this.timeline.addTween(cjs.Tween.get(this.hero_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228,-157,427,307);
p.frameBounds = [rect];


(lib.bodyDressupPanel_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_3
	this.hero_3 = new lib.closet_for_clothes3();

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-209.3,398,384.4);
p.frameBounds = [rect];


(lib.bodyDressupPanel_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_3
	this.hero_3 = new lib.close_fog_makeup3();

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228,-157,427,307);
p.frameBounds = [rect];


(lib.bodyDressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_2
	this.hero_2 = new lib.closet_for_clothes2();

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-202.2,398,377.2);
p.frameBounds = [rect];


(lib.bodyDressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_2
	this.hero_2 = new lib.close_fog_makeup2();

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228,-157,427,307);
p.frameBounds = [rect];


(lib.bodyDressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.closet_for_clothes();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-193,398,388.1);
p.frameBounds = [rect];


(lib.bodyDressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.close_fog_makeup1();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228,-157,427,307);
p.frameBounds = [rect];


(lib.body_set_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_1_5_mc();

	this.instance_1 = new lib.animation_set_5_mc();
	this.instance_1.setTransform(-0.2,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.7,-73,51.6,146);
p.frameBounds = [rect, new cjs.Rectangle(-26,-73,51.6,146)];


(lib.body_set_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_1_4_mc();

	this.instance_1 = new lib.animation_set_4_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-9,-72,17.6,143);
p.frameBounds = [rect, rect];


(lib.body_set_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_1_3_mc();

	this.instance_1 = new lib.animation_set_3_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49,-42,97.7,84);
p.frameBounds = [rect, rect];


(lib.body_set_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_1_2_mc();

	this.instance_1 = new lib.animation_set_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-59,39.3,118);
p.frameBounds = [rect, new cjs.Rectangle(-20,-59,39.4,118)];


(lib.body_set_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.set_1_1_mc();

	this.instance_1 = new lib.animation_set_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42,-48,83.9,96);
p.frameBounds = [rect, rect];


(lib.body_pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pointer_img();
	this.instance.setTransform(-112,-59);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.animation_for_pointer_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect];


(lib.CurtainScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.curtain_0_mc();
	this.body_mc.setTransform(400,300,1,1,-45);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_2_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.instance = new lib.copyright_1_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// button_0
	this.button_0_mc = new lib.radio_button_1_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.button_0_mc).wait(1));

	// button_1
	this.button_1_mc = new lib.radio_button_1_1_mc();
	this.button_1_mc.setTransform(0,40);

	this.timeline.addTween(cjs.Tween.get(this.button_1_mc).wait(1));

	// button_2
	this.button_2_mc = new lib.radio_button_1_2_mc();
	this.button_2_mc.setTransform(0,80);

	this.timeline.addTween(cjs.Tween.get(this.button_2_mc).wait(1));

	// button_3
	this.button_3_mc = new lib.radio_button_1_3_mc();
	this.button_3_mc.setTransform(0,120);

	this.timeline.addTween(cjs.Tween.get(this.button_3_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.radio_button_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = true;
		this.mouseChildren = true;
		/*
		
		*/
		var container_mc = this.body_mc;
		container_mc.gotoAndStop(0);
		container_mc.mouseEnabled = true;
		container_mc.mouseChildren = true;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _totalButtons_num = Number(container_mc.numChildren);
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			_updateValueFunc(value_num);
		}
		/*
		
		*/
		this.getValueFunc = function()
		{
			return _getValueFunc();
		}
		/*
		
		*/
		function _updateButtonsFunc()
		{
			/*
			
			*/
			var button_mc;
			var i = 0;
			/*
			
			*/
			while(i < _totalButtons_num)
			{
				/*
				
				*/
				if(container_mc["button_" + i + "_mc"])
				{
					/*
					
					*/
					button_mc = container_mc["button_" + i + "_mc"];
					button_mc.gotoAndStop(0);
					button_mc.name = "button_" + i + "_mc";
					/*
					
					*/
					if(i == _value_num)
					{
						/*
						
						*/
						button_mc.mouseEnabled = false;
						button_mc.mouseChildren = false;
						button_mc.cursor = "default";
						button_mc.removeEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(1);
						}
					}
					else
					{
						/*
						
						*/
						button_mc.mouseEnabled = true;
						button_mc.mouseChildren = true;
						button_mc.cursor = "pointer";
						button_mc.addEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(0);
						}
					}
				}
				/*
				
				*/
				i++;
			}
		}
		/*
		
		*/
		function _onClickButtonMcFunc(event)
		{
			var current_mc = event.currentTarget;
			var temp_arr = current_mc.name.split("_");
			_updateValueFunc(temp_arr[1]);
		}
		/*
		 
		*/
		function _updateValueFunc(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			if(value_num < 0)
			{
				value_num = 0;
			}
			else if(value_num >= _totalButtons_num)
			{
				value_num = Number(_totalButtons_num - 1);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateButtonsFunc();
			/*
			
			*/
			var user_event = new createjs.Event("change_radio_button");
			user_event.numberValue = _value_num;
			_that.dispatchEvent(user_event);
		}
		/*
		
		*/
		function _getValueFunc()
		{
			return _value_num;
		}
		/*
		
		*/
		_updateButtonsFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.radio_button_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.GravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2019 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		var body_mc = this.body_mc;
		body_mc.gotoAndStop(0);
		var example_mc = body_mc.example_mc;
		example_mc.gotoAndStop(0);
		example_mc.visible = false;
		/*
		переменные
		*/
		var _that = this;
		var _particleMaxSpeed_num = 4;
		var _particleFadeSpeed_num = 0.01;
		var _particleTotal_num = 25;
		var _particleRange_num = 100;
		var _gravity_num = 0.4;
		/*
		функция добавления частиц
		*/
		function _createExplosionFunc()
		{
			/*
			
			*/
			var particle_mc;
			var i = 0;
			/*
			
			*/
			while (i < _particleTotal_num)
			{
				/*
				
				*/
				var particle_mc = new lib.ParticleGravityExplosionMC();
				body_mc.addChild(particle_mc);
				particle_mc.gotoAndStop(0);
				particle_mc.gotoAndStop(Math.floor(Math.random() * particle_mc.totalFrames));
				particle_mc.x = 0;
				particle_mc.y = 0;
				particle_mc.rotation = Math.random() * 360;
				particle_mc.alpha = Math.random() * (1 - 0.5) + 0.5;
				/*
				
				*/
				particle_mc.boundyLeft_num = - _particleRange_num;
				particle_mc.boundyTop_num = - _particleRange_num;
				particle_mc.boundyRight_num = _particleRange_num;
				particle_mc.boundyBottom_num = _particleRange_num;
				/*
				
				*/
				particle_mc.speedX_num = Math.random() * _particleMaxSpeed_num - Math.random() * _particleMaxSpeed_num;
				particle_mc.speedY_num = Math.random() * _particleMaxSpeed_num - (Math.random() * _particleMaxSpeed_num);
				particle_mc.speedX_num *= _particleMaxSpeed_num;
				particle_mc.speedY_num *= _particleMaxSpeed_num;
				/*
				
				*/
				particle_mc.fadeSpeed_num = Math.random() * _particleFadeSpeed_num;
				/*
				
				*/
				particle_mc.addEventListener("tick", _onTickParticleFunc, false);
				/*
				
				*/
				i++;
			}
		}
		/*
		обновляем в каждом кадре
		*/
		function _onTickParticleFunc(event)
		{
			/*
			получаем частицу
			*/
			var target_mc = event.target;
			//target_mc.gotoAndStop(0);
			/*
			
			*/
			target_mc.alpha -= target_mc.fadeSpeed_num;
			target_mc.x += target_mc.speedX_num;
			target_mc.y += target_mc.speedY_num;
			/*
			
			*/
			if(target_mc.speedY_num < _particleMaxSpeed_num)
			{
				target_mc.speedY_num += _gravity_num;
			}
			/*
			
			*/
			if (target_mc.alpha <= 0 ||	target_mc.x < target_mc.boundyLeft_num || target_mc.x > target_mc.boundyRight_num || target_mc.y < target_mc.boundyTop_num || target_mc.y > target_mc.boundyBottom_num)
			{
				/*
				
				*/
				target_mc.parent.removeChild(target_mc);
				/*
				
				*/
				_particleTotal_num--;
				if(_particleTotal_num <= 0)
				{
					_that.parent.removeChild(_that);
				}
			}
		}
		/*
		запускаем
		*/
		_createExplosionFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.gravity_explosion_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// graph
	this.instance = new lib.sound_4_mc();
	this.instance.setTransform(3,0);

	this.instance_1 = new lib.sound_2_mc();
	this.instance_1.setTransform(3,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.sound_2_img();
	this.instance_2.setTransform(-35,-35,0.583,0.583);

	this.instance_3 = new lib.sound_1_img();
	this.instance_3.setTransform(-35,-35,0.583,0.583);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, rect];


(lib.play_again_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_again_1_mc();

	this.instance_1 = new lib.play_again_0_mc();
	this.instance_1.setTransform(0,0,1.125,1.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.play_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({scaleX:1.06,scaleY:1.06},5).to({scaleX:1,scaleY:1},10).wait(26));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-83,-83,166,166), new cjs.Rectangle(-84,-84,168,168), new cjs.Rectangle(-85,-85,170,170), new cjs.Rectangle(-84.4,-84.4,169,169), new cjs.Rectangle(-83.9,-83.9,168,168), new cjs.Rectangle(-83.4,-83.4,167,167), new cjs.Rectangle(-82.9,-82.9,166,166), new cjs.Rectangle(-82.4,-82.4,165,165), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-81.4,-81.4,163,163), new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-80.4,-80.4,161,161), rect=new cjs.Rectangle(-80,-80,160,160), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.next_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.next_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.06,scaleY:1.06},5).to({scaleX:1,scaleY:1},10).wait(56));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-83,-83,166,166), new cjs.Rectangle(-84,-84,168,168), new cjs.Rectangle(-85,-85,170,170), new cjs.Rectangle(-84.4,-84.4,169,169), new cjs.Rectangle(-83.9,-83.9,168,168), new cjs.Rectangle(-83.4,-83.4,167,167), new cjs.Rectangle(-82.9,-82.9,166,166), new cjs.Rectangle(-82.4,-82.4,165,165), new cjs.Rectangle(-81.9,-81.9,164,164), new cjs.Rectangle(-81.4,-81.4,163,163), new cjs.Rectangle(-80.9,-80.9,162,162), new cjs.Rectangle(-80.4,-80.4,161,161), rect=new cjs.Rectangle(-80,-80,160,160), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.more_games_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_3_mc();
	this.instance.setTransform(-35.1,-27.5,0.418,0.418,-30,0,0,0.6,0.5);

	this.instance_1 = new lib.more_games_3_mc();
	this.instance_1.setTransform(22.4,2.1,0.418,0.418,-30,0,0,0.6,0.5);

	this.instance_2 = new lib.more_games_3_mc();
	this.instance_2.setTransform(40.5,-37.1,0.659,0.659,-45,0,0,0.6,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_3 = new lib.more_games_9_img();
	this.instance_3.setTransform(-53.1,-46.8,0.425,0.425);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.1,-47.4,106.4,94.2);
p.frameBounds = [rect];


(lib.more_games_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_3_mc();
	this.instance.setTransform(-39.6,17.8,0.418,0.418,-30,0,0,0.6,0.5);

	this.instance_1 = new lib.more_games_3_mc();
	this.instance_1.setTransform(13.2,-24.5,0.418,0.418,-30,0,0,0.6,0.5);

	this.instance_2 = new lib.more_games_3_mc();
	this.instance_2.setTransform(17.9,27.5,0.418,0.418,-30,0,0,0.6,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_3 = new lib.more_games_7_img();
	this.instance_3.setTransform(-53.1,-46.8,0.425,0.425);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.1,-46.8,106.4,93.6);
p.frameBounds = [rect];


(lib.more_games_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.more_games_13_mc();
	this.instance.setTransform(0.7,10.2,1,1,-9.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:8.5,x:0.6},14).to({rotation:0,x:0.7},15).to({rotation:31.2,x:24.9,y:-34.3,alpha:0},10).to({_off:true},1).wait(28).to({_off:false},0).to({rotation:0,x:0.7,y:10.2,alpha:1},11).to({rotation:8.5,x:0.6},12).to({rotation:-9.5,x:0.7},12).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Al/DxIrsr8IJlhPIgJAAIStAEIAAAuIDBAAIENCzIoKKBQi1DAk3CPQlQiKiljgg");
	mask.setTransform(-11,-25.6);

	// animation
	this.instance_1 = new lib.more_games_5_mc();
	this.instance_1.setTransform(-30.1,-1.6,0.24,0.24,0,-45,135);
	this.instance_1._off = true;

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(51).to({_off:false},0).to({_off:true},17).wait(36));

	// animation
	this.instance_2 = new lib.more_games_5_mc();
	this.instance_2.setTransform(35.4,1.4,0.24,0.24,45);
	this.instance_2._off = true;

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(50).to({_off:false},0).to({_off:true},18).wait(36));

	// animation
	this.instance_3 = new lib.more_games_5_mc();
	this.instance_3.setTransform(0.4,7.4,0.24,0.24);
	this.instance_3._off = true;

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(48).to({_off:false},0).to({_off:true},20).wait(36));

	// animation
	this.instance_4 = new lib.more_games_5_mc();
	this.instance_4.setTransform(-14.6,1.4,0.24,0.24,0,-45,135);
	this.instance_4._off = true;

	this.instance_4.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(42).to({_off:false},0).to({_off:true},26).wait(36));

	// animation
	this.instance_5 = new lib.more_games_5_mc();
	this.instance_5.setTransform(14.4,1.4,0.24,0.24,45);
	this.instance_5._off = true;

	this.instance_5.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(41).to({_off:false},0).to({_off:true},27).wait(36));

	// animation
	this.instance_6 = new lib.more_games_5_mc();
	this.instance_6.setTransform(0.4,-2.6,0.24,0.24);
	this.instance_6._off = true;

	this.instance_6.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(39).to({_off:false},0).to({_off:true},29).wait(36));

	// animation
	this.instance_7 = new lib.more_games_7_mc();
	this.instance_7.setTransform(-21.7,7);
	this.instance_7._off = true;

	this.instance_7.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(29).to({_off:false},0).to({rotation:-15,x:-26.4,y:-2.7},10).wait(5).to({x:-30.4,y:-15.7},3).to({x:-26.4,y:-2.7},2).wait(19).to({rotation:0,x:-21.7,y:7},6).to({_off:true},1).wait(29));

	// animation
	this.instance_8 = new lib.more_games_9_mc();
	this.instance_8.setTransform(-34.2,-1.3,1,1,-15);
	this.instance_8._off = true;

	this.instance_8.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(29).to({_off:false},0).to({rotation:-30,x:-40.6,y:-7.5},10).wait(3).to({x:-49.1,y:-16.5},3).to({x:-40.6,y:-7.5},2).wait(21).to({rotation:-15,x:-34.2,y:-1.3},6).to({_off:true},1).wait(29));

	// animation
	this.instance_9 = new lib.more_games_11_mc();
	this.instance_9.setTransform(4.2,4.8);
	this.instance_9._off = true;

	this.instance_9.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(29).to({_off:false},0).to({y:-0.7},10).wait(10).to({y:-8.7},3).to({y:-0.7},3).wait(13).to({y:4.8},6).to({_off:true},1).wait(29));

	// animation
	this.instance_10 = new lib.more_games_4_mc();
	this.instance_10.setTransform(34.8,4.7,1,1,30);
	this.instance_10._off = true;

	this.instance_10.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(29).to({_off:false},0).to({rotation:38.5,x:38.6,y:-2.4},10).wait(21).to({x:47.6,y:-11.4},3).to({x:38.6,y:-2.4},3).wait(2).to({rotation:30,x:34.8,y:4.7},6).to({_off:true},1).wait(29));

	// animation
	this.instance_11 = new lib.more_games_8_mc();
	this.instance_11.setTransform(31.4,-2.9,1,1,15);
	this.instance_11._off = true;

	this.instance_11.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(29).to({_off:false},0).to({rotation:23.5,x:36.5,y:-10.4},10).wait(16).to({x:42,y:-26.9},3).to({x:36.5,y:-10.4},3).wait(7).to({rotation:15,x:31.4,y:-2.9},6).to({_off:true},1).wait(29));

	// animation
	this.instance_12 = new lib.more_games_12_mc();
	this.instance_12.setTransform(0.7,10.2,1,1,-9.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({rotation:8.5,x:0.6},14).to({rotation:0,x:0.7},15).wait(50).to({rotation:8.5,x:0.6},13).to({rotation:-9.5,x:0.7},11).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.4,-44.8,120.3,109.9);
p.frameBounds = [rect, new cjs.Rectangle(-58.4,-43.5,118.4,107.6), new cjs.Rectangle(-57.5,-42.5,116.7,105.5), new cjs.Rectangle(-56.7,-41.4,114.9,103.4), new cjs.Rectangle(-55.8,-40.4,113.1,101.3), new cjs.Rectangle(-54.8,-39.3,111.2,99.1), new cjs.Rectangle(-53.9,-38.3,109.2,97), new cjs.Rectangle(-52.9,-37.4,107.2,94.9), new cjs.Rectangle(-53.1,-37.2,107.6,95), new cjs.Rectangle(-54.1,-38.4,109.6,97.3), new cjs.Rectangle(-55.1,-39.5,111.5,99.5), new cjs.Rectangle(-56.1,-40.6,113.4,101.7), new cjs.Rectangle(-57,-41.7,115.3,103.9), new cjs.Rectangle(-57.9,-42.7,117,105.9), new cjs.Rectangle(-58.8,-44,119,108.3), new cjs.Rectangle(-58.3,-43.4,118.1,107.1), new cjs.Rectangle(-58,-42.9,117.3,106.3), new cjs.Rectangle(-57.6,-42.5,116.6,105.4), new cjs.Rectangle(-57.1,-41.9,115.6,104.3), new cjs.Rectangle(-56.8,-41.5,114.9,103.4), new cjs.Rectangle(-56.4,-41.1,114.2,102.5), new cjs.Rectangle(-56,-40.6,113.4,101.7), new cjs.Rectangle(-55.4,-40,112.3,100.4), new cjs.Rectangle(-55,-39.6,111.5,99.6), new cjs.Rectangle(-54.6,-39.1,110.7,98.7), new cjs.Rectangle(-54.3,-38.6,110,97.7), new cjs.Rectangle(-53.7,-38,108.9,96.4), new cjs.Rectangle(-53.3,-37.5,108.1,95.5), new cjs.Rectangle(-52.9,-37.1,107.2,94.6), new cjs.Rectangle(-52.5,-41.1,108.4,98.1), new cjs.Rectangle(-52.5,-43.8,111.3,100.8), new cjs.Rectangle(-53.4,-50.8,116.8,107.8), new cjs.Rectangle(-55,-57.8,123,114.8), new cjs.Rectangle(-56.5,-64.6,128.8,121.6), new cjs.Rectangle(-58,-71.3,134.6,128.3), new cjs.Rectangle(-59.6,-77.7,140.1,134.7), new cjs.Rectangle(-61.1,-84,145.5,141), new cjs.Rectangle(-62.6,-90.1,150.6,147.1), new cjs.Rectangle(-64,-96,155.5,153), new cjs.Rectangle(-65.6,-101.9,160.3,158.9), rect=new cjs.Rectangle(-65.5,-47.2,128,104.2), rect, new cjs.Rectangle(-65.6,-47.2,128.1,104.2), new cjs.Rectangle(-68.3,-47.2,130.9,104.2), new cjs.Rectangle(-71.1,-50.2,133.7,107.2), new cjs.Rectangle(-74.1,-53.2,136.6,110.2), new cjs.Rectangle(-69.7,-48.7,132.3,105.7), new cjs.Rectangle(-65.6,-47.2,128.1,104.2), rect=new cjs.Rectangle(-65.5,-47.2,128,104.2), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-65.5,-52.7,128,109.7), new cjs.Rectangle(-65.5,-58.2,128,115.2), new cjs.Rectangle(-65.5,-63.7,128,120.7), new cjs.Rectangle(-65.5,-58.3,128,115.3), new cjs.Rectangle(-65.5,-52.8,128.1,109.8), new cjs.Rectangle(-65.5,-47.2,131,104.2), new cjs.Rectangle(-65.5,-47.2,134,104.2), new cjs.Rectangle(-65.5,-47.2,137.1,104.2), new cjs.Rectangle(-65.5,-47.2,134.1,104.2), new cjs.Rectangle(-65.5,-47.2,131.1,104.2), new cjs.Rectangle(-65.5,-47.2,128.1,104.2), new cjs.Rectangle(-65.5,-47.2,128,104.2), new cjs.Rectangle(-65.6,-101.9,160.3,158.9), new cjs.Rectangle(-63.1,-96.6,154.8,153.6), new cjs.Rectangle(-60.6,-91.2,149.3,148.2), new cjs.Rectangle(-58,-85.7,143.3,142.7), new cjs.Rectangle(-55.5,-80.1,137.4,137.1), new cjs.Rectangle(-52.9,-74.3,131.4,131.3), new cjs.Rectangle(-52.5,-68.3,127.1,125.3), new cjs.Rectangle(-52.5,-62.3,123.3,119.3), new cjs.Rectangle(-52.5,-56.1,119.3,113.1), new cjs.Rectangle(-52.5,-49.6,115.1,106.6), new cjs.Rectangle(-52.5,-43.2,110.8,100.2), new cjs.Rectangle(-52.5,-37.2,106.4,94.2), new cjs.Rectangle(-52.9,-37.1,107.3,94.7), new cjs.Rectangle(-53.5,-37.8,108.5,95.9), new cjs.Rectangle(-54.1,-38.4,109.6,97.3), new cjs.Rectangle(-54.6,-39.1,110.7,98.7), new cjs.Rectangle(-55.2,-39.8,111.9,99.9), new cjs.Rectangle(-55.7,-40.2,112.8,100.9), new cjs.Rectangle(-56.3,-40.9,113.8,102.2), new cjs.Rectangle(-56.8,-41.5,114.9,103.4), new cjs.Rectangle(-57.3,-42.1,116,104.7), new cjs.Rectangle(-57.9,-42.7,117,105.9), new cjs.Rectangle(-58.4,-43.3,118,107.1), rect=new cjs.Rectangle(-58.8,-44,119,108.3), rect, new cjs.Rectangle(-57.6,-42.5,116.7,105.5), new cjs.Rectangle(-56.4,-41.1,114.2,102.6), new cjs.Rectangle(-55.2,-39.8,111.9,99.9), new cjs.Rectangle(-53.9,-38.2,109.3,96.9), new cjs.Rectangle(-52.9,-37.4,107.2,94.9), new cjs.Rectangle(-54,-38.5,109.6,97.4), new cjs.Rectangle(-55.2,-39.8,111.9,99.9), new cjs.Rectangle(-56.3,-41,114.1,102.5), new cjs.Rectangle(-57.3,-42.3,116.3,105), new cjs.Rectangle(-58.4,-43.5,118.3,107.5), new cjs.Rectangle(-59.4,-44.8,120.3,109.9)];


(lib.more_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.more_games_10_mc();
	this.instance.setTransform(0,-5,0.997,0.997);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.more_games_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-123.8,-90.6,225.8,170.6);
p.frameBounds = [rect];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_0_mc();
	this.instance.setTransform(0.1,0,0.363,0.362,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.38,scaleY:0.38},0).wait(1).to({scaleX:0.36,scaleY:0.36,alpha:0.801},0).wait(1).to({scaleX:0.38,scaleY:0.38,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.8,-36.2,199.6,72.5);
p.frameBounds = [rect, new cjs.Rectangle(-104.8,-38,209.6,76.1), new cjs.Rectangle(-99.8,-36.2,199.6,72.5), new cjs.Rectangle(-104.8,-38,209.6,76.1)];


(lib.free_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.free_games_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.free_games_img();
	this.instance_2.setTransform(-40,-40,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.free_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.13,scaleY:1.12},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.13,scaleY:1.12,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect, new cjs.Rectangle(-45,-45,90,90), new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-45,-45,90,90)];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_mc = new lib.preloader_5_mc();
	this.logo_mc.setTransform(400,260);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(1));

	// play
	this.play_mc = new lib.preloader_12_mc();
	this.play_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_9_mc();
	this.indicator_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.set_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.body_set_5_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AkqLtIAA3ZIJVAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-75,60,150);
p.frameBounds = [rect];


(lib.set_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.body_set_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AjGK8IAA13IGNAAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-72,40,143);
p.frameBounds = [rect];


(lib.set_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.body_set_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnzH0IAAvmIPnAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.set_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.body_set_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AkqJYIAAyvIJVAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-60,60,120);
p.frameBounds = [rect];


(lib.set_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.body_set_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnzJYIAAyvIPnAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_pointer_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.83,scaleY:0.83},14).to({scaleX:1,scaleY:1},15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-110.6,-58.2,118.6,118.6), new cjs.Rectangle(-109.3,-57.5,117.2,117.2), new cjs.Rectangle(-107.9,-56.8,115.7,115.7), new cjs.Rectangle(-106.6,-56.1,114.3,114.3), new cjs.Rectangle(-105.3,-55.4,112.9,112.9), new cjs.Rectangle(-104,-54.7,111.5,111.5), new cjs.Rectangle(-102.6,-54,110,110), new cjs.Rectangle(-101.3,-53.3,108.6,108.6), new cjs.Rectangle(-99.9,-52.6,107.2,107.2), new cjs.Rectangle(-98.6,-51.9,105.7,105.7), new cjs.Rectangle(-97.3,-51.2,104.3,104.3), new cjs.Rectangle(-95.9,-50.5,102.9,102.9), new cjs.Rectangle(-94.6,-49.8,101.5,101.5), new cjs.Rectangle(-93.3,-49.1,100,100), new cjs.Rectangle(-94.5,-49.8,101.4,101.4), new cjs.Rectangle(-95.8,-50.4,102.7,102.7), new cjs.Rectangle(-97,-51.1,104,104), new cjs.Rectangle(-98.3,-51.7,105.4,105.4), new cjs.Rectangle(-99.5,-52.4,106.7,106.7), new cjs.Rectangle(-100.7,-53,108,108), new cjs.Rectangle(-102,-53.7,109.4,109.4), new cjs.Rectangle(-103.2,-54.4,110.7,110.7), new cjs.Rectangle(-104.5,-55,112,112), new cjs.Rectangle(-105.7,-55.7,113.4,113.4), new cjs.Rectangle(-107,-56.3,114.7,114.7), new cjs.Rectangle(-108.2,-57,116,116), new cjs.Rectangle(-109.5,-57.6,117.4,117.4), new cjs.Rectangle(-110.7,-58.3,118.7,118.7), new cjs.Rectangle(-112,-59,120,120)];


(lib.photoContainer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_btn = new lib.logotype_mc();
	this.logo_btn.setTransform(120.1,580.1,0.706,0.705,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.logo_btn).wait(1));

	// heroes
	this.heroes_mc = new lib.heroes_mc();
	this.heroes_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.heroes_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,608.2);
p.frameBounds = [rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_109 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(109).call(this.frame_109).wait(1));

	// location_8
	this.location_8 = new lib.location_8_mc();
	this.location_8.setTransform(300,-100,0.857,0.857);
	this.location_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_8).wait(94).to({regX:0.1,regY:-0.1,scaleX:0.5,scaleY:0.5,x:300.1},0).to({scaleX:0.93,scaleY:0.93,y:-100.1,alpha:0.672},10).to({regX:0,regY:0,scaleX:0.86,scaleY:0.86,x:300,y:-100,alpha:1},5).wait(1));

	// location_7
	this.location_7 = new lib.location_7_mc();
	this.location_7.setTransform(300,100,0.857,0.857);
	this.location_7.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_7).wait(84).to({regX:0.1,regY:0.1,scaleX:0.5,scaleY:0.5,x:300.1,y:100.1},0).to({regY:0.2,scaleX:0.93,scaleY:0.93,y:100.2,alpha:0.672},10).to({regX:0,regY:0,scaleX:0.86,scaleY:0.86,x:300,y:100,alpha:1},5).wait(11));

	// location_6
	this.location_6 = new lib.location_6_mc();
	this.location_6.setTransform(100,100,0.857,0.857);
	this.location_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_6).wait(74).to({regX:0.1,regY:0.1,scaleX:0.5,scaleY:0.5,x:100.1,y:100.1},0).to({regX:0.2,regY:0.2,scaleX:0.93,scaleY:0.93,x:100.2,y:100.2,alpha:0.672},10).to({regX:0,regY:0,scaleX:0.86,scaleY:0.86,x:100,y:100,alpha:1},5).wait(21));

	// location_5
	this.location_5 = new lib.location_5_mc();
	this.location_5.setTransform(100,-100,0.857,0.857);
	this.location_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_5).wait(64).to({regX:0.1,regY:-0.1,scaleX:0.5,scaleY:0.5,x:100.1},0).to({scaleX:0.93,scaleY:0.93,y:-100.1,alpha:0.672},10).to({regX:0,regY:0,scaleX:0.86,scaleY:0.86,x:100,y:-100,alpha:1},5).wait(31));

	// location_4
	this.location_4 = new lib.location_4_mc();
	this.location_4.setTransform(-100,-100,0.857,0.857);
	this.location_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(54).to({regX:-0.1,scaleX:0.5,scaleY:0.5},0).to({scaleX:0.93,scaleY:0.93,x:-100.1,alpha:0.672},10).to({regX:0,scaleX:0.86,scaleY:0.86,x:-100,alpha:1},5).wait(41));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(-100,100,0.857,0.857);
	this.location_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(44).to({regX:-0.1,regY:0.1,scaleX:0.5,scaleY:0.5,y:100.1},0).to({regX:-0.2,regY:0.2,scaleX:0.93,scaleY:0.93,x:-100.2,y:100.2,alpha:0.672},10).to({regX:0,regY:0,scaleX:0.86,scaleY:0.86,x:-100,y:100,alpha:1},5).wait(51));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(-300,100,0.857,0.857);
	this.location_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(34).to({regX:-0.1,regY:0.1,scaleX:0.5,scaleY:0.5,y:100.1},0).to({scaleX:0.93,scaleY:0.93,x:-300.1,alpha:0.672},10).to({regX:0,regY:0,scaleX:0.86,scaleY:0.86,x:-300,y:100,alpha:1},5).wait(61));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-300,-100,0.857,0.857);
	this.location_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(24).to({regX:-0.2,regY:-0.1,scaleX:0.5,scaleY:0.5,x:-300.1},0).to({regX:-0.4,regY:-0.3,scaleX:0.93,scaleY:0.93,x:-300.3,y:-100.3,alpha:0.672},10).to({regX:0,regY:0,scaleX:0.86,scaleY:0.86,x:-300,y:-100,alpha:1},5).wait(71));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-420,-220,840,440);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-424.1,-224.1,844.1,444.2), new cjs.Rectangle(-429.9,-229.9,850,450), new cjs.Rectangle(-427.9,-227.9,847.9,447.9), new cjs.Rectangle(-425.8,-225.8,845.9,445.9), new cjs.Rectangle(-423.7,-223.8,843.8,443.8), new cjs.Rectangle(-421.7,-221.7,841.8,441.8), rect=new cjs.Rectangle(-420,-220,840,440), rect, rect, rect, new cjs.Rectangle(-424,-220,844,444.1), new cjs.Rectangle(-429.9,-220,850,450), new cjs.Rectangle(-427.9,-220,847.9,448), new cjs.Rectangle(-425.9,-220,845.9,446), new cjs.Rectangle(-423.8,-220,843.9,444), new cjs.Rectangle(-421.8,-220,841.9,442), rect=new cjs.Rectangle(-420,-220,840,440), rect, rect, rect, new cjs.Rectangle(-420,-220,840,444.2), new cjs.Rectangle(-420,-220,840,450), new cjs.Rectangle(-420,-220,840,448), new cjs.Rectangle(-420,-220,840,445.9), new cjs.Rectangle(-420,-220,840,443.9), new cjs.Rectangle(-420,-220,840,441.9), rect=new cjs.Rectangle(-420,-220,840,440), rect, rect, rect, new cjs.Rectangle(-420,-223.9,840,444), new cjs.Rectangle(-420,-229.9,840,450), new cjs.Rectangle(-420,-227.9,840,448), new cjs.Rectangle(-420,-225.9,840,446), new cjs.Rectangle(-420,-223.9,840,443.9), new cjs.Rectangle(-420,-221.9,840,442), rect=new cjs.Rectangle(-420,-220,840,440), rect, rect, rect, new cjs.Rectangle(-420,-224,840,444.1), new cjs.Rectangle(-420,-229.9,840,450), new cjs.Rectangle(-420,-228,840,448), new cjs.Rectangle(-420,-225.9,840,445.9), new cjs.Rectangle(-420,-223.9,840,443.9), new cjs.Rectangle(-420,-221.9,840,441.9), rect=new cjs.Rectangle(-420,-220,840,440), rect, rect, rect, new cjs.Rectangle(-420,-220,840,444.2), new cjs.Rectangle(-420,-220,840,450), new cjs.Rectangle(-420,-220,840,448), new cjs.Rectangle(-420,-220,840,446), new cjs.Rectangle(-420,-220,840,443.9), new cjs.Rectangle(-420,-220,840,441.9), rect=new cjs.Rectangle(-420,-220,840,440), rect, rect, rect, new cjs.Rectangle(-420,-220,844.1,444.2), new cjs.Rectangle(-420,-220,850,450), new cjs.Rectangle(-420,-220,848,448), new cjs.Rectangle(-420,-220,845.9,445.9), new cjs.Rectangle(-420,-220,843.9,443.9), new cjs.Rectangle(-420,-220,841.8,441.9), rect=new cjs.Rectangle(-420,-220,840,440), rect, rect, rect, new cjs.Rectangle(-420,-224,844,444.1), new cjs.Rectangle(-420,-229.9,850,450), new cjs.Rectangle(-420,-227.9,847.9,448), new cjs.Rectangle(-420,-225.9,845.9,445.9), new cjs.Rectangle(-420,-223.8,843.9,443.9), new cjs.Rectangle(-420,-221.9,841.9,441.9), new cjs.Rectangle(-420,-220,840,440)];


(lib.indicator_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.indicator_1_mc();
	this.indicator_mc.setTransform(-110,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance = new lib.indicator_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-47,280,87);
p.frameBounds = [rect];


(lib.filters_container_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.exit_mc = new lib.filters_exit_mc();
	this.exit_mc.setTransform(0,-145);

	this.open_mc = new lib.filters_open_mc();
	this.open_mc.setTransform(0,-155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.open_mc},{t:this.exit_mc}]}).wait(1));

	// title
	this.instance = new lib.corner_filters_mc();
	this.instance.setTransform(118,-58,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// filters
	this.filters_mc = new lib.radio_button_1_mc();
	this.filters_mc.setTransform(-120,-65);

	this.timeline.addTween(cjs.Tween.get(this.filters_mc).wait(1));

	// bg
	this.instance_1 = new lib.filters_bg_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-180,390.8,310);
p.frameBounds = [rect];


(lib.filters_animation_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{open:0,exit:9});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(10).call(this.frame_19).wait(1));

	// animation
	this.filters_container_mc = new lib.filters_container_mc();
	this.filters_container_mc.setTransform(400,730);

	this.timeline.addTween(cjs.Tween.get(this.filters_container_mc).to({y:450},9).to({y:730},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(210,550,390.8,310);
p.frameBounds = [rect, new cjs.Rectangle(210,518.9,390.8,310), new cjs.Rectangle(210,487.8,390.8,310), new cjs.Rectangle(210,456.7,390.8,310), new cjs.Rectangle(210,425.6,390.8,310), new cjs.Rectangle(210,394.5,390.8,310), new cjs.Rectangle(210,363.4,390.8,310), new cjs.Rectangle(210,332.2,390.8,310), new cjs.Rectangle(210,301.1,390.8,310), new cjs.Rectangle(210,270,390.8,310), new cjs.Rectangle(210,298,390.8,310), new cjs.Rectangle(210,326,390.8,310), new cjs.Rectangle(210,354,390.8,310), new cjs.Rectangle(210,382,390.8,310), new cjs.Rectangle(210,410,390.8,310), new cjs.Rectangle(210,438,390.8,310), new cjs.Rectangle(210,466,390.8,310), new cjs.Rectangle(210,494,390.8,310), new cjs.Rectangle(210,522,390.8,310), new cjs.Rectangle(210,550,390.8,310)];


(lib.dressupPanel_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.prev_mc = new lib.prev_mini_mc();
	this.prev_mc.setTransform(-60,200);

	this.next_mc = new lib.next_mini_mc();
	this.next_mc.setTransform(60,200);

	this.set_6 = new lib.set_0_mc();
	this.set_6.setTransform(0,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_6},{t:this.next_mc},{t:this.prev_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-450,423,819.3);
p.frameBounds = [rect];


(lib.dressupPanel_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_1_mc();
	this.set_1.setTransform(-140,215);

	this.set_2 = new lib.set_2_mc();
	this.set_2.setTransform(-65,203);

	this.set_3 = new lib.set_3_mc();
	this.set_3.setTransform(19,221);

	this.set_4 = new lib.set_4_mc();
	this.set_4.setTransform(99,191);

	this.set_5 = new lib.set_5_mc();
	this.set_5.setTransform(154,189);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(80,-400);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(-80,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_5},{t:this.set_4},{t:this.set_3},{t:this.set_2},{t:this.set_1}]}).wait(1));

	// decor
	this.instance = new lib.table_mc();
	this.instance.setTransform(-170,265);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_7_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.wardrobe_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-650,-625.7,960,930.7);
p.frameBounds = [rect];


(lib.dressupPanel_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.prev_mc = new lib.prev_mini_mc();
	this.prev_mc.setTransform(-60,200);

	this.next_mc = new lib.next_mini_mc();
	this.next_mc.setTransform(60,200);

	this.set_6 = new lib.set_0_mc();
	this.set_6.setTransform(0,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_6},{t:this.next_mc},{t:this.prev_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-450,423,819.3);
p.frameBounds = [rect];


(lib.dressupPanel_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_1_mc();
	this.set_1.setTransform(-140,215);

	this.set_2 = new lib.set_2_mc();
	this.set_2.setTransform(-65,203);

	this.set_3 = new lib.set_3_mc();
	this.set_3.setTransform(19,221);

	this.set_4 = new lib.set_4_mc();
	this.set_4.setTransform(99,191);

	this.set_5 = new lib.set_5_mc();
	this.set_5.setTransform(154,189);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(80,-400);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(-80,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_5},{t:this.set_4},{t:this.set_3},{t:this.set_2},{t:this.set_1}]}).wait(1));

	// decor
	this.instance = new lib.table_mc();
	this.instance.setTransform(-170,265);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_5_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.wardrobe_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-650,-625.7,960,930.7);
p.frameBounds = [rect];


(lib.dressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.prev_mc = new lib.prev_mini_mc();
	this.prev_mc.setTransform(-60,200);

	this.next_mc = new lib.next_mini_mc();
	this.next_mc.setTransform(60,200);

	this.set_6 = new lib.set_0_mc();
	this.set_6.setTransform(0,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_6},{t:this.next_mc},{t:this.prev_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-450,423,819.3);
p.frameBounds = [rect];


(lib.dressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_1_mc();
	this.set_1.setTransform(-140,215);

	this.set_2 = new lib.set_2_mc();
	this.set_2.setTransform(-65,203);

	this.set_3 = new lib.set_3_mc();
	this.set_3.setTransform(19,221);

	this.set_4 = new lib.set_4_mc();
	this.set_4.setTransform(99,191);

	this.set_5 = new lib.set_5_mc();
	this.set_5.setTransform(154,189);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(80,-400);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(-80,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_5},{t:this.set_4},{t:this.set_3},{t:this.set_2},{t:this.set_1}]}).wait(1));

	// decor
	this.instance = new lib.table_mc();
	this.instance.setTransform(-170,265);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.wardrobe_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-650,-625.7,960,930.7);
p.frameBounds = [rect];


(lib.dressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.prev_mc = new lib.prev_mini_mc();
	this.prev_mc.setTransform(-60,200);

	this.next_mc = new lib.next_mini_mc();
	this.next_mc.setTransform(60,200);

	this.set_6 = new lib.set_0_mc();
	this.set_6.setTransform(0,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_6},{t:this.next_mc},{t:this.prev_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-450,423,819.3);
p.frameBounds = [rect];


(lib.dressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_1_mc();
	this.set_1.setTransform(-140,215);

	this.set_2 = new lib.set_2_mc();
	this.set_2.setTransform(-65,203);

	this.set_3 = new lib.set_3_mc();
	this.set_3.setTransform(19,221);

	this.set_4 = new lib.set_4_mc();
	this.set_4.setTransform(99,191);

	this.set_5 = new lib.set_5_mc();
	this.set_5.setTransform(154,189);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(80,-400);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(-80,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_5},{t:this.set_4},{t:this.set_3},{t:this.set_2},{t:this.set_1}]}).wait(1));

	// decor
	this.instance = new lib.table_mc();
	this.instance.setTransform(-170,265);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.wardrobe_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-650,-625.7,960,930.7);
p.frameBounds = [rect];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_1_mc();

	this.instance_1 = new lib.play_0_mc();
	this.instance_1.setTransform(0,0,1.125,1.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.next_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_1_mc();

	this.instance_1 = new lib.next_0_mc();
	this.instance_1.setTransform(0,0,1.125,1.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1.125,scaleY:1.125,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-123.8,-90.6,225.8,170.6);
p.frameBounds = [rect, rect, rect, rect];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(560,550,0.727,0.727);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,860);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(680,510);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.play_btn},{t:this.moreGames_btn},{t:this.logo_btn},{t:this.instruction_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.credits_btn}]}).wait(1));

	// free_games
	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(400,980);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.freeGames_mc).wait(1));

	// title
	this.instance = new lib.animation_title_mc();
	this.instance.setTransform(350.1,420,0.778,0.778,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.lower_shadow_mc();
	this.instance_1.setTransform(-200,400);
	this.instance_1.alpha = 0.602;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// heroes
	this.instance_2 = new lib.heroes_0_mc();
	this.instance_2.setTransform(403.6,299.9,1,1,0,0,0,403.6,299.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bg
	this.instance_3 = new lib.background_4_img();
	this.instance_3.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,1025);
p.frameBounds = [rect];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn}]}).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.301;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.background_4_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-88,1200,868.1);
p.frameBounds = [rect];


(lib.ResultScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// filters
	this.filters_animation_mc = new lib.filters_animation_mc();

	this.timeline.addTween(cjs.Tween.get(this.filters_animation_mc).wait(1));

	// btn
	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(530,535);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(270,535);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.facebook_btn = new lib.facebook_btn();
	this.facebook_btn.setTransform(100,700);
	new cjs.ButtonHelper(this.facebook_btn, 0, 1, 2, false, new lib.facebook_btn(), 3);

	this.playAgain_btn = new lib.play_again_btn();
	this.playAgain_btn.setTransform(100,500);
	new cjs.ButtonHelper(this.playAgain_btn, 0, 1, 2, false, new lib.play_again_btn(), 3);

	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(700,500);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.moreGames_btn},{t:this.photo_btn},{t:this.playAgain_btn},{t:this.facebook_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// free_games
	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(580,700);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.freeGames_mc).wait(1));

	// banners
	this.banner_2_mc = new lib.banner_2_mc();
	this.banner_2_mc.setTransform(720,-200,0.923,0.923);

	this.banner_1_mc = new lib.banner_1_mc();
	this.banner_1_mc.setTransform(80,-200,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.banner_1_mc},{t:this.banner_2_mc}]}).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.102;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_mc();

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-319.9,1200,1180);
p.frameBounds = [rect];


(lib.quest_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(400,-160);

	this.hint_mc = new lib.hint_mc();
	this.hint_mc.setTransform(400,-250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_8_mc();
	this.dressupPanel_1_mc.setTransform(250,315);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_4 = new lib.ariel();
	this.hero_4.setTransform(588,319,0.808,0.808);

	this.timeline.addTween(cjs.Tween.get(this.hero_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(40,-318.6,654.3,1002.9);
p.frameBounds = [rect];


(lib.quest_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(400,-160);

	this.hint_mc = new lib.hint_mc();
	this.hint_mc.setTransform(400,-250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_7_mc();
	this.dressupPanel_1_mc.setTransform(570,300);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_4 = new lib.ariel();
	this.hero_4.setTransform(174,660,1.8,1.8);

	this.timeline.addTween(cjs.Tween.get(this.hero_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-167.9,-325.7,1048,1542.6);
p.frameBounds = [rect];


(lib.quest_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(400,-160);

	this.hint_mc = new lib.hint_mc();
	this.hint_mc.setTransform(400,-250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_6_mc();
	this.dressupPanel_1_mc.setTransform(250,315);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_3 = new lib.elsa();
	this.hero_3.setTransform(609,319,0.799,0.799);

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(40,-318.6,655.1,1002.9);
p.frameBounds = [rect];


(lib.quest_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(400,-160);

	this.hint_mc = new lib.hint_mc();
	this.hint_mc.setTransform(400,-250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_5_mc();
	this.dressupPanel_1_mc.setTransform(570,300);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_3 = new lib.elsa();
	this.hero_3.setTransform(219,645,1.8,1.8);

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-325.7,960,1548);
p.frameBounds = [rect];


(lib.quest_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(400,-160);

	this.hint_mc = new lib.hint_mc();
	this.hint_mc.setTransform(400,-250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_4_mc();
	this.dressupPanel_1_mc.setTransform(250,315);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_2 = new lib.jasmine();
	this.hero_2.setTransform(600,285,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(40,-318.6,674.5,1002.9);
p.frameBounds = [rect];


(lib.quest_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(400,-160);

	this.hint_mc = new lib.hint_mc();
	this.hint_mc.setTransform(400,-250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_3_mc();
	this.dressupPanel_1_mc.setTransform(570,300);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_2 = new lib.jasmine();
	this.hero_2.setTransform(200,600,1.8,1.8);

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.8,-325.7,961.8,1536.3);
p.frameBounds = [rect];


(lib.quest_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(400,-160);

	this.hint_mc = new lib.hint_mc();
	this.hint_mc.setTransform(400,-250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_1_mc.setTransform(250,315);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_1 = new lib.harley();
	this.hero_1.setTransform(588.1,325.1,0.805,0.805,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(40,-318.6,653.3,1002.9);
p.frameBounds = [rect];


(lib.quest_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(400,-160);

	this.hint_mc = new lib.hint_mc();
	this.hint_mc.setTransform(400,-250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hint_mc},{t:this.indicator_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_1_mc();
	this.dressupPanel_1_mc.setTransform(570,300);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_1 = new lib.harley();
	this.hero_1.setTransform(174,678,1.8,1.8);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-169.8,-325.7,1049.9,1550.4);
p.frameBounds = [rect];


(lib.LocationScreen_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(700,500,0.813,0.813);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,700.1,0.812,0.812,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_8_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-318.6,1200,1083.7);
p.frameBounds = [rect];


(lib.LocationScreen_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(100.2,510.1,0.812,0.812,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,800.1,0.812,0.812,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_7_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-325.7,1200,1542.6);
p.frameBounds = [rect];


(lib.LocationScreen_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(700,500,0.813,0.813);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,700.1,0.812,0.812,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_6_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-318.6,1200,1083.7);
p.frameBounds = [rect];


(lib.LocationScreen_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(100.2,510.1,0.812,0.812,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,800.1,0.812,0.812,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_5_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-325.7,1200,1548);
p.frameBounds = [rect];


(lib.LocationScreen_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(700,500,0.813,0.813);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,700.1,0.812,0.812,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_4_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-318.6,1200,1083.7);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(100.2,510.1,0.812,0.812,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,800.1,0.812,0.812,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_3_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-325.7,1200,1536.3);
p.frameBounds = [rect];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(700,500,0.813,0.813);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,700.1,0.812,0.812,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_2_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-318.6,1200,1083.7);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(100.2,510.1,0.812,0.812,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,800.1,0.812,0.812,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-325.7,1200,1550.4);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "64px 'Arial'", "#FF0000");
	this.text.lineHeight = 74;
	this.text.lineWidth = 252;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();

	this.instance_1 = new lib.CopyrightScreen();

	this.instance_2 = new lib.WelcomeScreen();
	this.instance_2.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_3 = new lib.SelectionScreen();
	this.instance_3.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_4 = new lib.LocationScreen_1();
	this.instance_4.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.instance_5 = new lib.LocationScreen_2();

	this.instance_6 = new lib.LocationScreen_3();
	this.instance_6.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.instance_7 = new lib.LocationScreen_4();

	this.instance_8 = new lib.LocationScreen_5();
	this.instance_8.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.instance_9 = new lib.LocationScreen_6();
	this.instance_9.setTransform(0,0.3,1,1,0,0,0,0,0.3);

	this.instance_10 = new lib.LocationScreen_7();
	this.instance_10.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.instance_11 = new lib.LocationScreen_8();
	this.instance_11.setTransform(0,0.3,1,1,0,0,0,0,0.3);

	this.instance_12 = new lib.ResultScreen();

	this.instance_13 = new lib.InstructionScreen();

	this.gravity_explosion_comp = new lib.GravityExplosionMC();
	this.gravity_explosion_comp.setTransform(345,50);

	this.instance_14 = new lib.TrackMove();
	this.instance_14.setTransform(270,50);

	this.instance_15 = new lib.Cursor();
	this.instance_15.setTransform(185,50);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(115,50);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(45,50);

	this.instance_16 = new lib.CurtainScreen();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_15},{t:this.instance_14},{t:this.gravity_explosion_comp}]},1).to({state:[{t:this.instance_16}]},1).to({state:[]},1).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,256.5,75.5);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,600), rect, new cjs.Rectangle(-200,0,1200,1020), new cjs.Rectangle(-200,-86.2,1200,866.3), new cjs.Rectangle(-200,-325.7,1200,1550.4), new cjs.Rectangle(-200,-318.6,1200,1083.7), new cjs.Rectangle(-200,-325.7,1200,1536.3), new cjs.Rectangle(-200,-318.6,1200,1083.7), new cjs.Rectangle(-200,-325.7,1200,1548), new cjs.Rectangle(-200,-318.6,1200,1083.7), new cjs.Rectangle(-200,-325.7,1200,1542.6), new cjs.Rectangle(-200,-318.6,1200,1083.7), new cjs.Rectangle(-200,-319.9,1200,1180), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(10,0,353,100), rect=null, rect, rect, rect];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,256.5,75.5);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;