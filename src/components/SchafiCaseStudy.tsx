import SiteHeader from './SiteHeader';
import { SiteFooter } from './Contact';
import { ArrowRight, ExternalArrow } from './Icons';
import { SCHAFI_PLAY_URL } from '../links';
import appHome from '../assets/schafi/app-home.webp';
import lessonTrump from '../assets/schafi/lesson-trump.webp';
import tableTip from '../assets/schafi/table-tip.webp';
import hochzeitKontra from '../assets/schafi/hochzeit-kontra.webp';
import hochzeitSwap from '../assets/schafi/hochzeit-swap.webp';
import desktopHome from '../assets/schafi/desktop-home.webp';
import learningPath from '../assets/schafi/learning-path.webp';
import lessonMistake from '../assets/schafi/lesson-mistake.webp';
import stammtisch from '../assets/schafi/stammtisch.webp';
import friends from '../assets/schafi/friends.webp';
import leaderboard from '../assets/schafi/leaderboard.webp';
import deckChoice from '../assets/schafi/deck-choice.webp';
import scoring from '../assets/schafi/scoring.webp';
import splash from '../assets/schafi/splash.webp';
import iconVariants from '../assets/schafi/icon-variants.webp';
import faceStandard from '../assets/schafi/face-standard.webp';
import facePleased from '../assets/schafi/face-pleased.webp';
import faceVeryHappy from '../assets/schafi/face-very-happy.webp';
import faceSurprised from '../assets/schafi/face-surprised.webp';
import faceSceptical from '../assets/schafi/face-sceptical.webp';
import faceAnnoyed from '../assets/schafi/face-annoyed.webp';

const sections = [
    { id: 'problem', title: 'Problem' },
    { id: 'goal', title: 'Goal' },
    { id: 'process', title: 'Process' },
    { id: 'brand', title: 'Brand & mascot' },
    { id: 'decisions', title: 'Key decisions' },
    { id: 'outcome', title: 'Outcome' },
];

const steps = [
    {
        title: 'From Almsommer to Schafi',
        text: 'Schafi grew out of Almsommer, my first version of the game: offline, against the computer, with a deck I illustrated myself. Schafi builds on its rules engine, switches to the classic Bavarian deck, turns it into an online game and gets its own mascot.',
    },
    {
        title: 'Rules engine',
        text: 'Sauspiel, Solo, Wenz, Hochzeit and Tout, Kontra and Retour, plus Geier, Farbgeier, Farbwenz and Ramsch as house rules, with the short or the long deck. The engine decides which cards are legal on every move; the others are greyed out, so there are no error messages.',
    },
    {
        title: 'Computer players that think ahead',
        text: 'A computer player knows only its own hand and the cards played so far. It imagines many deals of the unknown cards that fit what it knows, plays each of its cards through to the end on every one and picks the card that wins most on average. Three levels: 14 imagined deals per card on medium, 48 on hard.',
    },
    {
        title: 'Online game server',
        text: 'A Colyseus server on Fly.io runs every table. Quick match at open tables with your own house rules, or a private Stammtisch shared by a five-letter code. Friends, invites, a weekly leaderboard and the game’s coins live in Supabase.',
    },
    {
        title: 'Learning path and rulebook',
        text: 'Chapters of short lessons, each ending with a practice game. The exercises – find the trump, who wins the trick, which card may you play, count the points – are checked by the same engine that runs the game, so a lesson can never contradict the rules. Wrong answers come back the next day. A searchable rulebook with small try-it-yourself quizzes covers the rest.',
    },
    {
        title: 'Three decks',
        text: 'Players choose between three decks, among them the Nürnberger Adler from the late 19th century, which I restored from scans of an old print.',
    },
];

const faces = [
    { src: faceStandard, name: 'Neutral', use: 'Tips and questions' },
    { src: facePleased, name: 'Happy', use: 'A right answer' },
    { src: faceVeryHappy, name: 'Very happy', use: 'Lesson done, a Solo won' },
    { src: faceSurprised, name: 'Surprised', use: 'A wrong answer, a Solo called' },
    { src: faceSceptical, name: 'Annoyed', use: '“Let’s practise this again tomorrow”' },
    { src: faceAnnoyed, name: 'Frustrated', use: 'A lost trick – never sad, never angry' },
];

const decisions = [
    {
        title: 'Learn by playing',
        text: 'Rules are taught in context, with a tip for every move of the first game, not in a manual up front.',
    },
    {
        title: 'One engine for everything',
        text: 'The game, the lessons and the rulebook quizzes all ask the same rules engine, so they can never disagree.',
    },
    {
        title: 'Mistakes are hints',
        text: 'A wrong answer gets “Huch, knapp daneben!” and one sentence on why – no lives, no penalty, try again as often as you like.',
    },
    {
        title: 'Schafi teaches, never plays',
        text: 'The mascot is the teacher and the host. The computer opponents are other characters, so Schafi is never the one who beats you.',
    },
    {
        title: 'The server decides',
        text: 'Every move is checked on the server and hidden hands never leave it, so nobody can cheat by reading network traffic.',
    },
    {
        title: 'Tap twice to play',
        text: 'On phones the table has its own portrait layout, and a card is played with a second tap, so you can’t play the wrong one by accident.',
    },
];

function SchafiCaseStudy() {
    return (
        <>
            <SiteHeader page="sub" />
            <main>
                <section className="container case-intro" aria-labelledby="case-title">
                    <p className="label label--accent">Case study · Solo project</p>
                    <h1 id="case-title" className="case-title">Schafi – Schafkopf for everyone</h1>
                    <p className="case-lead">
                        Schafkopf, the Bavarian card game, for Android, iOS and the web: learn it step by step with
                        Schafi, play online with friends or at an open table, or against three computer opponents that
                        think ahead.
                    </p>
                    <dl className="facts case-facts">
                        <div><dt className="label">Role</dt><dd>Concept, illustration, design, code and game server</dd></div>
                        <div><dt className="label">Tools</dt><dd>React Native, Expo, Colyseus, Supabase, Procreate</dd></div>
                        {/* TODO(Maria): Zeitraum inkl. Almsommer prüfen */}
                        <div><dt className="label">Timeline</dt><dd>2026</dd></div>
                        {/* TODO(Maria): nach der Freigabe auf „Available on the App Store and Google Play“ ändern und Store-Links ergänzen */}
                        <div><dt className="label">Status</dt><dd>Launching on the App Store and Google Play</dd></div>
                    </dl>
                    <div className="button-row">
                        <a className="btn btn--primary" href={SCHAFI_PLAY_URL} target="_blank" rel="noopener noreferrer">Play in the browser <ExternalArrow /></a>
                    </div>
                </section>

                <div className="container">
                    <div className="case-hero">
                        <img src={appHome} width={600} height={1300} alt="The home screen: the Schafi logo with Schafi holding a heart and an acorn card, Learn, Tasks and House rules, Play online and Play the computer" />
                        <img src={lessonTrump} width={600} height={1300} alt="A lesson: Schafi asks which card is trump, four cards to choose from" />
                        <img src={tableTip} width={600} height={1300} alt="A Sauspiel at the table on a phone, with Schafi’s avatar and a speech bubble in the corner" />
                    </div>
                </div>

                <div className="container case-body">
                    <nav className="case-toc" aria-label="On this page">
                        <p className="label">On this page</p>
                        {sections.map((section) => (
                            <a key={section.id} href={`#${section.id}`}>{section.title}</a>
                        ))}
                    </nav>

                    <article className="case-article">
                        <section id="problem" aria-labelledby="h-problem">
                            <h2 id="h-problem" className="h3-lg">The problem</h2>
                            {/* TODO(Maria): in eigenen Worten – aufgewachsen in der Oberpfalz, jetzt in Kopenhagen, das Schafkopfen mit den eigenen Leuten fehlt. Was macht das Lernen schwer, wen hast du dabei beobachtet? */}
                            <p>
                                Schafkopf is Bavaria’s favourite card game, but it is hard to learn without someone who
                                already plays. And you need four players at one table.
                            </p>
                        </section>

                        <section id="goal" aria-labelledby="h-goal">
                            <h2 id="h-goal" className="h3-lg">The goal</h2>
                            <p>
                                Make my favourite card game easier to learn for people outside Bavaria, and make sure there
                                is always a table: with friends online, with strangers at an open table, or with the computer.
                            </p>
                        </section>

                        <section id="process" aria-labelledby="h-process">
                            <h2 id="h-process" className="h3-lg">Process</h2>
                            <ol className="steps">
                                {steps.map((step, i) => (
                                    <li key={step.title}>
                                        <span className="number">{String(i + 1).padStart(2, '0')}</span>
                                        <div>
                                            <h3 className="step-title">{step.title}</h3>
                                            <p className="text-small">{step.text}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                            <figure className="case-figure">
                                <img className="case-wide" src={hochzeitSwap} width={1600} height={957} loading="lazy" alt="A Hochzeit on a wide screen: you get the Eichel-Ober and have to give a card in return, with the hint “Choose a card that is not trump”" />
                                <figcaption className="caption">A Hochzeit: you take your partner’s only trump and give back a card that is not trump. The engine only lets you pick a legal one.</figcaption>
                            </figure>
                            <figure className="case-figure">
                                <div className="case-shots">
                                    <img src={hochzeitKontra} width={1600} height={951} loading="lazy" alt="The game table on a wide screen: a Hochzeit with Kontra, partner and opponents marked, a trick in the middle" />
                                    <img src={tableTip} width={600} height={1300} loading="lazy" alt="A game in the portrait layout for phones" />
                                </div>
                                <figcaption className="caption">One table, two layouts: it scales like a browser game, with its own portrait layout for phones.</figcaption>
                            </figure>
                            <figure className="case-figure">
                                <img className="case-wide" src={desktopHome} width={1600} height={952} loading="lazy" alt="The home screen on a wide screen: the Schafkopf logo with a fan of cards and Play online on the left; friends, the daily and weekly task and the next lesson on the right" />
                                <figcaption className="caption">The home screen on a wide screen: friends, tasks and the next lesson sit beside the one yellow button.</figcaption>
                            </figure>
                            <figure className="case-figure">
                                <div className="case-shots case-shots--phones">
                                    <img src={learningPath} width={600} height={1300} loading="lazy" alt="The learning path in chapter 2, Trumps: a finished quiz, a treasure chest and the current lesson “Hearts are trump” with Schafi next to it" />
                                    <img src={lessonMistake} width={600} height={1300} loading="lazy" alt="A wrong answer in a lesson: “Huch, knapp daneben!” with a short explanation and a Try again button" />
                                </div>
                                <figcaption className="caption">The learning path, and what happens after a wrong answer: a hint, not a penalty.</figcaption>
                            </figure>
                            <figure className="case-figure">
                                <div className="case-shots case-shots--phones case-shots--three">
                                    <img src={stammtisch} width={600} height={1300} loading="lazy" alt="A private Stammtisch with its five-letter table code, the host and three free seats with Invite buttons" />
                                    <img src={friends} width={600} height={1300} loading="lazy" alt="The friends list: who was online recently, Invite buttons and a link to share" />
                                    <img src={leaderboard} width={600} height={1300} loading="lazy" alt="The weekly leaderboard with points from this week’s online games" />
                                </div>
                                <figcaption className="caption">Playing online: a private Stammtisch shared by code, friends and a weekly leaderboard.</figcaption>
                            </figure>
                            <figure className="case-figure">
                                <div className="case-shots case-shots--phones">
                                    <img src={deckChoice} width={600} height={1300} loading="lazy" alt="Choosing a deck: Schafi, Bayerisch 1935 and Nürnberger Adler" />
                                    <img src={scoring} width={600} height={1300} loading="lazy" alt="Scoring after a game: won with 95 points, Schneider, and the coins for each player" />
                                </div>
                                <figcaption className="caption">Three decks to choose from, and scoring done for you after every game.</figcaption>
                            </figure>
                        </section>

                        <section id="brand" aria-labelledby="h-brand">
                            <h2 id="h-brand" className="h3-lg">Brand &amp; mascot</h2>
                            <p>
                                The name is a pun: Schaf-kopf becomes Schafi, a small, round sheep. I drew Schafi in
                                Procreate as one body with the face on its own layer, so a new expression is a new face,
                                not a new drawing. Schafi replaced the acorn as logo and app icon, and every expression has
                                a job in the app.
                            </p>
                            <ul className="faces" aria-label="Schafi’s six expressions">
                                {faces.map((face) => (
                                    <li key={face.name} className="face">
                                        <img src={face.src} width={400} height={382} loading="lazy" alt="" />
                                        <span className="face-name">{face.name}</span>
                                        <span className="caption">{face.use}</span>
                                    </li>
                                ))}
                            </ul>
                            <p>
                                The app is fir green with one warm accent, butter yellow. There is only ever one butter
                                button per screen, so the main action is never in doubt, and every text colour meets
                                WCAG AA contrast. Headings are set in Fredoka, whose round shapes match Schafi’s line.
                            </p>
                            <figure className="case-figure">
                                <img className="case-wide" src={iconVariants} width={1600} height={533} loading="lazy" alt="Three app icon variants, each on dark green: Schafi holding a heart and an acorn card, Schafi with cards in the wool, and Schafi with a golden crown" />
                                <figcaption className="caption">App icon variants. Schafi’s head stays inside the safe zone, so the icon also works on Android.</figcaption>
                            </figure>
                            <figure className="case-figure">
                                <div className="case-shots case-shots--phones">
                                    <img src={splash} width={600} height={1298} loading="lazy" alt="The splash screen: Schafi with a heart and an acorn card above the SCHAFKOPF wordmark and a yellow line" />
                                    <img src={appHome} width={600} height={1300} loading="lazy" alt="The home screen the splash screen leads to" />
                                </div>
                                <figcaption className="caption">The splash screen: Schafi hops in, then the yellow line under the wordmark draws itself.</figcaption>
                            </figure>
                        </section>

                        <section id="decisions" aria-labelledby="h-decisions">
                            <h2 id="h-decisions" className="h3-lg">Key decisions</h2>
                            <div className="decision-grid">
                                {decisions.map((decision) => (
                                    <div key={decision.title} className="decision">
                                        <h3 className="step-title">{decision.title}</h3>
                                        <p className="text-small">{decision.text}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section id="outcome" aria-labelledby="h-outcome">
                            <h2 id="h-outcome" className="h3-lg">Outcome &amp; next steps</h2>
                            {/* TODO(Maria): Anzahl der Tests auf den aktuellen Stand bringen */}
                            <p>
                                One Expo / React Native codebase runs on Android, iOS and the web, with 160 unit tests for
                                the rules, the computer players, scoring, house rules and the server game. A closed test on
                                Android is done, and the app is on its way to the App Store and Google Play; until then you
                                can play in the browser.
                            </p>
                            {/* TODO(Maria): nach dem Launch – Downloads, Bewertungen, Tester-Zitate; eigenes Fazit in 1–2 Sätzen */}
                        </section>
                    </article>
                </div>

                <section className="next-project" aria-label="Next project">
                    <a className="container next-project-link" href="/#husk">
                        <span>
                            <span className="label">Next project</span>
                            <span className="next-project-title">Husk – learn Danish</span>
                        </span>
                        <ArrowRight size={32} />
                    </a>
                </section>
            </main>
            <SiteFooter />
        </>
    );
}

export default SchafiCaseStudy;
