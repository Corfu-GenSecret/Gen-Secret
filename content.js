/* ==========================================================================
   GEN SECRET — CONTENT FILE
   This is the only file you need to edit to run the site day to day.
   - SITE        : name, email (newsletter + contact), address, social links
   - ISSUES      : every issue of the magazine, with its cover (newest first)
   - TOPICS      : the magazine's sections, used to file and filter articles
   - COLUMNISTS  : the people shown in "The team" section
   - ARTICLES    : every article on the site (newest first is easiest)
   See GUIDE.md for step-by-step instructions.
   ========================================================================== */

window.SITE = {
    name: "Gen Secret",

    // Every "Contact" link and every newsletter sign-up goes to this address.
    // The first sign-up sends you a one-time confirmation email from FormSubmit;
    // click it and sign-ups start arriving.
    email: "maurozoumispanagiotis@gmail.com",

    address: {
        en: "1st General Lyceum of Corfu",
        gr: "1ο Γενικό Λύκειο Κέρκυρας"
    },

    // Paste full links. Leave a link empty ("") to hide it.
    social: {
        facebook: "",
        instagram: "",
        twitter: ""
    }
};

/* --------------------------------------------------------------------------
   ISSUES
   Newest issue FIRST. The first one is the "current" issue: its cover is
   shown on the home page. Older issues stay on the "Issues" page.
   To start a new issue: copy the { ... } block, paste it at the top,
   give it a new id, name and cover photo, and use that id as the `issue`
   of the new articles.
   - id      : short, unique, no spaces.
   - name    : shown above the title on the cover and on the Issues page.
   - cover   : the cover photo, in the "images" folder (portrait works best).
   - coverAlt: a short description of the photo, for people who can't see it.
   - coverCredit: who is on / made the cover, shown small over the cover photo.
   - upcoming: true for an issue that isn't out yet. It is listed on the
               Issues page with all its planned sections marked "coming soon",
               but it doesn't replace the current cover on the home page.
               When it comes out: delete `upcoming: true`, give it a cover,
               and use its id as the `issue` of its articles.
   -------------------------------------------------------------------------- */
window.ISSUES = [
    {
        id: "christmas-2026",
        name: {
            en: "Christmas issue · December 2026",
            gr: "Χριστουγεννιάτικο τεύχος · Δεκέμβριος 2026"
        },
        cover: "images/cover.jpg",
        coverAlt: {
            en: "Cover: a student in festive make-up, with snowflakes in her hair and green tinsel around her shoulders",
            gr: "Εξώφυλλο: μαθήτρια με γιορτινό μακιγιάζ, νιφάδες στα μαλλιά και πράσινη γιρλάντα στους ώμους"
        },
        coverCredit: {
            en: "Cover: Sofia Lekka, student at the 4th General Lyceum of Corfu",
            gr: "Εξώφυλλο: Σοφία Λέκκα, μαθήτρια 4ου ΓΕΛ Κέρκυρας"
        }
    }
];

/* Sections of the magazine.
   The key on the left is what you write in an article's `topic`.
   `about` is the subject of the section, shown under its name on the cover. */
window.TOPICS = {
    opening:     { en: "Beyond the norms",       gr: "Πέρα από τα πρότυπα",
                   about: { en: "Opening article",  gr: "Αρχικό άρθρο" } },
    interviews:  { en: "Faces without filters",  gr: "Πρόσωπα χωρίς φίλτρα",
                   about: { en: "Interviews",       gr: "Συνεντεύξεις" } },
    environment: { en: "Footprint",              gr: "Αποτύπωμα",
                   about: { en: "Environment",      gr: "Περιβάλλον" } },
    opinion:     { en: "Open floor",             gr: "Ελεύθερο βήμα",
                   about: { en: "Opinion",          gr: "Απόψεις" } },
    fashion:     { en: "No labels",              gr: "Χωρίς ταμπέλες",
                   about: { en: "Fashion",          gr: "Μόδα" } },
    art:         { en: "Art everywhere",         gr: "Τέχνη παντού",
                   about: { en: "Art",              gr: "Τέχνη" } },
    wellbeing:   { en: "True glow",              gr: "Αληθινή λάμψη",
                   about: { en: "Wellbeing & beauty", gr: "Ευεξία και ομορφιά" } },
    makeup:      { en: "No masks",               gr: "Χωρίς μάσκες",
                   about: { en: "Make-up",          gr: "Μακιγιάζ" } },
    cooking:     { en: "Young alchemies",        gr: "Νεανικές αλχημείες",
                   about: { en: "Cooking",          gr: "Μαγειρική" } },
    closing:     { en: "One last brushstroke",   gr: "Μια τελευταία πινελιά",
                   about: { en: "Instead of an epilogue", gr: "Αντί επιλόγου" } }
};

/* The team: use the `id` as an article's `author` to link them up.
   `bio` and `image` are optional; without an image the person's initials are shown. */
window.COLUMNISTS = [
    {
        id: "marina",
        name: { en: "Marina Kritikou", gr: "Μαρίνα Κρητικού" },
        role: { en: "Supervising teacher · Philologist", gr: "Υπεύθυνη εκπαιδευτικός · Φιλόλογος" },
        image: ""
    },
    {
        id: "athina",
        name: { en: "Athina Chitou", gr: "Αθηνά Χήτου" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "aikaterini",
        name: { en: "Aikaterini Kalliopi Koulouri", gr: "Αικατερίνη Καλλιόπη Κουλούρη" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "anastasia",
        name: { en: "Anastasia Salvattorou", gr: "Αναστασία Σαλβαττώρου" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "ourania",
        name: { en: "Ourania Vasilaki", gr: "Ουρανία Βασιλάκη" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "aimilia",
        name: { en: "Aimilia Vasilaki", gr: "Αιμιλία Βασιλάκη" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "vasileia",
        name: { en: "Vasileia Kountoura", gr: "Βασίλεια Κουντουρά" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "evdokia",
        name: { en: "Evdokia Jacqueline Karydi Skiadopoulou", gr: "Ευδοκία Ζακελίν Καρύδη Σκιαδοπούλου" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    }
];

/* --------------------------------------------------------------------------
   ARTICLES
   Copy one { ... } block, paste it at the top of the list, and change it.
   Required: id, date, issue, topic, title.
   Optional: author, featured, type: "editorial", quote, image, imageAlt,
             caption, credit, excerpt, body, draft.
   - id       : short, unique, no spaces. It becomes the page address.
   - date     : "YYYY-MM-DD". A future date hides the article until that day.
   - issue    : the id of the issue it belongs to (see ISSUES above).
   - topic    : one of the section keys above (opening, interviews, environment …).
   - featured : true puts it in the big lead spot on the home page.
   - type     : "editorial" shows it in the Editorial band (with `quote`).
   - draft    : true hides it without deleting it.
   - poem     : true keeps the line breaks of each paragraph (for poems).
                Write each stanza as one paragraph, with \n between lines.
   - image    : the main photo, e.g. "images/christmas-tree.jpg".
                Landscape photos about 1600 px wide work best.
   - imageAlt : a short description of the photo, for people who can't see it.
   - caption  : a line shown under the photo on the article page.
   - credit   : who took the photo, e.g. { en: "Athina Chitou", gr: "Αθηνά Χήτου" }.
   - body     : a list of paragraphs. Start a line with "## " for a
                subheading, "### " for a smaller one, "- " for a list item
                (e.g. ingredients), or "> " for a quote. To put a photo between
                paragraphs, write a line like this:
                "![Caption under the photo](images/my-photo.jpg)"
   English (en) or Greek (gr) can be left out of any field; the other
   language is shown instead.
   -------------------------------------------------------------------------- */
window.ARTICLES = [
    {
        id: "true-magic-of-christmas",
        date: "2026-12-13",
        issue: "christmas-2026",
        topic: "opening",
        author: "anastasia",
        image: "images/true-magic.jpg",
        imageAlt: {
            en: "A student in a Christmas-tree dress with tinsel, fairy lights and bauble earrings, holding a gold fan",
            gr: "Μαθήτρια με φόρεμα-χριστουγεννιάτικο δέντρο, γιρλάντες, φωτάκια και σκουλαρίκια-μπάλες, κρατώντας μια χρυσή βεντάλια"
        },
        title: {
            en: "The true magic of Christmas",
            gr: "Η αληθινή μαγεία των Χριστουγέννων"
        },
        excerpt: {
            en: "The true magic of Christmas isn't in expensive gifts, but in the moments we spend with the people we love.",
            gr: "Η αληθινή μαγεία των Χριστουγέννων δεν βρίσκεται στα ακριβά δώρα, αλλά στις στιγμές που περνάμε με τους ανθρώπους που αγαπάμε."
        },
        body: {
            en: [
                "In recent years, the Christmas and New Year holidays seem to have turned into a time when we feel the need to impress others and show off. In our endless effort to “be seen”, to “flex”, as we young people say, we have forgotten what makes the holidays truly special.",
                "The true magic of Christmas is not found in expensive gifts, designer clothes and perfect photos, but in the moments we spend with our family, the laughter around the festive table, the hugs with the people we love and in acts of love. It is about offering love without expecting anything in return, with sincere feelings. Of course, sparkle has its place in the holidays. But it never outweighs our feelings for the people we love.",
                "Christmas, then, is the love we share with our own people. This way, we get the chance to understand what truly matters in our lives!"
            ],
            gr: [
                "Τα τελευταία χρόνια, οι γιορτές των Χριστουγέννων και της Πρωτοχρονιάς φαίνεται πως έχουν μετατραπεί σε μια περίοδο κατά την οποία νιώθουμε την ανάγκη εντυπωσιασμού και προσωπικής επίδειξης στους άλλους. Μέσα στην ατέρμονη προσπάθεια να «φανούμε», να «φλεξάρουμε», όπως λέμε και εμείς οι νέοι, έχουμε ξεχάσει αυτό που κάνει τις γιορτές πραγματικά ξεχωριστές.",
                "Η αληθινή μαγεία των Χριστουγέννων δεν βρίσκεται στα ακριβά δώρα, στα επώνυμα ρούχα και στις τέλειες φωτογραφίες, αλλά στις στιγμές που περνάμε με την οικογένειά μας, στα γέλια γύρω από το γιορτινό τραπέζι, στις αγκαλιές με τους ανθρώπους που αγαπάμε και στις πράξεις αγάπης. Πρόκειται για προσφορά αγάπης χωρίς ανταλλάγματα αλλά με ειλικρινή συναισθήματα. Σίγουρα, η λάμψη έχει θέση στις γιορτές. Δεν υπερβαίνει, όμως, τα αισθήματα για τα αγαπημένα μας πρόσωπα.",
                "Τα Χριστούγεννα, επομένως, είναι η αγάπη που μοιραζόμαστε με τους δικούς μας ανθρώπους. Έτσι, έχουμε την ευκαιρία να καταλάβουμε όσα, πραγματικά, αξίζουν στη ζωή μας!"
            ]
        }
    },
    {
        id: "suzana-soula-nails",
        date: "2026-12-13",
        issue: "christmas-2026",
        topic: "wellbeing",
        author: "aimilia",
        image: "images/nails.jpg",
        imageAlt: {
            en: "Long almond-shaped nails with brown spots, white tips and gold stars",
            gr: "Μακριά νύχια σε σχήμα αμυγδάλου με καφέ βούλες, λευκές άκρες και χρυσά αστέρια"
        },
        title: {
            en: "Suzana Soula: a student with a talent for nails",
            gr: "Σουζάνα Σούλα: μια μαθήτρια με ταλέντο στα νύχια"
        },
        excerpt: {
            en: "A student at our school has spent eight months learning nail art, and dreams of opening her own salon.",
            gr: "Μαθήτρια του σχολείου μας ασχολείται εδώ και οκτώ μήνες με την ονυχοπλαστική και ονειρεύεται το δικό της κατάστημα."
        },
        body: {
            en: [
                "Suzana Soula, a student at the 1st General Lyceum of Corfu, has spent the last eight months doing nail art. She used to love watching her mother do her nails, and after talking it over with her she decided to turn her interest to this field.",
                "So she took classes at a nail school, where she also did three months of practical training. Last year she worked at a nail salon alongside school. These days she works from her own space, by appointment. She keeps up with the latest fashion trends online.",
                "She wants to make it her profession, which is why she is thinking of taking more seminars on different techniques. Her dream is to open her own nail salon.",
                "![Nude almond nails with black polka dots and little bows](images/nails-1.jpg)",
                "![Pale pink nails with white tips, bows, dots and stripes](images/nails-2.jpg)",
                "![Bright red almond nails](images/nails-3.jpg)",
                "![Short square burgundy nails](images/nails-4.jpg)",
                "![Long chocolate-brown almond nails](images/nails-5.jpg)"
            ],
            gr: [
                "Η Σουζάνα Σούλα, μαθήτρια του 1ου ΓΕΛ Κέρκυρας, ασχολείται τους τελευταίους οκτώ μήνες με την ονυχοπλαστική. Της άρεσε να παρακολουθεί τη μητέρα της να φτιάχνει τα νύχια της και μετά από συζήτηση μαζί της αποφάσισε να στρέψει το ενδιαφέρον της στον τομέα αυτό.",
                "Έτσι, παρακολούθησε μαθήματα σε Σχολή για νύχια όπου έκανε και την πρακτική της για τρεις μήνες. Πέρσι δούλευε σε κατάστημα με νύχια παράλληλα με το σχολείο. Αυτό το διάστημα, εργάζεται στον προσωπικό της χώρο με ραντεβού. Όσον αφορά στις νέες τάσεις της μόδας ενημερώνεται από το διαδίκτυο.",
                "Επιθυμεί να δραστηριοποιηθεί επαγγελματικά και για αυτό σκέφτεται να παρακολουθήσει και άλλα Σεμινάρια σχετικά με τις τεχνικές. Ονειρεύεται να αποκτήσει το δικό της κατάστημα περιποίησης νυχιών.",
                "![Νύχια σε σχήμα αμυγδάλου σε nude απόχρωση με μαύρες βούλες και φιογκάκια](images/nails-1.jpg)",
                "![Απαλά ροζ νύχια με λευκές άκρες, φιογκάκια, βούλες και ρίγες](images/nails-2.jpg)",
                "![Έντονα κόκκινα νύχια σε σχήμα αμυγδάλου](images/nails-3.jpg)",
                "![Κοντά τετράγωνα νύχια σε μπορντό](images/nails-4.jpg)",
                "![Μακριά νύχια σε σχήμα αμυγδάλου σε σοκολατί καφέ](images/nails-5.jpg)"
            ]
        }
    },
    {
        id: "christmas-herbal-teas",
        date: "2026-12-13",
        issue: "christmas-2026",
        topic: "wellbeing",
        author: "aikaterini",
        image: "images/teapot.jpg",
        imageAlt: {
            en: "Watercolour of a green teapot decorated with leaves",
            gr: "Ακουαρέλα με μια πράσινη τσαγιέρα διακοσμημένη με φύλλα"
        },
        title: {
            en: "Christmas herbal teas",
            gr: "Χριστουγεννιάτικα αφεψήματα"
        },
        excerpt: {
            en: "Three warm herbal teas for the holidays: for an afternoon by the tree, for guests, and for after the festive meal.",
            gr: "Τρία ζεστά αφεψήματα για τις γιορτές: για το απόγευμα δίπλα στο δέντρο, για τους καλεσμένους και για μετά το γιορτινό τραπέζι."
        },
        body: {
            en: [
                "During the holidays we all crave a hot drink, a brew of aromatic herbs. On an afternoon by the tree, with a good book and soft music, mountain tea with a cinnamon stick, cloves, dried orange and a little honey would be ideal. Its taste is sweet and warming, and it helps digestion.",
                "When we're expecting guests, a brew of hibiscus, linden or chamomile with a little lightly crushed cardamom, a strip of mandarin peel and a few dried cranberries or raisins is the perfect combination to welcome them into our home. And if, after the festive meal, we want something to help us digest, we could make a drink with lemon verbena, spearmint or dittany and add a star anise and one or two slices of fresh ginger."
            ],
            gr: [
                "Τις ημέρες των γιορτών όλοι λαχταράμε ένα ζεστό ρόφημα, ένα αφέψημα από αρωματικά βότανα. Το απόγευμα δίπλα στο δέντρο με ένα καλό βιβλίο και απαλή μουσική θα ήταν ιδανικό το τσάι του βουνού με ξύλο κανέλας, γαρίφαλο, αποξηραμένο πορτοκάλι και λίγο μέλι. Η γεύση του είναι γλυκιά και ζεστή και βοηθά στη χώνεψη.",
                "Όταν περιμένουμε καλεσμένους, ένα αφέψημα με Ιβίσκο, Τίλιο ή Χαμομήλι και λίγο κάρδαμο ελαφρώς σπασμένο, μια φλούδα μανταρινιού και μερικά αποξηραμένα κράνμπερι ή σταφίδες αποτελούν τον τέλειο συνδυασμό, προκειμένου να τους υποδεχτούμε στο σπίτι μας. Αν, πάλι, μετά το γιορτινό τραπέζι, θέλουμε κάτι, για να χωνέψουμε, θα μπορούσαμε να φτιάξουμε ένα ρόφημα με Λουίζα, Δυόσμο ή Δίκταμο και να προσθέσουμε έναν αστεροειδή γλυκάνισο και μία με δύο φέτες φρέσκο τζίντζερ."
            ]
        }
    },
    {
        id: "lavender",
        date: "2026-12-13",
        issue: "christmas-2026",
        topic: "wellbeing",
        author: "aikaterini",
        image: "images/lavender.jpg",
        imageAlt: {
            en: "Watercolour of three stems of lavender",
            gr: "Ακουαρέλα με τρία κλωνάρια λεβάντας"
        },
        title: {
            en: "Lavender, a touch of purple in winter",
            gr: "Η λεβάντα, μια μωβ πινελιά μέσα στον χειμώνα"
        },
        excerpt: {
            en: "From Dioscorides to Tutankhamun's tomb: the history and properties of a calming herb.",
            gr: "Από τον Διοσκουρίδη μέχρι τον τάφο του Τουταγχαμών: η ιστορία και οι ιδιότητες ενός βοτάνου που ηρεμεί."
        },
        body: {
            en: [
                "We are used to seeing lavender and recognising it by its beautiful colour and strong scent. Fields of lavender have inspired artists of every kind. It is not just a plant, but a herb with many properties, mostly healing ones.",
                "In ancient Greece, the physician and botanist Dioscorides, who lived in the 1st century AD, recommended it for chest pains, headaches, indigestion and sore throats, and used it externally to clean wounds and treat skin conditions. More generally, the ancient Greeks made healing preparations with it, such as ointments, but also used it in baths or even as incense, since they knew that burning its flowers brings calm.",
                "The ancient Romans, meanwhile, used it in their public baths and to wash their clothes. Its name comes from the Latin verb lavare, which means “to wash”. Roman soldiers used it to disinfect their wounds. They also burned it in rooms with sick people and put it in clothes and bedding to keep away insects and parasites. For the Egyptians, however, it was a sacred plant, used in ointments, oils, luxurious perfumes and even in mummification. Traces of it were even found in the tomb of Tutankhamun.",
                "Today, lavender is considered very useful, as it reduces stress, tension and tension headaches, while it helps with mild insomnia and improves mood. It has antiseptic and soothing effects. It is used for minor irritations, mild burns, dry skin and insect bites. At the same time, it can relieve muscle cramps, ease tension and fight period pain. In everyday life it works as a natural insect repellent and gives a pleasant scent to rooms and wardrobes. Beyond its healing and disinfecting properties, however, it can also be drunk as a herbal tea, in the recommended amounts to avoid unpleasant side effects."
            ],
            gr: [
                "Έχουμε συνηθίσει να βλέπουμε τη λεβάντα και να την ξεχωρίζουμε από το όμορφο χρώμα της και την έντονη μυρωδιά της. Κάμποι με λεβάντα έχουν εμπνεύσει κάθε είδους καλλιτέχνες. Δεν πρόκειται για ένα απλό φυτό, αλλά για ένα βότανο με πολλές θεραπευτικές, κυρίως, ιδιότητες.",
                "Στην αρχαία Ελλάδα ο γιατρός και βοτανολόγος Διοσκουρίδης, ο οποίος έζησε τον 1ο αι. μ.Χ., τη συνιστούσε για πόνους στον θώρακα, για πονοκεφάλους, δυσπεψία και πονόλαιμο, ενώ τη χρησιμοποιούσε εξωτερικά για τον καθαρισμό πληγών και για την αντιμετώπιση δερματικών παθήσεων. Γενικότερα, οι αρχαίοι Έλληνες έφτιαχναν με αυτήν θεραπευτικά σκευάσματα, όπως αλοιφές, αλλά τη χρησιμοποιούσαν ακόμα και σε λουτρά ή και ως θυμίαμα, καθώς γνώριζαν ότι η καύση των ανθών της επιφέρει ηρεμία.",
                "Παράλληλα, οι αρχαίοι Ρωμαίοι τη χρησιμοποιούσαν στα δημόσια λουτρά τους και στο πλύσιμο των ρούχων τους. Το όνομά της προήλθε από το λατινικό ρήμα lavare, που σημαίνει «πλένω». Με αυτήν οι Ρωμαίοι στρατιώτες απολύμαιναν τις πληγές τους. Μάλιστα, την έκαιγαν σε χώρους με ασθενείς και την έβαζαν στα ρούχα και στα κλινοσκεπάσματα, για να απωθούν έντομα και παράσιτα. Για τους Αιγύπτιους, ωστόσο, ήταν ιερό φυτό και το χρησιμοποιούσαν σε αλοιφές, έλαια, σε πολυτελή αρώματα αλλά και στη διαδικασία της μουμιοποίησης. Μάλιστα, ίχνη της βρέθηκαν ακόμα και στον τάφο του Τουταγχαμών.",
                "Σήμερα, η λεβάντα θεωρείται πολύ χρήσιμη, καθώς μειώνει το άγχος, την υπερένταση και τους νευρικούς πονοκεφάλους, ενώ βοηθά σε ήπια αϋπνία και βελτιώνει τη διάθεση. Έχει αντισηπτική και καταπραϋντική δράση. Χρησιμοποιείται σε μικρούς ερεθισμούς, σε ήπια εγκαύματα, στην αντιμετώπιση της ξηρότητας και των τσιμπημάτων. Ταυτόχρονα, έχει την ικανότητα να ανακουφίζει από μυϊκές κράμπες, να μειώνει την ένταση και να καταπολεμά τους πόνους της περιόδου. Καθημερινά, δρα ως φυσικό εντομοαπωθητικό και αρωματίζει ευχάριστα χώρους και ντουλάπες. Πέρα, όμως, από τις θεραπευτικές και τις απολυμαντικές της ιδιότητες, μπορεί να καταναλωθεί ως αφέψημα, σε προβλεπόμενες ποσότητες για την αποφυγή δυσάρεστων συνεπειών."
            ]
        }
    },
    {
        id: "holiday-sweets",
        date: "2026-12-13",
        issue: "christmas-2026",
        topic: "cooking",
        author: "ourania",
        image: "images/truffles.jpg",
        imageAlt: {
            en: "Chocolate truffles on a plate, two of them cut in half",
            gr: "Σοκολατένια τρουφάκια σε πιάτο, δύο από αυτά κομμένα στη μέση"
        },
        title: {
            en: "Holiday sweets with Katerina Konispoliati",
            gr: "Γλυκά των γιορτών με την Κατερίνα Κονισπολιάτη"
        },
        excerpt: {
            en: "A student at our school shares her recipes for sweets to make over Christmas and New Year.",
            gr: "Μαθήτρια του σχολείου μας μοιράζεται τις συνταγές της για γλυκά των Χριστουγέννων και της Πρωτοχρονιάς."
        },
        body: {
            en: [
                "Katerina Konispoliati, a student at the 1st General Lyceum of Corfu, shares her recipes for delicious sweets that we can make over the Christmas and New Year holidays.",
                "From a very young age she watched her father cook, and she loved the fact that he never followed the recipe exactly. At first she cooked savoury dishes herself, but in recent years she has turned more to baking, because she finds making sweets more creative. Her mother also works as a pastry chef, and Katerina often asks her about anything she doesn't know.",
                "She prefers making sweets for her family and friends, and she especially loves drawing on them with chocolate. In the future she would like to work as a pastry chef.",
                "## Recipes",
                "### Simple truffles",
                "Ingredients:",
                "- Oreo biscuits (or plain vanilla ones)",
                "- Cream cheese",
                "- Dark cooking chocolate (couverture)",
                "Method:",
                "- First, put the biscuits in a blender and crush them.",
                "- Then put them in a bowl and add the cream cheese (for example, if you use just one packet of biscuits you'll need 1–2 tablespoons; if you use 5 packets, as I did, you'll need a whole tub).",
                "- Mix until they come together, making sure they don't taste too salty from the cream cheese.",
                "- Roll into little balls and put them in the freezer to set.",
                "- While they're in the freezer, melt the chocolate, so that once the truffles have set you can dip them in it.",
                "- Finally, you can add something on top to make them pretty (I put a flake of salt on each one).",
                "### Mosaic truffles",
                "Ingredients:",
                "- 250 g petit beurre biscuits",
                "- 250 g butter",
                "- 200 g icing sugar",
                "- 50 g cocoa",
                "- 50 g cognac",
                "- 1 sachet of vanilla powder",
                "Method:",
                "- First, break the biscuits into small pieces and put them in a bowl.",
                "- In another bowl, mix the melted butter, the cognac, the vanilla, the icing sugar and the cocoa well.",
                "- Then add the biscuits.",
                "- Once everything has come together, roll into little balls and put them in the freezer.",
                "And that's it: amazing mosaic truffles.",
                "![Mosaic truffles](images/mosaic-truffles.jpg)",
                "### Christmas biscuits",
                "Ingredients:",
                "- 200 g brown sugar",
                "- 250 g butter",
                "- 2 eggs",
                "- 2 tbsp cinnamon",
                "- 1 tsp salt",
                "- ½ tsp baking powder",
                "- Juice and zest of one orange",
                "- 850 g all-purpose flour",
                "Method:",
                "- First, beat the butter and the sugar well with a mixer.",
                "- Once you have a nice mixture, add the eggs, the cinnamon, the salt, the baking powder and the orange.",
                "- Then add the flour and knead well with your hands.",
                "![Gingerbread men and striped candy-cane biscuits on a baking tray](images/christmas-biscuits.jpg)"
            ],
            gr: [
                "Η Κατερίνα Κονισπολιάτη, μαθήτρια του 1ου ΓΕΛ Κέρκυρας, μοιράζεται μαζί μας συνταγές για νόστιμα γλυκά, τα οποία μπορούμε να φτιάξουμε κατά τις γιορτές των Χριστουγέννων και της Πρωτοχρονιάς.",
                "Από πολύ μικρή έβλεπε τον πατέρα της να μαγειρεύει και της άρεσε πάρα πολύ το γεγονός ότι δεν ακολουθούσε, ακριβώς, τη συνταγή. Αρχικά, η ίδια μαγείρευε αλμυρά, αλλά τα τελευταία χρόνια ασχολείται περισσότερο με τη ζαχαροπλαστική, γιατί θεωρεί ότι η παρασκευή των γλυκών είναι πιο δημιουργική. Η μητέρα της, επίσης, εργάζεται ως ζαχαροπλάστης και συνηθίζει να της απευθύνει πολλές ερωτήσεις για οτιδήποτε δεν γνωρίζει.",
                "Προτιμά να φτιάχνει γλυκά για την οικογένεια και τις φίλες της, ενώ της αρέσει πολύ να ζωγραφίζει με σοκολάτα πάνω από αυτά. Στο μέλλον θα ήθελε να ασχοληθεί και επαγγελματικά με τη ζαχαροπλαστική.",
                "## Συνταγές",
                "### Απλά τρουφάκια",
                "Υλικά:",
                "- Μπισκότα Oreo (ή απλά, με βανίλια)",
                "- Τυρί κρέμα",
                "- Κουβερτούρα",
                "Εκτέλεση:",
                "- Πρώτα βάζουμε τα μπισκότα σε ένα μπλέντερ και τα θρυμματίζουμε.",
                "- Έπειτα τα βάζουμε σε ένα μπολ και προσθέτουμε το τυρί κρέμα (π.χ. αν βάλετε μόνο ένα πακέτο μπισκότα, θα χρειαστείτε 1-2 κουταλιές της σούπας. Αν χρησιμοποιήσετε 5 πακέτα μπισκότα, όπως έκανα εγώ, τότε θα χρειαστείτε ένα ολόκληρο πακέτο).",
                "- Τα ανακατεύουμε μέχρι να γίνουν ένα και προσέχουμε να μην είναι πολύ αλμυρά από το τυρί κρέμα.",
                "- Πλάθουμε μπαλίτσες και τις βάζουμε στην κατάψυξη, για να παγώσουν.",
                "- Όσο βρίσκονται στην κατάψυξη, εμείς λιώνουμε την κουβερτούρα, ώστε, όταν θα έχουν παγώσει τα τρουφάκια μας, να τα βουτήξουμε σε αυτή.",
                "- Τέλος, μπορείτε να βάλετε κάτι από πάνω τους για ομορφιά (προσωπικά βάζω έναν κόκκο αλατιού στο καθένα).",
                "### Τρουφάκια μωσαϊκού",
                "Υλικά:",
                "- 250g μπισκότα πτι μπερ",
                "- 250g βούτυρο",
                "- 200g άχνη ζάχαρη",
                "- 50g κακάο",
                "- 50g κονιάκ",
                "- Μία βανίλια (σκόνη)",
                "Εκτέλεση:",
                "- Πρώτα σπάμε σε μικρά κομματάκια τα μπισκότα και τα βάζουμε σε ένα μπολ.",
                "- Μετά, σε άλλο μπολ, βάζουμε το λιωμένο βούτυρο, το κονιάκ, τη βανίλια, την άχνη ζάχαρη, το κακάο και ανακατεύουμε καλά.",
                "- Έπειτα προσθέτουμε και τα μπισκότα.",
                "- Εφόσον έχουν γίνει ένα, αρχίζουμε να φτιάχνουμε μπαλίτσες και τις βάζουμε στον καταψύκτη.",
                "Έτσι, έχουμε καταπληκτικά τρουφάκια μωσαϊκό.",
                "![Τρουφάκια μωσαϊκό](images/mosaic-truffles.jpg)",
                "### Χριστουγεννιάτικα μπισκότα",
                "Υλικά:",
                "- 200g καστανή ζάχαρη",
                "- 250g βούτυρο",
                "- 2 αυγά",
                "- 2 κ.σ. κανέλα",
                "- 1 κ.γ. αλάτι",
                "- ½ κ.γ. μπέικιν πάουντερ",
                "- Χυμός και ξύσμα από ένα πορτοκάλι",
                "- 850g αλεύρι για όλες τις χρήσεις",
                "Εκτέλεση:",
                "- Πρώτα βάζουμε το βούτυρο με τη ζάχαρη και ανακατεύουμε καλά με το μίξερ.",
                "- Αφού δημιουργηθεί ένα ωραίο μείγμα, προσθέτουμε τα αυγά, την κανέλα, το αλάτι, το μπέικιν πάουντερ και το πορτοκάλι.",
                "- Μετά βάζουμε το αλεύρι και ανακατεύουμε καλά με τα χέρια μας.",
                "![Μπισκότα-ανθρωπάκια και ριγέ μπαστουνάκια σε ταψί](images/christmas-biscuits.jpg)"
            ]
        }
    },
    {
        id: "forgotten-souls",
        date: "2026-12-13",
        issue: "christmas-2026",
        topic: "art",
        author: { en: "Andromachi Timotheatou", gr: "Ανδρομάχη Τιμοθεάτου" },
        poem: true,
        image: "images/forgotten-souls.jpg",
        imageAlt: {
            en: "Drawing of a Christmas tree split in two: one half decorated with baubles and presents, the other bare, with a person sleeping in a cardboard box",
            gr: "Ζωγραφιά με ένα χριστουγεννιάτικο δέντρο χωρισμένο στα δύο: η μία μισή πλευρά στολισμένη με μπάλες και δώρα, η άλλη γυμνή, με έναν άνθρωπο να κοιμάται σε ένα χαρτόκουτο"
        },
        title: {
            en: "Christmas of the forgotten souls",
            gr: "Τα Χριστούγεννα των ξεχασμένων ψυχών"
        },
        excerpt: {
            en: "A poem for those who have no one to spend the holidays with.",
            gr: "Ένα ποίημα για όσους δεν έχουν με ποιον να περάσουν τις γιορτές."
        },
        body: {
            en: [
                "When the holidays come again,\nthe lights will all be lit,\nbut some lonely souls\nhave nowhere to weep.",
                "In streets cold and dark,\nin houses frozen through,\nthere are eyes that gaze\nat the stars in tears.",
                "Children who never dreamed\nof toys and ornaments,\nonly a little warmth,\nlove and hope.",
                "People wounded by their fate,\nwhom poverty and loneliness\nhave betrayed."
            ],
            gr: [
                "Σαν έρθουν πάλι οι γιορτές,\nτα φώτα θα ανάψουν,\nμα κάποιες μοναχικές ψυχές\nδεν έχουν πού να κλάψουν.",
                "Σε δρόμους κρύους και σκοτεινούς,\nσε σπίτια παγωμένα,\nυπάρχουν μάτια που κοιτούν\nτα αστέρια δακρυσμένα.",
                "Παιδιά που δεν ονειρεύτηκαν\nπαιχνίδια και στολίδια,\nμονάχα λίγη ζεστασιά,\nαγάπη και ελπίδα.",
                "Άνθρωποι που η μοίρα τους τους έχει πληγώσει,\nπου η φτώχεια και η μοναξιά\nτους έχουνε προδώσει."
            ]
        }
    },
    {
        id: "one-last-thought",
        date: "2026-12-13",
        issue: "christmas-2026",
        topic: "closing",
        image: "images/christmas-tree-painting.jpg",
        imageAlt: {
            en: "Painting of a Christmas tree with colourful baubles and a gold star",
            gr: "Ζωγραφιά με ένα χριστουγεννιάτικο δέντρο με πολύχρωμες μπάλες και χρυσό αστέρι"
        },
        title: {
            en: "A thought…",
            gr: "Μια σκέψη…"
        },
        excerpt: {
            en: "For those in a hurry to grow up…",
            gr: "Για όσους βιάζονται να μεγαλώσουν…"
        },
        body: {
            en: [
                "If you want to be happy, never let go of the “child” inside you!",
                "Merry Christmas and a Happy New Year!"
            ],
            gr: [
                "Αν θέλετε να είστε ευτυχισμένοι, μην αφήσετε, ποτέ, το «παιδί» που έχετε μέσα σας!",
                "Καλά Χριστούγεννα και Χαρούμενη Πρωτοχρονιά!"
            ]
        }
    },
    {
        id: "christmas-environmental-bomb",
        date: "2026-12-04",
        issue: "christmas-2026",
        topic: "environment",
        author: "athina",
        featured: true,
        image: "images/santa-smoke.jpg",
        imageAlt: {
            en: "Drawing of Santa carrying a sack of black smoke from a factory chimney",
            gr: "Ζωγραφιά με τον Άγιο Βασίλη να κουβαλά έναν σάκο με μαύρο καπνό από την καμινάδα ενός εργοστασίου"
        },
        caption: { en: "", gr: "" },
        credit: { en: "", gr: "" },
        title: {
            en: "Christmas is an environmental time bomb",
            gr: "Τα Χριστούγεννα είναι μια περιβαλλοντική βόμβα"
        },
        excerpt: {
            en: "The tree in your living room, the toys beneath it and the festive table all have a hidden cost for the environment.",
            gr: "Το δέντρο στο σαλόνι σας, τα παιχνίδια κάτω από αυτό και το γιορτινό τραπέζι έχουν ένα κρυφό κόστος για το περιβάλλον."
        },
        body: {
            en: [
                "However joyful this holiday may be, the dazzling decorations and expensive presents distract us from the real problems. While we live through one of the brightest celebrations of the year and feel the magic of Christmas, the environment is suffering from a different kind of “magic”: that of pollution and destruction…",
                "![The same tree, decorated and bare](images/half-tree.jpg)",
                "But let’s start from the beginning. The tree standing in your living room is not as innocent as you think. On average, natural and artificial Christmas trees together emit 43.5 kilos of CO2. And if we consider that many families buy a new tree every year and throw it in the rubbish at the end of the holidays, the scale of the pollution should not surprise us. Think about how many of these trees end up in landfill and you will understand exactly how big the problem is. Besides, plastic is made from fossil fuels.",
                "Another “hidden” environmental threat is children’s toys: according to research by Toy Industries of Europe, around 80% of them do not meet safety standards. “Slime” products, which children especially love, contain boron, a chemical linked to reproductive problems. In fact, the amount of boron was found to be 13 times higher than the legal limit.",
                "Finally, the food waste over Christmas is worth noting. According to a 2022 study by the French Agency for Ecological Transition, 83% of holiday meals are prepared in excessive quantities. Meat consumption, in other words, rises enormously, with serious consequences for the environment. Overall, livestock farming is responsible for almost 15% of greenhouse gas emissions worldwide.",
                "With all this in mind, try to enjoy the holidays while respecting the environment, which is the “home” of us all. And don’t forget… nature loves all of us. Let’s do the same for it!"
            ],
            gr: [
                "Όσο χαρούμενη και αν είναι αυτή η γιορτή, οι φανταχτεροί στολισμοί και τα ακριβά δώρα μάς αποπροσανατολίζουν από τα πραγματικά προβλήματα. Μολονότι βιώνουμε μια από τις πιο λαμπρές γιορτές και νιώθουμε τη μαγεία των Χριστουγέννων, το περιβάλλον υποφέρει από μια άλλη «μαγεία», αυτή της μόλυνσης και της καταστροφής…",
                "![Το ίδιο δέντρο, στολισμένο και ξερό](images/half-tree.jpg)",
                "Ας τα πάρουμε, όμως, από την αρχή. Το δέντρο που στέκεται στο σαλόνι σας δεν είναι τόσο αθώο όσο νομίζετε. Κατά μέσον όρο, τα φυσικά χριστουγεννιάτικα δέντρα, αλλά και τα τεχνητά δέντρα, εκπέμπουν από κοινού 43.5 κιλά CO2. Αν σκεφτούμε, μάλιστα, ότι πολλές οικογένειες αγοράζουν ένα καινούριο δέντρο κάθε χρόνο και το πετούν, στο τέλος των γιορτών στα σκουπίδια, τότε δεν θα πρέπει να μας εκπλήσσει το μέγεθος της μόλυνσης. Αναλογιστείτε πόσα τέτοια δέντρα καταλήγουν στις χωματερές και θα καταλάβετε, ακριβώς, το μέγεθος του προβλήματος. Εξάλλου, το πλαστικό κατασκευάζεται από ορυκτά καύσιμα.",
                "Μια άλλη «κρυφή», επίσης, περιβαλλοντική απειλή είναι τα παιδικά παιχνίδια, γιατί σύμφωνα με μια έρευνα της Toy Industries of Europe, περίπου το 80% αυτών δεν πληροί τα πρότυπα ασφαλείας. Τα προϊόντα «λάσπης», τα οποία αγαπούν, ιδιαίτερα, τα παιδιά, περιέχουν βόριο, ένα χημικό που συνδέεται με αναπαραγωγικά προβλήματα. Μάλιστα, η ποσότητα του βορίου διαπιστώθηκε ότι είναι 13 φορές μεγαλύτερη από την επιτρεπτή, σύμφωνα με τον νόμο.",
                "Τέλος, αξιοσημείωτη είναι η σπατάλη φαγητού κατά τη διάρκεια των Χριστουγέννων. Σύμφωνα με μελέτη της Γαλλικής Υπηρεσίας Οικολογικής Μετάβασης του 2022, το 83% των γευμάτων παρασκευάζονται σε υπερβολικές ποσότητες κατά τις γιορτές. Η κατανάλωση, δηλαδή, του κρέατος αυξάνεται τρομερά, επιφέροντας σοβαρές επιπτώσεις στο περιβάλλον. Συνολικά, η κτηνοτροφία ευθύνεται για το 15%, σχεδόν, των εκπομπών αερίου του θερμοκηπίου σε παγκόσμιο επίπεδο.",
                "Έχοντας υπόψη σας όλα αυτά, προσπαθήστε να χαρείτε τις γιορτές, σεβόμενοι το περιβάλλον, το οποίο είναι το «σπίτι» όλων μας. Και μην ξεχνάτε… η φύση μας αγαπά όλους. Ας κάνουμε το ίδιο και εμείς για αυτήν!"
            ]
        }
    },
    {
        id: "overconsume-christmas-is-coming",
        date: "2026-12-04",
        issue: "christmas-2026",
        topic: "opinion",
        author: "athina",
        image: "images/santa-ruler.jpg",
        imageAlt: {
            en: "Drawing of a giant Santa measuring a tiny man with a ruler",
            gr: "Ζωγραφιά με έναν τεράστιο Άγιο Βασίλη που μετράει με χάρακα έναν μικροσκοπικό άνθρωπο"
        },
        title: {
            en: "Overconsume! Christmas is coming!",
            gr: "Υπερκαταναλώστε! Έρχονται Χριστούγεννα!"
        },
        excerpt: {
            en: "Behind the joyful atmosphere of the holidays lurks our desire to consume.",
            gr: "Πίσω από τη χαρμόσυνη ατμόσφαιρα των γιορτών υποβόσκει η επιθυμία μας για κατανάλωση."
        },
        body: {
            en: [
                "The Christmas and New Year holidays are here! For many, it is the most wonderful time of the year! The shops put on their festive best! Shop windows are enlisted to lure would-be customers! Christmas melodies draw our ears like magnets! A walk through the decorated streets can lift our mood!",
                "Yet behind the joyful atmosphere lurks our desire to consume since, for better or worse, the holidays are tied to it. Indeed, this is no simple matter. The phenomenon of overconsumption lets no one escape. Because people express their love for others by exchanging gifts, and because advertising keeps them informed about the products on the market, they become consumers with needs that are, for the most part, artificial.",
                "In this way they promote material happiness, judging others by the material goods they own. They do not even hesitate to rate gifts by how much they cost: the more expensive a gift, the more important they consider it. The result is stress, disappointment and a sense of inferiority.",
                "At such a joyful celebration, we must learn to see the people around us with our hearts. It is important not to forget our humanity!"
            ],
            gr: [
                "Οι διακοπές των Χριστουγέννων και της Πρωτοχρονιάς έφτασαν! Για πολλούς είναι η ωραιότερη εποχή του χρόνου! Η αγορά φορά τα γιορτινά της! Οι βιτρίνες των καταστημάτων επιστρατεύονται για την προσέλκυση των επίδοξων πελατών! Χριστουγεννιάτικες μελωδίες μαγνητίζουν τα αυτιά μας! Μια βόλτα στους στολισμένους δρόμους μπορεί να φτιάξει τη διάθεσή μας!",
                "Όμως, πίσω από τη χαρμόσυνη ατμόσφαιρα υποβόσκει η επιθυμία μας για κατανάλωση, αφού, καλώς ή κακώς, οι γιορτές συνδέονται με αυτή. Μάλιστα, θα λέγαμε ότι δεν πρόκειται για κάτι απλό. Το φαινόμενο του υπερκαταναλωτισμού δεν επιτρέπει σε κανέναν να ξεφύγει από αυτό. Έτσι, επειδή οι άνθρωποι εκφράζουν την αγάπη τους στους άλλους με την ανταλλαγή δώρων και μέσω της διαφήμισης, ενημερώνονται για τα προϊόντα που κυκλοφορούν στην αγορά, γίνονται καταναλωτές με πλασματικές, κυρίως, ανάγκες.",
                "Με αυτόν τον τρόπο προωθούν τον υλικό ευδαιμονισμό, κρίνοντας τους άλλους βάσει των υλικών αγαθών που διαθέτουν. Μάλιστα, δεν διστάζουν να αξιολογούν τα δώρα ανάλογα με το κόστος τους. Όσο πιο ακριβό είναι ένα δώρο τόσο πιο σημαντικό το θεωρούν. Αποτέλεσμα αυτού είναι το άγχος, η απογοήτευση, το αίσθημα κατωτερότητας.",
                "Σε μια τόσο χαρούμενη γιορτή πρέπει να μάθουμε να βλέπουμε τον διπλανό μας με την καρδιά μας. Είναι σημαντικό να μην ξεχνάμε την ανθρωπιά μας!"
            ]
        }
    }
];
