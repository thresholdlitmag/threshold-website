/**
 * The gallery "database".
 *
 * Each published work is one record here, with the same fields you would
 * use in a real database table:
 *
 *   title     — name of the piece
 *   type      — "poetry" | "prose" | "art" | "music" | "spotlight"
 *               (music displays like art — upload the sheet music as an
 *               image; spotlight displays like prose)
 *   medium    — art only (e.g. Watercolor, Digital, Mixed Media, Acrylic)
 *   author    — the contributor's name
 *   volume    — which volume of Threshold it appeared in
 *   excerpt   — short preview shown on cards (writing only)
 *   fullText  — the complete piece, shown on the work's own page.
 *               Use a blank line between stanzas/paragraphs; for poetry,
 *               plain line breaks within a stanza are preserved.
 *
 *               Formatting tags (these also work in `excerpt`):
 *
 *                 [i]…[/i]              italic
 *                 [b]…[/b]              bold
 *                 [br]                  prose: new line in the same
 *                                       paragraph, with no indent
 *                 [h]…[/h]              a heading: bigger and bold, on
 *                                       a line of its own
 *                 [center]…[/center]    centre a line
 *                 [right]…[/right]      set a line to the right
 *                 [left]…[/left]        back to the left
 *
 *               Put an alignment tag alone on its own line to align
 *               every line until it is closed:
 *
 *                 [right]
 *                 these three lines
 *                 all sit to the
 *                 right of the page
 *                 [/right]
 *
 *               Spaces at the start of a line are kept, so a poem can be
 *               indented as it is on paper. The indent every line after
 *               the first shares (the code's own indent, like the six
 *               spaces lining lines up under `fullText:`) is ignored, so
 *               only spaces beyond it show. Anything that isn't a tag is
 *               printed as written.
 *   shadwell  — optional; marks a Shadwell competition winner so it
 *               shows under Past Winners on the Shadwell page:
 *                 shadwell: { year: 2026, category: "prose", place: 1 },
 *               category is "prose" or "poetry" (add more in
 *               SHADWELL_CATEGORIES below); place is 1, 2, or 3.
 *   landscape — art/music only; set `landscape: true` when the image is
 *               wider than it is tall. Only landscape images (and
 *               writing) appear in Recent Highlights on the Home page,
 *               so the row of three lines up neatly.
 *   imageUrl  — art only. Either:
 *                 • a file committed to this repo's public/art/ folder,
 *                   referenced as "/art/filename.jpg"  (recommended), or
 *                 • a full https:// link to an image hosted elsewhere
 *                   (Imgur, Google Drive direct link, etc.)
 * The Home page picks its featured work, highlights, and "In This
 * Volume" list at random on every visit, and the Gallery shuffles its
 * order — no flags needed.
 *
 * Every work automatically gets its own page at /gallery/<id>.
 */

/** Shadwell categories, in the order the Shadwell page lists them. */
export const SHADWELL_CATEGORIES = [
  { value: "prose", label: "Prose" },
  { value: "poetry", label: "Poetry" },
] as const;

export type ShadwellCategory = (typeof SHADWELL_CATEGORIES)[number]["value"];

export type WorkType = "poetry" | "prose" | "art" | "music" | "spotlight";

export interface ShadwellPlacing {
  year: number;
  category: ShadwellCategory;
  place: 1 | 2 | 3;
}

export interface Work {
  id: string;
  title: string;
  type: WorkType;
  medium?: string;
  author: string;
  volume: string;
  excerpt?: string;
  fullText?: string;
  imageUrl?: string;
  featured?: boolean;
  highlight?: boolean;
  landscape?: boolean;
  shadwell?: ShadwellPlacing;
}

export const VOLUMES = ["Volume XXXIX — Spring 2026"] as const;

export const LATEST_VOLUME = VOLUMES[0];

export const WORKS: Work[] = [
  {
    id: "w1",
    title: "O’ Great Goddess Durga",
    type: "poetry",
    author: "Bastion Price",
    volume: "Volume XXXIX — Spring 2026",
    excerpt:
      "The great goddess Durga, embodiment of power / An array of 16 arms, like petals of a flower / Each holding a weapon, of each there are only one / Grinning cheekily after a battle easilly won",
    fullText: 
      `[left]
      The great goddess Durga, embodiment of power
      An array of 16 arms, like petals of a flower
      Each holding a weapon, of each there are only one
      Grinning cheekily after a battle easily won
      
      O’ great goddess Durga, how strong are you so?
      To easily vanquish such a violent, terrible foe
      As Mahisha-asura, the demon buffalo
      With which no other than you could go toe to toe
      
      With such a loyal companion, a dog biting the toe
      Of the great evil beast that comes from below
      Serving as a stand, a pillar of support
      None less loyal than you could help fight this sort
      
      O’ great goddess Durga, why treat your companion so?
      As to step on him like a soft pile of snow
      Or perhaps this is an agreement, the dog doesn’t mind
      Maybe this companion is just far too kind
      
      This evil, wretched pest, a demon, a worm
      You thought you could hide from us your true form?
      Well we all see you now, demon as you are
      Hung by the hand of Durga’s great arm
      
      O’ great goddess Durga, you rid us of this plague
      That must have hatched from the most rotten egg
      You will get no mercy, not from her nor we
      For all of the lives you slaughtered like innocent sheep
      [/left]`,
  },
  {
    id: "w2",
    title: "Abandoned",
    type: "prose",
    author: "Cora Lin",
    volume: "Volume XXXIX — Spring 2026",
    excerpt:
      "Mahishasura flew at Durga, and Durga killed him; Brahma’s blessing left the demon immune to man, god, and beast, but he had left a loophole—a woman’s hand. Mahishasura was the reason for her birth, and now she was the reason for his death.",
    fullText: 
      `[left]
      Mahishasura flew at Durga, and Durga killed him; Brahma’s blessing left the demon
      immune to man, god, and beast, but he had left a loophole—a woman’s hand. Mahishasura was
      the reason for her birth, and now she was the reason for his death. The lord of the gods’ mistake
      was now resolved in blood; the metallic scent filled the air, thick enough to taste. The gods and
      the people praised Durga, called her Mahishasuramardini, slayer of Mahishasura, and for a
      moment she was the greatest being in all the realms. Gold and jewels shining in the light,
      weapons edged in red, she was the image of victory, an avenging angel for all to behold. Below
      her, Mahisha’s body leaked crimson.
      
      And then she was gone. A woman, Mahishasuramardini now learned, was a warrior only
      in a time of crisis. Without that crisis—without Mahisha—Durga was unnecessary, an aberration
      in the natural order of male warriors. She disappeared from the world, to be called if another
      catastrophe occurred, because when else would she be useful? To clean house, and cook food,
      and raise children? Certainly not. So the goddess was gone from the world, and her lion was
      taken with her, and all was right again. Or, if not right, better than it would be if she stayed.
     
      In a world outside the world, Mahishasuramardini waited. First, she spent the days
      exploring her new home, a place that was Earth’s mirror sans population. The goddess and her
      lion prowled the abandoned lands, lush of foliage yet desolate of men. Trees towered overhead,
      casting the pair in shadow; her cat hunted not for food—they needed none—but to pass the time.
      This, she gathered, was the land of the gods—but the land of the gods, too, had no use for a
      woman warrior. Her lion did not age, and she realized that she did not either; she only waited.
      
      Eventually, the goddess was called, and she answered—vanquished the demons and
      reveled in her brief escape. The humans she saved hailed her as a manifestation of Durga, there
      and gone again while she was needed. I am not a manifestation, she wanted to say. I am a
      person. My own person. But the second she started to speak, she was gone again, back to the
      lonely land of the gods. A manifestation no longer invoked, there she stood. In that moment, she
      cursed them all—her creators, who had cast her aside, whose beck and call she was still 
      obligated to answer; their followers, who abused her power never knowing the cost. She cursed 
      this other Durga, whoever she was, who was useful when she was not.
      
      And forever, she waited, a fog settling over her heart.
      
      One day, she was called again. The voice was different, as they always were. She
      appeared, as she always did. She was in a dim, cramped room, hardly fit for the summoning of a
      goddess. Low-burning lamps filled the room with the smell of oil, overpowering the soft scent of
      wet stone. A man was on his knees before her, hands clasped in prayer. “Goddess
      Mahishasuramardini,” he started, his voice trembling, “I give to you this offering.” He held up
      something in his hands: a small sculpture of brown stone, depicting a woman with sixteen arms
      standing atop a lion and the body of a buffalo, a demonic man leaping at her from the buffalo’s
      severed neck. The scene was framed in flowers and impossible swirls of stone. The goddess
      frowned. It was beautiful, certainly, but what purpose was there in an offering to her, the eternal
      wraith of the land of the gods?
      
      And then, with a rush, she remembered. Blood on her tongue, her swords, in the air. The
      give of the body of Mahisha’s buffalo form beneath her foot. The shine of golden bangles and
      earrings, flecked with glossy red. The hollow, shining praise of gods and men alike, on their
      knees the way this man—this sculptor—was now. She recalled every detail of the moment of 
      glory rendered in exacting miniature before her. The sparkling second before she was discarded,
      betrayed, tossed away when her purpose was done.
      
      Mahishasuramardini would not be cast aside again.
      
      The goddess took the sculpture. Intricately carved and now full of meaning, it was the
      greatest gift ever given to her; certainly her life, intended to be spent in others’ wars, could not
      compare. The light of the oil lamps reflected off its surface, making it seem to glow. “Thank
      you,” she said. “I will treasure this.” The sculptor’s canny eyes began to angle upward—
      And then, once again, she was gone.
      [/left]`,
  },
  {
    id: "w3",
    title: "Loving Feathers",
    type: "art",
    medium: "Acrylic",
    author: "Kina Xu",
    volume: "Volume XXXIX — Spring 2026",
    highlight: true,
    imageUrl: "/art/lovingfeathers.jpg",
    landscape: true,
  },
  {
    id: "w4",
    title: "fluffy white clouds",
    type: "poetry",
    author: "Ojasvi Ramani",
    volume: "Volume XXXIX — Spring 2026",
    shadwell: { year: 2026, category: "poetry", place: 3 },
    excerpt: 
      "they were hung up a little too high / fasted with tape and barely sticky adhesive / we teetered tall on our ladder / my hand barely reaching the dusty corners",
    fullText: 
      `[left]
      they were hung up a little too high
      fastened with tape and barely sticky adhesive
      we teetered tall on our ladder
      my hand barely reaching the dusty corners
      the 2 feet you had on me felt like miles apart
      we argued about placement as sisters do
      and who got to add the last sticker
      there were always little things to complain about
      we don’t argue anymore
      after a trip to IKEA and a haul of decorations
      we accessorized together
      but i had my own room
      coated in the buttery walls
      the large painted tree
      i whined about for years
      still shines against the now dull background
      the clouds framing your bright blue walls
      have begun to fade
      slowly peeling from their spots high up
      they complement the background
      of every facetime
      your image furnished with
      skyscrapers and workshops
      i used to wish i lived in your room
      protected by the barrier of clouds
      curling up next to you
      with tales of wizards and nonsense
      whispering through the air
      the tiny bathroom that separated us
      felt like miles between our rooms
      now the miles pile up
      as our minutes become short
      the clouds
      that frame the bright blue walls
      felt comforting in our little years
      but as i shiver through the winter
      work and stress
      reaching the clouds in the corner
      i realize the warmth
      that circled through this room
      existed only because of you
      [/left]`,
  },
  {
    id: "w5",
    title: "Sin Stubborn",
    type: "poetry",
    author: "Kobimtochi Obi",
    volume: "Volume XXXIX — Spring 2026",
    excerpt:
      "the serpent's fruit / didn't leave me with childbirth / but it did bless me with stubborn hands / that creep south / splaying around in all things Eve",
    fullText:
      `[center]
      the serpent’s fruit 
      didn’t leave me with childbirth
      but it did bless me with stubborn hands
      that creep south
      splaying around in all things Eve
      [/center]

      [right]
      she cuts her lips open
      morphs her words
      from dust
      to wind 
      to music
      tell me more 
      about fields that savour sun 
      and tilt you to an earth-bound heaven
      about girls who leave you moons
      full of harsh white craters
      rejection painted in each one     
      [/right]

      [left]
      when she asks why my hand lingers
      like the last dance at a masquerade ball
      i tell her i’m bearing a sin
      as we sit in our makeshift hell each afternoon
      burning from our cancer-giving star
      the push/pull/stop it of our bodies
      [/left]      
      
      [right]
      we let ouroboros mold us
      hoping to never return to dust
      her teeth sickle into me
      i taste of reprieve
      lust and scales 
      [/right]

      [center]
      my skin has spent too many shades of red
      still my hands are nailed to her axis
      my blood desecrating the garden
      fleeing from 
      stars
      hells
      and girls.
      [/center]`,
  },
  {
    id: "w6",
    title: "Hideaway",
    type: "art",
    medium: "Mixed Media",
    author: "Moubon Ray Kurukumbi",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/art/hideaway.jpg",
  },
  {
    id: "w7",
    title: "Free Birds",
    type: "prose",
    author: "Justin Yu",
    volume: "Volume XXXIX — Spring 2026",
    shadwell: { year: 2026, category: "prose", place: 3 },
    excerpt:
      "When we first arrived in America, it was all over the news. “From Virginia Suburb, a Dissident Chinese Writer Continues His Mission,” reported The New York Times, along with a picture of my parents holding a three-year-old me. ",
    fullText: 
      `[left]
      When we first arrived in America, it was all over the news. “From Virginia Suburb, a Dissident 
      Chinese Writer Continues His Mission,” reported The New York Times, along with a picture of my 
      parents holding a three-year-old me. From Time Magazine: “Facing Censorship and Abuse, a Chinese 
      Writer Chooses Exile.” You get the gist. My father was praised in pretty much all the big-name 
      Western newspapers as one of China’s most prominent dissident essayists and critics. The adults in my 
      life, from my friend’s parents to my teachers to the people in church, all knew our story and therefore 
      made the logical assumption that such an inspirational figure of a father must surely be a hero in my 
      young eyes. However, I must confess to a different story. 

      Growing up, I never had the strongest connection with my father. This was mainly because I 
      could not understand why I was so different from everyone else: I spoke English with an accent, ate 
      different food, and found it hard to make friends among my mostly white classmates. While other kids 
      brought foods like fried chicken for lunch, I brought fried tofu. My classmates went to church on Sundays; 
      I went to Chinese school. Complaints and accusations towards my father constantly occupied my thoughts. 
      Why did I have to live somewhere where I clearly didn’t belong? Why couldn’t we just live in China, where 
      everyone looked and acted like us? I did not understand my father, and I understood even less why he chose 
      such a difficult path for himself and his family. In short, I harbored a grudge. 
      
      Additionally, it wasn’t just about me (though like all young children I rarely had thoughts beyond myself). 
      My father unquestionably had it even worse. Already well into his 40s, he possessed neither the cognitive 
      flexibility nor social integration skills that a child such as me had. An immigrant’s life is difficult. He 
      could barely speak English, did not have a driver’s license, and all in all was about as useful in America 
      as a one-legged man in a butt-kicking competition. It did not help that my mother would always tell me: 
      “If your father wrote books in China, we would be millionaires.” “Well then, why didn’t he?” I’d ask. The 
      answer would be the same I’d always get whenever I unwisely decided to vocalize my grievances, and that was 
      “freedom,” which only served to increase my frustrations. What did a little freedom here and there matter 
      if we could be rich? If we could belong? If I didn’t have to speak for my own dad when out buying groceries 
      because he was ashamed of his poor English? If I didn’t have to feel embarrassed of my parents every time 
      my friends came over to my house? 
      
      As a result, my relationship with my father became strained and distant, characterized by filial piety rather 
      than love. We hardly spoke to each other; the only interaction we’d have was when he drove me to school, and 
      those long rides would be silent and tense. I recall having once valued my best friend at the time over my parents—a 
      thought that no child should have about the ones who raised them. Disconnected from both my peers and my parents, 
      I sought refuge in books. I became friends with the juvenile delinquents that frequent children’s fiction, bonding 
      with them through familial issues and alienation in school. However, this did not mend my estranged relationship 
      with my father—it only distracted me from it. 
      
      For my twelfth birthday, my father gave me a book. This was Stephen King’s Rita Hayworth and Shawshank Redemption. 
      I accepted it begrudgingly—birthdays were one of the few occasions on which we conversed. He told me, “Read this 
      book. It will help you understand my story.” As a recalcitrant prepubescent, my disconnect with him was greater 
      than ever. It was almost as if we were co-tenants rather than family. Although I was initially reluctant to read 
      the book (I willfully refused to have anything to do with him at the time), my curiosity got the better of me and 
      I found myself opening the front cover before I knew it. 
      
      Rita Hayworth and Shawshank Redemption, or The Shawshank Redemption for short, is about a man named Andy Dufresne 
      who has been wrongly incarcerated for murder and is sentenced to life imprisonment in a prison called the Shawshank 
      State Penitentiary (Shawshank for short). Despite the injustices of the system, however, Andy did not despair: 
      “His eyes never got that dull look. He never developed the walk that men get when the day is over and they are going 
      back to their cells for another endless night—that flat-footed, hump-shouldered walk. Andy walked with his shoulders 
      squared, and his step was always light.” Andy endured through the humiliation and pain and made sedulous plans for 
      his escape by digging a chunk out of the wall every night with a rock hammer, covering the hole up with a poster of 
      Hollywood star Rita Hayworth. After over two decades, Andy finally escapes through the tunnel he dug, achieving the 
      freedom he had long fought for. 
      
      Shawshank, like all prisons, is a place completely devoid of freedom. As described in the book, “You are told when to 
      eat, when you can write, when you can smoke. If you’re at work in the laundry or the plate-shop, you’re assigned 
      five minutes of each hour when you can go to the bathroom.” As I read through the novella, three things happened. The 
      first: I became more and more absorbed in the story, following Andy’s escapades eagerly. The second: I became increasingly 
      aware of the similarities between The Shawshank Redemption and the story of my family, especially as my father explained 
      more and more of his story. The third: I developed a new and profound appreciation for the freedom I had taken for 
      granted my whole life. 
      
      The strict rules, constant surveillance, and corrupt officers of Shawshank were just like China, I realized. However, 
      China was worse—it was both larger in scale and imprisoned free citizens rather than convicted felons. Dissent is 
      not tolerated, and the power of the authorities is total and crushing. Citizens of China, much like the inmates of 
      Shawshank, lack fundamental freedoms such as speech, expression, and the right to privacy. People living in such 
      conditions will often lose the fundamental yearning for freedom that exists inherently in everyone: “When you take 
      away a man’s freedom and teach him to live in a cell, he seems to lose his ability to think in dimensions. He’s like 
      a jackrabbit, frozen in the oncoming lights of the truck that is bound to kill it.” 
      
      My father could not live like this. Like Andy, he knew how important freedom was and was willing to do anything he 
      could to have it. Unlike much of the Chinese population, my father was not content with living under authoritarian 
      rule: “Maybe it was only a sense of freedom, even inside these goddamned gray walls. It was a kind of inner light 
      he carried with him.” Because of this, he became a dissident, attacking the corrupt Chinese government not by force 
      but with words and ideas, essay after essay, book after book. Of course, the government did not take this lying 
      down—they placed both of my parents under house arrest, forcing them to send the then-two-year-old me hundreds 
      of miles away to live with my grandparents for my safety. Although the reasons for their respective wrongful 
      incarcerations were different, both Andy and my father were innocent men who had been unjustly stripped of their 
      freedom. 
      
      Twenty-four hours a day and seven days a week my parents were kept under surveillance. Guards were stationed 
      outside their apartment, cameras were set up along the property, and telephone lines were tapped. When my mother 
      became deathly ill from a high fever, the authorities wouldn’t even let her go to the hospital for treatment. On 
      another occasion, my father was abducted by the police in the middle of the night. They took him to a black site 
      (an illegal detention center that officially does not exist), stripped him bare, and proceeded to break his fingers, 
      kick him, and burn his skin with cigarette butts. This was what happened to those who defied the government. In The 
      Shawshank Redemption, Andy Dufresne managed to escape from Shawshank after 27 years. He did so by slowly chipping 
      away at a hole in his cell wall with a rock hammer and then crawling the length of five football fields through 
      sewage and excrement. While my father’s escape from China was less dramatic, it was no less inspiring. After enduring 
      years of house arrest and being beaten nearly to death by the Chinese police, he chose exile for himself, my mother, 
      and I, and we fled overseas to a strange and unfamiliar new country. A country of freedom. 
      
      Right before Andy makes his escape in The Shawshank Redemption, he talks with his friend, Red, about Zihuatanejo, a 
      place on the coast of Mexico which he describes as “a warm place that has no memory.” The open skies and endless 
      blue ocean of Zihuatanejo symbolize freedom, contrasting the oppressive gray walls of Shawshank. It is a place 
      without fear. Andy successfully makes his way to Zihuatanejo after he escapes and entreats Red to follow his 
      footsteps when he is released. At the very end of the book, Red is finally freed after 38 years of imprisonment and 
      decides to try to meet up with Andy. He tells us, “I find I am excited, so excited I can hardly hold the pencil in 
      my trembling hand. I think it is the excitement that only a free man can feel, a free man starting a long journey 
      whose conclusion is uncertain.” For my family, Zihuatanejo was America. Freedom of speech, freedom of the press, 
      freedom of religion; all that my father had fought for was in this free land. It was a new beginning. The future 
      for us was uncertain as well, having traveled thousands of miles to a strange and distant world, but it was this 
      uncertain future that held for us countless possibilities and choices. It held freedom.
      
      When I finished reading The Shawshank Redemption, I was at a loss for words. How could I have been so obtuse? 
      It was as if I had been that dazed jackrabbit, frozen and uncomprehending of the sacrifices that my parents had 
      made for the sake of our family. As a child who had always been free, shielded from the cruelties of the world 
      by the two mighty pillars that were my parents, I had recognized neither the value of my freedom nor the sacrifices 
      that had been made for me to live the way I did. I had never had my freedom taken away from me, so I had not realized 
      its value. Although of course reading about something cannot be compared to truly experiencing it, I now understood 
      both my father and the value of freedom better. I gained a newfound respect for him—something that should have been 
      there all those years but had only finally blossomed now. Additionally, my relationship with both of my parents started 
      improving. By the time of writing, I am sixteen years old and can confidently say that I am proud of my family. 
      I am proud of how we got here. 
      
      The Shawshank Redemption has become not only a part of my parents’ lives, but a part of my own life as well. Andy’s 
      story has merged with the story of my family. It is a story of freedom. There is a quote from the book that goes 
      like this: “Some birds are not meant to be caged, that’s all. Their feathers are too bright, their songs too 
      sweet and wild.” I now know that my father is such a free bird. And so, too, am I.
      [/left]`,
      featured: true,
  },
  {
    id: "w8",
    title: "The Sea",
    type: "art",
    medium: "Acrylic",
    author: "Olivia Kim",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/art/thesea.jpg",
  },
  {
    id: "w9",
    title: "The Sound of Spring",
    type: "poetry",
    author: "Kobimtochi Obi",
    volume: "Volume XXXIX — Spring 2026",
    shadwell: { year: 2026, category: "poetry", place: 1 },
    excerpt: "Every evening, I hope I find a hare on my doorstep. / * / Winter had marched all over my spirit the first time I met you. My coat had lived a far more exciting life than me, with holes all over to tell it.",
    fullText: 
      `[left]Every evening, I hope I find a hare on my doorstep.[/left] 
     
      [center]*[/center]
      
      [left]  Winter had marched all over my spirit the first time I met you. My coat had lived a far more 
      exciting life than me, with holes all over to tell it. The cold breeze had condensed into my bones. I 
      trudged to my front door with the quick of a mole burrowing back into the earth. I heard a sparkle and 
      a chime, the pelt of rain and the buzz of bees, and there you were. My spring in that unbecoming 
      winter.[/left] 
      
      [center]* 
      
      Without any question, you had made yourself at home in a house I never saw as more than a shack. At 
      first, you held back from me, nearly inconspicuous. You slinked around silent, a midnight cat. I would 
      feel my hairs stand up as you inched past me, sleek and still in such a manner I thought you a ghost. 
      But one day, I came in with the cool winter crystals, and you were light. Warm, bright, and more 
      colours than I could describe, you sat still on the couch, eating corner store candy, as if you were 
      something mundane. And me, spellbound and stupid, I gave you no remarks and went straight to bed. 
      
      * [/center]
      
      [left]  By the next morning, you were a raven. As your wings cast a shadow on my already 
      shameful face, I heard something in me croak out a cry alongside your caw. I knew you would be 
      leaving me soon. [/left]
      
      [center]*[/center] 
      
      [left]  You had begun to dissipate with the snow. Raven. Crow. Finch. Mouse. In those last slivers 
      of winter, I probably stepped on you once or twice. I searched for your shadows and sheddings each 
      evening, creeping around the house, while you slumbered. Desperate for warmth, I ravaged in your 
      remains. 

        You and I, contracted within ourselves, in that already squeezingly small shack. Even now, I 
      couldn’t begin to understand why you had come to me. [/left]
      
      [center]*[/center] 
      
      [left]  When the sun struck spring, I woke up in the pale morning glow to hear a sparkle and a 
      chime, the pelt of rain and the buzz of bees. You were an earthworm by then. But on that day, you 
      didn’t pity me as I watched through the crack of my door. You showed me it all, as you sprung up, 
      contorting, writhing and gushing. I didn’t think you could ever be disgusting, something heavier than 
      dew drops, louder than falling leaves. The rings on your mucus skin turned vertical, into sharp russet 
      fur. The roundness of your body clenched into angled and awkward limbs.
      
        Your yellow eyes burned worse than any frostbite. 
        There’s still a rash right where you looked. [/left]
      
      [center]* 
      
      I blinked as I heard 
      a metronome pitter-patter 
      on the hardwood floor, 
      and a faint shut 
      of the front door. 
      
      *[/center]`,
      highlight: true,
  },
  {
    id: "w10",
    title: "Elegy for Sunday Novenas",
    type: "poetry",
    author: "Kobimtochi Obi",
    volume: "Volume XXXIX — Spring 2026",
    shadwell: { year: 2026, category: "poetry", place: 2 },
    excerpt:"“You are sitting on the hand of God. / Continue to play. / I know where I will find myself on Judgment Day.” / my father says he has already decided my fate.",
    fullText: 
      `[center][i]“You are sitting on the hand of God.
      Continue to play.
      I know where I will find myself on Judgment Day.”[/i][/center]
      
      [right]
      my father says he has already decided my fate.
        
      the leather couch doesn’t let me sink in.
      the jesus statue lords over the room,
      a supreme judge.
      the family picture,
      where my eyes crease up too much,
      bears witness.
      the air hums with anaphylaxis,
      closing in on me,
      before it bursts.
      i feel my teeth begin to gnash. [/right] 
       
      [left]
      i am not my father,
      on his knees in that decaying bungalow,
      his waiting palms, expectant and reproachful,
      as pain sank in, a cold sweat, 
      with every lash of his father’s belt.
        
      i am not my mother,
      dragged through the streets of Lagos,
      for long legs shown too eagerly,
      skirts shorter than the length of youth love,
      her hair tearing apart in her mother’s grip.
        
      when they find me in bed,
      sorry, saccharined and red all over,
      feasting on boyhood: 
      Peters, Lukes, and Phillips,
        
      i tax the night’s peace, 
      playing wind gods
      with the boys
      who’d just been saving their souls
      under my skirt. [/left]
      
      [right]
      my father says i am nothing more than his antithesis. 
      running with no sense. 
      stowed away with no future.[/right]
      
      [left]
      as dusk sneaks in, 
      i bundle up on the cold linoleum of the bathroom floor, 
      earbuds draped round me like a chaplet,
      and debate finding god.[/left]
        
      [center]
      maybe he's in the mouth of the girl i carpool with 
      or an embrace with my mother.
      [/center]`,
  },
  {
    id: "w11",
    title: "six suitcases and three years",
    type: "poetry",
    author: "Audrey Na",
    volume: "Volume XXXIX — Spring 2026",
    excerpt: "three years ago, / when i’d visit you, / you’d tell me how beautiful i was, / how much i’d grown.",
    fullText: 
      `[left]
      three years ago, 
      when i’d visit you, 
      you’d tell me how beautiful i was, 
      how much i’d grown.
      
      a year ago, 
      when we came, 
      you told my sister 
      she needed to grow more— 
      “drink more milk,” 
      you’d tell her. 
      every hour, on the hour, 
      a constant refrain 
      echoing and echoing. 
      
      when my dad used to visit you, 
      you’d spoil him with food— 
      make kimchi and mandu from scratch, 
      cook bulgogi and galbi and doenjang jjigae, 
      take him out to korean barbecue, 
      buy him gimbap from h-mart, 
      and burgers from in-n-out. 
      he probably preferred the food you made him 
      to the peanut butter and jelly sandwiches 
      he made himself at home. 
      
      and now he's the one who visits you, 
      and buys you gimbap. 
      he’s the one who takes you out to korean barbecue. 
      he’s the one who has to stop you from cooking 
      because you can no longer remember. 
      
      and then days fly by, 
      each one heavier than the last. 
      and so dad’s flying out 
      every other week 
      to visit you, 
      because you can’t be alone. 
      
      and then i’m sitting in a car, 
      driving to a swim meet, 
      hearing that there’s only twenty four months left, 
      and wondering what happened. 
      and how only two years ago, 
      i was visiting you and you still knew my name. 
      you were still able to play golf 
      and walk for hours.
      
      and week after week 
      dad keeps flying 
      to see you. 
      until grandpa finds you on the floor 
      not knowing how you got there, 
      and things change again. 
      
      so now you’re eating your last burger 
      from in-n-out, 
      the animal sauce dripping, 
      the grilled onions crunching. 
      and you don’t even like it anymore. 
      it’s too salty, you say. 
      
      and then the day comes. 
      and suddenly six suitcases stand behind you in the car. 
      how can you realize you’re not going on a trip 
      but not remember my name? 
      how can you realize you’re moving away, 
      but not know your son’s older than twenty five? 
      how can that thought keep looping in your mind, 
      the same question repeating 
      for an hour? 
      how can you know that those six suitcases hold your world, 
      but not remember mine? 
      
      how can eighty years of living be packed up, 
      and then all that’s left 
      is an empty house? 
      six suitcases full of your stuff. 
      everything in six suitcases. 
      
      and now my throat’s tight 
      when i think of you, 
      only a shadow of who you were. 
      and how can so much change in three years? 
      
      three years, 
      six suitcases, 
      and nothing is the same. 
      just echoes where memories used to be.
      [/left]`,
  },
  {
    id: "w12",
    title: "Taiwanese Popcorn Chicken",
    type: "prose",
    author: "Justin Yu",
    volume: "Volume XXXIX — Spring 2026",
    excerpt: "Ever since I was six years old, my family has been going to Taiwan for the summer. We’ve done this for eight summers now, and I think I can say with some degree of confidence that the greatest joy I found in Taiwan took the form of night markets.",
    fullText: 
      `[left]
      Ever since I was six years old, my family has been going to Taiwan for the summer. We’ve done this for 
      eight summers now, and I think I can say with some degree of confidence that the greatest joy I found 
      in Taiwan took the form of night markets. These bustling, lively collections of street food vendors and 
      stores are the epitome of what I call a good time. I had many favorites: savory niu rou mien (beef 
      noodle soup); pungent, umami stinky tofu; and fresh and sweet sugarcane juice that seemed to be the 
      liquid form of sunshine were all musts. But the one food that reminds me the most of our annual 
      Taiwan trips is the popcorn chicken. 
     
      Now, McDonald’s may call their meals happy, and KFC might be “finger lickin’ good,” but the true 
      king of fried chicken is found in the street vendors of Taiwan, amidst the bubbling boba tea stores and 
      mom and pop noodle shops. Crunchy on the outside yet succulent on the inside, these golden goodies 
      leave you forever wanting more. When paired with the aromatic flavor of Thai basil leaves (my personal 
      favorite), the taste and texture become truly otherworldly. They made me feel like an adult: walking 
      around and eating past eleven o’clock was something I was usually never allowed to do. 
      
      Back in America, there are some imitations of Taiwanese popcorn chicken that surprisingly do a pretty 
      good job—from bubble tea places like Vivi’s to fine dining such as Peter Chang. However, I believe 
      that any popcorn chicken made in America lacks the essence of what makes it special to me: late 
      summer nights in Taiwan, a young me holding my mother’s hand as we navigate the markets crowded 
      with people, shops, and smells. This feeling of freedom I once derived is now just the nostalgic twang 
      of a happy childhood summer. 
      
      High school has kept me bogged down in the States for the past four years. But after I graduate, I look 
      forward to nothing more than returning to Taiwan and buying another serving of that delicious 
      popcorn chicken. Maybe, just maybe, for the briefest of instants, I can become a carefree child once 
      more.
      [/left]`,
  },
  {
    id: "w13",
    title: "Life in a Blur",
    type: "art",
    medium: "Photography",
    author: "Kutay Baygin",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/art/lifeinablur.jpg",
    landscape: true,
  },
  /*
    Hidden for now. To bring it back, delete this comment's opening and
    closing lines. Note the image file is public/art/sidewalkstories.JPG
    (capital letters), so the imageUrl below must match that spelling, or
    the file must be renamed to .jpg — otherwise it won't load online.
  {
    id: "w14",
    title: "Sidewalk Stories",
    type: "art",
    medium: "Mixed Media",
    author: "Kina Xu",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/art/sidewalkstories.jpg",
    landscape: true,
  },
  */
  {
    id: "w15",
    title: "Playing God",
    type: "art",
    medium: "Colored Pencil",
    author: "Crystal He",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/art/playinggod.jpg",
  },
  {
    id: "w16",
    title: "Eternal Embrace",
    type: "art",
    medium: "Photography",
    author: "Melody Cui",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/art/eternalembrace.jpeg",
  },
  {
    id: "w17",
    title: "Burned",
    type: "art",
    medium: "Altered Book/Mixed Media",
    author: "Moubon Ray Kurukumbi",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/art/burned.jpg",
    landscape: true,
    highlight: true,
  },
  {
    id: "w18",
    title: "Mona Lisa Reimagined",
    type: "art",
    medium: "Digital Art",
    author: "Hiyab Bekuretsion",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/art/monalisareimagined.jpg",
  },
  {
    id: "w19",
    title: "Night Lights",
    type: "art",
    medium: "Digital Art",
    author: "Hiyab Bekuretsion",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/art/nightlights.jpg",
  },
  {
    id: "w20",
    title: "his rocking chair",
    type: "art",
    medium: "Photography",
    author: "Gia Mehta",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/art/hisrockingchair.jpg",
  },
  {
    id: "w21",
    title: "hearth",
    type: "art",
    medium: "Ink and Watercolor",
    author: "Liv Livingston",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/art/hearth.jpg",
  },
  {
    id: "w22",
    title: "Persephone's Return",
    type: "music",
    author: "Raashi Shah",
    volume: "Volume XXXIX — Spring 2026",
    imageUrl: "/music/persephonesreturn.jpg",
    landscape: true,
  },
  {
    id: "w23",
    title: "reptile apocalypse (or in other words, please love me like this)",
    type: "poetry",
    author: "Kobimtochi Obi",
    volume: "Volume XXXIX — Spring 2026",
    excerpt: "water laps up the sides of the bathtub / each wet curve on porcelain is a lizard’s tail / i let it take me as i sink into the bath / i’m hoping to become something reptilian",
    fullText: 
      `water laps up the sides of the bathtub
      each wet curve on porcelain is a lizard’s tail
      
      i let it take me as i sink into the bath
      i’m hoping to become something reptilian
      
      when the sun dies
      spewing midnight blood all over the earth
      each popped vessel, a stream of stars
      i will be cold-blooded in the lack of light
      
      when i am lizard or turtle or crocodile
      you will find me in the dawn of angels
      knocking my slimy claws 
      on your window 
      and crawling into your bed
      
      don’t scream, don’t shout
      where is your love for the earth?
      very soon, you will become used to me
      because morning will always come
      even after the sun’s death
      
      you will grow acquainted 
      with my molts and scales,
      littered up and down the stairs
      
      you have no habitat for me
      so my tank will remain your bed.
      my cold skin nesting 
      next to your warmth every evening
      
      you can love me, just like this 
      i am ready for the unweaving 
      of everything to lie next to you
      can you hear the clouds 
      pulling apart like stubborn thread? 
      see the sky erasing its blue? 
      
      yet a rapt knock pervades everything
      “tat-tat-tat” reverberates all over me.
      i am only dying in the bath 
      and thinking of you
      
      i leave the water
      my fingertips scaly from its contact
      
      on the cotton sheets of my bed
      i am warm-blooded and fleshy
      
      there is no sun corpse on the horizon
      no star husks in the nearby lake 
      
      i turn on my side 
      and think 
      of whose cold tail 
      is wrapped around 
      your raw and mammal heart.
      
      tell me,
      does their skin glow in the moonlight?`,
  },
  {
    id: "w24",
    title: "Misbegotten Muse",
    type: "poetry",
    author: "Minati Divakar",
    volume: "Volume XXXIX — Spring 2026",
    excerpt: "I shake my fist when I think / Of my forsaken muse / And the broken little gifts / She leaves behind for us to use",
    fullText: 
    `[left]
    I shake my fist when I think 
    Of my forsaken muse 
    And the broken little gifts 
    She leaves behind for us to use 
    Oft I wonder what ideas 
    Strike her when she does create 
    And if, perhaps, there’s something 
    Off about her godly state

    She’s the one who made 
    The trees that grow a little bent, 
    And the ugly gate outside
    That forces all to circumvent 
    The one who made your mother’s 
    Slowly rotting bedroom drapes 
    She made the lumpy berries 
    In the bunch of purple grapes 
    She’s behind the windy days 
    That blow your hair in tangles 
    And the christmas scarves
    That make you feel as if you’re being strangled 
    And after all she did, 
    She looked as far as she could see 
    And then she pooled her inspiration 
    All together to make me 
    
    I shake my fist when I think 
    That I’m a product of 
    All the misbegotten strange and ugly 
    Things from up above 
    In every blemish, scar or mark 
    Across my sallow face 
    I see the muse who made me 
    And I think I’m a disgrace 
    And still, I love the tree that’s bent; 
    I use it as my seat. 
    I love the gate; it’s cute to 
    Passerby along the street 
    The drapes are stitched from
    Scraps of your dear mother’s wedding dress 
    The lumpy grapes are secretly 
    The ones that taste the best 
    And, amidst the summer sun, 
    The wind does serve me well 
    The christmas scarves are gifts 
    From Grandma wishing a farewell 

    And seeing all these lovely things, 
    My muse created me 
    With blemishes and scars upon 
    The face I hate to see 
    
    But, at least, because I am 
    A misbegotten thing 
    I’ve learned that there is beauty 
    Hidden inside everything 
    I hope that soon enough, 
    With the help of my dear muse 
    I might realize that there 
    Is beauty hidden in me too.
    [/left]
    `,
  },
  {
    id: "w25",
    title: "like a moth to a flame",
    type: "poetry",
    author: "Sam Stewart-Troy",
    volume: "Volume XXXIX — Spring 2026",
    excerpt: "There was a flame, the people said, that had burned as long as their minds could reach. / That flame, the people said, lived of hope, their joy and laughter feeding it, feeding its glow",
    fullText: 
    `[left]
    There was a flame, the people said, that had burned as long as their minds could reach.
    That flame, the people said, lived of hope, their joy and laughter feeding it, feeding its glow
    There was a flame, the people said, that protected them from harm, its flickering light shielding them from cruel hatred.
    The flame was beautiful, the people said, indulging in their naivety saying, ‘it will last forever’.

    There was a flame, the moth said, that had burned as long as it could remember.
    There was a flame, the moth said, that cast a warmth like no other.
    On the coldest of nights, you would be warmed by its pulsing radiance.
    There was a flame, the moth said, that danced merrily, its tongues flickering back and forth, beckoning the moth.
    There was a flame, the moth said, that would dance and laugh with you.
    There was a flame, the moth said, that gave comfort and joy, until warmth turned to heat and you were burning, burning.

    There was a moth, the flame said, its wings like velvet, its body small, moving rhythmically with my dance.
    There was a moth, the flame said, that grew too close, its wings bursting into flame.
    There was a moth, the flame said, that was the essence of grace, even as it fell for the final time.
    There was a moth, the flame said, that fell, its wings ablaze, still trying to dance its dance.

    If my dance is no good, who am I, the flame would ponder.
    For I am the Gift of Heavens, the Fire of Hope, the Holy Flame.
    There came a night, the flame would recall, where my vast lungs could take no air.
    There came a night, the flame would say, where my tongues clouded with the ashes of those I caused pain.
    There came a night, the flame would whisper, where I danced no more, my light reduced to embers, all for a moth,
    A moth for whom I wounded so gravely, my hope too bright for its meager body to comprehend.
    [/left]

    [right]
    Now we dance, 
    forevermore, free from our 
    earthen chains.
    ‘We are our own hope,’ 
    The moth would sigh,
    beginning his dance again 
    and again.
    [/right]
    `,
  },
  {
    id: "w26",
    title: "Pinned at the Hem",
    type: "prose",
    author: "Reeanah Rahman",
    volume: "Volume XXXIX — Spring 2026",
    shadwell: { year: 2026, category: "prose", place: 1 },
    excerpt: "Amma buys the dress from the Salvation Army on the corner of Archer, near the Halal butcher she swears will never beat the chickens her parents raised in Sylhet. It’s a woman’s extra small.",
    fullText: 
    `[left]
    Amma buys the dress from the Salvation Army on the corner of Archer, near the Halal butcher she swears will never beat the chickens her parents raised in Sylhet. It’s a woman’s extra small. Amma says I’ll grow into it; I am eight, and I take her word as fact. The black straps crest the soft round of my arms, plump from mishti kumra. The skirt blooms in pinks and oranges, sunflowers opening at my knees when I turn in front of the mirror. In Amma’s drawer, Sylhet’s monsoon sunsets glow the same way. In the mirror, I look like someone she might be proud of. 
    
    Amma puts me in the dress when we go to Mama’s apartment, where my only friend, Fatima, lives. Inside, we step over shoes and Kawran Bazaar bags, the air thick with onions crackling in mustard oil. I take Fatima’s hand and we drop onto the red rug in front of the TV. It swallows the whole room. In the corner, the jharu leans against the wall, as if it has nowhere else to go. We watch Meena. The words slip past me, but when Mithu squawks kola, I brighten. I know kola—Amma mashing banana into warm milk and rice, her palms rough from hauling grocery bags up three flights of stairs, her nails stained with turmeric that never washes out. She rolls the mixture into small balls and presses them to my lips with her thumb. “Kola!” I call out. Mami laughs from the kitchen. “Ay meye,” she says, “do you even know what they’re saying, or just the fruit?” I shake my head and smile anyway, my gap wide before I learn to hide it. 
    
    “Bideshi meye,” my fupis in Dhaka say. Foreign girl. It is the first time I learn how a place can rename you. Before we join the family in the courtyard, I pull the straps over my shoulders. The cotton gives easily, though it gathers tight at my ribs; it has been mine longer than this country has. Amma freezes the way she does when hot oil jumps from a pan. “Na,” she says. “You’re too grown for that dress. Your chest is showing.” I am months from my first blood, yet Amma already sees a woman I cannot yet feel. 
    
    I do not understand “too grown.” I only see Amma flinch like my body has done something wrong. Heat crawls up my face. I look for the change she names; there is none. The straps rest where they always have, thin as the sunflower stems printed across the skirt. The same hem that brushed Mama’s red rug while Fatima and I licked the hardening jilapi syrup from our fingers, just before Mami shut the door on us. 
    
    They call me Bideshi meye, kissing my cheeks as though the word were a blessing. They say it because Amma raises us American, even when she insists she hasn’t. I want to ask what part of me is foreign, but children learn early to swallow their questions with the cardamom seeds hidden in payesh. A dress does not remake a body overnight; yet here I am, held to rules I never learned by a country I have never lived in. I do not speak Bangla beyond the fruits and animals of Meena cartoons, yet it suddenly feels like a language that has been speaking behind my back. I do not feel foreign, not until someone names me so. But the word stays. The cotton presses into my ribs until it hurts to breathe.
    
    [br]In Sylhet, where Amma is most herself, she brings me to the tailor she skipped Class Seven to learn sewing from. She lays two yards of cotton for house frocks on the counter and my too-small dress beside them. The tailor loops her tape against my ribs and pins a thick strip of black trim at the hem. 
    
    Pinned at the hem, the dress takes shape. I stay still. 

    *** 

    But belonging does not follow me from Dhaka to America; even the girls who share my mother tongue look at me like I’ve slipped a stitch. It does not matter that I say salam at every dawat, or that I lift the chiffon shalwar kameez over my shoulders carefully, the way I watch them do. They remember the girl who hisses air through her teeth at the first bite of jhal and butchers Bangla into a white-washed lilt. They notice how mango lassi turns my stomach, while every other Bengali child drinks it like home and I swallow the urge to spit it back up. 
    
    On Picture Day, I reach for the dress. The straps that once slipped easily over arms plump with mishti kumra bite now into skin bearing a womanhood stitched on too soon. The monsoon-colored skirt hangs heavier than I remember. I think of the girl who wore it in Queens, smiling so wide at her dance recital that Amma keeps the photo tucked in her drawer. 
    
    When I come home with the student ID still warm from the printer, I hold it out to her. Amma doesn’t smile. “Reeanah,” she says, “why would you go to school like this?” Her turmeric-stained nail taps the glossy corner where my bare shoulder shows. “Think of Raidah, how modestly she dresses. She would never show herself off like this.” 
    
    At the mela, girls my age stand together in shalwar kameez bright as mustard seed, flicking their dupattas into place as if their hands were born knowing how. Their Bangla rolls easy as doodh cha, the syllables slipping past me like milk through a strainer. 
    
    Onstage, a girl lifts her arms into the opening mudra; the row in front of her never turns, busy glossing each other’s braids with coconut oil for a photo that won’t catch the stage. I hover by the jilapi and fuchka stalls with my sister, sugar drying on my fingers, watching. 
    
    When the girls bow, Abbu leans close. This, he whispers, is what a Bengali girl should be. His words settle on me like a garment cut to the pattern of a daughter I never learned to be. I feel it—not in the costume or choreography—but in the way stories cross oceans and take root inside my own ribs. Still, I stand there, pinned at the hem. 
    
    I feel it at Fatima’s apartment, where the 7 train rattles past every ten minutes and shakes Mami’s china cabinet. We watch Meena on her red rug with syrup-sticky fingers from jilapi Mama brought home from Jackson Heights. When the screen door bangs open, we press our faces to the glass to watch men haul crates of lychee, aunties argue on their walk back from Patel Brothers, teenagers shout in languages we strain to decipher, certain it holds the thrilling drama we imagine older kids live. 
    
    I feel most Bengali in places that do not ask me to be anything else first. 

    *** 

    Amma starts setting the table before she is fully awake. She rises at noon after a night bent over the stove, frying shingara and stirring biryani until the rice grains separate cleanly beneath her fingers. Her hair is still damp when she lines up the gold-rimmed plates we save for company, as if a straight row of porcelain might hold the aunties’ judgment at the door. Without looking up, she calls, “Reeanah, go clear the living room. I can’t manage everything on my own.” 
    
    But Khalada Auntie drives an hour after work to sit with her over cha and they talk until the cups cool. My sister sings along to “Murir Tin” on road trips without knowing the words, shouting “aloo!” whenever a lyric reminds her of potatoes, laughing so hard that Abbu turns down the volume and laughs too; whatever meaning the song once carried has been replaced by laughter, which needs no translation. 

    *** 

    I pull the dress from the back of my closet, careful with the thin straps already knotting in my fingers. The cotton has softened; its monsoon colors have thinned, like sunset after rain. I hold it to my body the way I did at eight. The mirror gives nothing back. The bodice caves inward; the hem slants where the Sylhet tailor once set her black trim. Amma pauses in the hallway, her hair damp. “That old dress?” she asks. I shrug, suddenly shy, like I’ve been caught trying on a younger version of myself. 
    
    So we sit cross-legged on my carpet. It isn’t Mama’s red rug, but when I spread the dress between us, I still feel jilapi syrup drying on my fingers while Meena plays on the TV. Amma opens her dented sewing tin and presses the seam ripper in my palm. “Here,” she says. “Start with the trim.” 
    
    Her hands steady mine at the hem. As we work, she threads a needle the way her tailor in Sylhet once taught her when she was younger than I am now. “Do you remember,” she teases, “how I fixed your shalwar kameez before the melas?” 
    
    I remember her tugging my dupatta higher while the other girls glossed coconut oil over each other’s braids. I remember her thumb mashing kola into rice, turmeric staining her nails, feeding me before she fed herself. 
    
    When she finishes the last stitch, she hands the dress back. “Ja. Try it.”

    In my room, I lift the straps over my shoulders. The cotton settles without biting into my ribs and I step back out into the hallway. Amma looks up from sweeping fallen threads with a jharu. “Bhalo lagche,” she says. It looks good. 
    
    The stitch along my side wavers where my hand shook. Amma doesn’t smooth it flat. She nudges my shoulder toward the mirror. “It’s fine,” she says. Then, softer, “It fits you.” 
    
    In the glass, I see the girl watching Meena on Mama’s red rug, the teenager holding a student ID still warm from the printer, the woman I am only just beginning to recognize. All wearing the same dress. 
    
    Pinned at the hem, by my own hands.
    [/left]`,
  },
  {
    id: "w27",
    title: "The Creature's First Hour",
    type: "prose",
    author: "Mezas Tiwari",
    volume: "Volume XXXIX — Spring 2026",
    excerpt: "I feel a pulse. Not a heart, it feels too shallow, too mellow. More of a kick. Then a slit of light, thin as a knife, cuts across my eye.",
    fullText: 
    `[left]
    I feel a pulse. Not a heart, it feels too shallow, too mellow. More of a kick. Then a slit of
    light, thin as a knife, cuts across my eye. It hurts. I don’t know the word hurt yet, but my whole
    body jerks like it’s been slapped. Cold air rushes in. Rain taps on the window, like someone
    pleading to be let out. I’m lying on a table. It’s hard. The air stinks of blood and candle wax and
    something sharp, like when you bite your tongue.
    
    I try to move. My arm lifts, slowly, like it’s not sure if it belongs to me. The hand that
    comes up is enormous. Yellow skin stretched tight over knuckles the size of walnuts. I move my
    fingers. They obey, sort of. I feel the air on my palm and think: I’m touching the world. My own
    breath rattles in my throat, wet and loud; I made that sound.
    
    Where am I? This question releases a surge of further mysteries. Leaving my head
    buzzing, my eyes shaking in their sockets as I try to digest my surroundings. The room tilts.
    Shelves of glass jars glint. A table strewn with metal and wire. And him. He stands in the
    doorway, coat dark with rain. His face is pale and sharp, frozen like a statue. Eyes widened. His
    mouth opens, but no sound comes. I see myself in the black of his pupils: a giant thing,
    half-made, lips black, hair wet and matted. I reach out. Not because I know what I’m doing but
    because I am in need. As my arm obeys my command, the sleeve containing it rips from its size.
    A gurgle comes out of me, maybe “Help?” He jumps back like I’m on fire.
    
    His fear hits me like a slap. If he runs, I’m bad. Maybe I am bad. This thought cuts deep.
    I try to sit up, but my legs do not listen properly. I slide off the table, crash into a chair. It snaps
    instantly. Suddenly pain erupts in my hip, bright and hot. I like it, it means that I am here.
    
    I look up, he's gone. The door slams as I hear his panicked footsteps retreating away
    down stairs. I am bad. I feel pain again, but this time it’s different. Not the warm, fleeting pain
    that came with my fall. Rather, this pain was deeper. It was cold and unforgiving. This pain came
    from no apparent source, but was rooted in my soul.
    
    As I continued to look around at the deserted room, a new sensation overcame me: alone.
    I’m alone with the rain and a candle about to die. I crawl to the window. Moonlight on wet
    stones outside. I press my forehead to the glass. It’s cold and my breath fogs it up.
    
    I want him back. Not food, not yet. I want him to look at me and not run. To tell me I am
    not bad and who I am. I have no name. No recollection of being young, of someone singing to
    me. Just a spark that brought me into being, just to be alone.
    
    I curl up on the floor in broken glass and spilled acid. The candle hisses out. Darkness
    swallows everything, but the wanting stays. It’s huge, like me.
    [/left]`,
  },
  {
    id: "w28",
    title: "Asat — On Faith and Inspiration",
    type: "prose",
    author: "Rudy Balu",
    volume: "Volume XXXIX — Spring 2026",
    excerpt: "O [Arjuna], whatever acts of sacrifice, / charity, or penance are done without / faith, are termed as “Asat.” They are / useless both in this world and the next.",
    fullText: `
    [center]
    “O [Arjuna], whatever acts of sacrifice, 
    [br]charity, or penance are done without 
    [br]faith, are termed as “Asat.” They are 
    [br]useless both in this world and the next.” 
    [br]— Krishna, [i]The Bhagavad Gita[/i] (17.28) 
    [/center]

    [h]1. Faith Lost[/h]

    [/left]As a Christmas present around five years ago, I was given [i]Six Easy Pieces[/i] by Richard Feynman. I had expressed a budding interest in science to my parents, and, seeking to find a book that could be enjoyed by someone my age—yet that would be stimulating— my parents selected the book which contains Feynman’s celebrated first six lectures on physics from Barnes and Noble. It still amazes me how mere ink on a page taking up such a small volume can rewrite one’s entire way of thinking. My worldview exploded, and was reborn. Up to that point, I was a sponge, soaking up the Hindu credo by which a large part of my immediate family lived, and which has been inculcated through Indian families for millenia (albeit changed to fit the present day). 
    
    Indian thought on moral practice [i](Dharma)[/i] originated with the [i]Dharmaśāstras[/i] (Literally manuals on duty), some 100 texts—of which around 20 are extant today—which aim to elucidate exactly [i]Who[/i] should follow [i]What[/i] practices, [i]Where[/i], [i]When[i/], [i]How[i/], and most importantly, [i]Why[/i]? The central themes of these texts have been distilled through millennia to be the central dogma of most Indian households. In the eyes of Indian thought, first recorded in the [i]Dharmaśāstras[/i] but certainly propagating through into the present day, the solution to any religious quandary is rooted in its context, and any errors in such a solution are the result of a lack of scrutiny pertaining to the context of the problem. This way of thinking has permeated from the edicts of Manu into the rationalization of Hindu faith among many Indian people today. I certainly was no exception. I believed in a Higher Power with which I could negotiate in case of my erring from faithful beliefs and practices, and I was surrounded by this mode of thinking. When I turned to my older relatives, it seemed that any trial in my life—a test, a fear, any errata the average 11 year old would make; any errata of any sort could be amended by some invocation of some God to bring everything back to “normal”. However, the actual mechanism of it all perplexed me. Though I still couldn’t reconcile with the seeming discrimination with which divine blessings seemed to be partitioned out, divides which seemed to me to be drawn on national borders, I was still as god- fearing as I would be. 
    
    [i]Six Easy Pieces[/i] changed that, and left me with a not-so-easy gap in my life to fill. One day I read Feynman's lecture on Newton’s theory of Gravitation, and reading for the first time how Newton was able to analytically discover the elusive nature of Gravity shattered the bubble that God Fearing had created around me. All of a sudden, everything seemed deterministic. All of a sudden, I learned that people were able to predict everything about the universe around me, in a way that my old views of faith could never provide. Within the span of a few years, I had effectively rejected my whole view towards my old faith, and threw it to the gutter. My questions on why the higher powers that be act in the way they do shifted into a rejection of my old faith. However, throughout this whole time, I was taking on more religious duties that were required of my age, and family background. Coming from a Brahmin family—a social community in India in which men traditionally go on to dedicate a sizeable portion of their life to either studying vedic scripture or priesthood, I approached the age of my [i]Upanayanam[/i] at around the same time as my trepidations concerning my family’s religion began. The [i]Upanayanam[/i], a religious coming-of-age ceremony for Brahmin Boys revolves around the tying of a sacred thread around the boy which they wear for the rest of their life. The boy, it is said, undergoes a spiritual rebirth, becomes twice-born ([i]Dvija[/i]). Following the ceremony the young boy sets out on a new stage of life, and—aside from the traditional practice of joining a school to study the Vedas—is expected to recite a collection of vedic verses with certain oblations daily which are collectively known as [i]Sandhyavandhanam[/i]. Receiving my [i]punal[/i] (the sacred thread) in my opinion was more of an acquiescence on my part, and done less out of my own desire to follow my journey as a Brahmin. I performed [i]Sandhyavandhanam[/i], but became increasingly perplexed with the reasoning behind it, with the seeming randomness of performing rites in certain “auspicious” directions at certain “auspicious” times, and what would actually become of it all. Would what I was doing even help me, or anyone else in the world? I didn’t even have an answer anymore. My doubt was exacerbated when I came across my grandmother’s copy of the [i]Bhagavad Gita[/i]. Of course I knew the backstory as all Indian children do, the prelude which made up many books of the largest Indian epic poem—the [i]Mahabharatha[/i]—which came before the climax, the [i]Gita[/i].
    
    Standing before Arjuna was the largest, most colossal, cosmically proportioned, behemoth of a moral quandary—both figuratively, and literally. Literally, a figure in the ballpark of 8 million soldiers formed an immovable wall in front of him, waiting for a battle on a divine scale to commence. Arjuna, his four brothers, Yudhistira, Bhima, Nakula, and Sahadeva, and the god on earth Krishna had led their army into what would become the largest war of the age. Their goal: recapture the throne of Hastinapura, currently occupied by their 100 cousins, the Kauravas. Arjuna had asked Krishna to serve as his charioteer, and in the calm before the first battle requested Krishna to drive him to the front of his army to look at both sides of the battlefield. However, when he arrived, he encountered the Figurative dilemma that would stop him in his tracks. Looking at the enemy troops, he didn’t see an “enemy” but could only see his family, his former teachers who had sided with his Kaurava cousins, his childhood friends, and his companions. Turning around, the faces in his army where he saw were his brothers, his son, his loved ones, and well-wishers who had followed his brothers’ quest to retake the Hastinapura throne. No matter the outcome, death was certain. Actually, I should rephrase. Death in droves, in torrents, would certainly and inevitably rush through in an unstoppable tidal wave and destroy everything and everyone that Arjuna had ever held dear to him. This being a more than reasonable doubt (in the words of 12 Angry Men) as to whether he should even see the war through, Arjuna set down his bow and arrows, and turned to Krishna, begging for any advice on what to do in this situation that would only bring anguish. 
    
    Krishna, being the present incarnation of Vishnu, the sustainer and protector of the universe, was certainly qualified to resolve this issue. The dialogue that would follow between Arjuna, and Krishna—the Bhagavad Gita—would metamorphose—among other things—into maybe the most significant Hindu treatise on duty, and the single most significant religious text in Hinduism. It didn’t help me that the first excerpt I gleaned (out of the 700 verses divided into 18 chapters printed in romanized sanskrit with english translation and commentary) was this:   
    [/left]

    [center]
    “O [Arjuna], whatever acts of sacrifice, 
    [br]charity, or penance are done without faith, 
    [br]are termed as “Asat.” They are useless both 
    [br]in this world and the next.” — Krishna, 
    [br][i]The  Bhagavad Gita[/i] (17.28) 
    [/center]

    [left]
    Great. So now, the daily rituals that I performed halfheartedly with doubt were apparently a moot point to begin with. I had confirmation from Krishna the Divine himself. The quote couldn’t have come at a worse time for my [already waning] faith. I came into the summer of 2025 with a painful mixture of emotion, and emptiness. I was performing [i]Sandhyavandnam[/i] less and less, and reciting the verses with a rapidly vanishing intent. Nearly all of my thought, and interest for that matter, was inspired by really anything other than Hinduism. 
    [/left]

    [h]2. Faith (and inspiration) found[/h]

    [left]
    My father’s study contains a mammoth on a bookshelf. It spans the length and breadth of the bedroom we converted into a home office. Contained within are books from 3 generations of my immediate family, hoarded by the bookworms that are me, my parents, and my maternal grandparents. Happily, I have as a result never had to look far to find reading material. During the summer of 2025, I picked up a seemingly innocuous book sandwiched between Goethe, and Hemingway—[i]Wonderful Life[/i] by Stephen Jay Gould. Not to repeat a formula, but my brain was (again) broken, however this time, a new seed was planted. The book itself describes one of the crowning achievements of 20th century field biology—the discovery of the true disparity of invertebrate fossils at the Burgess Shale in Canada, dated to the Cambrian Explosion. The findings, which were originally cast aside at their time of discovery during the 1890s, threw all notions of evolution on their head when reinterpreted. Thousands of species, each thought to be distinctly related, were found to be completely different in origin, and function. Those which survived, the chordates, and which would become the precursors to modern life as we know it, survived for no logical reason. Gould waxes on the point that from the first cell, to the first multicellular organism, to the first chordate, life [i]could[/i] have turned out incredibly differently. Again, my new view of determinism and seeking an explanation for everything around me was overturned as quickly as it came. However, I viewed the world differently yet again. After putting [i]Wonderful Life[/i] down, I found a new source of inspiration. There was no good reason for anything to be where it is, for anything to work the way it does. My new worldview was predicated on ifs. 
    [i]If[/i] the universe were slightly denser at its beginning, gravity would have pulled all early matter together, eliminating the chance of life. [i]If[/i] Jupiter wasn’t there to attract asteroids, Earth wouldn’t have survived in its current form. [i]If[/i] the Earth wasn’t hit by a large object, the moon would have never formed and seasons wouldn’t exist. [i]If[/i] an inexplicable apocalyptic event had eliminated the chordates, humans would never exist. [i]If[/i] any of my ancestors had changed even the smallest thing about themselves, there’s a pretty fair likelihood that [i]I[/i] wouldn’t exist. 
    The fact that I somehow find myself writing on a computer in the comfort of a home with a loving family has been reason enough to feel inspiration at every turn. I no longer saw my [i]Sandhyavandhanam[/i] practice as clashing with my change in faith, but the continuation of a practice that was followed diligently by men in my family for generations, the continuation of a lineage that could have ended anywhere before me. The freedom of the summer allowed me to take many long walks, long bike rides, and fully bask in the inspiration I found from anything I looked at. I felt born anew. Maybe that was what my ancestors centuries ago felt when they had their [i]Upanayanam[/i] as young boys, that feeling of being indelibly connected to everything in and around them. I felt connected to my family, and my faith again, connected to the world around me, just like my family has felt through religion. My religious duties were no longer done with a lack of faith, but infused with the inspiration of Life itself, even if my beliefs evolved. 
    There’s a quote by Carl Sagan that sums up this euphoria well 
    [/left]

    [center]
    “Every one of us is, in the cosmic 
    [br]perspective, precious. If a human being 
    [br]disagrees with you, let him live. In a 
    [br]hundred billion galaxies, you will not find 
    [br]another” — Carl Sagan.
    [/center]`,
  },
  {
    id: "w29",
    title: "Stay Dry",
    type: "prose",
    author: "Reeanah Rahman",
    volume: "Volume XXXIX — Spring 2026",
    shadwell: { year: 2026, category: "prose", place: 2 },
    excerpt: `"Once you learn to read, you will be forever free.” Frederick Douglass: an American social reformer and leader of the civil rights movement in the nineteenth century.`,
    fullText: `
    [left]
    [b]“Once you learn to read, you will be forever free.” Frederick Douglass: an American social reformer and leader of the civil rights movement in the nineteenth century.[/b]
    
    The water looks safe because it is still. That is how it gets you. Still enough to pass for shallow. I step in barefoot and the sand bends to the shape of my feet when I press down, packed hard enough to convince me it will keep doing so. 
    
    I’m reading [i]Homegoing[/] when Willie walks into the bar bathroom and finds Robert hunched over the sink. I don’t know yet that this is the chapter that will undo me. At first, it feels like the others.  Willie turns to leave because he is drunk. Then he says her name. The voice is his but it does not belong to him in the way it used to. It arrives wearing his mouth without carrying the person that once lived behind it. 
    
    Two white men enter behind her and decide she is something to be used, that her skin color allows them to treat her as if she belongs to them. Robert—who once promised her safety—does not stop it. Instead, he steps closer. 
    
    That is where my footing goes. 
    
    One sentence I am standing; the next there is nothing under me. Water hits my chest hard enough to knock the air loose. Salt floods my mouth, thick and bitter, like blood when you bite your cheek too hard. My clothes pull heavy against my body, dragging me sideways, correcting me for thinking I could stand here without knowing the consequences. 
    
    Before this, the tide never reached me. 
    
    I read the earlier chapters with my feet dug into the sand and watching the grains slip loose between my toes when I wiggled them. I watched the descendants of Effia and Esi move through forts, plantations, mines, tracing histories I already half-knew from growing up in America. We are taught to be aware of the past, but never asked to feel its implications. Slavery is something that happened. Racism is something that followed. Both are presented as finished events, sealed off by time and curriculum. 
    
    On the page, generations arrived in straight lines, one after another, orderly in their suffering. It felt like reading a history textbook: horrifying, but contained in the past. I did not understand that history could bleed forward into the body of a girl like Willie. 
    
    I read from the shore. I closed the book when it grew uncomfortable. By the time the waves reached me, they had already broken. 
    
    But Willie’s chapter does not let me stay dry. It takes something I hold close to my heart and turns it against her. Romantic love. I read about it in [i]Pride and Prejudice[/i] curled up under a blanket at night, feet kicking the air. I cry about it every time I finish [i]Romeo and Juliet[/i] at eight in the morning just to feel something. 
    
    The intimacy is the trap. Love is leverage. Willie does not misjudge Robert because she is naïve; she misjudges him because he has been safe before. Because she believed that what they shared could shield her from the cruelties of their world. I see how easily it can be used against a Black woman when whiteness is overbearing. Robert’s assimilation does not save her; it costs her. 
    
    I am no longer reading ashore. I am submerged now, lungs burning and gasping for air.
    
    I close the book and set it face-down on my nightstand. I tell myself I will finish the chapter tomorrow, as if Willie will stay where I leave her. This is the lie people tell when they want distance without admitting it.
    
    If I stop now, Willie stays alone in that bathroom. If I stop now, Robert’s betrayal remains unfinished. If I stop now, I get to be comfortable again. I have already learned what happens when comfort is preserved at someone else’s expense. So I pick the book back up. 
    
    When I return to the earlier chapters, they no longer stay in the past. Effia’s marriage to an Englishman is not an opportunity; she is sent to Cape Coast Castle because Baaba wants her gone, because her body has become inconvenient. She is married into comfort while her sister is imprisoned beneath her feet, her screams sealed behind stone Effia will never be allowed to enter. 
    
    Kojo’s freedom in Baltimore lasts only as long as the law allows it. When the Fugitive Slave Act passes, Anna is taken because a white man decides she belongs to him. History does not end. It reaches forward and claims her. 
    
    Akua’s fire begins when she is sixteen, when a white traveler is burned alive in her village. It deepens in the missionary school, where she is told her mother was a sinner and later informed that Abena drowned during a baptism. When Akua wakes to find her daughters dead and her hands scorched, the village ties her to the same tree as the traveler and calls her “Crazy Woman,” naming her instead of the history that led her there. 
    
    The salt doesn’t rinse off. It settles into the creases of my hands, stiffens the fabric of my clothes, burns my eyes every time I forget and blink too hard. I carry it as I read, tasting it in my mouth, aware now that the book is not asking for sympathy or pity or tears. It is asking for attention. These stories are not distant records meant to be acknowledged and forgotten in the past; they are evidence of what happens when suffering is made ignorable. To close the book when it hurts is not self-protection. It repeats the same logic that made the violence possible: the belief that other people’s lives are optional to witness.
    [br]“Weakness is treating someone as though they belong to you. Strength is knowing that everyone belongs to themselves.” 
    [br]— Yaa Gyasi, [i]Homegoing[/i] 
    [br]Reading is the refusal of that ownership. It is choosing to let these lives remain intact and unresolved, even when their pain stains you, even when it does not let you dry off, even when it follows you long after the page ends, salt burning in your eyes and mouth. 
    
    When I reach the end of Willie’s chapter, my hands are still shaking. Salt has dried into my skin, tight and burning, and I understand that this is not something you rinse away. It lives in the body now. 
    
    Willie walks past the edge of Harlem with Carson where she knows she should turn back. She sees Robert kneeling to tie a white child’s shoe and watches him kiss his white wife. When their eyes meet, she smiles. She forgives him. 
    
    Robert’s assimilation is not the beginning of the harm; it is the price of moving through world that punishes Blackness and rewards proximity to whiteness. Willie sings again not because the past has healed, but because she has learned how to carry it without drowning. 
    
    I step away from the water, but it follows me. Every chapter after this one is wet. Every page leaves salt on my skin. History is no longer something I can observe from shore. It has already learned my name. 
    
    To read and then retreat is to rehearse the same violence of deciding whose suffering is tolerable to witness and whose is not. I know now that the danger was never drowning. The danger was believing I could stay dry. 
    
    So I keep reading. Not because it saves anyone, and not because it cleans me. But because looking away is how this story keeps happening.
    [/left]`,
  },/*
  {
    id: "w30",
    title: string,
    type: WorkType,
    medium?: string,
    author: string,
    volume: "Volume XXXIX — Spring 2026",
    excerpt?: string,
    fullText?: string,
    imageUrl?: string,
  },
  {
    id: "w31",
    title: string,
    type: WorkType,
    medium?: string,
    author: string,
    volume: "Volume XXXIX — Spring 2026",
    excerpt?: string,
    fullText?: string,
    imageUrl?: string,
  },
  {
    id: "w32",
    title: string,
    type: WorkType,
    medium?: string,
    author: string,
    volume: "Volume XXXIX — Spring 2026",
    excerpt?: string,
    fullText?: string,
    imageUrl?: string,
  },
  {
    id: "w33",
    title: string,
    type: WorkType,
    medium?: string,
    author: string,
    volume: "Volume XXXIX — Spring 2026",
    excerpt?: string,
    fullText?: string,
    imageUrl?: string,
  },
  {
    id: "w34",
    title: string,
    type: WorkType,
    medium?: string,
    author: string,
    volume: "Volume XXXIX — Spring 2026",
    excerpt?: string,
    fullText?: string,
    imageUrl?: string,
  },
  {
    id: "w35",
    title: string,
    type: WorkType,
    medium?: string,
    author: string,
    volume: "Volume XXXIX — Spring 2026",
    excerpt?: string,
    fullText?: string,
    imageUrl?: string,
  },*/
];

/* ---------- lookups used across the site ---------- */

export function getWork(id: string): Work | undefined {
  return WORKS.find((work) => work.id === id);
}

/** Art and music display as images; poetry, prose, and spotlight as text. */
export function isVisual(work: Work): boolean {
  return work.type === "art" || work.type === "music";
}

export interface ShadwellYear {
  year: number;
  categories: {
    value: ShadwellCategory;
    label: string;
    /** Winners in place order: 1st, 2nd, 3rd. */
    winners: Work[];
  }[];
}

/**
 * Every work tagged `shadwell`, grouped by year (newest first) and then
 * by category, for the Past Winners section of the Shadwell page.
 * A category with no winners that year is left out.
 */
export function shadwellWinners(): ShadwellYear[] {
  const tagged = WORKS.filter((work) => work.shadwell);
  const years = [...new Set(tagged.map((work) => work.shadwell!.year))].sort(
    (a, b) => b - a,
  );

  return years.map((year) => ({
    year,
    categories: SHADWELL_CATEGORIES.map(({ value, label }) => ({
      value,
      label,
      winners: tagged
        .filter(
          (work) =>
            work.shadwell!.year === year && work.shadwell!.category === value,
        )
        .sort((a, b) => a.shadwell!.place - b.shadwell!.place),
    })).filter((category) => category.winners.length > 0),
  }));
}

/** "1st Place", "2nd Place", "3rd Place". */
export function placeLabel(place: ShadwellPlacing["place"]): string {
  return `${["1st", "2nd", "3rd"][place - 1]} Place`;
}

/**
 * Whether a work sits well in the Home page's Recent Highlights row:
 * writing with an excerpt to show, or an image wider than it is tall.
 * A tall painting beside two short excerpts towers over them.
 */
export function fitsHighlights(work: Work): boolean {
  if (isVisual(work)) return Boolean(work.imageUrl && work.landscape);
  return Boolean(work.excerpt?.trim());
}

/** Fisher–Yates shuffle into a new array; the original is untouched. */
export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export interface HomeSelection {
  hero: Work;
  artwork?: Work;
  /** Second artwork, shown beside the welcome blurb. */
  welcomeArt?: Work;
  highlights: Work[];
  inThisVolume: Work[];
}

/**
 * Random picks for the Home page — a different feature, artwork,
 * highlights row, and "In This Volume" list on every visit.
 */
export function homeSelection(): HomeSelection {
  const pool = shuffle(WORKS);
  // The featured slot is always a writing piece (poetry/prose/spotlight),
  // preferring one with text ready to show.
  const hero =
    pool.find((work) => !isVisual(work) && (work.fullText || work.excerpt)) ??
    pool.find((work) => !isVisual(work)) ??
    pool[0];
  const rest = pool.filter((work) => work.id !== hero.id);
  const artwork =
    rest.find((work) => isVisual(work) && work.imageUrl) ??
    rest.find(isVisual);
  const afterArtwork = rest.filter((work) => work.id !== artwork?.id);
  // A second, different piece of real artwork for the welcome section.
  const welcomeArt = afterArtwork.find(
    (work) => isVisual(work) && work.imageUrl,
  );
  const remaining = afterArtwork.filter((work) => work.id !== welcomeArt?.id);
  return {
    hero,
    artwork,
    welcomeArt,
    highlights: remaining.filter(fitsHighlights).slice(0, 3),
    inThisVolume: remaining
      .filter((work) => work.volume === LATEST_VOLUME)
      .slice(0, 4),
  };
}

/**
 * Card label for a work's type.
 *
 * Art shows its medium ("Acrylic", "Photography"). Music always reads as
 * "Music" so it stays a category of its own everywhere it appears —
 * labelling a piece only by its instrument lost that.
 */
export function typeLabel(work: Work): string {
  if (work.type === "art") return work.medium ?? "Art";
  if (work.type === "music") return "Music";
  return work.type;
}

/**
 * Resolve an imageUrl to a browser-loadable src. Repo-relative paths
 * ("/art/foo.jpg") get the deployment base path prefixed so they work
 * on GitHub Pages; full https:// links pass through untouched.
 */
export function resolveImageUrl(url: string): string {
  return url.startsWith("/")
    ? import.meta.env.BASE_URL.replace(/\/$/, "") + url
    : url;
}
