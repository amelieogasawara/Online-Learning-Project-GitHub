/*
 * Course, video, and quiz content for the HOPe Reconstruction Learning
 * Program companion site.
 *
 * Quiz questions for videos 1-2 through 5-4 are based on the instructor's
 * Japanese auto-generated transcripts (imperfect ASR, provided by the site
 * owner) plus well-established historical facts about the events and people
 * discussed. Where the transcript was garbled or incomplete, best-effort
 * educated guesses were made about the intended content.
 */

const COURSES = [
  {
    id: 1,
    title: "Hiroshima: Starting from the Ashes",
    videos: [
      {
        id: "1-1",
        title: "World War and Nuclear Weapons' Influence on International Politics",
        youtubeId: "IM9xbTrFs7U",
        status: "ready",
        questions: [
          {
            q: "On what date and at approximately what time did the atomic bomb detonate over Hiroshima?",
            choices: [
              "August 6, 1945, around 8:15 in the morning",
              "August 9, 1945, around 11:00 in the morning",
              "August 6, 1945, around 8:15 in the evening",
              "July 16, 1945, around 5:30 in the morning"
            ],
            correct: 0
          },
          {
            q: "According to the lecture, what norm of warfare had already begun to erode during World War I, even before the atomic bombing?",
            choices: [
              "The rule against using poison gas in trench warfare",
              "The idea that civilians, unlike soldiers, should not be treated as legitimate targets",
              "The requirement that wars be formally declared before fighting begins",
              "The custom of exchanging prisoners between opposing armies"
            ],
            correct: 1
          },
          {
            q: "Which US program, building on the 1938 discovery of nuclear fission, developed the atomic bomb during World War II?",
            choices: [
              "The Trinity Testing Initiative",
              "The Overlord Invasion Project",
              "The Manhattan Project",
              "The Los Alamos Defense Accord"
            ],
            correct: 2
          },
          {
            q: "Why did the atomic bomb's intended target shift from Germany to Japan?",
            choices: [
              "Germany surrendered before the bomb was ready to be used",
              "Japan's government formally requested to be the demonstration target",
              "American planners had never intended to use it against Germany",
              "Germany's cities had already been destroyed by conventional bombing"
            ],
            correct: 0
          },
          {
            q: "In the lecturer's own view, what most likely influenced Japan's decision to accept the Potsdam Declaration more than the atomic bombing itself?",
            choices: [
              "The continued firebombing campaign against Tokyo and other cities",
              "The Soviet Union's sudden declaration of war against Japan",
              "Diplomatic pressure applied by Britain during the Potsdam Conference",
              "The growing fear of an eventual Allied land invasion"
            ],
            correct: 1
          }
        ]
      },
      {
        id: "1-2",
        title: "The Reality of the Atomic Bomb I – Interview with Mr. Sunao Tsuboi",
        youtubeId: "NmZz2MJUk8g",
        status: "ready",
        questions: [
          {
            q: "What was Sunao Tsuboi's occupation or status at the time the bomb was dropped?",
            choices: [
              "He was a university student, about twenty years old",
              "He was an active-duty soldier stationed in Hiroshima",
              "He was a school teacher at a local elementary school",
              "He was a physician working at a city hospital"
            ],
            correct: 0
          },
          {
            q: "What cause did Tsuboi devote much of the rest of his life to after surviving the bombing?",
            choices: [
              "Rebuilding Hiroshima's postwar economy and infrastructure",
              "Campaigning for the abolition of nuclear weapons",
              "Running for local political office in Hiroshima",
              "Producing documentary films about the war in Asia"
            ],
            correct: 1
          },
          {
            q: "Which sitting US president did Tsuboi personally meet during a historic 2016 visit to Hiroshima?",
            choices: ["President George W. Bush", "President Bill Clinton", "President Barack Obama", "President Jimmy Carter"],
            correct: 2
          },
          {
            q: "How did Tsuboi describe his own outlook toward life in his later years?",
            choices: [
              "Bitter and unable to move past the past",
              "Future-oriented, focused on hope rather than resentment",
              "Largely indifferent to politics and public life",
              "Focused mainly on preserving his personal privacy"
            ],
            correct: 1
          },
          {
            q: "Badly burned and believing he was about to die, what did Tsuboi do in the moments after the bombing?",
            choices: [
              "He ran to the train station to try to leave the city",
              "He scratched a message on the ground with a stone saying that Tsuboi had died there",
              "He hid in a nearby air-raid shelter until rescuers arrived",
              "He returned to his school to search for his classmates"
            ],
            correct: 1
          }
        ]
      },
      {
        id: "1-3",
        title: "The Reality of the Atomic Bomb II – Interview with Mr. Shigeaki Mori",
        youtubeId: "Qpj2UqaO0Z0",
        status: "ready",
        questions: [
          {
            q: "Where was Shigeaki Mori when the bomb exploded, and roughly how far from the hypocenter was he?",
            choices: [
              "Standing on a bridge over a river, about 2.5 km away",
              "Inside Fukuromachi Elementary School, close to the hypocenter",
              "Working at the hypocenter site itself that morning",
              "Sheltering in a tunnel roughly 5 km away"
            ],
            correct: 0
          },
          {
            q: "What research project did Mori spend roughly forty years pursuing?",
            choices: [
              "Rebuilding Hiroshima's destroyed school system after the war",
              "Identifying American prisoners of war who died in the bombing",
              "Mapping the spread of radioactive fallout across the city",
              "Translating hibakusha survivor testimonies into multiple languages"
            ],
            correct: 1
          },
          {
            q: "How did Mori react when President Obama embraced him during the 2016 Hiroshima visit?",
            choices: [
              "He felt largely unaffected by the gesture",
              "He reacted with visible anger at the moment",
              "He was moved to tears by the encounter",
              "He politely declined the president's embrace"
            ],
            correct: 2
          },
          {
            q: "After identifying the American victims, what did Mori go on to do?",
            choices: [
              "He submitted his findings to the U.S. government and left it to officials to notify the families",
              "He reached out directly to the victims' American families",
              "He worked through the Red Cross to have the families notified on his behalf",
              "He published his research in an academic journal and left further outreach to historians"
            ],
            correct: 1
          },
          {
            q: "What broader principle did Mori articulate about how he came to view the American, British, and Dutch victims he researched?",
            choices: [
              "That they should be remembered simply as fellow human beings, not as enemies or representatives of hostile nations",
              "That his own experience as a Japanese survivor gave him a unique standing to speak on behalf of these foreign victims",
              "That returning the remains and information to each family fulfilled a moral debt Japan owed because of the war",
              "That the effort mainly showed how Japan's wartime enemies had suffered comparable losses to Japan's own"
            ],
            correct: 0
          }
        ]
      },
      {
        id: "1-4",
        title: "The Flourishing of the Movement to Ban Atomic and Hydrogen Bombs and the Reality of International Politics",
        youtubeId: "hb-uxvXE7_Y",
        status: "ready",
        questions: [
          {
            q: "Why was public discussion of Hiroshima's atomic bomb damage suppressed in the years right after 1945?",
            choices: [
              "There was no public interest in the topic, due to other pressing socio-economic issues",
              "GHQ occupation authorities imposed censorship on such content",
              "All relevant records had been destroyed in the bombing itself",
              "The Japanese government banned it independently"
            ],
            correct: 1
          },
          {
            q: "What 1954 event is described as the spark for Japan's large-scale anti-nuclear movement?",
            choices: [
              "The outbreak of the Korean War and fear of the conflict spreading to Japan",
              "The Daigo Fukuryu Maru fishing boat's exposure to a US hydrogen bomb test",
              "The signing of the Suez Canal agreement, sparking post-colonial debate",
              "A renewed bombing threat issued against Tokyo during the Cold War"
            ],
            correct: 1
          },
          {
            q: "What organization was founded in 1955 as a result of the growing anti-nuclear movement?",
            choices: [
              "The United Nations Disarmament Commission",
              "Gensuikyo, the Japan Council against Atomic and Hydrogen Bombs",
              "The North Atlantic Treaty Organization",
              "The International Committee of the Red Cross"
            ],
            correct: 1
          },
          {
            q: "What internal problem weakened Japan's anti-nuclear peace movement during this period?",
            choices: [
              "A complete lack of public support, which left the movement without members or funding to continue its campaigns",
              "Conflict between the Socialist Party and the Communist Party, which divided and disrupted the peace movement as party agendas took priority",
              "A blanket government ban on protest, which forced the movement to stop holding public rallies and meetings",
              "Its total isolation from international peace groups, which prevented it from gaining support beyond Japan"
            ],
            correct: 1
          },
          {
            q: "What contradiction in Japan's postwar stance does the lecturer point out?",
            choices: [
              "Japan publicly opposed nuclear weapons while relying on the US nuclear umbrella",
              "Japan secretly developed and stockpiled its own nuclear weapons program",
              "Japan formally rejected all forms of American economic and military aid",
              "Japan quietly supported and funded nuclear testing conducted by other nations"
            ],
            correct: 0
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Ideal and Reality: International Politics Concerning Nuclear Weapons During the Cold War and Post–Cold War",
    videos: [
      {
        id: "2-1",
        title: "Ideals and Reality: Nuclear Arms Race During the Cold War",
        youtubeId: "NYucwtMC7oY",
        status: "ready",
        questions: [
          {
            q: "At the height of the Cold War, roughly how many nuclear warheads did the US and USSR hold combined?",
            choices: ["Roughly six hundred warheads combined", "Roughly six thousand warheads combined", "Roughly sixty thousand warheads combined", "Roughly six hundred thousand warheads combined"],
            correct: 2
          },
          {
            q: "Which 1962 crisis is described as the closest the US and USSR came to actual nuclear war?",
            choices: ["The Berlin Airlift standoff", "The Cuban Missile Crisis", "The outbreak of the Korean War", "The Suez Canal crisis"],
            correct: 1
          },
          {
            q: "What term describes a state's strategy of threatening nuclear retaliation to prevent an attack on itself?",
            choices: ["A policy of appeasement toward rivals", "A strategy of nuclear deterrence", "A policy of strict non-proliferation", "A strategy of general detente"],
            correct: 1
          },
          {
            q: "What does the lecture mean by the term \"nuclear umbrella,\" or extended deterrence?",
            choices: [
              "A physical underground shelter designed to survive a nuclear strike",
              "A nuclear-armed state extending its deterrence protection to allied nations",
              "An international treaty that formally bans all nuclear weapons",
              "A satellite-based system for intercepting incoming missiles"
            ],
            correct: 1
          },
          {
            q: "What Soviet achievement in 1957 shocked the US into accelerating its own missile development?",
            choices: ["The resolution of the Cuban Missile Crisis", "The launch of the Sputnik satellite", "The construction of the Berlin Wall", "The signing of the Korean armistice"],
            correct: 1
          }
        ]
      },
      {
        id: "2-2",
        title: "Nuclear Disarmament and Non-proliferation Brought About by the Balance of Power",
        youtubeId: "An_TSBgM0AA",
        status: "ready",
        questions: [
          {
            q: "What safety measure did the US and USSR set up after the Cuban Missile Crisis to prevent an accidental war?",
            choices: ["A shared joint military command structure", "A direct hotline connecting the two governments' leaders", "A jointly operated nuclear arsenal", "A formal mutual defense pact"],
            correct: 1
          },
          {
            q: "Which two countries joined the ranks of nuclear-armed states during the 1960s?",
            choices: ["Israel and China", "Japan and West Germany", "Brazil and Argentina", "Canada and Australia"],
            correct: 0
          },
          {
            q: "What is the central bargain at the heart of the Nuclear Non-Proliferation Treaty (NPT)?",
            choices: [
              "All existing nuclear weapons must be dismantled within ten years of signing",
              "Five recognized states may keep their weapons while pledging disarmament, and others forgo acquiring any",
              "Nuclear weapons may only ever be used for strictly defensive purposes",
              "Every signatory state must share its nuclear technology and materials equally"
            ],
            correct: 1
          },
          {
            q: "What 1972 treaty limited missile defense systems between the US and the USSR?",
            choices: ["The Intermediate-Range Nuclear Forces Treaty", "The Anti-Ballistic Missile Treaty", "The New Strategic Arms Reduction Treaty", "The Outer Space Treaty"],
            correct: 1
          },
          {
            q: "Why was the 1987 INF Treaty considered a bigger breakthrough than earlier agreements like SALT?",
            choices: [
              "It was the first nuclear agreement ever signed with China",
              "It eliminated an entire category of weapons outright, rather than just capping their numbers",
              "It brought an immediate end to the Cold War itself",
              "It was negotiated entirely without any American involvement"
            ],
            correct: 1
          }
        ]
      },
      {
        id: "2-3",
        title: "The End of the Cold War: Expectations and Reality of Nuclear Disarmament",
        youtubeId: "4I0obUWUcFY",
        status: "ready",
        questions: [
          {
            q: "What did the 1991 START I treaty accomplish?",
            choices: [
              "It banned all nuclear weapons testing worldwide for both the US and the Soviet republic",
              "It cut US and Soviet warheads to about six thousand each, with added missile limits",
              "It formally created the United Nations Security Council structure, allowing further international collaboration",
              "It brought about a formal end to the Korean War in 1953, ending armament deployment"
            ],
            correct: 1
          },
          {
            q: "Which former Soviet republics agreed to give up the nuclear weapons left on their territory after the USSR's collapse?",
            choices: ["Poland, Hungary, and Romania", "Ukraine, Kazakhstan, and Belarus", "Estonia, Latvia, and Lithuania", "Georgia and Armenia"],
            correct: 1
          },
          {
            q: "Which two Asian countries both conducted nuclear tests in 1998, shocking the world?",
            choices: ["India and Pakistan", "Iran and Iraq", "North and South Korea", "China and Taiwan"],
            correct: 0
          },
          {
            q: "In the interview segment with Prof. Scott Sagan, what did non-nuclear-weapon states agree to under the NPT in exchange for nuclear states' pledge to work toward eventual disarmament?",
            choices: [
              "To pay for all IAEA inspections",
              "Not to seek or acquire nuclear weapons themselves",
              "To host nuclear weapons in exchange for aid",
              "To renounce all military alliances"
            ],
            correct: 1
          },
          {
            q: "What point does Sagan make about visiting Hiroshima as a nuclear studies scholar?",
            choices: [
              "It reminds him that abstract terms like \"counterforce\" and \"collateral damage\" represent real human beings and real tragedy",
              "It convinced him that nuclear deterrence theory is outdated and should be replaced entirely by conventional military planning",
              "It showed him that the historical record actually supports abandoning arms control agreements in favor of unilateral disarmament",
              "It reinforced his view that nuclear strategy is best understood through statistics and military doctrine rather than individual stories"
            ],
            correct: 0
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "An Increasingly Complex World: New Threats Concerning Nuclear Weapons and Modern Issues",
    videos: [
      {
        id: "3-1",
        title: "World without Nuclear Weapons?",
        youtubeId: "w_vQ4G7Vvsk",
        status: "ready",
        questions: [
          {
            q: "In his 2009 Prague speech, what reason did President Obama give for America's special responsibility to pursue nuclear abolition?",
            choices: [
              "It had the world's largest and most advanced conventional military",
              "It remained the only country to have ever used nuclear weapons in war",
              "It operated more civilian nuclear reactors than any other nation",
              "It held permanent leadership of the UN Security Council"
            ],
            correct: 1
          },
          {
            q: "Which two former US officials, known as foreign-policy realists rather than pacifists, issued a joint statement urging nuclear abolition and influencing Obama's thinking?",
            choices: ["Henry Kissinger and William Perry", "Colin Powell and Condoleezza Rice", "John Kerry and Hillary Clinton", "Donald Rumsfeld and Dick Cheney"],
            correct: 0
          },
          {
            q: "What 2001 event sharply increased American fears about nuclear terrorism, feeding into this push for disarmament?",
            choices: ["The September 11 terrorist attacks", "The collapse of the Enron corporation", "The devastation of Hurricane Katrina", "The start of the Iraq War"],
            correct: 0
          },
          {
            q: "What treaty did Obama sign with Russian President Medvedev in 2010, continuing earlier arms-reduction efforts?",
            choices: ["The Intermediate-Range Nuclear Forces Treaty", "The New START Treaty", "The Nuclear Non-Proliferation Treaty", "The Treaty on the Prohibition of Nuclear Weapons"],
            correct: 1
          },
          {
            q: "Despite his disarmament rhetoric, what did the lecture note continued under the Obama administration?",
            choices: [
              "A complete freeze on all nuclear-related government spending",
              "The ongoing modernization of America's existing nuclear arsenal",
              "A full American withdrawal from the NATO alliance",
              "A unilateral US test ban that every other state followed"
            ],
            correct: 1
          }
        ]
      },
      {
        id: "3-2",
        title: "Diversification and Complication of Nuclear Risks",
        youtubeId: "m6E-dS54nbw",
        status: "ready",
        questions: [
          {
            q: "Who was A.Q. Khan, mentioned in connection with the spread of nuclear technology after 1998?",
            choices: [
              "A Pakistani scientist who ran a black-market nuclear technology network",
              "The sitting president of Pakistan at the time",
              "A United Nations weapons inspector assigned to South Asia",
              "A Pakistani physicist publicly opposed to proliferation"
            ],
            correct: 0
          },
          {
            q: "What happened to India-Pakistan relations after their 1998 nuclear tests?",
            choices: [
              "The two countries signed a lasting peace treaty soon after",
              "Relations worsened, leading to major fighting over Kashmir in the Kargil conflict",
              "Pakistan abandoned its nuclear weapons program entirely",
              "The two nations merged their armed forces"
            ],
            correct: 1
          },
          {
            q: "What approach did the international community try against North Korea's and Iran's nuclear programs, with mixed results?",
            choices: [
              "A direct military invasion of both countries", 
              "A sustained campaign of economic sanctions", 
              "Offering both countries permanent UN Security Council seats", 
              "Simply ignoring both programs and taking no action"],
            correct: 1
          },
          {
            q: "What came out of the 2015 negotiations between Iran and the P5+1 group of nations?",
            choices: [
              "Iran agreed to abandon nuclear energy entirely and permanently",
              "An agreement significantly restricting the scope of Iran's nuclear program",
              "Iran was formally recognized as a sixth nuclear-armed state",
              "The talks broke down completely with no agreement reached"
            ],
            correct: 1
          },
          {
            q: "Alongside China's rise, what other geopolitical trend does the lecture link to renewed reliance on nuclear deterrence?",
            choices: [
              "Renewed tension between Russia and Western states after events like Georgia and Crimea",
              "The complete dissolution of the NATO alliance",
              "A sudden worldwide shortage of uranium supplies",
              "Japan's formal withdrawal from its alliance with the US"
            ],
            correct: 0
          }
        ]
      },
      {
        id: "3-3",
        title: "The Tension Caused by the Ban on Nuclear Weapons",
        youtubeId: "C8XSeklta6g",
        status: "ready",
        questions: [
          {
            q: "Which organization won the Nobel Peace Prize for helping bring about the 2017 nuclear weapons ban treaty?",
            choices: ["ICAN", "Amnesty International", "The International Committee of the Red Cross", "Greenpeace"],
            correct: 0
          },
          {
            q: "What key limitation does the lecture identify in the 2017 nuclear weapons ban treaty?",
            choices: [
              "It technically applies only to chemical weapons, not nuclear ones",
              "No nuclear-armed states, nor allies relying on a nuclear umbrella, joined it",
              "It is set to automatically expire after just ten years",
              "It was formally rejected by the United Nations General Assembly"
            ],
            correct: 1
          },
          {
            q: "What contradiction in Japan's position does the lecture highlight?",
            choices: [
              "Japan secretly maintains a hidden, undeclared nuclear weapons arsenal",
              "Japan advocates abolition as a hibakusha nation while depending on the US nuclear umbrella",
              "Japan refuses to publicly engage in any nuclear policy discussions",
              "Japan has formally declined to ever join the NPT framework"
            ],
            correct: 1
          },
          {
            q: "How does the lecturer describe the relationship between the step-by-step diplomatic approach and the normative abolition approach?",
            choices: [
              "The two approaches are incompatible and mutually exclusive, since the normative abolition approach is not gradual",
              "The two approaches are complementary, since the normative goal justifies pursuing gradual reductions",
              "Only the normative approach has ever achieved any real results, as the step-by-step approach is too prolonged",
              "The step-by-step should be prioritized over the normative approach to stage initial changes"
            ],
            correct: 1
          },
          {
            q: "What milestone does the lecturer cite as evidence of a normative restraint on nuclear weapons?",
            choices: [
              "Nuclear weapons have not been used in war for several decades",
              "No nation has tested a nuclear device since 1990",
              "Every nuclear-armed state has now cut its arsenal in half",
              "Every nuclear-armed state has signed the 2017 ban treaty"
            ],
            correct: 0
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Awareness of Peace: From Destruction to Reconstruction",
    videos: [
      {
        id: "4-1",
        title: "End of the Cold War and the Emergence of Regional Conflicts and Civil Wars",
        youtubeId: "73ozqDkHFtg",
        status: "ready",
        questions: [
          {
            q: "According to the lecture, what happened to regional conflicts once the Cold War came to an end?",
            choices: [
              "They stopped occuring across the world, thanks to peaceful interventions",
              "They became independent of superpower rivalry, breaking out on their own",
              "They were all quickly resolved through UN mediation after US and Russian collaboration started",
              "They became confined almost entirely to Europe when countries started to destabilize"
            ],
            correct: 1
          },
          {
            q: "Which country's breakup led to wars that included the siege of Sarajevo?",
            choices: ["Czechoslovakia", "Yugoslavia", "The Soviet Union", "Somalia"],
            correct: 1
          },
          {
            q: "What ethnic divide, partly shaped by colonial-era policy, was central to the Rwandan genocide?",
            choices: [
              "The divide between Hutu and Tutsi communities",
              "The divide between Sunni and Shia communities",
              "The divide between Serb and Croat communities",
              "The divide between Zulu and Xhosa communities"
            ],
            correct: 0
          },
          {
            q: "What happened after the mass killings in Rwanda, in terms of regional spillover?",
            choices: [
              "The conflict stayed completely contained within Rwanda's own borders",
              "Refugees fled into Congo, and the conflict spread into a wider regional war",
              "Rwanda formally annexed several of its neighboring countries",
              "The United Nations immediately halted all the fighting"
            ],
            correct: 1
          },
          {
            q: "What kind of international response does the lecture note in relation to the Rwandan crisis?",
            choices: [
              "No country offered any response at all, prolonging the conflict",
              "International efforts to support refugees",
              "A military invasion led by NATO forces and other African states",
              "A worldwide trade embargo imposed on the region"
            ],
            correct: 1
          }
        ]
      },
      {
        id: "4-2",
        title: "Efforts of the International Community and Japan to Address Regional Conflicts and Civil Wars",
        youtubeId: "9W_ezmvwN6M",
        status: "ready",
        questions: [
          {
            q: "How did former UN Secretary-General Boutros Boutros-Ghali try to reshape peacekeeping doctrine after the Cold War?",
            choices: [
              "By proposing that peacekeeping missions be limited strictly to humanitarian aid delivery",
              "By pursuing more assertive \"peace enforcement,\" using force rather than staying strictly neutral",
              "By calling for peacekeeping mandates to expire automatically after six months",
              "By shifting peacekeeping funding to regional organizations instead of the UN"
            ],
            correct: 1
          },
          {
            q: "What incident in Somalia led to a US withdrawal and set back expanded peace-enforcement efforts?",
            choices: [
              "The Mogadishu grain riots, which triggered a full UN troop pullout",
              "The \"Black Hawk Down\" incident, in which US helicopters were shot down",
              "The Bardera ceasefire collapse, which ended in a Security Council veto",
              "The Baidoa famine truce, which halted all military activity"
            ],
            correct: 1
          },
          {
            q: "What distinguished the 2003 invasion of Iraq from a typical UN peacekeeping operation?",
            choices: [
              "It was explicitly authorized by a UN Security Council resolution",
              "It was a multinational intervention not based on any UN resolution",
              "It was carried out without any military forces involved",
              "It was planned and led entirely by the United Nations"
            ],
            correct: 1
          },
          {
            q: "How does Japan's peace constitution generally shape its role in international peacekeeping?",
            choices: [
              "Japan sends full combat troops on every mission it joins",
              "Japan avoids military intervention, contributing instead through police, aid, and NGO support",
              "Japan refuses outright to take part in any international missions",
              "Japan limits its involvement to financial contributions alone"
            ],
            correct: 1
          },
          {
            q: "What tragic event occurred during Japan's participation in the Cambodia PKO mission?",
            choices: [
              "A Japanese civilian police officer was killed",
              "Japan's entire delegation was formally expelled",
              "Japan's presence accidentally triggered a new conflict",
              "Japan's entire PKO budget was cut to zero"
            ],
            correct: 0
          }
        ]
      },
      {
        id: "4-3",
        title: "Hiroshima: Its Mission and Initiatives as a Guardian of Peace",
        youtubeId: "BXr3iUqaQSo",
        status: "ready",
        questions: [
          {
            q: "Who was Hamai Shinzo?",
            choices: [
              "Hiroshima's first elected postwar mayor and a hibakusha himself",
              "The architect who originally designed the Peace Memorial Museum",
              "A US general who oversaw planning for the bombing",
              "A UN Secretary-General involved in postwar Japan"
            ],
            correct: 0
          },
          {
            q: "What 1949 law, driven by Hamai Shinzo's advocacy, laid the groundwork for Hiroshima's reconstruction?",
            choices: ["The Nuclear Non-Proliferation Treaty", "The Hiroshima Peace Memorial City Construction Law", "Japan's newly adopted postwar constitution", "The Treaty of San Francisco"],
            correct: 1
          },
          {
            q: "Besides rebuilding the city itself, what other major effort supported Hiroshima's hibakusha after the war?",
            choices: [
              "Free international travel programs offered to survivors",
              "Medical treatment, including care at the Hiroshima Red Cross Atomic Bomb Hospital",
              "A program of mandatory relocation to other cities",
              "An official policy discouraging public discussion of the bombing"
            ],
            correct: 1
          },
          {
            q: "Which former Hiroshima mayor urged the city to also support present-day conflict-torn regions elsewhere?",
            choices: ["Hamai Shinzo", "Hiraoka Takashi", "Yuzaki Hidehiko", "None of these mayors"],
            correct: 1
          },
          {
            q: "What is the main focus of Hiroshima-based organizations like UNITAR and JICA when supporting conflict regions?",
            choices: [
              "Providing large-scale infrastructure rebuilding through private contractors",
              "Training and human resource development for people from those regions",
              "Coordinating direct diplomatic negotiations between conflicting governments",
              "Establishing new international trade agreements for the region"
            ],
            correct: 1
          }
        ]
      },
      {
        id: "4-4",
        title: "Dialogue: Peacebuilding from Hiroshima",
        youtubeId: "Uh8NpVqOFks",
        status: "ready",
        questions: [
          {
            q: "In what year was UNITAR's Hiroshima office established?",
            choices: ["1995", "2003", "2011", "2016"],
            correct: 1
          },
          {
            q: "What are the three main focus areas of UNITAR Hiroshima's training programs, per the interview?",
            choices: [
              "Disaster response coordination, public health policy, and refugee resettlement logistics",
              "Public administration, entrepreneurship, and support for excluded or marginalized groups",
              "Climate adaptation planning, renewable energy policy, and water resource management",
              "Judicial reform, anti-corruption enforcement, and electoral monitoring"
            ],
            correct: 1
          },
          {
            q: "Why has the UN increasingly emphasized conflict prevention (\"sustaining peace\") rather than only post-conflict rebuilding?",
            choices: [
              "Prevention is cheaper and avoids the irreplaceable loss of life that rebuilding cannot undo",
              "Post-conflict rebuilding was judged less cost-effective than negotiating new regional trade partnerships",
              "Member states voted to redirect rebuilding budgets toward peacekeeping troop salaries instead",
              "Prevention programs were found to integrate more easily with existing development aid frameworks"
            ],
            correct: 0
          },
          {
            q: "What effect does visiting Hiroshima commonly have on trainees from conflict-affected countries?",
            choices: [
              "It leads them to focus mainly on Japan's disaster-preparedness systems rather than recovery",
              "It gives them hope that recovery is possible after severe destruction",
              "It shifts their attention toward pursuing careers in urban planning specifically",
              "It mainly reinforces interest in nuclear non-proliferation policy over rebuilding"
            ],
            correct: 1
          },
          {
            q: "Which excluded group was given as an example needing better access to decision-making, using Afghanistan as a case?",
            choices: ["Elderly citizens", "Women", "Religious minorities specifically", "Urban residents generally"],
            correct: 1
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Peace from Hiroshima: Past, Present, and Future",
    videos: [
      {
        id: "5-1",
        title: "What Are War and Peace?",
        youtubeId: "podZ5NP-eTY",
        status: "ready",
        questions: [
          {
            q: "What distinction did the scholar Johan Galtung draw between two different concepts of peace?",
            choices: [
              "Passive peace, meaning peace enforced from outside, versus active peace, peace maintained internally",
              "Negative peace, meaning the absence of war, versus positive peace, the absence of structural violence",
              "Formal peace, meaning peace defined by treaties, versus informal peace, peace sustained by custom",
              "Static peace, meaning peace fixed by borders, versus dynamic peace, peace shaped by trade"
            ],
            correct: 1
          },
          {
            q: "Before a shift in European thinking, how was war commonly understood?",
            choices: [
              "As essentially a form of economic transaction between rulers",
              "As something beyond human control, an act of fate or the gods",
              "As a formal, ritualized athletic competition",
              "As something that was always illegal under any circumstance"
            ],
            correct: 1
          },
          {
            q: "What new idea about war emerged from European humanist and Renaissance-era thinking?",
            choices: [
              "The idea that war should be abolished immediately and without exception",
              "The idea that war is a policy tool, and therefore also something states can regulate by agreement",
              "The idea that war is legitimate only when a religious authority declares it",
              "The idea that no agreement could ever limit how a war is fought"
            ],
            correct: 1
          },
          {
            q: "What kind of international rules developed alongside this idea of war as policy, such as rules on treating prisoners?",
            choices: ["Rules resembling the Geneva Conventions", "The Nuclear Non-Proliferation Treaty framework", "Environmental rules like the Kyoto Protocol", "The Universal Declaration of Human Rights"],
            correct: 0
          },
          {
            q: "What made Japan's postwar \"war is an absolute evil\" narrative take hold so strongly, more than after World War I?",
            choices: [
              "The unprecedented scale of Japanese casualties and destruction in World War II",
              "Direct diplomatic pressure applied by Japan's European allies",
              "A nationwide referendum on the subject held in 1946",
              "The fact that Japan had not taken part in World War I at all"
            ],
            correct: 0
          }
        ]
      },
      {
        id: "5-2",
        title: "How Has Peace Been Discussed? (1)",
        youtubeId: "k1aOiAAhOuI",
        status: "ready",
        questions: [
          {
            q: "What is the central premise of \"Realism\" as presented in the lecture?",
            choices: [
              "That a world government must reliably guarantee any nation's safety",
              "That the world is divided into states, each relying on its own strength for safety",
              "That international institutions can eventually replace the need for military power",
              "That strong economic ties will remove the need for military power"
            ],
            correct: 1
          },
          {
            q: "Per Realist thinking, why does each state maintain its own military forces?",
            choices: [
              "Because regional alliances are seen as more reliable than a national military",
              "Because no higher authority, like the UN, can reliably guarantee its safety",
              "Because international law formally encourages every state to do so",
              "Because maintaining armed forces generates the most tax revenue"
            ],
            correct: 1
          },
          {
            q: "According to Realist thinking, what typically happens when one state significantly increases its military strength?",
            choices: [
              "Other states usually get rid of their own militaries in response",
              "Other states often feel less secure and build up their own strength in turn",
              "The United Nations should automatically intervenes to reverse the buildup",
              "Neighboring states typically would merge into a single defensive alliance"
            ],
            correct: 1
          },
          {
            q: "What does Realism treat as an essentially constant, unchanging feature of world politics?",
            choices: [
              "That international institutions steadily grow more powerful than states",
              "That the division of the world into states, each pursuing its own security, persists",
              "That economic interdependence eventually eliminates the risk of conflict",
              "That alliances between states remain fixed once formed"
            ],
            correct: 1
          },
          {
            q: "What does Realism suggest a state cannot safely depend on alone to guarantee its security?",
            choices: [
              "International institutions such as the United Nations or a world government",
              "Bilateral defense treaties with a single allied state",
              "Its own domestic arms production capacity",
              "Regional security pacts with neighboring states"
            ],
            correct: 0
          }
        ]
      },
      {
        id: "5-3",
        title: "How Has Peace Been Discussed? (2)",
        youtubeId: "EHY4H6mLxoA",
        status: "ready",
        questions: [
          {
            q: "What grim reality of WWI trench warfare does the lecture describe?",
            choices: [
              "Soldiers expected a brief war, but some could survive only a few weeks in the trenches",
              "The war concluded within a single month, exactly as promised",
              "Trench warfare reportedly caused remarkably few casualties on either side",
              "Soldiers stationed in the trenches faced almost no real danger"
            ],
            correct: 0
          },
          {
            q: "What was the Kellogg-Briand Pact (不戦条約), signed in the aftermath of World War I?",
            choices: [
              "A bilateral trade agreement between Japan and the United States",
              "An international agreement attempting to formally renounce war as a policy tool",
              "A treaty that formally brought World War II to an end",
              "An agreement among major powers to expand weapons production"
            ],
            correct: 1
          },
          {
            q: "Regarding which conflict does the lecturer say some historians argue it was the \"true\" world war, more than World War I?",
            choices: [
              "World War II, given how far it expanded beyond Europe",
              "The Korean War, given its global diplomatic implications",
              "The Vietnam War, given the number of nations involved",
              "The Russo-Japanese War, given its wide global impact"
            ],
            correct: 0
          },
          {
            q: "Even though Article 9 is tied to the Allied Occupation's goal of preventing remilitarization, how did the Japanese public come to view it?",
            choices: [
              "As a resented foreign imposition that should be quickly repealed",
              "With strong, lasting public support, seen as Japan leading the world in outlawing war",
              "With general indifference, as a clause nobody paid attention to",
              "As a temporary wartime measure that expired in the 1950s"
            ],
            correct: 1
          },
          {
            q: "What 1954 event, and the film Godzilla that followed it, reflected renewed Japanese fears about nuclear weapons?",
            choices: [
              "The Bikini Atoll hydrogen bomb test that exposed the Daigo Fukuryu Maru",
              "The opening ceremony of the Tokyo Olympic Games",
              "The formal founding of the United Nations",
              "The signing of the Korean War armistice"
            ],
            correct: 0
          }
        ]
      },
      {
        id: "5-4",
        title: "Thinking about Peace – Hiroshima as a Starting Point",
        youtubeId: "ACxnJbx2VuA",
        status: "ready",
        questions: [
          {
            q: "What is the \"security dilemma\" as explained in the lecture's Q&A discussion?",
            choices: [
              "A situation where a country cannot decide which weapons to buy",
              "A situation where cutting one's own military feels risky, so states avoid disarming first, fueling arms races",
              "A legal loophole discovered within the Non-Proliferation Treaty framework",
              "A persistent shortage of trained staff at nuclear facilities"
            ],
            correct: 1
          },
          {
            q: "What example does the lecture give of successfully breaking this arms-race cycle?",
            choices: ["The prolonged conflict of the Vietnam War", "US and Russian nuclear cuts after the Cold War ended", "The armistice that ended the Korean War", "The founding of the NATO alliance"],
            correct: 1
          },
          {
            q: "What warning does the lecturer give about the current trend in Asia's nuclear arsenals specifically?",
            choices: [
              "Asian nuclear arsenals are shrinking faster than anywhere else",
              "Unlike the broader post-Cold War decline, some Asian arsenals are actually growing",
              "No country in Asia currently possesses any nuclear weapons",
              "Every Asian nuclear weapons program has already been dismantled"
            ],
            correct: 1
          },
          {
            q: "What caution does the lecturer raise about peace movements focused only on their own society's victims?",
            choices: [
              "There is generally no problem at all with this approach",
              "It risks becoming a narrow pacifism that misses genuine empathy across borders",
              "It is described as the only correct way to study peace",
              "It is said to guarantee stronger international cooperation"
            ],
            correct: 1
          },
          {
            q: "What three strands make up Hiroshima Prefecture's own peacebuilding initiative, as summarized at the course's close?",
            choices: [
              "Military training programs, weapons manufacturing, and border security",
              "Exploring alternatives to nuclear-dependent security, practical peacebuilding work, and training future peace leaders",
              "Tourism promotion, international trade deals, and general diplomacy",
              "Constructing new nuclear power plants across the region"
            ],
            correct: 1
          }
        ]
      }
    ]
  }
];

// Passing threshold for a per-video quiz (fraction correct, 0-1).
const QUIZ_PASS_THRESHOLD = 0.8;
// Passing threshold for the final test.
const FINAL_TEST_PASS_THRESHOLD = 0.8;
// Number of questions pulled into the final test (sampled from all "ready" videos).
const FINAL_TEST_LENGTH = 15;
