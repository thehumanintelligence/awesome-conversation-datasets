# Awesome Conversation Datasets

A list of 70 conversation datasets (text and audio) for training, fine-tuning and testing chatbots and voice agents, each checked against its own source on 2026-12-30.

For each one: how big it is, which languages, whether real people are talking or a model wrote it, whether you can use it commercially, and whether you can download it today.

Maintained by [Human Intelligence](https://thehumanintelligence.org/). Our own dataset is in the list, once, under [Life stories and oral history](#life-stories-and-oral-history), and marked as ours.

## Contents

- [Pick one fast](#pick-one-fast)
- [Everyday conversation](#everyday-conversation)
- [People talking with AI assistants](#people-talking-with-ai-assistants)
- [Spoken conversation (audio)](#spoken-conversation-audio)
  - [Full-duplex](#full-duplex)
- [Emotions and empathy](#emotions-and-empathy)
- [Medical](#medical)
- [Customer service and task-oriented](#customer-service-and-task-oriented)
- [Scam and fraud calls](#scam-and-fraud-calls)
- [Movies and games](#movies-and-games)
- [Education](#education)
- [Multilingual](#multilingual)
- [Life stories and oral history](#life-stories-and-oral-history)
- [Written by a model (synthetic)](#written-by-a-model-synthetic)
- [How to read the tables](#how-to-read-the-tables)
- [FAQ](#faq)
- [Add a dataset](#add-a-dataset)
- [Licence](#licence)

## Pick one fast

| Need | Dataset | Licence | Why |
|---|---|---|---|
| Real users talking to a chatbot | [WildChat-4.8M](https://huggingface.co/datasets/allenai/WildChat-4.8M) | ODC-BY | Large, open, ODC-BY |
| Task bots (booking, ordering) | [Taskmaster](https://github.com/google-research-datasets/Taskmaster) | CC BY 4.0 | CC BY 4.0, over 55,000 dialogues |
| Small talk written by a model | [SODA](https://huggingface.co/datasets/allenai/soda) | CC BY 4.0 | CC BY 4.0, over a million dialogues |
| Real spoken conversation | [CANDOR](https://huggingface.co/collections/betterup/candor-corpus-6ae90a597cbdf5d7b05eeada) | CANDOR Corpus License 2.2 | 860 hours, commercial use allowed, access form |
| Full-duplex voice, separate channels | [otoSpeech full-duplex 280h](https://huggingface.co/datasets/otoearth/otoSpeech-full-duplex-280h) | CC BY 4.0 | CC BY 4.0, one channel per speaker |
| Multilingual assistant turns | [OASST2](https://huggingface.co/datasets/OpenAssistant/oasst2) | Apache 2.0 | Human-written, 35 languages, Apache 2.0 |
| Empathetic replies (research) | [EmpatheticDialogues](https://huggingface.co/datasets/facebook/empathetic_dialogues) | CC BY-NC 4.0 | Widely used reference, non-commercial |
| Doctor visits | [ACI-Bench](https://github.com/wyim/aci-bench) | CC BY 4.0 | Role-played, with clinical notes, CC BY 4.0 |
| Tutoring | [MathDial](https://github.com/eth-nlped/mathdial) | CC BY 4.0 | Real teachers, CC BY 4.0 |
| Scam detection (first prototype) | [Multi-agent scam conversation](https://huggingface.co/datasets/BothBosu/multi-agent-scam-conversation) | Apache 2.0 | Labelled, Apache 2.0, synthetic |

## Everyday conversation

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [DailyDialog](https://huggingface.co/datasets/li2017dailydialog/daily_dialog) | 13,118 dialogues | English | text | scraped from English-practice websites | CC BY-NC-SA 4.0 | no | open | 2024-01-18 | On the date checked, the original download at yanran.li returned a web page instead of the archive. [roskoN/dailydialog](https://huggingface.co/datasets/roskoN/dailydialog) is a third-party copy. |
| [PersonaChat](https://parl.ai/projects/personachat/) | 10,907 dialogues | English | text | crowdworkers playing assigned personas | not stated | unclear | open | 2020-08-01 (project archived) |  |
| [Topical-Chat](https://github.com/alexa/Topical-Chat) | 10,784 conversations | English | text | crowdworkers chatting about set reading material | CDLA-Sharing 1.0 | yes | open | 2024-08-02 | Sharing clause: data you redistribute stays under the same licence. |
| [SAMSum](https://huggingface.co/datasets/knkarthick/samsum) | 16,369 conversations | English | text | written by linguists to look like chat messages | CC BY-NC-ND 4.0 | no | open | 2025-09-18 | Copy hosted by a third party; comes with summaries. |
| [Spoken BNC2014](http://corpora.lancs.ac.uk/bnc2014/) | 1,251 conversations, 11.5 million words | British English | text | real people talking (recorded at home, transcribed) | Spoken BNC2014 User Licence | no | form | 2021-03-18 |  |

## People talking with AI assistants

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [WildChat-4.8M](https://huggingface.co/datasets/allenai/WildChat-4.8M) | 3,199,860 conversations | many (count not stated for this version) | text | real users talking with ChatGPT | ODC-BY | yes | open | 2025-08-11 | Toxic conversations removed. PII was redacted, but a [study of chat logs](https://arxiv.org/abs/2407.11438) found users often disclose personal details. |
| [LMSYS-Chat-1M](https://huggingface.co/datasets/lmsys/lmsys-chat-1m) | 1,000,000 conversations | 154 | text | real users talking with 25 models | LMSYS-Chat-1M Dataset License Agreement | yes | form | 2024-07-27 | The card says PII removal was best effort and unsafe conversations were kept. |
| [Chatbot Arena human preference 140k](https://huggingface.co/datasets/lmarena-ai/arena-human-preference-140k) | 135,634 rows | many (count not stated) | text | real users comparing two model answers | prompts CC BY 4.0; model outputs under each provider's terms | unclear | open | 2025-08-01 |  |
| [OASST2](https://huggingface.co/datasets/OpenAssistant/oasst2) | 135,174 messages | 35 | text | volunteers writing both the user and the assistant | Apache 2.0 | yes | open | 2024-01-11 |  |
| [PRISM](https://huggingface.co/datasets/HannahRoseKirk/prism-alignment) | 8,011 conversations | mostly English | text | paid participants talking with 21 models | prompts CC BY 4.0; model replies CC BY-NC 4.0 | unclear | open | 2024-04-25 | Commercial use differs between the human turns and the model replies. |
| [HH-RLHF](https://huggingface.co/datasets/Anthropic/hh-rlhf) | 169,352 rows | not stated | text | crowdworkers talking with a model, including red teaming | MIT | yes | open | 2023-05-26 | Contains offensive content on purpose. |
| [HelpSteer3](https://huggingface.co/datasets/nvidia/HelpSteer3) | 40,476 preference samples | 14 | text | prompts from ShareGPT and WildChat, model replies, rated by annotators | CC BY 4.0 | yes | open | 2025-11-16 | Ratings data more than a chat corpus. |
| [AnthropicInterviewer](https://huggingface.co/datasets/Anthropic/AnthropicInterviewer) | 1,250 interviews | English | text | professionals interviewed by an AI about AI at work | CC BY (card text); card metadata says MIT | yes | open | 2026-01-06 | The card says participants consented to public release. |

## Spoken conversation (audio)

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [CANDOR](https://huggingface.co/collections/betterup/candor-corpus-6ae90a597cbdf5d7b05eeada) | 1,656 conversations, about 860 hours | English | audio + video + text | strangers on video calls, recruited for the study | CANDOR Corpus License 2.2 | yes | form | 2026-11-23 | No redistribution, no sharing of derived or synthetic versions, no voice or face imitation of participants. |
| [AMI Meeting Corpus](https://huggingface.co/datasets/edinburghcstr/ami) | 100 hours | English (mostly non-native speakers) | audio + text | recorded meetings | CC BY 4.0 | yes | open | 2026-01-13 |  |
| [Santa Barbara Corpus](https://www.linguistics.ucsb.edu/research/santa-barbara-corpus-spoken-american-english) | about 249,000 words | American English | audio + text | real people talking in daily life | CC BY-ND 3.0 US | yes | open | not stated | No derivatives: check before distributing a modified version. |
| [MSP-Podcast](https://lab-msp.com/MSP/MSP-Podcast.html) | 409 hours (v2.0) | English (not stated on page) | audio | podcast segments, emotion labelled | academic licence (free) or paid commercial licence (US$10,000) | yes | form | not stated | Commercial use only with the paid licence. |
| [DailyTalk](https://github.com/keonlee9420/DailyTalk) | 2,541 dialogues | English | audio + text | speakers recording dialogues taken from DailyDialog | CC BY-SA 4.0, described as freely available for academic use | unclear | open | 2025-06-05 | Its source text, DailyDialog, is non-commercial. |
| [AliMeeting](https://openslr.org/119/) | 118.75 hours | Mandarin Chinese | audio + text | real meetings of 2 to 4 people | CC BY-SA 4.0 | yes | open | not stated |  |
| [MagicData-RAMC](https://openslr.org/123/) | 180 hours | Mandarin Chinese | audio + text | 663 speakers invited to record conversations | CC BY-NC-ND 4.0 | no | open | not stated |  |
| [J-CHAT](https://huggingface.co/datasets/sarulab-speech/J-CHAT) | 76,000 hours | Japanese | audio + text | collected automatically from YouTube and podcasts | use limited to Article 30-4 of the Japanese Copyright Act | no | form | 2025-02-09 | Speech taken from the internet; read the terms before using it. |

### Full-duplex

Both sides are available while they overlap, or the set is built to test that. CANDOR, above, is also used for full-duplex work.

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [otoSpeech full-duplex 280h](https://huggingface.co/datasets/otoearth/otoSpeech-full-duplex-280h) | about 280 hours | English | audio | two people talking, one channel per speaker | CC BY 4.0 | yes | form | 2026-12-04 | The publisher also sells a larger set. |
| [Seamless Interaction](https://huggingface.co/datasets/facebook/seamless-interaction) | over 4,000 hours, 4,000+ participants | not stated | audio + video | people recorded face to face, natural and improvised sessions | CC BY-NC 4.0 | no | open | 2025-07-14 |  |
| [Full-Duplex-Bench (test set)](https://github.com/DanielLin94144/Full-Duplex-Bench) | not stated | English (not stated in README) | audio | benchmark mixing recorded and synthetic speech | CC BY-NC 4.0; CANDOR clips follow the CANDOR licence | no | open | 2026-11-21 | For testing a voice model, not for training. CANDOR subsets need a form. |
| [AICC Bench](https://huggingface.co/datasets/sungguk/aicc-bench) | 10,332 scripted calls (42.94 hours) | English | audio + text | scripted calls with synthetic caller voices | AICC Bench Non-Commercial Research License 1.0 + No Claude Exclusion | no | open | 2026-12-21 | Caller audio and timing schedules for testing full-duplex assistants. Some answer fields require separate source material. |

## Emotions and empathy

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [EmpatheticDialogues](https://huggingface.co/datasets/facebook/empathetic_dialogues) | 24,850 conversations | English | text | crowdworkers, one telling a situation and one listening | CC BY-NC 4.0 | no | open | 2024-01-18 |  |
| [ESConv](https://github.com/thu-coai/Emotional-Support-Conversation) | 1,300 conversations | English | text | crowdworkers in help seeker and supporter roles | CC BY-NC 4.0 | no | open | 2024-06-19 |  |
| [MELD](https://github.com/declare-lab/MELD) | more than 1,400 dialogues, 13,000 utterances | English | audio + video + text | actors in the TV series Friends | GPL-3.0 | unclear | open | 2026-05-17 | The clips come from a commercial TV series. |
| [IEMOCAP](https://sail.usc.edu/iemocap/) | about 12 hours | English (not stated on page) | audio + video + text | 10 actors, improvised and scripted | IEMOCAP release form | no | form | not stated |  |

## Medical

Real recorded consultations are rarely public. The open sets below are simulated or role-played, and DAIC-WOZ is limited to academics and non-profit researchers.

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [MTS-Dialog](https://github.com/abachaa/MTS-Dialog) | 1,701 dialogues with note sections | English | text | simulated, written from public clinical notes | CC BY 4.0 | yes | open | 2025-05-31 |  |
| [ACI-Bench](https://github.com/wyim/aci-bench) | 207 encounters with notes | English | text | role-played doctor visits | CC BY 4.0 | yes | open | 2026-01-28 |  |
| [PriMock57](https://github.com/babylonhealth/primock57) | 57 consultations | English | audio + text | clinicians and employees acting as patients | CC BY 4.0 | yes | open | 2022-11-16 | Audio is stored with Git LFS. |
| [DAIC-WOZ](https://dcapswoz.ict.usc.edu/) | 189 sessions, 7 to 33 minutes each | English (not stated on page) | audio + video features + text | real participants interviewed by a human-controlled virtual agent | academics and non-profit researchers only | no | form | not stated | Sensitive health data. |

## Customer service and task-oriented

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [MultiWOZ 2.2](https://github.com/budzianowski/multiwoz) | about 10,000 dialogues | English | text | crowdworkers playing user and clerk | MIT (repository); Apache 2.0 (Hugging Face card) | yes | open | 2026-04-18 |  |
| [Schema-Guided Dialogue](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue) | over 18,000 conversations | English | text | simulated outlines rewritten by paid crowdworkers | CC BY-SA 4.0 | yes | open | 2023-08-07 (repo archived) |  |
| [Taskmaster](https://github.com/google-research-datasets/Taskmaster) | over 55,000 dialogues | English | text | crowdworkers and trained agents, spoken and self-written dialogs | CC BY 4.0 | yes | open | 2024-04-24 (repo archived) |  |
| [ABCD](https://github.com/asappresearch/abcd) | over 10,000 dialogues | English | text | people playing customer and support agent | MIT | yes | open | 2022-01-26 |  |
| [CCPE-M](https://github.com/google-research-datasets/ccpe) | 502 dialogues | English | text | paid crowdworkers talking about movie taste | CC BY 4.0 | yes | open | 2021-01-20 |  |
| [CraigslistBargain](https://huggingface.co/datasets/stanfordnlp/craigslist_bargains) | more than 6,000 dialogues | English | text | crowdworkers bargaining over scraped Craigslist listings | not stated | unclear | open | 2024-01-18 |  |
| [Customer Support on Twitter](https://www.kaggle.com/datasets/thoughtvector/customer-support-on-twitter) | over 3 million tweets and replies | mostly English | text | real public tweets between customers and brands, collected | CC BY-NC-SA 4.0 | no | form | 2017-12-03 | Kaggle account needed. User IDs, phone numbers and emails are masked. |
| [Ubuntu Dialogue Corpus](https://github.com/rkadlec/ubuntu-ranking-dataset-creator) | almost 1 million dialogues | English (not stated in README) | text | real people helping each other in Ubuntu chat logs | not stated for the data (scripts are Apache 2.0) | unclear | open | 2023-07-25 |  |

## Scam and fraud calls

Public data on real two-way scam calls is scarce. Most sets here were written by a model, so test on real speech before trusting a detector.

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [Multi-agent scam conversation](https://huggingface.co/datasets/BothBosu/multi-agent-scam-conversation) | 1,600 dialogues | English | text | written by a model (two agents) | Apache 2.0 | yes | open | 2024-06-30 |  |
| [Scam dialogue](https://huggingface.co/datasets/BothBosu/scam-dialogue) | 1,600 dialogues | English | text | written by a model (Llama 3 70B) | Apache 2.0 | yes | open | 2024-06-30 |  |
| [Phone scam detection synthetic](https://huggingface.co/datasets/shakeleoatmeal/phone-scam-detection-synthetic) | 1,800 dialogues | not stated | text | written by a model (Llama 8B) | MIT | yes | open | 2025-10-03 |  |
| [TeleAntiFraud](https://huggingface.co/datasets/JimmyMa99/TeleAntiFraud) | 28,511 speech and text pairs, 307 hours | Chinese | audio + text | transcripts of real calls, voices regenerated by text to speech | Apache 2.0 | yes | form | 2026-04-11 | The README does not describe consent of the people on the original calls. |
| [Robocall Audio Dataset](https://github.com/wspr-ncsu/robocall-audio-dataset) | 1,432 calls | 96% English, 4% Mandarin | audio + text | real automated calls published by the US FTC, one caller side | README: data is public domain; LICENSE file: CC BY-ND 4.0 | unclear | open | 2024-07-25 | Robocalls, so not two-way conversations. Some were caught by voicemail. |

## Movies and games

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [Cornell Movie-Dialogs](https://www.cs.cornell.edu/~cristian/Cornell_Movie-Dialogs_Corpus.html) | 220,579 exchanges from 617 movies | English (not stated on page) | text | film scripts | not stated | unclear | open | not stated | Scripts may be under copyright. |
| [OpenSubtitles (OPUS)](https://opus.nlpl.eu/datasets/OpenSubtitles) | 83.9 million aligned line pairs for English-French alone | 94 | text | movie and TV subtitles | not stated | unclear | open | v2024 | Lines, not speaker-separated conversations. |
| [CRD3 (Critical Role)](https://github.com/RevanthRameshkumar/CRD3) | 159 episodes, 398,682 turns | English | text | a cast playing Dungeons and Dragons on a live show, transcribed | CC BY-SA 4.0 | yes | open | 2024-08-20 |  |
| [Diplomacy deception](https://github.com/DenisPeskoff/2020_acl_diplomacy) | 17,289 messages | English (not stated in README) | text | real players in online Diplomacy games | CC BY 4.0 | yes | open | 2022-11-04 | Each message is labelled for intended and perceived truth. |
| [LIGHT](https://github.com/facebookresearch/LIGHT) | 10,777 dialogues | English (not stated in README) | text | crowdworkers playing characters in a fantasy world | MIT | yes | open | 2023-09-15 (repo archived) |  |

## Education

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [MathDial](https://github.com/eth-nlped/mathdial) | 2,861 conversations | English | text | real teachers tutoring a model that plays a student | CC BY 4.0 | yes | open | 2026-11-09 |  |
| [Eedi Question-Anchored Tutoring 2k](https://huggingface.co/datasets/Eedi/Question-Anchored-Tutoring-Dialogues-2k) | about 2,000 conversations | English | text | real maths tutoring chats, personal details replaced | card metadata CC BY-NC 4.0; card text CC BY-NC-SA 4.0 | no | open | 2026-02-19 | The card says only tutors who consented are included. |
| [NCTE classroom transcripts](https://github.com/ddemszky/classroom-transcript-analysis) | 1,660 lessons of 45 to 60 minutes | English | text | real elementary maths classes, anonymized | not stated for the transcripts (repository code is MIT) | unclear | form | 2026-06-15 |  |
| [Bridge](https://huggingface.co/datasets/rose-e-wang/bridge) | 700 tutoring conversations | English | text | real tutoring chats annotated by experts | CC BY-NC 4.0 | no | open | 2024-07-21 |  |
| [Teacher-Student Chatroom Corpus](https://aclanthology.org/2022.nlp4call-1.3/) | 260 lessons, 41,400 turns | English (learners) | text | real one-to-one English lessons by chat, anonymized | University of Cambridge licence, non-commercial research and education | no | form | 2022 (version 2 paper) | [Request form](https://forms.gle/oW5fwTTZfZcTkp8v9) |

## Multilingual

See also OASST2 (35 languages), HelpSteer3 (14), OpenSubtitles (94), AliMeeting and J-CHAT in the other sections.

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [XDailyDialog](https://github.com/liuzeming01/XDailyDialog) | 13,000 dialogues in each of 4 languages (52,000 in total) | 4 | text | DailyDialog translated into parallel versions | Apache 2.0 and CC BY-NC-SA 4.0 | no | open | 2023-06-25 |  |
| [LCCC](https://huggingface.co/datasets/thu-coai/lccc) | 12,007,759 dialogues (large), 6,820,506 (base) | Chinese | text | scraped from Chinese social media | MIT | yes | open | 2024-01-18 | Scraped posts: the MIT tag does not show that authors agreed. |
| [CrossWOZ](https://github.com/thu-coai/CrossWOZ) | 6,012 dialogues | Chinese | text | crowdworkers playing tourist and clerk | Apache 2.0 | yes | open | 2024-06-17 |  |
| [KdConv](https://github.com/thu-coai/KdConv) | 4,500 conversations | Chinese | text | people chatting about film, music and travel from a knowledge graph | Apache 2.0 | yes | open | 2023-05-08 (repo archived) |  |

## Life stories and oral history

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [CORAAL](https://oraal.github.io/coraal) | over 220 interviews | African American Language | audio + text | real people in sociolinguistic interviews | CC BY-NC-SA 4.0 | no | open | v2023.06 |  |
| [Buckeye Corpus](https://buckeyecorpus.osu.edu/) | 40 speakers | American English | audio + text | real people talking with an interviewer | free for non-commercial use | no | form | not stated |  |
| [Human Intelligence Memory](https://thehumanintelligence.org/dataset) | 9 conversations | English, French so far | text | people telling a voice AI about their lives; names, places and numbers changed | CC BY 4.0 | yes | open | 2026-12-29 | Maintained by the authors of this list. Opened December 2026, very small, still growing. [Repository](https://github.com/thehumanintelligence/human-intelligence-memory). |

## Written by a model (synthetic)

| Dataset | Size | Languages | Type | Origin | Licence | Commercial | Access | Updated | Notes |
|---|---|---|---|---|---|---|---|---|---|
| [SODA](https://huggingface.co/datasets/allenai/soda) | 1,486,896 dialogues | English | text | written by a model (InstructGPT) | CC BY 4.0 | yes | open | 2023-01-04 |  |
| [UltraChat](https://huggingface.co/datasets/openbmb/UltraChat) | 1.57 million dialogues | English | text | written by a model (two ChatGPT instances) | MIT | yes | open | 2024-02-22 | Generated with ChatGPT; check the provider terms for your use. |
| [SmolTalk](https://huggingface.co/datasets/HuggingFaceTB/smoltalk) | about 1 million samples | English | text | mostly written by models | not stated | unclear | open | 2025-02-10 | A mix of sources, including rewriting and summarizing tasks. |
| [Everyday conversations 2k](https://huggingface.co/datasets/HuggingFaceTB/everyday-conversations-llama3.1-2k) | 2,379 conversations | English | text | written by a model (Llama 3.1 70B) | Apache 2.0 | yes | open | 2025-01-29 | Short greetings and small talk. |
| [Capybara](https://huggingface.co/datasets/LDJnr/Capybara) | 16,006 conversations | English | text | written by models, multi-turn | Apache 2.0 | yes | open | 2024-06-07 |  |
| [ProsocialDialog](https://huggingface.co/datasets/allenai/prosocial-dialog) | 165,681 rows | English | text | unsafe turns by GPT-3, safe replies by crowdworkers | CC BY 4.0 | yes | open | 2023-02-03 | Each row is a turn, not a whole conversation. |
| [LoCoMo](https://github.com/snap-research/locomo) | 10 very long conversations | English (not stated in README) | text | written by model agents, then checked and edited by people | CC BY-NC 4.0 | no | open | 2024-08-13 | For testing long-term memory. |

## How to read the tables

- **Size** is what the source states. "not stated" means we did not find it, and we did not estimate it.
- **Commercial** is our reading of the stated licence: yes, no, or unclear. It is not legal advice. A licence tag on a dataset does not settle the rights of the people or sites the data came from.
- **Access** is open, form (accept terms, register or request) or paid.
- **Updated** is the last change to the hosting page or repository, or the version given by the source. It may not be a change to the data.
- The exact page each size was read from is in [datasets.csv](datasets.csv), with the date checked.

## FAQ

### Which conversation datasets allow commercial use?

Those marked "yes" above. Among data from real people: [WildChat-4.8M](https://huggingface.co/datasets/allenai/WildChat-4.8M), [LMSYS-Chat-1M](https://huggingface.co/datasets/lmsys/lmsys-chat-1m), [CANDOR](https://huggingface.co/collections/betterup/candor-corpus-6ae90a597cbdf5d7b05eeada), [Santa Barbara Corpus](https://www.linguistics.ucsb.edu/research/santa-barbara-corpus-spoken-american-english), [otoSpeech full-duplex 280h](https://huggingface.co/datasets/otoearth/otoSpeech-full-duplex-280h), [Diplomacy deception](https://github.com/DenisPeskoff/2020_acl_diplomacy), [MathDial](https://github.com/eth-nlped/mathdial). Read the conditions: CANDOR forbids redistribution and Santa Barbara forbids derivatives.

### Which ones are real people rather than synthetic?

Check the Origin column. People talking with other people: [Spoken BNC2014](http://corpora.lancs.ac.uk/bnc2014/), [CANDOR](https://huggingface.co/collections/betterup/candor-corpus-6ae90a597cbdf5d7b05eeada), [Santa Barbara Corpus](https://www.linguistics.ucsb.edu/research/santa-barbara-corpus-spoken-american-english), [Customer Support on Twitter](https://www.kaggle.com/datasets/thoughtvector/customer-support-on-twitter), [Ubuntu Dialogue Corpus](https://github.com/rkadlec/ubuntu-ranking-dataset-creator), [NCTE classroom transcripts](https://github.com/ddemszky/classroom-transcript-analysis), [CORAAL](https://oraal.github.io/coraal), [Buckeye Corpus](https://buckeyecorpus.osu.edu/). People talking to a chatbot, where their side is human and the replies are not: [WildChat-4.8M](https://huggingface.co/datasets/allenai/WildChat-4.8M), [LMSYS-Chat-1M](https://huggingface.co/datasets/lmsys/lmsys-chat-1m). Crowdworkers playing a role are real people too, but they are not speaking about their own situation.

### Which datasets have audio?

[CANDOR](https://huggingface.co/collections/betterup/candor-corpus-6ae90a597cbdf5d7b05eeada), [AMI Meeting Corpus](https://huggingface.co/datasets/edinburghcstr/ami), [Santa Barbara Corpus](https://www.linguistics.ucsb.edu/research/santa-barbara-corpus-spoken-american-english), [MSP-Podcast](https://lab-msp.com/MSP/MSP-Podcast.html), [DailyTalk](https://github.com/keonlee9420/DailyTalk), [AliMeeting](https://openslr.org/119/), [MagicData-RAMC](https://openslr.org/123/), [J-CHAT](https://huggingface.co/datasets/sarulab-speech/J-CHAT), [otoSpeech full-duplex 280h](https://huggingface.co/datasets/otoearth/otoSpeech-full-duplex-280h), [Seamless Interaction](https://huggingface.co/datasets/facebook/seamless-interaction), [Full-Duplex-Bench (test set)](https://github.com/DanielLin94144/Full-Duplex-Bench), [MELD](https://github.com/declare-lab/MELD), [IEMOCAP](https://sail.usc.edu/iemocap/), [PriMock57](https://github.com/babylonhealth/primock57), [DAIC-WOZ](https://dcapswoz.ict.usc.edu/), [TeleAntiFraud](https://huggingface.co/datasets/JimmyMa99/TeleAntiFraud), [Robocall Audio Dataset](https://github.com/wspr-ncsu/robocall-audio-dataset), [CORAAL](https://oraal.github.io/coraal), [Buckeye Corpus](https://buckeyecorpus.osu.edu/).

### Is there a free dataset of real scam calls?

Not a large open one with both sides in the original voices, as far as we found. TeleAntiFraud starts from real call transcripts with regenerated voices, and the Robocall Audio Dataset has real automated calls with one side only.

### Why is a well known dataset missing?

Some were withdrawn, some had no reachable official source on the day we checked, and some had no clear origin. Open an issue or a pull request with the source.

## Add a dataset

See [CONTRIBUTING.md](CONTRIBUTING.md). Corrections are as welcome as additions.

## Licence

The list itself is released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Each dataset keeps its own licence.
