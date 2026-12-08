/* قصص القرآن المصورة - دار الريان. وحدة مستقلة تعمل بدون إنترنت. الاستخدام: openStories(container) */
(function (global) {
  "use strict";
  var VERSES = {"105": {"1": "أَلَمۡ تَرَ كَيۡفَ فَعَلَ رَبُّكَ بِأَصۡحَٰبِ ٱلۡفِيلِ", "2": "أَلَمۡ يَجۡعَلۡ كَيۡدَهُمۡ فِي تَضۡلِيلٖ", "3": "وَأَرۡسَلَ عَلَيۡهِمۡ طَيۡرًا أَبَابِيلَ", "4": "تَرۡمِيهِم بِحِجَارَةٖ مِّن سِجِّيلٖ", "5": "فَجَعَلَهُمۡ كَعَصۡفٖ مَّأۡكُولِۭ"}, "68": {"17": "إِنَّا بَلَوۡنَٰهُمۡ كَمَا بَلَوۡنَآ أَصۡحَٰبَ ٱلۡجَنَّةِ إِذۡ أَقۡسَمُواْ لَيَصۡرِمُنَّهَا مُصۡبِحِينَ", "18": "وَلَا يَسۡتَثۡنُونَ", "19": "فَطَافَ عَلَيۡهَا طَآئِفٞ مِّن رَّبِّكَ وَهُمۡ نَآئِمُونَ", "20": "فَأَصۡبَحَتۡ كَٱلصَّرِيمِ", "23": "فَٱنطَلَقُواْ وَهُمۡ يَتَخَٰفَتُونَ", "24": "أَن لَّا يَدۡخُلَنَّهَا ٱلۡيَوۡمَ عَلَيۡكُم مِّسۡكِينٞ", "25": "وَغَدَوۡاْ عَلَىٰ حَرۡدٖ قَٰدِرِينَ", "26": "فَلَمَّا رَأَوۡهَا قَالُوٓاْ إِنَّا لَضَآلُّونَ", "27": "بَلۡ نَحۡنُ مَحۡرُومُونَ", "28": "قَالَ أَوۡسَطُهُمۡ أَلَمۡ أَقُل لَّكُمۡ لَوۡلَا تُسَبِّحُونَ", "29": "قَالُواْ سُبۡحَٰنَ رَبِّنَآ إِنَّا كُنَّا ظَٰلِمِينَ", "30": "فَأَقۡبَلَ بَعۡضُهُمۡ عَلَىٰ بَعۡضٖ يَتَلَٰوَمُونَ", "31": "قَالُواْ يَٰوَيۡلَنَآ إِنَّا كُنَّا طَٰغِينَ", "32": "عَسَىٰ رَبُّنَآ أَن يُبۡدِلَنَا خَيۡرٗا مِّنۡهَآ إِنَّآ إِلَىٰ رَبِّنَا رَٰغِبُونَ"}, "79": {"15": "هَلۡ أَتَىٰكَ حَدِيثُ مُوسَىٰٓ", "16": "إِذۡ نَادَىٰهُ رَبُّهُۥ بِٱلۡوَادِ ٱلۡمُقَدَّسِ طُوًى", "17": "ٱذۡهَبۡ إِلَىٰ فِرۡعَوۡنَ إِنَّهُۥ طَغَىٰ", "18": "فَقُلۡ هَل لَّكَ إِلَىٰٓ أَن تَزَكَّىٰ", "19": "وَأَهۡدِيَكَ إِلَىٰ رَبِّكَ فَتَخۡشَىٰ", "21": "فَكَذَّبَ وَعَصَىٰ", "22": "ثُمَّ أَدۡبَرَ يَسۡعَىٰ", "23": "فَحَشَرَ فَنَادَىٰ", "24": "فَقَالَ أَنَا۠ رَبُّكُمُ ٱلۡأَعۡلَىٰ", "25": "فَأَخَذَهُ ٱللَّهُ نَكَالَ ٱلۡأٓخِرَةِ وَٱلۡأُولَىٰٓ", "26": "إِنَّ فِي ذَٰلِكَ لَعِبۡرَةٗ لِّمَن يَخۡشَىٰٓ"}, "89": {"9": "وَثَمُودَ ٱلَّذِينَ جَابُواْ ٱلصَّخۡرَ بِٱلۡوَادِ", "6": "أَلَمۡ تَرَ كَيۡفَ فَعَلَ رَبُّكَ بِعَادٍ", "7": "إِرَمَ ذَاتِ ٱلۡعِمَادِ", "8": "ٱلَّتِي لَمۡ يُخۡلَقۡ مِثۡلُهَا فِي ٱلۡبِلَٰدِ"}, "91": {"13": "فَقَالَ لَهُمۡ رَسُولُ ٱللَّهِ نَاقَةَ ٱللَّهِ وَسُقۡيَٰهَا", "14": "فَكَذَّبُوهُ فَعَقَرُوهَا فَدَمۡدَمَ عَلَيۡهِمۡ رَبُّهُم بِذَنۢبِهِمۡ فَسَوَّىٰهَا"}, "69": {"6": "وَأَمَّا عَادٞ فَأُهۡلِكُواْ بِرِيحٖ صَرۡصَرٍ عَاتِيَةٖ", "11": "إِنَّا لَمَّا طَغَا ٱلۡمَآءُ حَمَلۡنَٰكُمۡ فِي ٱلۡجَارِيَةِ", "12": "لِنَجۡعَلَهَا لَكُمۡ تَذۡكِرَةٗ وَتَعِيَهَآ أُذُنٞ وَٰعِيَةٞ"}, "71": {"1": "إِنَّآ أَرۡسَلۡنَا نُوحًا إِلَىٰ قَوۡمِهِۦٓ أَنۡ أَنذِرۡ قَوۡمَكَ مِن قَبۡلِ أَن يَأۡتِيَهُمۡ عَذَابٌ أَلِيمٞ", "2": "قَالَ يَٰقَوۡمِ إِنِّي لَكُمۡ نَذِيرٞ مُّبِينٌ", "3": "أَنِ ٱعۡبُدُواْ ٱللَّهَ وَٱتَّقُوهُ وَأَطِيعُونِ"}, "85": {"8": "وَمَا نَقَمُواْ مِنۡهُمۡ إِلَّآ أَن يُؤۡمِنُواْ بِٱللَّهِ ٱلۡعَزِيزِ ٱلۡحَمِيدِ", "9": "ٱلَّذِي لَهُۥ مُلۡكُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِۚ وَٱللَّهُ عَلَىٰ كُلِّ شَيۡءٖ شَهِيدٌ", "11": "إِنَّ ٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّٰلِحَٰتِ لَهُمۡ جَنَّٰتٞ تَجۡرِي مِن تَحۡتِهَا ٱلۡأَنۡهَٰرُۚ ذَٰلِكَ ٱلۡفَوۡزُ ٱلۡكَبِيرُ"}, "66": {"11": "وَضَرَبَ ٱللَّهُ مَثَلٗا لِّلَّذِينَ ءَامَنُواْ ٱمۡرَأَتَ فِرۡعَوۡنَ إِذۡ قَالَتۡ رَبِّ ٱبۡنِ لِي عِندَكَ بَيۡتٗا فِي ٱلۡجَنَّةِ وَنَجِّنِي مِن فِرۡعَوۡنَ وَعَمَلِهِۦ وَنَجِّنِي مِنَ ٱلۡقَوۡمِ ٱلظَّٰلِمِينَ", "12": "وَمَرۡيَمَ ٱبۡنَتَ عِمۡرَٰنَ ٱلَّتِيٓ أَحۡصَنَتۡ فَرۡجَهَا فَنَفَخۡنَا فِيهِ مِن رُّوحِنَا وَصَدَّقَتۡ بِكَلِمَٰتِ رَبِّهَا وَكُتُبِهِۦ وَكَانَتۡ مِنَ ٱلۡقَٰنِتِينَ"}, "72": {"1": "قُلۡ أُوحِيَ إِلَيَّ أَنَّهُ ٱسۡتَمَعَ نَفَرٞ مِّنَ ٱلۡجِنِّ فَقَالُوٓاْ إِنَّا سَمِعۡنَا قُرۡءَانًا عَجَبٗا", "2": "يَهۡدِيٓ إِلَى ٱلرُّشۡدِ فَـَٔامَنَّا بِهِۦۖ وَلَن نُّشۡرِكَ بِرَبِّنَآ أَحَدٗا"}};
  var NAMES = {"105": "الفيل", "68": "القلم", "79": "النازعات", "89": "الفجر", "91": "الشمس", "69": "الحاقة", "71": "نوح", "85": "البروج", "66": "التحريم", "72": "الجن"};
  var uid = 0;

  /* ---------- أدوات الرسم ---------- */
  function g(id, c1, c2, vert) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (vert === false ? 1 : 0) + '" y2="' + (vert === false ? 0 : 1) + '"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>';
  }
  function rg(id, c1, c2) {
    return '<radialGradient id="' + id + '" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>';
  }
  function sky(p, c1, c2, gy, gc1, gc2) {
    return '<defs>' + g(p + 's', c1, c2) + g(p + 'g', gc1, gc2) + '</defs><rect width="400" height="260" fill="url(#' + p + 's)"/>' +
      '<rect y="' + gy + '" width="400" height="' + (260 - gy) + '" fill="url(#' + p + 'g)"/>';
  }
  function sun(x, y, r, c) {
    c = c || "#ffd54a";
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.9) + '" fill="' + c + '" opacity=".22"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.35) + '" fill="' + c + '" opacity=".35"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/><circle cx="' + (x - r * .3) + '" cy="' + (y - r * .3) + '" r="' + (r * .3) + '" fill="#fff" opacity=".6"/>';
  }
  function moon(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.8) + '" fill="#fff6c8" opacity=".18"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff3b0"/><circle cx="' + (x + r * .45) + '" cy="' + (y - r * .2) + '" r="' + (r * .85) + '" fill="#2a2a7a"/>';
  }
  function star(x, y, s) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-6 1.7-1.8 6-1.5 2.7 1.4 3.7 5.8 0 3.4-3.7 5.8-2.7 1.4-6-1.5-1.7-1.8z" fill="#ffe27a"/>';
  }
  function cloud(x, y, s, c) {
    c = c || "#fff";
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + c + '"><ellipse cx="0" cy="0" rx="34" ry="14"/><circle cx="-14" cy="-10" r="14"/><circle cx="8" cy="-15" r="18"/><circle cx="24" cy="-5" r="11"/></g>';
  }
  function hill(x, y, w, h, c1, c2) {
    var i = "h" + (uid++);
    return '<defs>' + g(i, c1, c2) + '</defs><path d="M' + (x - w) + ' ' + y + ' Q' + x + ' ' + (y - h * 2) + ' ' + (x + w) + ' ' + y + 'Z" fill="url(#' + i + ')"/>';
  }
  function tree(x, y, s, leaf, fruit) {
    var i = "t" + (uid++), o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><defs>' + rg(i, leaf[0], leaf[1]) + '</defs>' +
      '<ellipse cx="0" cy="2" rx="22" ry="5" fill="#000" opacity=".15"/><rect x="-5" y="-30" width="10" height="32" rx="4" fill="#8a5a34"/><rect x="-5" y="-30" width="4" height="32" rx="2" fill="#a97446"/>' +
      '<circle cx="0" cy="-50" r="26" fill="url(#' + i + ')"/><circle cx="-20" cy="-38" r="17" fill="url(#' + i + ')"/><circle cx="20" cy="-38" r="17" fill="url(#' + i + ')"/>';
    if (fruit) {
      var pts = [[-14, -52], [10, -62], [18, -40], [-24, -36], [2, -42], [-6, -68]];
      pts.forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + fruit + '"/><circle cx="' + (p[0] - 1.5) + '" cy="' + (p[1] - 1.7) + '" r="1.6" fill="#fff" opacity=".7"/>'; });
    }
    return o + '</g>';
  }
  function bare(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="#6b4a2c" stroke-width="5" stroke-linecap="round" fill="none"><ellipse cx="0" cy="2" rx="20" ry="4" fill="#000" stroke="none" opacity=".12"/><path d="M0 0V-40M0-26-16-44M0-34 14-52M0-20 12-32"/></g>';
  }
  function palm(x, y, s, lean) {
    lean = lean || 0;
    var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="2" rx="20" ry="4" fill="#000" opacity=".15"/><path d="M0 0Q' + (4 + lean) + ' -40 ' + lean + ' -80" stroke="#9b6a3a" stroke-width="9" fill="none" stroke-linecap="round"/>';
    [-60, -30, 0, 30, 60].forEach(function (a) { o += '<path transform="translate(' + lean + ' -80) rotate(' + (a + lean) + ')" d="M0 0Q30-30 46 8Q22-12 0 0Z" fill="#2fa84f"/><path transform="translate(' + lean + ' -80) rotate(' + (a + lean + 180) + ') scale(.01)" d="M0 0" />'; });
    return o + '<circle cx="' + lean + '" cy="-78" r="5" fill="#7a4a1e"/></g>';
  }
  function eye(x, y, r, look) {
    look = look || 0;
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * 1.15) + '" fill="#fff"/><circle cx="' + (x + look) + '" cy="' + (y + 1) + '" r="' + (r * .68) + '" fill="#5a3418"/><circle cx="' + (x + look) + '" cy="' + (y + 1) + '" r="' + (r * .34) + '" fill="#1b0f08"/><circle cx="' + (x + look - r * .22) + '" cy="' + (y - r * .22) + '" r="' + (r * .22) + '" fill="#fff"/>';
  }
  function elephant(x, y, s, flip) {
    var i = "e" + (uid++);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')"><defs>' + rg(i, "#b9c6e0", "#7d8db5") + '</defs>' +
      '<ellipse cx="0" cy="2" rx="46" ry="8" fill="#000" opacity=".18"/>' +
      '<rect x="-34" y="-26" width="16" height="28" rx="7" fill="#7d8db5"/><rect x="14" y="-26" width="16" height="28" rx="7" fill="#7d8db5"/>' +
      '<ellipse cx="0" cy="-42" rx="44" ry="30" fill="url(#' + i + ')"/>' +
      '<rect x="-24" y="-26" width="16" height="28" rx="7" fill="#9aa9cc"/><rect x="2" y="-26" width="16" height="28" rx="7" fill="#9aa9cc"/>' +
      '<circle cx="-36" cy="-52" r="22" fill="url(#' + i + ')"/>' +
      '<ellipse cx="-22" cy="-52" rx="13" ry="19" fill="#c9a3b8" opacity=".85"/><ellipse cx="-22" cy="-52" rx="9" ry="14" fill="#e9bfd0"/>' +
      '<circle cx="-50" cy="-56" r="19" fill="url(#' + i + ')"/>' +
      '<path d="M-60-48Q-76-40-72-22Q-70-12-62-14" stroke="#8e9ec6" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      '<path d="M-56-40Q-68-34-70-30" stroke="#fff6dd" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      eye(-52, -60, 5.5, -1) + '<path d="M-56-50Q-52-47-48-50" stroke="#5a6690" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M42-44Q56-46 52-30" stroke="#7d8db5" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
  }
  function bird(x, y, s, c1, c2, rot) {
    var i = "b" + (uid++);
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + s + ')"><defs>' + rg(i, c1, c2) + '</defs>' +
      '<path d="M-10 0Q-26-18-34-8Q-22-2-14 6Z" fill="' + c2 + '"/><path d="M6-4Q20-26 30-16Q20-8 12 2Z" fill="' + c2 + '"/>' +
      '<ellipse cx="0" cy="4" rx="17" ry="12" fill="url(#' + i + ')"/><circle cx="14" cy="-4" r="10" fill="url(#' + i + ')"/>' +
      '<path d="M22-4 31 0 22 2Z" fill="#ffb02e"/>' + eye(16, -6, 4.2, 1) + '<path d="M-17 6-26 12-18 12Z" fill="' + c2 + '"/></g>';
  }
  function pebble(x, y, s) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (4 * s) + '" ry="' + (3 * s) + '" fill="#8a6a4a"/><ellipse cx="' + (x - s) + '" cy="' + (y - s) + '" rx="' + s + '" ry="' + (s * .7) + '" fill="#c8a982"/>';
  }
  function camel(x, y, s, flip) {
    var i = "c" + (uid++);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')"><defs>' + rg(i, "#f1cf94", "#cf9d57") + '</defs>' +
      '<ellipse cx="0" cy="2" rx="42" ry="7" fill="#000" opacity=".15"/>' +
      '<rect x="-30" y="-34" width="9" height="36" rx="4" fill="#c58f4a"/><rect x="18" y="-34" width="9" height="36" rx="4" fill="#c58f4a"/>' +
      '<ellipse cx="0" cy="-48" rx="38" ry="22" fill="url(#' + i + ')"/><ellipse cx="-10" cy="-72" rx="14" ry="14" fill="url(#' + i + ')"/><ellipse cx="14" cy="-70" rx="12" ry="12" fill="url(#' + i + ')"/>' +
      '<rect x="-24" y="-34" width="9" height="36" rx="4" fill="#dcae6c"/><rect x="8" y="-34" width="9" height="36" rx="4" fill="#dcae6c"/>' +
      '<path d="M-30-56Q-48-70-52-96" stroke="#e2b673" stroke-width="13" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="-56" cy="-100" rx="14" ry="10" fill="#e8c183"/><ellipse cx="-66" cy="-97" rx="7" ry="6" fill="#f3d9aa"/>' + eye(-54, -104, 4.5, -1) +
      '<path d="M-50-112 -48-120-44-112Z" fill="#c58f4a"/><path d="M-66-95Q-62-92-58-95" stroke="#8a5a2a" stroke-width="2" fill="none" stroke-linecap="round"/></g>';
  }
  function person(x, y, s, o) {
    o = o || {};
    var i = "p" + (uid++), skin = o.skin || "#f0b98e", cloth = o.cloth || "#e24b4b", hair = o.hair || "#2b1a12";
    var r = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><defs>' + rg(i, "#ffe0c2", skin) + g(i + "c", cloth, o.cloth2 || "#b52e2e") + '</defs>' +
      '<ellipse cx="0" cy="2" rx="22" ry="5" fill="#000" opacity=".15"/>' +
      '<rect x="-12" y="-22" width="9" height="24" rx="4" fill="#3b4a8a"/><rect x="3" y="-22" width="9" height="24" rx="4" fill="#3b4a8a"/>' +
      '<path d="M-17-24Q-18-52 0-54Q18-52 17-24Z" fill="url(#' + i + 'c)"/>' +
      '<path d="M-17-48Q-30-36-26-28" stroke="url(#' + i + 'c)" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M17-48Q30-36 26-28" stroke="url(#' + i + 'c)" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      '<circle cx="-26" cy="-27" r="5" fill="' + skin + '"/><circle cx="26" cy="-27" r="5" fill="' + skin + '"/>';
    if (o.faceless) {
      r += '<circle cx="0" cy="-74" r="26" fill="#fff6c8" opacity=".5"/><circle cx="0" cy="-74" r="19" fill="#fffbe0"/><circle cx="-6" cy="-80" r="6" fill="#fff"/>';
    } else {
      r += '<circle cx="0" cy="-72" r="19" fill="url(#' + i + ')"/><circle cx="-19" cy="-70" r="4" fill="' + skin + '"/><circle cx="19" cy="-70" r="4" fill="' + skin + '"/>' +
        (o.head || '<path d="M-20-72Q-22-94 0-92Q22-94 20-72Q14-84 0-82Q-14-84-20-72Z" fill="' + hair + '"/>') +
        eye(-7, -71, 4.6) + eye(7, -71, 4.6) + '<path d="M-12-79Q-7-82-3-79M3-79Q7-82 12-79" stroke="' + hair + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<circle cx="-12" cy="-63" r="3.5" fill="#ff8f80" opacity=".55"/><circle cx="12" cy="-63" r="3.5" fill="#ff8f80" opacity=".55"/>' +
        (o.sad ? '<path d="M-5-58Q0-62 5-58" stroke="#8a3a2a" stroke-width="2" fill="none" stroke-linecap="round"/>' : '<path d="M-6-60Q0-54 6-60Z" fill="#8a2a2a"/><path d="M-4-58Q0-56 4-58" stroke="#fff" stroke-width="1.6" fill="none"/>');
    }
    return r + (o.extra || '') + '</g>';
  }
  function ship(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><defs>' + g("sh", "#c98a4a", "#8a5428") + '</defs>' +
      '<rect x="-2" y="-92" width="5" height="62" fill="#6b4020"/><path d="M3-90Q44-60 3-34Z" fill="#fff6dc"/><path d="M-2-86Q-34-60-2-38Z" fill="#ffd77a"/>' +
      '<path d="M-60-34H64Q54 0 30 8H-34Q-54 0-60-34Z" fill="url(#sh)"/><path d="M-56-26H60" stroke="#e8b878" stroke-width="3"/>' +
      '<circle cx="-30" cy="-12" r="5" fill="#ffe9a8" stroke="#6b4020" stroke-width="2"/><circle cx="0" cy="-12" r="5" fill="#ffe9a8" stroke="#6b4020" stroke-width="2"/><circle cx="30" cy="-12" r="5" fill="#ffe9a8" stroke="#6b4020" stroke-width="2"/></g>';
  }
  function waves(y, c1, c2) {
    var o = '';
    for (var k = 0; k < 3; k++) {
      o += '<path d="M0 ' + (y + k * 22) + 'Q25 ' + (y + k * 22 - 14) + ' 50 ' + (y + k * 22) + 'T100 ' + (y + k * 22) + 'T150 ' + (y + k * 22) + 'T200 ' + (y + k * 22) + 'T250 ' + (y + k * 22) + 'T300 ' + (y + k * 22) + 'T350 ' + (y + k * 22) + 'T400 ' + (y + k * 22) + 'V260H0Z" fill="' + (k % 2 ? c2 : c1) + '" opacity="' + (0.75 + k * .1) + '"/>';
    }
    return o;
  }
  function mountain(x, y, w, h, c1, c2, doors) {
    var i = "m" + (uid++);
    var o = '<defs>' + g(i, c1, c2) + '</defs><path d="M' + (x - w) + ' ' + y + 'L' + (x - w * .2) + ' ' + (y - h) + 'L' + (x + w * .1) + ' ' + (y - h * .85) + 'L' + (x + w) + ' ' + y + 'Z" fill="url(#' + i + ')"/>';
    if (doors) doors.forEach(function (d) { o += '<path d="M' + (d[0] - 9) + ' ' + d[1] + 'V' + (d[1] - 14) + 'Q' + d[0] + ' ' + (d[1] - 28) + ' ' + (d[0] + 9) + ' ' + (d[1] - 14) + 'V' + d[1] + 'Z" fill="#5a3a22"/>'; });
    return o;
  }
  function palace(x, y, s) {
    var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><defs>' + g("pl", "#ffe9a8", "#e0b24a") + '</defs>' +
      '<rect x="-70" y="-70" width="140" height="70" fill="url(#pl)"/><path d="M-80-70H80L60-90H-60Z" fill="#c78a22"/>';
    for (var k = -50; k <= 50; k += 25) o += '<rect x="' + (k - 6) + '" y="-68" width="12" height="68" fill="#fff2c4"/><rect x="' + (k - 6) + '" y="-68" width="4" height="68" fill="#fff"/>';
    o += '<path d="M-14 0V-30Q0-48 14-30V0Z" fill="#6a3a14"/><rect x="-50" y="-96" width="10" height="8" fill="#e0b24a"/><rect x="40" y="-96" width="10" height="8" fill="#e0b24a"/></g>';
    return o;
  }
  function swirl(x, y, s, c) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="' + c + '" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"><path d="M-40 0Q-20-18 0-6T40-4"/><path d="M-30 14Q-10 0 12 10T46 8"/><path d="M-46-14Q-26-28-6-18T30-20"/></g>';
  }
  function glow(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff6a8" opacity=".25"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * .62) + '" fill="#fff6a8" opacity=".35"/>';
  }
  function heart(x, y, s, c) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 8C-14-2-12-14-5-14 0-14 0-8 0-8 0-8 0-14 5-14 12-14 14-2 0 8Z" fill="' + c + '"/>';
  }
  function flower(x, y, c) {
    return '<g transform="translate(' + x + ' ' + y + ')"><circle cx="0" cy="-5" r="4" fill="' + c + '"/><circle cx="5" cy="0" r="4" fill="' + c + '"/><circle cx="0" cy="5" r="4" fill="' + c + '"/><circle cx="-5" cy="0" r="4" fill="' + c + '"/><circle r="3" fill="#ffd54a"/></g>';
  }
  function kid(x, y, s, girl) {
    var i = "k" + (uid++);
    var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><defs>' + rg(i, "#ffd8b0", "#efae7e") + '</defs>' +
      '<path d="M-26 0Q-28-26 0-28Q28-26 26 0Z" fill="' + (girl ? "#f78ab4" : "#e8312f") + '"/>';
    if (girl) o += '<circle cx="24" cy="-58" r="12" fill="#2b1a12"/>';
    o += '<circle cx="0" cy="-52" r="28" fill="url(#' + i + ')"/><circle cx="-28" cy="-50" r="6" fill="#efae7e"/><circle cx="28" cy="-50" r="6" fill="#efae7e"/>';
    o += girl ? '<path d="M-29-52Q-32-82 0-80Q32-82 29-52Q24-66 0-66Q-24-66-29-52Z" fill="#2b1a12"/><path d="M14-78 30-84 28-70Z" fill="#ff5fa2"/><path d="M42-84 28-70 40-70Z" fill="#ff5fa2"/><circle cx="29" cy="-76" r="3" fill="#ff8cc0"/>' :
      '<path d="M-30-52Q-36-86-10-84Q0-92 14-84Q36-84 30-52Q26-68 10-70Q-8-62-30-52Z" fill="#1e120c"/><circle cx="-18" cy="-80" r="8" fill="#1e120c"/><circle cx="0" cy="-86" r="9" fill="#1e120c"/><circle cx="18" cy="-80" r="8" fill="#1e120c"/>';
    o += eye(-10, -52, 7) + eye(10, -52, 7) + '<path d="M-17-63Q-10-68-3-63M3-63Q10-68 17-63" stroke="#2b1a12" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="-17" cy="-40" r="5" fill="#ff7f70" opacity=".5"/><circle cx="17" cy="-40" r="5" fill="#ff7f70" opacity=".5"/>' +
      '<path d="M-9-38Q0-26 9-38Z" fill="#8a2a2a"/><path d="M-6-37Q0-34 6-37" stroke="#fff" stroke-width="2.4" fill="none"/></g>';
    return o;
  }

  /* ---------- المشاهد ---------- */
  var S = {};
  S.cover = function () {
    return sky("cv", "#7fd6ff", "#d8f6ff", 190, "#7ed957", "#3fae4a") + sun(330, 50, 24) + cloud(70, 50, 1) + cloud(220, 36, .7) +
      hill(90, 190, 140, 50, "#6fcf6a", "#3fae4a") + hill(330, 192, 140, 40, "#8fe06a", "#4fb84a") + tree(350, 200, 1, ["#6fe07a", "#2fa84f"], "#ff7a59") +
      palm(40, 205, .8, 6) + flower(120, 235, "#ff6f91") + flower(250, 240, "#ffd54a") + flower(300, 232, "#ff6f91") +
      kid(150, 246, 1.05, false) + kid(235, 246, 1.0, true) + star(200, 40, 1.4) + star(260, 80, 1) + star(120, 90, 1);
  };
  S.fil1 = function () {
    return sky("f1", "#ffd9a0", "#fff3d8", 180, "#e9c37a", "#c99a50") + sun(310, 60, 26, "#ffb347") + cloud(80, 50, 1, "#fff") +
      mountain(60, 182, 130, 60, "#c4a46c", "#a98349") + mountain(340, 182, 120, 50, "#d2b07a", "#b58c52") +
      palm(30, 215, .9, -5) + elephant(150, 230, 1.35, false) + elephant(270, 220, 1.1, false) +
      '<path d="M120 150 120 100 150 110 120 124" fill="#e24b4b"/><rect x="118" y="96" width="3" height="60" fill="#6b4020"/>';
  };
  S.fil2 = function () {
    var o = sky("f2", "#8fd3ff", "#e6f7ff", 190, "#e9c37a", "#c99a50") + sun(60, 50, 22) + cloud(300, 44, 1) + cloud(180, 70, .6) +
      elephant(110, 238, 1.3, false) + elephant(270, 236, 1.2, true);
    [[70, 80, 1, -15], [150, 50, .9, 10], [230, 90, 1.1, -5], [300, 60, .9, 15], [190, 120, .8, 0], [110, 125, .85, -10]].forEach(function (b, k) {
      o += bird(b[0], b[1], b[2], k % 2 ? "#ffe066" : "#7fe0a0", k % 2 ? "#f0a81c" : "#2fa86a", b[3]);
    });
    return o + pebble(105, 150, 1.4) + pebble(235, 160, 1.4) + pebble(170, 180, 1.2) + pebble(292, 150, 1.3);
  };
  S.fil3 = function () {
    return sky("f3", "#9fe0ff", "#f0fbff", 180, "#82dc6a", "#46b04a") + sun(200, 56, 28) + cloud(70, 50, 1) + cloud(320, 60, .8) +
      hill(100, 190, 130, 40, "#78d56a", "#46b04a") + hill(310, 190, 130, 40, "#8fe06a", "#4fb84a") +
      tree(60, 235, 1.1, ["#6fe07a", "#2fa84f"], "#ff7a59") + tree(340, 235, 1.1, ["#6fe07a", "#2fa84f"], "#ffb02e") +
      kid(165, 250, 1, false) + kid(235, 250, 1, true) + bird(200, 120, 1.1, "#ffe066", "#f0a81c", 0) + heart(130, 110, 1.4, "#ff6f91") + heart(275, 120, 1.2, "#ff6f91");
  };
  S.ukh1 = function () {
    return sky("u1", "#9fd8ff", "#fff3d8", 190, "#8fdc72", "#4fb84a") + sun(60, 50, 22) + cloud(300, 50, 1) + hill(320, 195, 130, 40, "#78d56a", "#46b04a") +
      person(120, 238, 1.1, { cloth: "#33a8e0", cloth2: "#1b79b0" }) + person(190, 244, 1.2, { cloth: "#34c07a", cloth2: "#1d8f56", skin: "#d9a074" }) +
      person(262, 238, 1.1, { cloth: "#f0a020", cloth2: "#c27a0a", skin: "#e3ab82" }) + glow(190, 120, 80) + heart(190, 90, 2, "#ff6f91") + star(120, 60, 1.3) + star(270, 70, 1.3) + star(190, 40, 1.6);
  };
  S.ukh2 = function () {
    return sky("u2", "#5a6a9a", "#a9b5d6", 190, "#6f8a5a", "#4a6a40") + cloud(80, 50, 1.2, "#7a86ac") + cloud(300, 40, 1, "#8a96bc") +
      person(110, 240, 1.15, { cloth: "#4a4f6a", cloth2: "#2e3248", sad: true, skin: "#d9a074" }) + person(300, 240, 1.15, { cloth: "#4a4f6a", cloth2: "#2e3248", sad: true }) +
      person(200, 244, 1.3, { cloth: "#34c07a", cloth2: "#1d8f56" }) + glow(200, 130, 74) + star(200, 50, 1.6) + star(160, 80, 1) + star(240, 80, 1);
  };
  S.ukh3 = function () {
    return sky("u3", "#9fd8ff", "#fff9de", 190, "#8fdc72", "#4fb84a") + sun(200, 56, 28) + cloud(70, 56, 1) + cloud(330, 60, .8) +
      tree(60, 240, 1.2, ["#6fe07a", "#2fa84f"], "#ff7a59") + tree(340, 240, 1.2, ["#6fe07a", "#2fa84f"], "#ffb02e") +
      '<path d="M120 235Q200 200 280 235" stroke="#5ec8ff" stroke-width="14" fill="none" stroke-linecap="round"/>' +
      person(170, 244, 1, { cloth: "#33a8e0", cloth2: "#1b79b0" }) + person(232, 244, 1, { cloth: "#34c07a", cloth2: "#1d8f56", skin: "#d9a074" }) +
      heart(130, 130, 1.6, "#ff6f91") + heart(270, 130, 1.6, "#ff6f91") + star(200, 100, 1.8);
  };
  S.gan1 = function () {
    var o = sky("g1", "#9fe0ff", "#f0fbff", 170, "#82dc6a", "#46b04a") + sun(330, 50, 22) + cloud(80, 50, 1);
    o += tree(70, 220, 1.3, ["#6fe07a", "#2fa84f"], "#ff4f5e") + tree(160, 225, 1.3, ["#6fe07a", "#2fa84f"], "#ffb02e") + tree(250, 220, 1.3, ["#6fe07a", "#2fa84f"], "#ff4f9a") + tree(340, 225, 1.3, ["#6fe07a", "#2fa84f"], "#ffd54a");
    return o + flower(40, 245, "#ff6f91") + flower(210, 250, "#ffd54a") + flower(300, 248, "#ff6f91") + flower(120, 252, "#fff");
  };
  S.gan2 = function () {
    return sky("g2", "#1e2a6a", "#5a64b0", 180, "#4a7a50", "#2f5a38") + moon(320, 50, 20) + star(60, 40, 1) + star(140, 70, 1.3) + star(220, 36, 1) + star(260, 90, 1.2) + star(100, 110, 1) +
      bare(60, 225, 1.3) + bare(150, 232, 1.3) + bare(250, 226, 1.3) + bare(340, 232, 1.3) + glow(200, 150, 70) + cloud(200, 130, .9, "#fff6d8") +
      '<g transform="translate(180 110)" fill="#f2d98a" opacity=".9"><path d="M0 0l6 6M20 0l-6 6" stroke="#f2d98a" stroke-width="2"/></g>';
  };
  S.gan3 = function () {
    return sky("g3", "#ffe0b0", "#fff4dc", 180, "#c9a470", "#a47e4c") + sun(60, 54, 22, "#ffb347") + cloud(300, 50, 1) +
      bare(70, 222, 1.2) + bare(330, 226, 1.2) +
      person(130, 248, 1.15, { cloth: "#e8a030", cloth2: "#b37410", sad: true }) + person(200, 252, 1.25, { cloth: "#3b8ae0", cloth2: "#1f5fb0", sad: true, skin: "#d9a074" }) + person(270, 248, 1.15, { cloth: "#a05ae0", cloth2: "#7a34b8", sad: true, skin: "#e3ab82" }) +
      '<path d="M150 150Q170 138 190 150" stroke="#6b4a2c" stroke-width="2" fill="none"/>';
  };
  S.gan4 = function () {
    return sky("g4", "#ffe9a8", "#fffbe8", 180, "#c9a470", "#a47e4c") + sun(200, 50, 26, "#ffcf4a") + cloud(60, 60, 1) + cloud(340, 50, .8) +
      bare(60, 224, 1.2) + bare(340, 228, 1.2) +
      person(150, 248, 1.2, { cloth: "#e8a030", cloth2: "#b37410" }) + person(250, 248, 1.2, { cloth: "#3b8ae0", cloth2: "#1f5fb0", skin: "#d9a074" }) +
      glow(200, 130, 80) + star(150, 100, 1.5) + star(250, 100, 1.5) + heart(200, 130, 2, "#ff6f91") + flower(100, 252, "#ff6f91") + flower(300, 250, "#ffd54a");
  };
  S.mus1 = function () {
    return sky("m1", "#2a3a8a", "#8f9ee0", 190, "#caa56a", "#9a7442") + star(50, 40, 1.2) + star(130, 60, 1) + star(280, 40, 1.3) + star(350, 80, 1) + moon(60, 90, 16) +
      mountain(80, 192, 130, 80, "#8f6a44", "#6a4828") + mountain(330, 192, 130, 70, "#9a7448", "#6f4c2a") +
      glow(200, 150, 90) + person(200, 244, 1.5, { cloth: "#f2f2f2", cloth2: "#c9d4e8", faceless: true }) + cloud(200, 60, .8, "#fff6c8");
  };
  S.mus2 = function () {
    return sky("m2", "#9fe0ff", "#f0fbff", 190, "#e9c37a", "#c99a50") + sun(340, 50, 22) + cloud(70, 56, 1) +
      palace(300, 200, 1.3) + palm(40, 220, 1, 4) +
      person(120, 244, 1.4, { cloth: "#f2f2f2", cloth2: "#c9d4e8", faceless: true }) + glow(120, 150, 60) +
      '<path d="M170 170Q200 150 230 170" stroke="#ffb02e" stroke-width="3" fill="none" stroke-dasharray="4 6"/>';
  };
  S.mus3 = function () {
    return sky("m3", "#ffd9a0", "#fff1d0", 190, "#e9c37a", "#c99a50") + sun(60, 50, 22, "#ffb347") + cloud(330, 56, 1) +
      palace(110, 205, 1.3) +
      person(250, 246, 1.5, { cloth: "#6a3aa8", cloth2: "#4a2278", head: '<path d="M-22-74Q-24-100 0-98Q24-100 22-74L22-58H14V-76H-14V-58H-22Z" fill="#2a63c8"/><path d="M-22-86H22M-22-80H22" stroke="#ffd54a" stroke-width="3"/><rect x="-14" y="-98" width="28" height="6" fill="#ffd54a"/>' }) + star(250, 90, 0.01) +
      '<path d="M310 190 330 160 350 190Z" fill="#e0b24a"/>';
  };
  S.mus4 = function () {
    return sky("m4", "#8fd3ff", "#e6f7ff", 190, "#e9c37a", "#c99a50") + sun(200, 56, 30) + cloud(70, 56, 1) + cloud(330, 60, .8) +
      '<path d="M0 200Q100 180 200 200T400 200V260H0Z" fill="#f4d68a" opacity=".6"/>' + star(200, 150, 1.8) + star(130, 160, 1.2) + star(270, 160, 1.2) +
      glow(200, 150, 90) + '<path d="M150 190Q200 130 250 190" stroke="#ffd54a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M160 190Q200 145 240 190" stroke="#ff8f6f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M170 190Q200 160 230 190" stroke="#6fd0ff" stroke-width="5" fill="none" stroke-linecap="round"/>';
  };
  S.tha1 = function () {
    return sky("t1", "#ffd9a0", "#fff3d8", 190, "#e9c37a", "#c99a50") + sun(330, 54, 24, "#ffb347") + cloud(70, 56, 1) +
      mountain(110, 196, 150, 120, "#d9a86a", "#b07e44", [[70, 190], [110, 170], [150, 190], [100, 140], [130, 140]]) + mountain(320, 196, 120, 80, "#c99a5a", "#a07040", [[300, 190], [340, 186]]) +
      person(220, 248, 1.1, { cloth: "#ffd54a", cloth2: "#e0a81c", skin: "#d9a074" }) + person(270, 248, 1.0, { cloth: "#e88aa0", cloth2: "#c05a78", skin: "#e3ab82" });
  };
  S.tha2 = function () {
    return sky("t2", "#9fe0ff", "#f4fcff", 190, "#e9c37a", "#c99a50") + sun(60, 50, 22) + cloud(300, 50, 1) +
      mountain(340, 196, 110, 70, "#d9a86a", "#b07e44", [[330, 190]]) +
      camel(190, 236, 1.1, false) + person(90, 246, 1.4, { cloth: "#f2f2f2", cloth2: "#c9d4e8", faceless: true }) + glow(90, 150, 56) +
      '<path d="M258 238Q270 214 282 238Z" fill="#5ec8ff"/><path d="M246 242H294" stroke="#3a9fd8" stroke-width="5" stroke-linecap="round"/>';
  };
  S.tha3 = function () {
    return sky("t3", "#aab4cf", "#e8ecf6", 190, "#caa070", "#9a7442") + cloud(80, 56, 1.2, "#8a93b0") + cloud(300, 46, 1, "#99a2bd") +
      mountain(320, 196, 120, 80, "#bf9660", "#8f6a40", [[300, 190]]) + camel(150, 238, 1.1, false) + camel(280, 244, .8, true) +
      person(60, 248, 1.2, { cloth: "#f2f2f2", cloth2: "#c9d4e8", faceless: true }) + glow(60, 160, 50) + star(210, 80, 1.6);
  };
  S.ad1 = function () {
    var o = sky("a1", "#9fe0ff", "#f0fbff", 190, "#ecd08a", "#cfa95a") + sun(330, 50, 24) + cloud(80, 56, 1);
    [70, 130, 190, 250, 310].forEach(function (x, k) {
      o += '<rect x="' + (x - 14) + '" y="' + (100 + (k % 2) * 20) + '" width="28" height="' + (96 - (k % 2) * 20) + '" fill="#f6dcA0"/><rect x="' + (x - 14) + '" y="' + (100 + (k % 2) * 20) + '" width="9" height="' + (96 - (k % 2) * 20) + '" fill="#fff2c8"/><path d="M' + (x - 18) + ' ' + (100 + (k % 2) * 20) + 'H' + (x + 18) + 'L' + x + ' ' + (80 + (k % 2) * 20) + 'Z" fill="#e8883a"/>';
    });
    return o + palm(30, 240, 1.1, 5) + palm(375, 242, 1.1, -5) + person(190, 248, 1.0, { cloth: "#33a8e0", cloth2: "#1b79b0" });
  };
  S.ad2 = function () {
    return sky("a2", "#8a96b8", "#d4daea", 190, "#c9a870", "#9a7442") + cloud(80, 56, 1.2, "#7a86a8") + cloud(300, 40, 1, "#8a96b8") +
      palm(70, 240, 1.2, 22) + palm(330, 244, 1.2, -24) + palm(200, 236, 1, 18) +
      swirl(120, 90, 1.4, "#fff") + swirl(280, 120, 1.4, "#fff") + swirl(200, 170, 1.6, "#eef3ff") + swirl(60, 160, 1, "#fff");
  };
  S.nuh1 = function () {
    return sky("n1", "#9fd8ff", "#fff3d8", 190, "#8fdc72", "#4fb84a") + sun(330, 50, 24) + cloud(80, 56, 1) + hill(90, 192, 120, 40, "#78d56a", "#46b04a") +
      person(110, 246, 1.5, { cloth: "#f2f2f2", cloth2: "#c9d4e8", faceless: true }) + glow(110, 150, 56) +
      person(220, 248, 1.0, { cloth: "#e8a030", cloth2: "#b37410" }) + person(270, 250, 1.0, { cloth: "#3b8ae0", cloth2: "#1f5fb0", skin: "#d9a074" }) + person(320, 248, 1.0, { cloth: "#34c07a", cloth2: "#1d8f56", skin: "#e3ab82" });
  };
  S.nuh2 = function () {
    return sky("n2", "#8a9ac0", "#d4def0", 150, "#3a9ad8", "#1b5fa8") + cloud(80, 50, 1.3, "#7a8ab0") + cloud(300, 40, 1.1, "#8a9ac0") +
      '<g stroke="#cfe8ff" stroke-width="2" opacity=".6"><path d="M40 70l-6 18M100 90l-6 18M170 70l-6 18M240 90l-6 18M310 70l-6 18M360 100l-6 18"/></g>' +
      waves(150, "#2f86c8", "#4aa4e0") + ship(200, 190, 1.2) + waves(205, "#3a95d4", "#59b0ea");
  };
  S.nuh3 = function () {
    return sky("n3", "#9fe0ff", "#f4fcff", 190, "#3a9ad8", "#1b5fa8") + sun(330, 50, 24) + cloud(70, 56, 1) + cloud(220, 46, .8) +
      waves(180, "#4aa4e0", "#6cc0f0") + ship(190, 214, 1.3) + waves(228, "#59b0ea", "#7ccaf5") + star(110, 100, 1.4) + star(290, 110, 1.2) + heart(190, 84, 1.6, "#ff6f91");
  };
  S.dua1 = function () {
    return sky("d1", "#ffe0f0", "#fff4fa", 190, "#8fdc72", "#4fb84a") + sun(330, 50, 22, "#ffcf4a") + cloud(80, 56, 1) +
      '<defs>' + g("hs", "#ffe9a8", "#e0b24a") + '</defs><rect x="250" y="150" width="90" height="62" fill="url(#hs)"/><path d="M240 150 295 100 350 150Z" fill="#e8883a"/><rect x="284" y="178" width="22" height="34" fill="#8a5a34"/>' +
      tree(60, 235, 1.2, ["#6fe07a", "#2fa84f"], "#ff7a59") +
      person(170, 248, 1.5, { cloth: "#ff8fb8", cloth2: "#d95a8a", faceless: true }) + glow(170, 150, 56) + heart(110, 120, 1.5, "#ff6f91") + heart(230, 100, 1.2, "#ff6f91") + star(200, 70, 1.6);
  };
  S.dua2 = function () {
    return sky("d2", "#e6f0ff", "#fffaf0", 190, "#8fdc72", "#4fb84a") + sun(60, 50, 22) + cloud(320, 56, 1) +
      tree(330, 238, 1.2, ["#6fe07a", "#2fa84f"], "#ffb02e") + tree(60, 238, 1.2, ["#6fe07a", "#2fa84f"], "#ff4f5e") +
      person(200, 250, 1.5, { cloth: "#b79af0", cloth2: "#8a68d0", faceless: true }) + glow(200, 150, 60) + flower(120, 250, "#ff6f91") + flower(290, 252, "#ffd54a") + heart(200, 70, 1.6, "#ff6f91") + star(140, 90, 1.3) + star(260, 90, 1.3);
  };
  S.jinn1 = function () {
    var o = sky("j1", "#1b2160", "#4a54b0", 200, "#3a6a50", "#254a38") + moon(320, 50, 22) + star(50, 40, 1.2) + star(120, 70, 1) + star(200, 35, 1.4) + star(250, 90, 1) + star(70, 110, 1);
    o += palm(60, 235, 1.2, 4) + palm(350, 238, 1.2, -4);
    [[150, 120, "#b57aff"], [230, 100, "#6fe0ff"], [290, 150, "#ff8fd8"], [190, 160, "#8ff0b0"]].forEach(function (p, k) {
      o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="26" fill="' + p[2] + '" opacity=".25"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" fill="' + p[2] + '"/><circle cx="' + (p[0] - 4) + '" cy="' + (p[1] - 4) + '" r="4" fill="#fff" opacity=".8"/>';
    });
    return o + '<g fill="#ffe27a" opacity=".9"><path d="M150 210q10-18 25 0z"/></g><path d="M170 220 200 200 230 220V240H170Z" fill="#f6e3a8"/><path d="M200 200V240" stroke="#c9a24a" stroke-width="3"/>';
  };
  S.jinn2 = function () {
    return sky("j2", "#2a3080", "#6a74c8", 200, "#3a6a50", "#254a38") + moon(60, 50, 20) + star(150, 50, 1.4) + star(250, 40, 1.2) + star(340, 90, 1.3) +
      '<path d="M170 210 200 190 230 210V240H170Z" fill="#f6e3a8"/><path d="M200 190V240" stroke="#c9a24a" stroke-width="3"/>' + glow(200, 150, 80) + star(200, 120, 2.4) +
      [[110, 150, "#b57aff"], [290, 140, "#6fe0ff"], [150, 100, "#ff8fd8"], [250, 100, "#8ff0b0"]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="22" fill="' + p[2] + '" opacity=".28"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + p[2] + '"/>' + heart(p[0], p[1] - 24, 1, "#ff6f91"); }).join("");
  };

  /* ---------- القصص ---------- */
  var STORIES = [
    { id: "fil", title: "أصحاب الفيل", icon: "fil2", color: "#ff9f43", yt: "SMDEeb5qhBc", pages: [
      { sc: "fil1", t: "جاء جيش كبير ومعه فيل. وكان في قلوبهم مكر وشر، وأرادوا أن يؤذوا الناس.", v: [105, 1, 2] },
      { sc: "fil2", t: "فأرسل الله عليهم طيرًا كثيرة، ترميهم بحجارة صغيرة.", v: [105, 3, 4] },
      { sc: "fil3", t: "ففشل مكرهم، وصاروا مثل ورق الزرع الذي أكلته الدواب. الله قوي، وهو يحمي من يشاء.", v: [105, 5, 5], l: "الله أقوى من كل أحد." }
    ] },
    { id: "jan", title: "أصحاب الجنة", icon: "gan1", color: "#34c759", yt: "jGAnjCeMxN0", pages: [
      { sc: "gan1", t: "كان لناس بستان جميل مليء بالثمار. وقرروا أن يقطفوا ثماره في الصباح، ونسوا أن يقولوا: إن شاء الله.", v: [68, 17, 18] },
      { sc: "gan2", t: "وفي الليل، وهم نائمون، جاء على البستان أمر من الله فأصبح يابسًا.", v: [68, 19, 20] },
      { sc: "gan3", t: "ذهبوا في الصباح وهم يتحدثون بصوت منخفض، حتى لا يدخل البستان فقير. فلما رأوه قالوا: لقد ضللنا الطريق! بل نحن محرومون.", v: [68, 23, 27] },
      { sc: "gan4", t: "قال أعدلهم: ألم أقل لكم سبّحوا الله؟ فقالوا: سبحان ربنا، إنا كنا ظالمين. وتابوا ورجعوا إلى الله.", v: [68, 28, 32], l: "نشكر الله ونقول: إن شاء الله، ونعطي الفقير." }
    ] },
    { id: "mus", title: "موسى وفرعون", icon: "mus1", color: "#4aa8ff", pages: [
      { sc: "mus1", t: "نادى الله موسى عليه السلام في الوادي المقدس طُوى.", v: [79, 15, 16] },
      { sc: "mus2", t: "وقال له: اذهب إلى فرعون فقد تكبّر وظلم، وقل له بلطف: هل تريد أن تتطهّر وأدلّك على ربك فتخافه؟", v: [79, 17, 19] },
      { sc: "mus3", t: "لكن فرعون كذّب وعصى، وجمع الناس وقال: أنا ربكم الأعلى.", v: [79, 21, 24] },
      { sc: "mus4", t: "فأخذه الله وعاقبه. وفي ذلك عبرة لمن يخاف الله.", v: [79, 25, 26], l: "الله وحده هو ربنا. لا نتكبّر على أحد." }
    ] },
    { id: "tha", title: "ثمود وناقة الله", icon: "tha2", color: "#e0894a", pages: [
      { sc: "tha1", t: "كان قوم ثمود يقطعون الصخر في الجبال والوادي ويبنون بيوتهم.", v: [89, 9, 9] },
      { sc: "tha2", t: "وقال لهم رسول الله: هذه ناقة الله، فدعوها تشرب ولا تؤذوها.", v: [91, 13, 13] },
      { sc: "tha3", t: "لكنهم كذّبوه وآذوا الناقة. فأخذهم الله بذنبهم.", v: [91, 14, 14], l: "لا نؤذي أحدًا، ونسمع كلام الرسل." }
    ] },
    { id: "ad", title: "قوم عاد", icon: "ad1", color: "#c77dff", pages: [
      { sc: "ad1", t: "كان قوم عاد أقوياء، وبنوا بناءً عاليًا بأعمدة كبيرة، لم يُخلق مثلهم في البلاد.", v: [89, 6, 8] },
      { sc: "ad2", t: "وأما عاد فأهلكهم الله بريح شديدة قوية.", v: [69, 6, 6], l: "القوة كلها من الله، فنشكره." }
    ] },
    { id: "nuh", title: "نوح وقومه", icon: "nuh2", color: "#2fb6c9", pages: [
      { sc: "nuh1", t: "أرسل الله نوحًا عليه السلام إلى قومه ليقول لهم: اعبدوا الله، وخافوه، وأطيعوني.", v: [71, 1, 3] },
      { sc: "nuh2", t: "وفاض الماء كثيرًا جدًّا. وحملنا نوحًا ومن معه في السفينة.", v: [69, 11, 11] },
      { sc: "nuh3", t: "وجعل الله ذلك تذكرة لنا، ليتذكّر الناس وتسمع الأذن الواعية.", v: [69, 12, 12], l: "نسمع الكلام الطيب ونطيع الله." }
    ] },
    { id: "ukh", title: "أصحاب الأخدود", icon: "ukh1", color: "#ff6b81", pages: [
      { sc: "ukh1", t: "كان هناك ناس مؤمنون يحبون الله وحده، ولا يعبدون أحدًا غيره.", v: [85, 8, 9] },
      { sc: "ukh2", t: "وكان ناس آخرون يؤذون المؤمنين، لا لشيء إلا لأنهم آمنوا بالله العزيز الحميد. لكن المؤمنين ثبتوا على إيمانهم.", v: [85, 8, 8] },
      { sc: "ukh3", t: "والله يرى كل شيء. وللذين آمنوا وعملوا الصالحات جنات تجري من تحتها الأنهار.", v: [85, 11, 11], l: "نثبت على إيماننا مهما حصل." }
    ] },
    { id: "asy", title: "امرأة فرعون ومريم", icon: "dua1", color: "#f78ab4", pages: [
      { sc: "dua1", t: "ضرب الله مثلًا للمؤمنين: امرأة فرعون. آمنت بالله، ودعت ربها أن يبني لها بيتًا في الجنة.", v: [66, 11, 11] },
      { sc: "dua2", t: "ومريم ابنة عمران، صدّقت بكلمات ربها وكتبه، وكانت من المطيعين لله.", v: [66, 12, 12], l: "ندعو الله دائمًا، ونطيعه." }
    ] },
    { id: "jin", title: "الجن يسمعون القرآن", icon: "jinn1", color: "#7c6cf0", pages: [
      { sc: "jinn1", t: "استمع جماعة من الجن إلى القرآن. فقالوا: سمعنا قرآنًا عجيبًا.", v: [72, 1, 1] },
      { sc: "jinn2", t: "قالوا: إنه يدلّ على الطريق الصحيح، فآمنا به، ولن نعبد مع ربنا أحدًا.", v: [72, 2, 2], l: "القرآن كتاب عظيم يهدي إلى الخير." }
    ] }
  ];

  function svg(name) {
    return '<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img">' + S[name]() + '</svg>';
  }
  function verseText(v) {
    var a = [], i;
    for (i = v[1]; i <= v[2]; i++) a.push(VERSES[v[0]][i]);
    var ref = "سورة " + NAMES[v[0]] + " : " + (v[1] === v[2] ? v[1] : v[1] + " - " + v[2]);
    return { text: "﴿ " + a.join(" ") + " ﴾", ref: ref };
  }

  /* ---------- فيديو القصة (يوتيوب، تحميل متأخر) ---------- */
  function videoBlock(s) {
    return '<div class="st-video" data-yt="' + s.yt + '">' +
      '<div class="st-video-t">' + (s.ytT === "tilawa" ? "\ud83c\udfa7 تلاوة السورة" : "\ud83c\udfac فيديو القصة") + '</div>' +
      '<button class="st-video-play" id="st-yt-play"><span class="st-yt-ico">\u25b6</span> شغّل الفيديو</button>' +
      '<div class="st-video-note" id="st-yt-note">' + (s.ytT === "tilawa"
        ? "تلاوة السورة من يوتيوب ومحتاجة إنترنت. القصة والآيات شغالين من غير نت."
        : "الفيديو من يوتيوب ومحتاج إنترنت. القصة كلها شغالة من غير نت.") + '</div>' +
      '<a class="st-video-link" href="https://www.youtube.com/watch?v=' + s.yt + '" target="_blank" rel="noopener">افتحه في يوتيوب \u2197</a>' +
      '</div>';
  }
  function wireVideo(root) {
    var vp = root.querySelector("#st-yt-play");
    if (!vp) return;
    vp.onclick = function () {
      var box = root.querySelector(".st-video");
      var note = root.querySelector("#st-yt-note");
      if (!box) return;
      if (navigator.onLine === false) {
        note.textContent = "مفيش نت دلوقتي. الفيديو هيشتغل أول ما النت يرجع، والقصة شغالة عادي \ud83d\udc4d";
        note.className = "st-video-note bad";
        return;
      }
      var id = box.getAttribute("data-yt");
      var frame = document.createElement("div");
      frame.className = "st-video-frame";
      frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
        '?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="فيديو القصة" loading="lazy" allowfullscreen ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"></iframe>';
      box.insertBefore(frame, box.firstChild);
      vp.remove();
      note.textContent = "لو الفيديو مش ظاهر، اضغط «افتحه في يوتيوب» تحت.";
      note.className = "st-video-note";
    };
  }

  /* ---------- الواجهة ---------- */
  function openStories(container, branchArg) {
    var root = typeof container === "string" ? document.querySelector(container) : container;
    if (!root) return;
    var cur = null, page = 0, branch = branchArg || "color";
    function tabsHTML() {
      return '<div class="st-tabs"><button class="st-tab' + (branch === "color" ? " on" : "") + '" data-b="color">قصص ملوّنة</button>' +
        '<button class="st-tab' + (branch === "video" ? " on" : "") + '" data-b="video">قصص فيديوهات</button></div>';
    }
    function wireTabs() {
      Array.prototype.forEach.call(root.querySelectorAll(".st-tab"), function (b) {
        b.onclick = function () { branch = b.getAttribute("data-b"); cur = null; page = 0; home(); };
      });
    }
    function home() {
      cur = null;
      if (branch === "video") return videoHome();
      var h = '<div class="st-wrap">' + tabsHTML() + '<div class="st-grid">';
      STORIES.forEach(function (s, i) {
        h += '<button class="st-card" data-i="' + i + '" style="--c:' + s.color + '"><span class="st-thumb">' + svg(s.icon) + '</span><span class="st-name">' + s.title + '</span></button>';
      });
      root.innerHTML = h + '</div></div>';
      wireTabs();
      Array.prototype.forEach.call(root.querySelectorAll(".st-card"), function (b) {
        b.onclick = function () { cur = +b.getAttribute("data-i"); page = 0; reader(); };
      });
      root.scrollTop = 0;
    }
    var DUR = { fil: "٣:٣٦", jan: "٨:١٦" };
    function videoHome() {
      var h = '<div class="st-wrap">' + tabsHTML() + '<p class="st-sub">فيديوهات قصص القرآن. اختر فيديو!</p><div class="st-grid">';
      STORIES.forEach(function (s, i) {
        if (!s.yt) return;
        h += '<button class="st-card vid-card" data-i="' + i + '" style="--c:' + s.color + '">' +
          '<span class="st-thumb">' + svg(s.icon) + '</span>' +
          '<span class="st-name">' + s.title + '</span>' +
          '<span class="vid-dur">▶ ' + (DUR[s.id] || "") + '</span></button>';
      });
      root.innerHTML = h + '</div></div>';
      wireTabs();
      Array.prototype.forEach.call(root.querySelectorAll(".st-card"), function (b) {
        b.onclick = function () { cur = +b.getAttribute("data-i"); videoPage(); };
      });
      root.scrollTop = 0;
    }
    function videoPage() {
      var s = STORIES[cur], off = (typeof navigator !== "undefined" && navigator.onLine === false);
      var body = off
        ? '<div class="vid-offline">⚠️ مفيش إنترنت دلوقتي. وصّل النت وشغّل الفيديو.</div>'
        : '<div class="st-video-frame" id="st-yt-frame"></div>';
      root.innerHTML = '<div class="st-wrap st-read" style="--c:' + s.color + '">' +
        '<div class="st-top"><button class="st-back" aria-label="رجوع">فيديوهات ›</button><span class="st-title">' + s.title + '</span></div>' +
        '<div class="st-pic">' + svg(s.pages[0].sc) + '</div>' + body +
        '<a class="st-video-link" href="https://www.youtube.com/watch?v=' + s.yt + '" target="_blank" rel="noopener">افتحه في يوتيوب ↗</a>' +
        '</div>';
      root.querySelector(".st-back").onclick = function () { cur = null; home(); };
      var fr = root.querySelector("#st-yt-frame");
      if (fr) fr.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + s.yt +
        '?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="' + s.title +
        '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
      root.scrollTop = 0;
    }
    function reader() {
      var s = STORIES[cur], p = s.pages[page], last = page === s.pages.length - 1, v = verseText(p.v);
      var dots = "";
      s.pages.forEach(function (_, k) { dots += '<i class="' + (k === page ? "on" : "") + '"></i>'; });
      root.innerHTML = '<div class="st-wrap st-read" style="--c:' + s.color + '">' +
        '<div class="st-top"><button class="st-back" aria-label="رجوع">القصص ›</button><span class="st-title">' + s.title + '</span></div>' +
        '<div class="st-pic">' + svg(p.sc) + '</div><div class="st-dots">' + dots + '</div>' +
        '<div class="st-text">' + p.t + '</div>' +
        '<div class="st-verse"><div class="st-ayah">' + v.text + '</div><div class="st-ref">' + v.ref + '</div></div>' +
        (last && p.l ? '<div class="st-lesson">⭐ ماذا نتعلّم؟ ' + p.l + '</div>' : '') +
        '<div class="st-nav"><button class="st-prev"' + (page === 0 ? " disabled" : "") + '>السابق</button><button class="st-next">' + (last ? "انتهت القصة ✓" : "التالي") + '</button></div></div>';
      wireVideo(root);
      root.querySelector(".st-back").onclick = home;
      root.querySelector(".st-prev").onclick = function () { if (page > 0) { page--; reader(); } };
      root.querySelector(".st-next").onclick = function () { if (!last) { page++; reader(); } else home(); };
      root.scrollTop = 0;
    }
    home();
    global.storiesGo = function (b) { branch = b || "color"; cur = null; page = 0; home(); };
  }
  global.openStories = openStories;
  global.__stories = { STORIES: STORIES, VERSES: VERSES };
})(window);
