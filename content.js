/* ==========================================================================
   GEN SECRET — CONTENT FILE
   This is the only file you need to edit to run the site day to day.
   - SITE        : name, email (newsletter + contact), address, social links
   - ISSUES      : every issue of the magazine, with its cover (newest first)
   - TOPICS      : the magazine's sections, used to file and filter articles
   - COLUMNISTS  : the people shown in "The team" section
   - ARTICLES    : every article on the site (newest first is easiest)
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

/* The team, grouped by `role` on the home page.
   Use an `id` as an article's `author` to link the article to that person. */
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
   Optional: author, featured, quote, image, imageAlt, caption, credit,
             excerpt, body, poem, draft.
   - id       : short, unique, no spaces. It becomes the page address.
   - date     : "YYYY-MM-DD". A future date hides the article until that day.
   - issue    : the id of the issue it belongs to (see ISSUES above).
   - topic    : one of the section keys above (opening, interviews, environment …).
   - author   : a team id ("athina"), several ids (["anastasia", "athina"]),
                or a name for someone outside the team ({ en: "…", gr: "…" }).
   - featured : true puts it in the big lead spot on the home page.
   - quote    : a short line shown large inside the article.
   - draft    : true hides it without deleting it.
   - poem     : true keeps the line breaks of each paragraph (for poems).
                Write each stanza as one paragraph, with \n between lines.
   - image    : the main photo, e.g. "images/christmas-tree.jpg".
                Landscape photos about 1600 px wide work best.
   - imagePosition : which part of the photo the small cards on the home page
                keep when they crop it, as "left% top%". "50% 0%" keeps the
                top, "50% 100%" the bottom. Leave it out to keep the upper middle.
   - imageAlt : a short description of the photo, for people who can't see it.
   - caption  : a line shown under the photo on the article page.
   - credit   : who took the photo, e.g. { en: "Athina Chitou", gr: "Αθηνά Χήτου" }.
   - body     : a list of paragraphs. Start a line with "## " for a
                subheading, "### " for a smaller one, "- " for a list item
                (e.g. ingredients), or "> " for a quote. Wrap words in ** to
                make them bold, e.g. "**Μιχαέλα:** …". To put a photo between
                paragraphs, write a line like this:
                "![Caption under the photo](images/my-photo.jpg)"
   English (en) or Greek (gr) can be left out of any field; the other
   language is shown instead.
   -------------------------------------------------------------------------- */
window.ARTICLES = [
    {
        id: "dance-interview",
        date: "2026-12-21",
        issue: "christmas-2026",
        topic: "interviews",
        author: ["anastasia", "athina"],
        image: "images/dance-2.jpg",
        imageAlt: {
            en: "A ballet dancer in a red and gold tutu, one arm raised, on her toes",
            gr: "Χορεύτρια μπαλέτου με κόκκινο και χρυσό τουτού, με το ένα χέρι ψηλά, στις μύτες"
        },
        title: {
            en: "In step with dance",
            gr: "Στα βήματα του χορού"
        },
        excerpt: {
            en: "Two second-year students talk about ballet, rehearsals and fitting it all around school.",
            gr: "Δύο μαθήτριες της Β΄ Λυκείου μιλούν για το μπαλέτο, τις πρόβες και το διάβασμα."
        },
        body: {
            en: [
                "We met Katerina Koulouri, a second-year student at the 2nd General Lyceum of Corfu, and Michaela Sgourou, a second-year student at the 3rd General Lyceum of Corfu, and talked about dance.",
                "### How and when did you start dancing?",
                "**Michaela:** I started dancing when I was four. I remember asking my parents to sign me up at a dance school because I wanted to learn to dance.",
                "**Katerina:** I started when I was about seven, and I haven't stopped since. Even during the pandemic I had my classes online.",
                "### What made you fall in love with dance?",
                "**Michaela:** I think I only understood what dance is worth once I'd actually started. It gives you so much…",
                "**Katerina:** Maybe I love ballet because I started so young. I really like the world of dance, too, and I'm very fond of my teacher, who I've had all these years. I'd say ballet is part of who I am now.",
                "### Which kind of dance do you enjoy most, and why?",
                "**Michaela:** Honestly, it's hard to choose between classical and contemporary. But I think contemporary lets a dancer express themselves and experiment in different ways. It gives you a sense of freedom.",
                "**Katerina:** I've only tried ballet and contemporary. I enjoy ballet more, though, because I feel it suits my personality better and helps me express myself.",
                "![](images/dance-1.jpg)",
                "![](images/dance-3.jpg)",
                "### Has dance changed the way you see yourself? Has it changed your character?",
                "**Michaela:** Definitely. Dance has shaped my character. It's taught me that I have to work hard and keep at it to get what I want. It's also helped me understand myself, because I know my limits. But the most important thing is that how far I go depends on me and on how much I want to grow.",
                "**Katerina:** It's definitely boosted my confidence. Being on stage pushes me to look after myself: not to get injured, to exercise, to eat properly and to live more healthily. It also helps me with stress.",
                "### How many hours a week do you spend dancing?",
                "**Michaela:** I have nine hours of class a week, though really it's more, because I have to get to the school early to warm up and I usually don't leave straight after class.",
                "**Katerina:** About seven or eight hours a week, and more when we have rehearsals. With schoolwork it's hard right now, but I'm not going to stop. If anything, I'll try to find the time and go as often as I can.",
                "### What's the hardest part of preparing?",
                "**Michaela:** For me it's the rehearsals. They happen even when I've got no energy or something else is going on in my life. Either way, rehearsals have to happen.",
                "**Katerina:** Maybe it's that sometimes I just don't feel like going to class. But I have to be consistent, and I always go. When class is over, I leave happier.",
                "### Does dance affect your school timetable and study time?",
                "**Michaela:** It definitely cuts into study time. But because it relaxes me, I get home and can study more effectively.",
                "**Katerina:** Yes, especially this year, because I have more studying to do. I've even missed dance classes because of it. Still, I try to keep a balance and find time for both.",
                "![](images/dance-4.jpg)",
                "### Are you thinking of becoming a dance teacher or a dancer?",
                "**Michaela:** Yes, I made that decision a few years ago. It's the only job I can imagine for myself. Dance and art can change a lot of things.",
                "**Katerina:** No. As much as I love dance, I'm not thinking of doing it for a living. Maybe I could dance professionally, but teach? No way…",
                "### Does your dance school have a Christmas tradition?",
                "**Michaela:** Yes, every year we have a Christmas party. This year we're celebrating together with the 1st General Lyceum and the students from «Με ένα βιβλίο συντροφιά…» (“With a book for company…”). We'll dance, and they'll put on a puppet show!",
                "**Katerina:** Every year we usually decorate the school on 25 November, our teacher's name day. The younger children give an open class or a show, like this year, and we older students usually put on a short performance with the Mantzaros Philharmonic.",
                "### What would you say to someone thinking about starting dance?",
                "**Michaela:** I'd tell them to go for it! Even if they just want to dance to stay fit, they should do it, because it's the best way to express yourself. But most of all, the memories and friendships you make through dance are one of a kind!",
                "**Katerina:** I'd definitely say they have to try it, because you can't know something until you've tried it. Dance helps so much…"
            ],
            gr: [
                "Συναντήσαμε την Κατερίνα Κουλούρη, μαθήτρια της Β΄ Λυκείου του 2ου ΓΕΛ Κέρκυρας, και τη Μιχαέλα Σγούρου, μαθήτρια της Β΄ Λυκείου του 3ου ΓΕΛ Κέρκυρας, και συζητήσαμε για τον χορό.",
                "### Πώς και πότε ξεκινήσατε να ασχολείστε με τον χορό;",
                "**Μιχαέλα:** Ξεκίνησα χορό, όταν ήμουν τεσσάρων χρόνων. Θυμάμαι ότι ζητούσα από τους γονείς μου να με γράψουν σε Σχολή Χορού, γιατί ήθελα να μάθω να χορεύω.",
                "**Κατερίνα:** Ξεκίνησα, όταν ήμουν, περίπου, εφτά χρόνων. Από τότε δεν έχω σταματήσει τα μαθήματα χορού. Ακόμα και την περίοδο της πανδημίας έκανα μάθημα διαδικτυακά.",
                "### Τι ήταν αυτό που σας έκανε να αγαπήσετε τον χορό;",
                "**Μιχαέλα:** Νομίζω ότι αντιλήφθηκα την αξία του χορού, όταν πια άρχισα να χορεύω. Είναι τόσα πολλά αυτά που προσφέρει ο χορός…",
                "**Κατερίνα:** Ίσως, αγαπώ το μπαλέτο, επειδή ξεκίνησα μαθήματα από τόσο μικρή ηλικία. Ο κόσμος του χορού μου αρέσει, επίσης, πολύ και αγαπώ ιδιαίτερα και τη δασκάλα μου, με την οποία κάνω μάθημα όλα αυτά τα χρόνια. Πλέον, το μπαλέτο, θα έλεγα, ότι είναι μέρος της προσωπικότητάς μου.",
                "### Ποιο είδος χορού απολαμβάνετε περισσότερο και γιατί;",
                "**Μιχαέλα:** Ειλικρινά, είναι δύσκολο να επιλέξω ανάμεσα στον κλασικό και στον σύγχρονο χορό. Ωστόσο, ο σύγχρονος χορός πιστεύω πως δίνει τη δυνατότητα στον χορευτή και στη χορεύτρια να εκφραστεί και να πειραματιστεί με διάφορους τρόπους. Προσφέρει μια αίσθηση ελευθερίας.",
                "**Κατερίνα:** Δεν έχω δοκιμάσει πολλά είδη χορού παρά μόνον μπαλέτο και σύγχρονο. Απολαμβάνω πιο πολύ, όμως, το μπαλέτο, γιατί νιώθω ότι ταιριάζει περισσότερο στον χαρακτήρα μου και με βοηθά να εκφραστώ καλύτερα.",
                "![](images/dance-1.jpg)",
                "![](images/dance-3.jpg)",
                "### Πιστεύετε ότι ο χορός έχει αλλάξει τον τρόπο με τον οποίο βλέπετε τον εαυτό σας; Έχει αλλάξει ο χαρακτήρας σας;",
                "**Μιχαέλα:** Σίγουρα, ο χορός έχει διαμορφώσει τον χαρακτήρα μου. Μου έχει μάθει ότι πρέπει να δουλεύω πολύ, να προσπαθώ με συνέπεια, για να πετύχω ό,τι θέλω. Επίσης, με έχει βοηθήσει να καταλάβω τον εαυτό μου, καθώς καταλαβαίνω τα όριά μου. Αλλά το πιο σημαντικό είναι ότι η εξέλιξη που συντελείται εξαρτάται από εμένα και από την επιθυμία μου να εξελιχθώ.",
                "**Κατερίνα:** Σίγουρα, έχει τονώσει την αυτοπεποίθησή μου, καθώς η προβολή στη σκηνή με προκαλεί να προσέχω τον εαυτό μου, να μην τραυματιστώ, να ασκούμαι, να τρώω σωστά και να ακολουθώ έναν πιο υγιεινό τρόπο ζωής. Επίσης, με χαλαρώνει από το άγχος.",
                "### Πόσες ώρες την εβδομάδα αφιερώνετε στον χορό;",
                "**Μιχαέλα:** Κάθε εβδομάδα έχω εννιά ώρες μάθημα, αν και, ουσιαστικά, είναι περισσότερες, καθώς πρέπει να πηγαίνω στη Σχολή πιο νωρίς για ζέσταμα και, συνήθως, δεν φεύγω αμέσως μετά το μάθημα.",
                "**Κατερίνα:** Αφιερώνω, περίπου, εφτά με οκτώ ώρες την εβδομάδα. Βέβαια, όταν έχουμε πρόβες, οι ώρες αυξάνονται. Τώρα, με τα μαθήματα δυσκολεύομαι, αλλά δεν θα σταματήσω τα μαθήματα. Ίσα ίσα, θα προσπαθήσω να βρω χρόνο και να πηγαίνω στη Σχολή όσο περισσότερο μπορώ.",
                "### Ποιο είναι το δυσκολότερο μέρος της προετοιμασίας σας;",
                "**Μιχαέλα:** Κατά τη γνώμη μου το δυσκολότερο μέρος είναι οι πρόβες, οι οποίες γίνονται ακόμα και αν δεν έχω ενέργεια ή αν, παράλληλα, συμβαίνει κάτι άλλο στη ζωή μου. Σε κάθε περίπτωση, οι πρόβες πρέπει να γίνουν.",
                "**Κατερίνα:** Ίσως, το πιο δύσκολο είναι το γεγονός ότι κάποιες φορές δεν έχω όρεξη να πάω στο μάθημα. Όμως, πρέπει να είμαι συνεπής και πάντα πηγαίνω. Όταν τελειώνει το μάθημα, βγαίνω από τη Σχολή πιο χαρούμενη.",
                "### Επηρεάζεται το πρόγραμμα των μαθημάτων και της μελέτης σας λόγω της ενασχόλησής σας με τον χορό;",
                "**Μιχαέλα:** Σίγουρα μειώνει τον χρόνο μελέτης. Όμως, εφόσον με χαλαρώνει, γυρίζω σπίτι και μπορώ να διαβάσω πιο αποτελεσματικά.",
                "**Κατερίνα:** Ναι, ειδικά φέτος, γιατί έχω περισσότερο διάβασμα. Έχει τύχει, δηλαδή, να έχω χάσει μάθημα χορού, επειδή είχα διάβασμα. Ωστόσο, προσπαθώ να κρατώ ισορροπία και να βρίσκω χρόνο και για τα δύο.",
                "![](images/dance-4.jpg)",
                "### Σκέφτεστε να ακολουθήσετε το επάγγελμα της δασκάλας χορού ή της χορεύτριας;",
                "**Μιχαέλα:** Ναι, είναι μια απόφαση που έχω πάρει εδώ και κάποια χρόνια. Είναι το μόνο επάγγελμα που μπορώ να σκεφτώ για εμένα. Μέσα από τον χορό και την τέχνη μπορούν να συντελεστούν πολλές αλλαγές.",
                "**Κατερίνα:** Όχι, όσο και να μου αρέσει ο χορός, δεν σκέφτομαι να ασχοληθώ επαγγελματικά. Ίσως, θα μπορούσα να χορεύω επαγγελματικά, αλλά να διδάσκω, σε καμιά περίπτωση…",
                "### Έχετε κάποια χριστουγεννιάτικη συνήθεια στη Σχολή Χορού σας;",
                "**Μιχαέλα:** Ναι, κάθε χρόνο κάνουμε μια χριστουγεννιάτικη γιορτή. Φέτος, θα γιορτάσουμε μαζί με το 1ο ΓΕΛ και τους μαθητές και τις μαθήτριες από το «Με ένα βιβλίο συντροφιά…». Θα χορέψουμε και θα παίξουν κουκλοθέατρο!",
                "**Κατερίνα:** Συνήθως, κάθε χρόνο στολίζουμε τη Σχολή στις 25 Νοεμβρίου, στην ονομαστική γιορτή της δασκάλας μας. Τα μικρότερα παιδιά κάνουν ένα ανοιχτό μάθημα ή μια παράσταση, όπως φέτος, αλλά και εμείς οι μεγαλύτερες μαθήτριες κάνουμε, συνήθως, μια μικρή παράσταση με τη συνοδεία της Φιλαρμονικής «Μάντζαρος».",
                "### Τι θα θέλατε να πείτε σε κάποια ή κάποιον που σκέφτεται να ξεκινήσει χορό;",
                "**Μιχαέλα:** Θα του / της έλεγα να το τολμήσει! Ακόμα και αν θέλει, απλά, να ασχολείται με τον χορό ως μέσο γύμνασης του σώματός του / της, να το κάνει, γιατί είναι ο καλύτερος τρόπος έκφρασης. Αλλά το πιο σημαντικό είναι ότι οι αναμνήσεις και οι παρέες που μπορεί κανείς να δημιουργήσει μέσα από τον χορό είναι μοναδικές!",
                "**Κατερίνα:** Θα έλεγα σίγουρα ότι πρέπει οπωσδήποτε να το δοκιμάσει, γιατί κανείς δεν μπορεί να γνωρίζει κάτι αν δεν το δοκιμάσει. Γενικά, ο χορός βοηθά πάρα πολύ…"
            ]
        }
    },
    {
        id: "christmas-makeup",
        date: "2026-12-21",
        issue: "christmas-2026",
        topic: "makeup",
        author: "anastasia",
        image: "images/makeup.jpg",
        imagePosition: "50% 5%",
        imageAlt: {
            en: "Close-up of a face with pale blue and white sparkly eye make-up, black winged liner and glossy pink lips",
            gr: "Κοντινό πρόσωπο με γαλάζιο και λευκό αστραφτερό μακιγιάζ ματιών, μαύρο eyeliner και γυαλιστερά ροζ χείλη"
        },
        title: {
            en: "Christmas make-up",
            gr: "Χριστουγεννιάτικο μακιγιάζ"
        },
        excerpt: {
            en: "Pale blue shadow, white shimmer and tiny snowflakes: Melina Nita's step-by-step icy Christmas look.",
            gr: "Γαλάζιες σκιές, λευκή λάμψη και μικρές χιονονιφάδες: το παγωμένο χριστουγεννιάτικο look της Μελίνας Νίτα, βήμα βήμα."
        },
        body: {
            en: [
                "A sparkly Christmas look inspired by snow and the icy colours of winter: pale blue eyeshadow, white shimmer, black eyeliner, tiny snowflakes and a few small rhinestones.",
                "Make-up tips from Melina Nita, a first-year student at the 1st General Lyceum of Corfu.",
                "## 1. Prep your skin",
                "Start by cleansing and moisturising. Put on your moisturiser and let it sink in properly. Then use a primer to get your skin ready for make-up.",
                "## 2. Build the base",
                "Follow these steps for an even, natural-looking base.",
                "- **Skin tint / foundation:** apply a light base or foundation that matches your skin tone.",
                "- **Concealer:** dab it under the eyes, on the chin, a little on the forehead, and on any redness or blemishes.",
                "- **Bronzing & sculpting stick:** run it just under the cheekbones, around the edge of the forehead and lightly down the nose to give the face shape and depth.",
                "- **Liquid blush:** add a little to the cheeks for a fresh look.",
                "- **Powder:** set the base with powder.",
                "- **Powder bronzer and blush:** build up the colour and finish the base.",
                "- **Brows:** fill them in gently, following their natural shape.",
                "## 3. Eyes",
                "The eyes are the main event. Start with a soft pale-blue shadow over the whole lid. In the outer corner, add a deeper icy blue and blend it gently into the rest.",
                "Put a white or silver sparkly shadow in the inner corner to make it really bright, and add a touch of white shimmer to the centre of the lid.",
                "Next, draw black eyeliner along the upper lash line with a small flick outwards. Finish with black mascara on the top and bottom lashes.",
                "## 4. Christmas details",
                "To make it properly Christmassy, add tiny white snowflakes near the temples or under the eyes.",
                "Place small silver or clear rhinestones around the outer corners of the eyes. You can also add little white dots around the snowflakes so it looks like snow is falling on your face. Only use products and stickers that are safe for the eye area.",
                "## 5. Lips and finishing",
                "For the lips, go for a cool pink or nude liner, a soft pink lipstick and a clear, glossy gloss.",
                "Finish with a little white or silver shimmer on the cheekbones and, if you like, a setting spray so it lasts longer.",
                "The result: a bright, icy, eye-catching Christmas look with pale blue shadow, black eyeliner, white shimmer, snowflakes and tiny rhinestones."
            ],
            gr: [
                "Ένα λαμπερό χριστουγεννιάτικο μακιγιάζ εμπνευσμένο από το χιόνι και τις παγωμένες αποχρώσεις του χειμώνα. Το look συνδυάζει γαλάζιες σκιές, λευκή αστραφτερή λάμψη, μαύρο eyeliner, μικρές χιονονιφάδες και διακριτικά στρας.",
                "Συμβουλές μακιγιάζ από τη μαθήτρια της Α΄ τάξης του 1ου ΓΕΛ Κέρκυρας Μελίνα Νίτα.",
                "## 1. Προετοιμασία προσώπου",
                "Ξεκινάμε με τον καθαρισμό και την ενυδάτωση του προσώπου. Εφαρμόζουμε την ενυδατική μας κρέμα και περιμένουμε να απορροφηθεί καλά. Στη συνέχεια, χρησιμοποιούμε primer, για να προετοιμάσουμε την επιδερμίδα για το μακιγιάζ.",
                "## 2. Δημιουργία βάσης",
                "Ακολουθούμε τα παρακάτω βήματα, για να δημιουργήσουμε μια ομοιόμορφη και φυσική βάση.",
                "- **Skin tint / Foundation:** εφαρμόζουμε ένα ελαφρύ προϊόν βάσης ή foundation στην απόχρωση της επιδερμίδας.",
                "- **Concealer:** τοποθετούμε κάτω από τα μάτια, στο πιγούνι, λίγο στο μέτωπο και τοπικά σε τυχόν κοκκινίλες ή ατέλειες.",
                "- **Bronzing & Sculpting Stick:** εφαρμόζουμε το στικ λίγο κάτω από τα ζυγωματικά, περιμετρικά στο μέτωπο και ελαφρώς στη μύτη, για να δώσουμε διάσταση και σχήμα στο πρόσωπο.",
                "- **Υγρό ρουζ:** προσθέτουμε λίγο ρουζ στα μάγουλα για ένα φρέσκο αποτέλεσμα.",
                "- **Πούδρα:** σταθεροποιούμε τη βάση μας με πούδρα.",
                "- **Bronzer και ρουζ σε μορφή πούδρας:** ενισχύουμε το χρώμα και ολοκληρώνουμε τη βάση.",
                "- **Φρύδια:** γεμίζουμε απαλά τα φρύδια μας, ακολουθώντας το φυσικό τους σχήμα.",
                "## 3. Μακιγιάζ ματιών",
                "Τα μάτια αποτελούν το βασικό στοιχείο του μακιγιάζ. Αρχικά, εφαρμόζουμε μια απαλή γαλάζια σκιά σε όλο το κινητό βλέφαρο. Στην εξωτερική γωνία προσθέτουμε μια πιο έντονη παγωμένη μπλε σκιά και την αναμειγνύουμε απαλά με την υπόλοιπη σκιά.",
                "Στην εσωτερική γωνία του ματιού τοποθετούμε λευκή ή ασημί sparkling σκιά, για να δημιουργήσουμε έντονη φωτεινότητα. Προσθέτουμε, επίσης, λίγη λευκή λάμψη στο κέντρο του βλεφάρου.",
                "Στη συνέχεια, σχεδιάζουμε μαύρο eyeliner κατά μήκος της πάνω γραμμής των βλεφαρίδων, με μια μικρή γωνία προς τα έξω. Ολοκληρώνουμε με μαύρη μάσκαρα στις πάνω και κάτω βλεφαρίδες.",
                "## 4. Χριστουγεννιάτικες λεπτομέρειες",
                "Για να αποκτήσει το μακιγιάζ τον πραγματικό χριστουγεννιάτικο χαρακτήρα του, προσθέτουμε μικρές λευκές χιονονιφάδες κοντά στους κροτάφους ή κάτω από τα μάτια.",
                "Τοποθετούμε μικρά ασημί ή διάφανα στρας γύρω από τις εξωτερικές γωνίες των ματιών. Μπορούμε, επίσης, να προσθέσουμε μικρές λευκές κουκκίδες γύρω από τις χιονονιφάδες, δημιουργώντας την αίσθηση ότι πέφτει χιόνι στο πρόσωπο. Χρησιμοποιούμε μόνον προϊόντα και αυτοκόλλητα κατάλληλα για την περιοχή των ματιών.",
                "## 5. Χείλη και ολοκλήρωση",
                "Για τα χείλη επιλέγουμε μολύβι σε ψυχρή ροζ ή nude απόχρωση, απαλό ροζ κραγιόν και διάφανο γυαλιστερό gloss.",
                "Ολοκληρώνουμε με λίγη λευκή ή ασημί λάμψη στα ζυγωματικά και, προαιρετικά, με σταθεροποιητικό σπρέι για μεγαλύτερη διάρκεια.",
                "Το τελικό αποτέλεσμα είναι ένα λαμπερό, παγωμένο και εντυπωσιακό χριστουγεννιάτικο μακιγιάζ, με γαλάζιες σκιές, μαύρο eyeliner, λευκή λάμψη, χιονονιφάδες και μικρά στρας."
            ]
        }
    },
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
