const menager={name: "מנהל", password: "258258", adress: "בלז 11 בניברק", phone: "0556743388", email: "mk6184490@gmail.com"};

const users = [
    {name: "מיכל", email: "michal.l100@gmail.com", phone: "0501234567", password: "pPass123"},
    {name: "דניאל", email: "dani.k200@gmail.com", phone: "0522345678", password: "pPass124"},
    {name: "שירה", email: "shira.m300@gmail.com", phone: "0533456789", password: "pPass125"},
    {name: "יוסי", email: "yossi.b400@gmail.com", phone: "0544567890", password: "pPass126"},
    {name: "תמר", email: "tamar.s500@gmail.com", phone: "0555678901", password: "pPass127"},
    {name: "אלון", email: "alon.g600@gmail.com", phone: "0586789012", password: "pPass128"},
    {name: "נועה", email: "noa.d700@gmail.com", phone: "0507890123", password: "pPass129"},
    {name: "איתי", email: "itai.v800@gmail.com", phone: "0528901234", password: "pPass130"},
    {name: "יעל", email: "yael.c900@gmail.com", phone: "0539012345", password: "pPass131"},
    {name: "עומר", email: "omer.z110@gmail.com", phone: "0540123456", password: "pPass132"},
    {name: "מיה", email: "maya.f220@gmail.com", phone: "0551234567", password: "pPass133"},
    {name: "אריאל", email: "ariel.h330@gmail.com", phone: "0582345678", password: "pPass134"},
    {name: "נעמה", email: "naama.k440@gmail.com", phone: "0503456789", password: "pPass135"},
    {name: "יובל", email: "yuval.p550@gmail.com", phone: "0524567890", password: "pPass136"},
    {name: "שרה", email: "sara.r660@gmail.com", phone: "0535678901", password: "pPass137"},
    {name: "דוד", email: "david.t770@gmail.com", phone: "0546789012", password: "pPass138"},
    {name: "רוני", email: "roni.w880@gmail.com", phone: "0557890123", password: "pPass139"},
    {name: "עידו", email: "ido.a990@gmail.com", phone: "0588901234", password: "pPass140"},
    {name: "הדס", email: "hadas.e101@gmail.com", phone: "0509012345", password: "pPass141"},
    {name: "אורן", email: "oren.y202@gmail.com", phone: "0520123456", password: "pPass142"}
];




const products = {
    apartments: [
        {
            id: 1,
            name: "דירת שלושה חדרים מוארת",
            description: "דירה מקסימה ומשופצת בשכונה שקטה, קרובה לפארק ולתחבורה ציבורית.",
            seler: { name: "מיכל", password: "pPass123" },
            price: "1650000",
            img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=500",
            status: "w",
            date: "2026-01-15"
        },
        {
            id: 2,
            name: "פנטהאוז מפואר עם מרפסת",
            description: "פנטהאוז 5 חדרים מרווח עם נוף פתוח, מטבח מעצבים וסלון ענקי.",
            seler: { name: "דניאל", password: "pPass124" },
            price: "3200000",
            img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=500",
            status: "a",
            date: "2026-02-10"
        },
        {
            id: 3,
            name: "דירת גן מקסימה",
            description: "4 חדרים עם גינה ירוקה ומטופחת, יציאה ישירה מהסלון.",
            seler: { name: "שירה", password: "pPass125" },
            price: "2450000",
            img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=500",
            status: "r",
            date: "2026-03-01"
        },
        {
            id: 4,
            name: "דירת 2 חדרים קומפקטית",
            description: "מתאימה לזוגות צעירים או להשקעה, ממוקמת במרכז העיר.",
            seler: { name: "יוסי", password: "pPass126" },
            price: "1200000",
            img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=500",
            status: "s",
            date: "2026-03-12"
        },
        {
            id: 5,
            name: "דירת סטודיו מודרנית",
            description: "מעוצבת בסגנון מינימליסטי, מרוהטת באופן מלא, מוכנה לכניסה.",
            seler: { name: "תמר", password: "pPass127" },
            price: "980000",
            img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=500",
            status: "a",
            date: "2026-04-05"
        },
        {
            id: 6,
            name: "דירת דופלקס 6 חדרים",
            description: "דופלקס מרווח, יחידת הורים נפרדת, שני חניונים תת-קרקעיים.",
            seler: { name: "אלון", password: "pPass128" },
            price: "3800000",
            img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500",
            status: "w",
            date: "2026-04-18"
        },
        {
            id: 7,
            name: "דירת 4 חדרים עורפית",
            description: "שקטה במיוחד, פונה לגינה פנימית, שופצה מהיסוד לפני שנה.",
            seler: { name: "נועה", password: "pPass129" },
            price: "2100000",
            img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=500",
            status: "r",
            date: "2026-05-02"
        },
        {
            id: 8,
            name: "דירת יוקרה במגדל",
            description: "קומה גבוהה, שומר 24/7, חדר כושר ובריכה בבניין.",
            seler: { name: "איתי", password: "pPass130" },
            price: "4500000",
            img: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?q=80&w=500",
            status: "s",
            date: "2026-05-20"
        },
        {
            id: 9,
            name: "דירה שמורה ופרונטלית",
            description: "3.5 חדרים מרווחים, תקרות גבוהות, המון אור טבעי.",
            seler: { name: "יעל", password: "pPass131" },
            price: "1850000",
            img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=500",
            status: "a",
            date: "2026-06-01"
        },
        {
            id: 10,
            name: "דירת 5 חדרים חדשה",
            description: "מבניין מקבלן, לא גרו בה מעולם, מפרט טכני עשיר ואיכותי.",
            seler: { name: "עומר", password: "pPass132" },
            price: "2900000",
            img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=500",
            status: "w",
            date: "2026-06-14"
        },
        {
            id: 11,
            name: "דירת 3 חדרים בבניין מתוחזק",
            description: "מעלית, חניה רשומה בטאבו, קרובה למרכזי קניות.",
            seler: { name: "מיה", password: "pPass133" },
            price: "1550000",
            img: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=500",
            status: "r",
            date: "2026-06-25"
        },
        {
            id: 12,
            name: "דירת גג ייחודית",
            description: "זכויות גג מוצמדות, פוטנציאל אדיר להרחבה, נוף לים.",
            seler: { name: "אריאל", password: "pPass134" },
            price: "2750000",
            img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=500",
            status: "s",
            date: "2026-07-01"
        },
        {
            id: 13,
            name: "דירת 4 חדרים משופצת",
            description: "אינסטלציה וחשמל חדשים, ריצוף גרניט פורצלן, מזגנים בכל חדר.",
            seler: { name: "נעמה", password: "pPass135" },
            price: "2250000",
            img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=500",
            status: "a",
            date: "2026-07-10"
        },
        {
            id: 14,
            name: "דירת קרקע 3 חדרים",
            description: "נגישות מלאה, ללא מדרגות, חצר קטנה ומקסימה בכניסה.",
            seler: { name: "יובל", password: "pPass136" },
            price: "1720000",
            img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=500",
            status: "w",
            date: "2026-01-20"
        },
        {
            id: 15,
            name: "דירת 2.5 חדרים שמורה",
            description: "מתאימה מאוד להשקעה, שוכרים קיימים המעוניינים להישאר.",
            seler: { name: "שרה", password: "pPass137" },
            price: "1350000",
            img: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=500",
            status: "r",
            date: "2026-02-18"
        },
        {
            id: 16,
            name: "דירת 5 חדרים מרווחת",
            description: "סלון ענק, פינת אוכל מוגדרת, מחסן צמוד בקומה.",
            seler: { name: "דוד", password: "pPass138" },
            price: "2680000",
            img: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=500",
            status: "s",
            date: "2026-03-22"
        },
        {
            id: 17,
            name: "דירת 3 חדרים עורפית ושקטה",
            description: "נוף פתוח לירוק, חניה מקורה, בניין בוטיק קטן.",
            seler: { name: "רוני", password: "pPass139" },
            price: "1690000",
            img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=500",
            status: "a",
            date: "2026-04-11"
        },
        {
            id: 18,
            name: "פנטהאוז 4 חדרים יחיד בקומה",
            description: "פרטיות מוחלטת, מרפסת היקפית של 80 מ\"ר, נוף פנורמי.",
            seler: { name: "עידו", password: "pPass140" },
            price: "3500000",
            img: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=500",
            status: "w",
            date: "2026-05-15"
        },
        {
            id: 19,
            name: "דירת 4 חדרים קלאסית",
            description: "חלוקה מצוינת של החלל, חדרים גדולים, קרובה לבתי ספר.",
            seler: { name: "הדס", password: "pPass141" },
            price: "1990000",
            img: "https://images.unsplash.com/photo-1560448075-bb485b067a53?q=80&w=500",
            status: "r",
            date: "2026-06-08"
        },
        {
            id: 20,
            name: "דירת מיני פנטהאוז",
            description: "מרפסת שמש גדולה, מטבח מודרני, סלון רחב ידיים.",
            seler: { name: "אורן", password: "pPass142" },
            price: "2850000",
            img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=500",
            status: "s",
            date: "2026-07-04"
        }
    ],
    vehicles: [
        {
            id: 21,
            name: "רכב משפחתי שמור",
            description: "קילומטראז' נמוך, טיפולים במוסך מורשה בלבד, ללא תאונות.",
            seler: { name: "מיכל", password: "pPass123" },
            price: "65000",
            img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=500",
            status: "a",
            date: "2026-01-08"
        },
        {
            id: 22,
            name: "רכב פנאי שטח (ג'יפון)",
            description: "מנוע חזק, תיבת הילוכים אוטומטית, מערכות בטיחות מתקדמות.",
            seler: { name: "דניאל", password: "pPass124" },
            price: "115000",
            img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=500",
            status: "w",
            date: "2026-02-01"
        },
        {
            id: 23,
            name: "מכונית עירונית קומפקטית",
            description: "חסכונית בדלק, קלה לחניה, מצוינת לנסיעות יומיות בעיר.",
            seler: { name: "שירה", password: "pPass125" },
            price: "42000",
            img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=500",
            status: "r",
            date: "2026-02-28"
        },
        {
            id: 24,
            name: "רכב יוקרה ספורטיבי",
            description: "ריפודי עור, גג נפתח, חוויית נהיגה יוצאת דופן, שמור בקנאות.",
            seler: { name: "יוסי", password: "pPass126" },
            price: "185000",
            img: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=500",
            status: "s",
            date: "2026-03-15"
        },
        {
            id: 25,
            name: "רכב חשמלי חדיש",
            description: "טווח נסיעה גדול, טעינה מהירה, אפס זיהום אוויר, טכנולוגיה מתקדמת.",
            seler: { name: "תמר", password: "pPass127" },
            price: "140000",
            img: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=500",
            status: "a",
            date: "2026-04-02"
        },
        {
            id: 26,
            name: "רכב היברידי חסכוני",
            description: "שילוב מושלם בין מנוע בנזין לחשמלי, צריכת דלק מופחתת.",
            seler: { name: "אלון", password: "pPass128" },
            price: "88000",
            img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=500",
            status: "w",
            date: "2026-04-22"
        },
        {
            id: 27,
            name: "מסחרית קלה למשא",
            description: "תא מטען מרווח, מצוין לעסקים קטנים, מטופלת ומתוחזקת.",
            seler: { name: "נועה", password: "pPass129" },
            price: "55000",
            img: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?q=80&w=500",
            status: "r",
            date: "2026-05-11"
        },
        {
            id: 28,
            name: "רכב 7 מקומות למשפחה",
            description: "כיסאות מתקפלים, מרווח פנימי ענק, מושלם למשפחות ברוכות ילדים.",
            seler: { name: "איתי", password: "pPass130" },
            price: "95000",
            img: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=500",
            status: "s",
            date: "2026-05-29"
        },
        {
            id: 29,
            name: "מכונית סדאן אלגנטית",
            description: "נסיעה שקטה ונינוחה, תא מטען גדול, מערכת שמע איכותית.",
            seler: { name: "יעל", password: "pPass131" },
            price: "72000",
            img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=500",
            status: "a",
            date: "2026-06-03"
        },
        {
            id: 30,
            name: "ג'יפ 4X4 לשטח",
            description: "מוכן למסלולים קשים, מוגבה, מיגון גחון מלא, צמיגי שטח חדשים.",
            seler: { name: "עומר", password: "pPass132" },
            price: "130000",
            img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=500",
            status: "w",
            date: "2026-06-18"
        },
        {
            id: 31,
            name: "קבריולה פתוחה",
            description: "גג בד מתקפל חשמלית, צבע אדום מרהיב, שמורה בתוך מוסך מקורה.",
            seler: { name: "מיה", password: "pPass133" },
            price: "110000",
            img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=500",
            status: "r",
            date: "2026-06-30"
        },
        {
            id: 32,
            name: "רכב ספורט קומפקטי",
            description: "הנאה מנהיגה, אחיזת כביש מעולה, שמור ללא שיפורים.",
            seler: { name: "אריאל", password: "pPass134" },
            price: "99000",
            img: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=500",
            status: "s",
            date: "2026-07-08"
        },
        {
            id: 33,
            name: "רכב מנהלים יוקרתי",
            description: "גימור ברמה הגבוהה ביותר, מושבי חימום, נסיעה רכה ואיכותית.",
            seler: { name: "נעמה", password: "pPass135" },
            price: "160000",
            img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=500",
            status: "a",
            date: "2026-01-11"
        },
        {
            id: 34,
            name: "רכב קטן ואמין",
            description: "מצב מכני מעולה, טסט לשנה שלמה, מצבר חדש.",
            seler: { name: "יובל", password: "pPass136" },
            price: "28000",
            img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=500",
            status: "w",
            date: "2026-02-14"
        },
        {
            id: 35,
            name: "קרוסאובר משפחתי",
            description: "עיצוב מודרני, תא נוסעים רחב, בקרת שיוט אדפטיבית.",
            seler: { name: "שרה", password: "pPass137" },
            price: "105000",
            img: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=500",
            status: "r",
            date: "2026-03-05"
        },
        {
            id: 36,
            name: "רכב מסחרי סגור",
            description: "דלתות הזזה צדדיות, מתאים להובלות קלות וציוד עבודה.",
            seler: { name: "דוד", password: "pPass138" },
            price: "48000",
            img: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?q=80&w=500",
            status: "s",
            date: "2026-04-12"
        },
        {
            id: 37,
            name: "מכונית קלאסית שמורה",
            description: "דגם אספנות מתוחזק ברמה הגבוהה ביותר, חלקי חילוף מקוריים.",
            seler: { name: "רוני", password: "pPass139" },
            price: "125000",
            img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=500",
            status: "a",
            date: "2026-05-01"
        },
        {
            id: 38,
            name: "רכב משפחתי יד ראשונה",
            description: "קילומטראז' נמוך מאוד, נהג יחיד, נשמר תמיד בחניה מקורה.",
            seler: { name: "עידו", password: "pPass140" },
            price: "79000",
            img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=500",
            status: "w",
            date: "2026-05-25"
        },
        {
            id: 39,
            name: "רכב שטח קומפקטי",
            description: "הנעה 4X4, מתאים לטיולי סוף שבוע ולעיר.",
            seler: { name: "הדס", password: "pPass141" },
            price: "82000",
            img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=500",
            status: "r",
            date: "2026-06-19"
        },
        {
            id: 40,
            name: "מכונית טורבו ספורטיבית",
            description: "מנוע חזק ומהיר, חישוקי סגולה קלה, שמורה ללא שריטות.",
            seler: { name: "אורן", password: "pPass142" },
            price: "135000",
            img: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=500",
            status: "s",
            date: "2026-07-12"
        }
    ],
    furnitures: [
        {
            id: 41,
            name: "ספת סלון פינתית",
            description: "ספה נוחה ורחבה מבד איכותי, דוחה נוזלים, בצבע אפור מודרני.",
            seler: { name: "מיכל", password: "pPass123" },
            price: "3200",
            img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=500",
            status: "w",
            date: "2026-01-05"
        },
        {
            id: 42,
            name: "שולחן אוכל מעץ מלא",
            description: "שולחן מסיבי ונפתח כולל 6 כסאות תואמים, במצב מעולה.",
            seler: { name: "דניאל", password: "pPass124" },
            price: "2800",
            img: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?q=80&w=500",
            status: "a",
            date: "2026-01-22"
        },
        {
            id: 43,
            name: "מיטה זוגית עם ארגז מצעים",
            description: "כוללת מזרן אורתופדי איכותי, ראש מיטה מרופד בבד קטיפה.",
            seler: { name: "שירה", password: "pPass125" },
            price: "2100",
            img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=500",
            status: "r",
            date: "2026-02-12"
        },
        {
            id: 44,
            name: "ארון בגדים 4 דלתות",
            description: "ארון הזזה גדול עם מראה מרכזית, מדפים רחבים ומגירות אחסון.",
            seler: { name: "יוסי", password: "pPass126" },
            price: "1800",
            img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=500",
            status: "s",
            date: "2026-03-04"
        },
        {
            id: 45,
            name: "כורסת טלוויזיה מפנקת",
            description: "כורסה מתכווננת חשמלית עם הדום לרגליים, עור מלא.",
            seler: { name: "תמר", password: "pPass127" },
            price: "1200",
            img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=500",
            status: "a",
            date: "2026-03-29"
        },
        {
            id: 46,
            name: "שידת צד מעוצבת",
            description: "שידת עץ קטנה עם מגירה, מתאימה לצד המיטה או לסלון.",
            seler: { name: "אלון", password: "pPass128" },
            price: "350",
            img: "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?q=80&w=500",
            status: "w",
            date: "2026-04-09"
        },
        {
            id: 47,
            name: "מזנון לסלון מעץ אלון",
            description: "עיצוב כפרי נקי, אחסון רב, כולל תאים למכשירי מדיה.",
            seler: { name: "נועה", password: "pPass129" },
            price: "1450",
            img: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=500",
            status: "r",
            date: "2026-04-30"
        },
        {
            id: 48,
            name: "ספת תלת-מושבית",
            description: "ריפוד בד נעים למגע, כריות גב נשלפות, מצב כחדש.",
            seler: { name: "איתי", password: "pPass130" },
            price: "1900",
            img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=500",
            status: "s",
            date: "2026-05-18"
        },
        {
            id: 49,
            name: "שולחן עבודה משרדי",
            description: "שולחן רחב עם מעבר לבלים, כולל שידת מגירות על גלגלים.",
            seler: { name: "יעל", password: "pPass131" },
            price: "750",
            img: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=500",
            status: "a",
            date: "2026-06-02"
        },
        {
            id: 50,
            name: "כיסא משרדי ארגונומי",
            description: "תמיכה מלאה לגב התחתון, ידיות מתכווננות, רשת נושמת.",
            seler: { name: "עומר", password: "pPass132" },
            price: "500",
            img: "https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?q=80&w=500",
            status: "w",
            date: "2026-06-15"
        },
        {
            id: 51,
            name: "כוננית ספרים גבוהה",
            description: "5 מדפים חזקים, מתאימה לספרים חפצי נוי, צבע לבן.",
            seler: { name: "מיה", password: "pPass133" },
            price: "400",
            img: "https://images.unsplash.com/photo-1594620302200-9a762244a156?q=80&w=500",
            status: "r",
            date: "2026-06-28"
        },
        {
            id: 52,
            name: "סט 2 שולחנות קפה לסלון",
            description: "שולחנות עגולים בגדלים שונים שנכנסים אחד תחת השני, משלב עץ ומתכת.",
            seler: { name: "אריאל", password: "pPass134" },
            price: "600",
            img: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=500",
            status: "s",
            date: "2026-07-05"
        },
        {
            id: 53,
            name: "מיטת יחיד מעץ אורן",
            description: "כוללת מזרן יחיד במצב מעולה, מתאימה לחדרי ילדים.",
            seler: { name: "נעמה", password: "pPass135" },
            price: "650",
            img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=500",
            status: "a",
            date: "2026-01-19"
        },
        {
            id: 54,
            name: "ארון נעליים קומפקטי",
            description: "מכיל עד 15 זוגות נעליים, עיצוב דק שאינו תופס מקום במסדרון.",
            seler: { name: "יובל", password: "pPass136" },
            price: "250",
            img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=500",
            status: "w",
            date: "2026-02-08"
        },
        {
            id: 55,
            name: "אי מטבח נייד",
            description: "משטח עבודה מעץ בוצ'ר, כולל מדפים תחתוניים וגלגלים עם בלם.",
            seler: { name: "שרה", password: "pPass137" },
            price: "900",
            img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=500",
            status: "r",
            date: "2026-03-17"
        },
        {
            id: 56,
            name: "כיסאות בר מעוצבים (זוג)",
            description: "כיסאות בר גבוהים עם רגלי מתכת ומושב מרופד.",
            seler: { name: "דוד", password: "pPass138" },
            price: "450",
            img: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=500",
            status: "s",
            date: "2026-04-14"
        },
        {
            id: 57,
            name: "מיטת נוער נפתחת",
            description: "מיטת חבר נפתחת + שתי מגירות אחסון גדולות למצעים.",
            seler: { name: "רוני", password: "pPass139" },
            price: "1100",
            img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=500",
            status: "a",
            date: "2026-05-09"
        },
        {
            id: 58,
            name: "שידת טואלט עם מראה",
            description: "שידת איפור מעוצבת, כוללת 3 מגירות אחסון ומראה עגולה תואמת.",
            seler: { name: "עידו", password: "pPass140" },
            price: "850",
            img: "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?q=80&w=500",
            status: "w",
            date: "2026-05-27"
        },
        {
            id: 59,
            name: "ספת נוער נפתחת למיטה",
            description: "פתרון מצוין לאירוח, נפתחת בקלות למיטה זוגית, בד רחיץ.",
            seler: { name: "הדס", password: "pPass141" },
            price: "950",
            img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=500",
            status: "r",
            date: "2026-06-21"
        },
        {
            id: 60,
            name: "ספסל אחסון לכניסה",
            description: "ספסל ישיבה מעץ כולל מקום לנעליים וציוד מתחת למדף.",
            seler: { name: "אורן", password: "pPass142" },
            price: "380",
            img: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=500",
            status: "s",
            date: "2026-07-11"
        }
    ],
    electronics: [
        {
            id: 61,
            name: "טלוויזיה חכמה 55 אינץ'",
            description: "מסך 4K UHD, מערכת הפעלה מתקדמת, איכות תמונה מרהיבה.",
            seler: { name: "מיכל", password: "pPass123" },
            price: "1600",
            img: "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=500",
            status: "r",
            date: "2026-01-09"
        },
        {
            id: 62,
            name: "מחשב נייד חזק",
            description: "מעבד דור מתקדם, 16GB RAM, דיסק מהיר 512GB SSD, מתאים לעבודה וללימודים.",
            seler: { name: "דניאל", password: "pPass124" },
            price: "2700",
            img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=500",
            status: "s",
            date: "2026-01-27"
        },
        {
            id: 63,
            name: "מקרר 4 דלתות חדשני",
            description: "נפח גדול, נירוסטה מוברשת, טכנולוגיית קירור שקטה וחסכונית.",
            seler: { name: "שירה", password: "pPass125" },
            price: "3400",
            img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=500",
            status: "a",
            date: "2026-02-15"
        },
        {
            id: 64,
            name: "מכונת כביסה 8 ק\"ג",
            description: "פתרון קדמי, תוכניות כביסה מהירות, דירוג אנרגטי A.",
            seler: { name: "יוסי", password: "pPass126" },
            price: "1100",
            img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=500",
            status: "w",
            date: "2026-03-08"
        },
        {
            id: 65,
            name: "סמארטפון מתקדם",
            description: "מסך גדול, מצלמה איכותית ביותר, נפח אחסון 128GB, שמור עם מגן מסך.",
            seler: { name: "תמר", password: "pPass127" },
            price: "1800",
            img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=500",
            status: "r",
            date: "2026-03-24"
        },
        {
            id: 66,
            name: "טאבלט 10 אינץ'",
            description: "מסך איכותי, מעולה לצפייה בסרטונים וקריאה, כולל כיסוי מגן.",
            seler: { name: "אלון", password: "pPass128" },
            price: "750",
            img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=500",
            status: "s",
            date: "2026-04-16"
        },
        {
            id: 67,
            name: "מדיח כלים רחב",
            description: "עמידה בחיסכון במים, תוכנית קצרה של 30 דקות, שקט במיוחד.",
            seler: { name: "נועה", password: "pPass129" },
            price: "1250",
            img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=500",
            status: "a",
            date: "2026-05-04"
        },
        {
            id: 68,
            name: "רמקול בלוטוס נייד",
            description: "סאונד עוצמתי, עמיד למים, סוללה חזקה שמחזיקה עד 12 שעות עבודה.",
            seler: { name: "איתי", password: "pPass130" },
            price: "300",
            img: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=500",
            status: "w",
            date: "2026-05-22"
        },
        {
            id: 69,
            name: "שואב אבק רובוטי",
            description: "מיפוי חכם של הבית, אפשרות לשטיפה, שליטה מלאה דרך אפליקציה.",
            seler: { name: "יעל", password: "pPass131" },
            price: "950",
            img: "https://images.unsplash.com/photo-1558317374-067fb5f30001?q=80&w=500",
            status: "r",
            date: "2026-06-07"
        },
        {
            id: 70,
            name: "מיקרוגל דיגיטלי",
            description: "נפח 25 ליטר, תוכניות הפשרה אוטומטיות, מראה נקי מנירוסטה.",
            seler: { name: "עומר", password: "pPass132" },
            price: "280",
            img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?q=80&w=500",
            status: "s",
            date: "2026-06-23"
        },
        {
            id: 71,
            name: "תנור אפייה בנוי (Built-in)",
            description: "תוכניות טורבו מרובות, ניקוי עצמי, כולל תבניות ורשתות מקוריות.",
            seler: { name: "מיה", password: "pPass133" },
            price: "1150",
            img: "https://images.unsplash.com/photo-1590794056226-77ef3a6c4743?q=80&w=500",
            status: "a",
            date: "2026-07-02"
        },
        {
            id: 72,
            name: "מכונת קפה אוטומטית",
            description: "כותשת פולים טריים, מקציף חלב מובנה, קלה לניקוי ותפעול.",
            seler: { name: "אריאל", password: "pPass134" },
            price: "1400",
            img: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?q=80&w=500",
            status: "w",
            date: "2026-07-13"
        },
        {
            id: 73,
            name: "מחשב נייח לגיימינג ועריכה",
            description: "כרטיס מסך חזק, מעבד עוצמתי, תאורת RGB, מריץ את כל התוכנות הכבדות.",
            seler: { name: "נעמה", password: "pPass135" },
            price: "3900",
            img: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=500",
            status: "r",
            date: "2026-01-17"
        },
        {
            id: 74,
            name: "מסך מחשב 27 אינץ'",
            description: "רזולוציה גבוהה, קצב רענון מהיר, עיצוב ללא שוליים.",
            seler: { name: "יובל", password: "pPass136" },
            price: "600",
            img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=500",
            status: "s",
            date: "2026-02-05"
        },
        {
            id: 75,
            name: "אוזניות אלחוטיות עם סינון רעשים",
            description: "איכות שמע יוצאת דופן, סינון רעשים אקטיבי, כולל מארז טעינה.",
            seler: { name: "שרה", password: "pPass137" },
            price: "450",
            img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500",
            status: "a",
            date: "2026-03-09"
        },
        {
            id: 76,
            name: "מייבש כביסה 7 ק\"ג",
            description: "מעבה (קונדנסור), תוכנית למניעת קמטים, עובד בצורה שקטה.",
            seler: { name: "דוד", password: "pPass138" },
            price: "900",
            img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=500",
            status: "w",
            date: "2026-04-01"
        },
        {
            id: 77,
            name: "מקרר משרדי קטן",
            description: "מתאים למשרד או לחדר שינה, כולל תא הקפאה קטן, חסכוני בחשמל.",
            seler: { name: "רוני", password: "pPass139" },
            price: "350",
            img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=500",
            status: "r",
            date: "2026-04-26"
        },
        {
            id: 78,
            name: "מקרן קול (Soundbar)",
            description: "כולל סאבוופר אלחוטי, מתחבר בבלוטוס או HDMI ARC, סאונד קולנועי.",
            seler: { name: "עידו", password: "pPass140" },
            price: "550",
            img: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=500",
            status: "s",
            date: "2026-05-14"
        },
        {
            id: 79,
            name: "שואב אבק אלחוטי ידני",
            description: "עוצמת שאיבה חזקה, סוללה נשלפת, מגיע עם מגוון מברשות לכל פינה.",
            seler: { name: "הדס", password: "pPass141" },
            price: "800",
            img: "https://images.unsplash.com/photo-1558317374-067fb5f30001?q=80&w=500",
            status: "a",
            date: "2026-06-11"
        },
        {
            id: 80,
            name: "מצלמה דיגיטלית מקצועית",
            description: "עדשה נשלפת, צילום וידאו ב-4K, כוללת תיק נשיאה וכרטיס זיכרון.",
            seler: { name: "אורן", password: "pPass142" },
            price: "2200",
            img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=500",
            status: "w",
            date: "2026-07-09"
        }
    ],
    tools: [
        {
            id: 81,
            name: "מקדחה נטענת 18V",
            description: "כוללת 2 סוללות ליתיום, מטען מהיר ומזגודת נשיאה קשיחה.",
            seler: { name: "מיכל", password: "pPass123" },
            price: "450",
            img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=500",
            status: "s",
            date: "2026-01-14"
        },
        {
            id: 82,
            name: "סט מפתחות ברגים שלם",
            description: "מגוון מידות מפלדה עמידה, מגיע בארגז ארגונית ממתכת.",
            seler: { name: "דניאל", password: "pPass124" },
            price: "220",
            img: "https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?q=80&w=500",
            status: "a",
            date: "2026-02-03"
        },
        {
            id: 83,
            name: "משור דיסק חשמלי",
            description: "כלי עוצמתי לחיתוך מתכת ואבן, כולל דיסקים להחלפה ומגן בטיחות.",
            seler: { name: "שירה", password: "pPass125" },
            price: "320",
            img: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?q=80&w=500",
            status: "w",
            date: "2026-02-21"
        },
        {
            id: 84,
            name: "ארגז כלים נייד על גלגלים",
            description: "מרווח במיוחד, עשוי פלסטיק קשיח ועמיד למכות, תאים מודולריים.",
            seler: { name: "יוסי", password: "pPass126" },
            price: "280",
            img: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?q=80&w=500",
            status: "r",
            date: "2026-03-11"
        },
        {
            id: 85,
            name: "סולם אלומיניום מתקפל",
            description: "קלה משקל, 4 שלבים, בטיחותית עם רגליות גומי למניעת החלקה.",
            seler: { name: "תמר", password: "pPass127" },
            price: "180",
            img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=500",
            status: "s",
            date: "2026-03-31"
        },
        {
            id: 86,
            name: "מכסחת דשא חשמלית",
            description: "רוחב כיסוח גדול, שק איסוף נשלף, מתאימה לגינות פרטיות.",
            seler: { name: "אלון", password: "pPass128" },
            price: "650",
            img: "https://images.unsplash.com/photo-1592417817098-8f3d6ef23a81?q=80&w=500",
            status: "a",
            date: "2026-04-19"
        },
        {
            id: 87,
            name: "מפתח אימפקט נטען",
            description: "מומנט פיתול גבוה, מיועד לסגירה ופתיחה של ברגים קשים.",
            seler: { name: "נועה", password: "pPass129" },
            price: "520",
            img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=500",
            status: "w",
            date: "2026-05-07"
        },
        {
            id: 88,
            name: "מכשיר שטיפה בלחץ מים (גרניק)",
            description: "לחץ חזק לניקוי חצרות, שטיפת רכבים ומשטחים חיצוניים.",
            seler: { name: "איתי", password: "pPass130" },
            price: "480",
            img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=500",
            status: "r",
            date: "2026-05-23"
        },
        {
            id: 89,
            name: "מלחם חשמלי מקצועי",
            description: "ערכה מלאה לחימום והלחמה, כוללת בדיל, מעמד וטיפים מתחלפים.",
            seler: { name: "יעל", password: "pPass131" },
            price: "110",
            img: "https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?q=80&w=500",
            status: "s",
            date: "2026-06-05"
        },
        {
            id: 90,
            name: "מלטשת סרט חשמלית",
            description: "להחלקת משטחי עץ רחבים, כוללת שקית לאיסוף אבק.",
            seler: { name: "עומר", password: "pPass132" },
            price: "290",
            img: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?q=80&w=500",
            status: "a",
            date: "2026-06-16"
        },
        {
            id: 91,
            name: "סט מברגים מדויקים",
            description: "ערכה מקיפה לתיקון אלקטרוניקה, שעונים ומכשירים סלולריים.",
            seler: { name: "מיה", password: "pPass133" },
            price: "90",
            img: "https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?q=80&w=500",
            status: "w",
            date: "2026-06-29"
        },
        {
            id: 92,
            name: "פטישון חשמלי עוצמתי",
            description: "עבודה בשלושה מצבים: קידוח, קידוח עם רטיטה, וסתתיבה. כולל מקדחים.",
            seler: { name: "אריאל", password: "pPass134" },
            price: "490",
            img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=500",
            status: "r",
            date: "2026-07-06"
        },
        {
            id: 93,
            name: "פלס לייזר היקפי",
            description: "מדויק ביותר, מקרין קווי לייזר ירוקים ל-360 מעלות, כולל חצובה.",
            seler: { name: "נעמה", password: "pPass135" },
            price: "380",
            img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=500",
            status: "s",
            date: "2026-01-28"
        },
        {
            id: 94,
            name: "מפוח עלים בנזין",
            description: "מנוע חזק, מתאים לניקוי חצרות גדולות, קל לתפעול ולחזקה.",
            seler: { name: "יובל", password: "pPass136" },
            price: "420",
            img: "https://images.unsplash.com/photo-1592417817098-8f3d6ef23a81?q=80&w=500",
            status: "a",
            date: "2026-02-17"
        },
        {
            id: 95,
            name: "חממת גידול ניידת",
            description: "שלד מתכת חזק עם כיסוי פלסטיק עמיד, מתאימה לצמחייה ביתית.",
            seler: { name: "שרה", password: "pPass137" },
            price: "210",
            img: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=500",
            status: "w",
            date: "2026-03-20"
        },
        {
            id: 96,
            name: "אקדח מסמרים פנאומטי",
            description: "עבודה עם מדחס אוויר, מתאים לעבודות נגרות ושיפוצים.",
            seler: { name: "דוד", password: "pPass138" },
            price: "310",
            img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=500",
            status: "r",
            date: "2026-04-15"
        },
        {
            id: 97,
            name: "חרמש מוטורי לגינה",
            description: "קצוץ עשבייה גבוהה, מנוע בנזין אמין, כולל רתמת גב נוחה.",
            seler: { name: "רוני", password: "pPass139" },
            price: "500",
            img: "https://images.unsplash.com/photo-1592417817098-8f3d6ef23a81?q=80&w=500",
            status: "s",
            date: "2026-05-17"
        },
        {
            id: 98,
            name: "סט קליבות נגרים",
            description: "סט של 4 קליבות מהירות בגדלים שונים להידוק עץ בעבודה.",
            seler: { name: "עידו", password: "pPass140" },
            price: "160",
            img: "https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?q=80&w=500",
            status: "a",
            date: "2026-06-04"
        },
        {
            id: 99,
            name: "מכונת ריתוך אינוורטר",
            description: "קומפקטית וקלת משקל, מתאימה לעבודות מסגרות קלות בבית.",
            seler: { name: "הדס", password: "pPass141" },
            price: "580",
            img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=500",
            status: "w",
            date: "2026-06-22"
        },
        {
            id: 100,
            name: "גנרטור בנזין נייד",
            description: "הספק 2500W, מושלם לגיבוי בבית או לטיולי שטח, מנוע שקט.",
            seler: { name: "אורן", password: "pPass142" },
            price: "1100",
            img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=500",
            status: "r",
            date: "2026-07-15"
        }
    ]
};

const conversations=[{name_from:"",name_to:"",messege:""}]
const messeges=[{name_from:"",name_to:"",messege:"",date:""}]

const userNameRejex=/^[א-ת0-9 ]{2,}$/;
const emailRejex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const phoneRejex=/^05\d-?\d{3}-?\d{4}$/;
