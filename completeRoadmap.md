# **COSMOS EXPLORER – Complete UI/UX + Full-Stack + 3D + AI Development Roadmap**

Ab hum Cosmos Explorer ke liye bhi wahi detailed blueprint banayenge jisme tumhe website ka har page develop karne se pehle pata hoga:

- Page par exactly kya-kya sections honge?
- Heading, paragraph, labels aur buttons mein kya text likhna hai?
- Background, text, card, border aur accent colours ke HEX codes kya honge?
- Planet cards, mission cards, galaxy cards aur information panels mein kya information hogi?
- 3D scene mein kya dikhna chahiye?
- User click, hover, scroll ya interact karega toh kya hoga?
- Kaunsi information static hogi aur kaunsi real astronomical data se aayegi?
- Three.js, Blender, React, backend, Data Science aur AI ka role kya hoga?
- Mobile par experience kaise adapt hoga?

Tumhara Cosmos Explorer ek normal astronomy information website nahi hoga. Iska goal hoga ki user ko feel ho ki woh **space ko explore kar raha hai, planets ke paas travel kar raha hai, missions ko samajh raha hai aur universe ke baare mein interactively learn kar raha hai.**

Is project mein hum tumhara existing learning principle follow karenge:

**Learn → Practice → Mini-project → Implement**

Aur overall development flow:

**Build → Question → Research → Understand → Implement → Experience**

Ek important constraint: tumhara Phase 0 already complete hai. Hum us progress ko repeat nahi karenge. Ab roadmap ka starting point Phase 2 – Product Design & Engineering Planning rahega.

# **1. Cosmos Explorer – Product Vision**

[Galaxy, Planets, Stars  Free Stock Photo - Public Domain Pictures](https://images.openai.com/static-rsc-4/nf_Tn1WPX2kWzpwpVnyPnfNkKhMHfNoG96kTELkkyMlCWcHCxh3v9VPgiTivErzxD00pOLPTbjhFrldpkRfVeLWYSrsKkXg2BVvSJAliyZkKARAJEOFZfx9W_cYbHGEY2pW1HGPplLQFsmapgbMnLiq7uAHu1_3qVdv_LBSUAm8?purpose=inline)

[publicdomainpictures.net](https://www.publicdomainpictures.net/en/view-image.php?image=688424\&picture=galaxy-planets-stars\&utm_source=chatgpt.com)

# **COSMOS EXPLORER**

## Beyond Earth. Into the Unknown.

*Explore the universe. Understand its wonders. Experience the cosmos.*

**Core experience**

- Explore the Solar System in 3D.
- Travel through planets, moons, stars and galaxies.
- Discover space missions and scientific discoveries.
- Learn astronomy through interactive visualisations.
- Understand space data through charts and simulations.
- Meet an AI Space Guide that explains your journey.
- Later, interact with a Mars rover experience.

## **1.1 Website ki personality**

| Design quality | Meaning                                     |
| -------------- | ------------------------------------------- |
| Immersive      | User ko space ke andar hone ka feel         |
| Scientific     | Facts and astronomical data accurate        |
| Cinematic      | Premium visuals, lighting and transitions   |
| Educational    | Complex concepts beginner-friendly          |
| Interactive    | User explore kare, sirf read na kare        |
| Futuristic     | AI guide, 3D interfaces and simulations     |
| Accessible     | Mobile, keyboard and reduced-motion support |

## **1.2 Target users**

1. Space and astronomy enthusiasts.
2. Students learning about the universe.
3. Beginners who want to understand planets and galaxies.
4. Curious users who enjoy interactive experiences.
5. Users interested in space technology, missions and scientific data.

# **2. Complete Visual Identity – Colours, Text and Typography**

Cosmos Explorer ka theme ShopVerse se completely different hoga. Isme hum deep-space dark theme, cinematic gradients, glowing accents aur readable information panels use karenge.

## **2.1 Main colour palette**

**Background colours**

### **#050816**

**Deep Space**

Primary page background

### **#0B1026**

**Nebula Navy**

Secondary sections

### **#111A35**

**Cosmic Panel**

Cards and side panels

### **#182442**

**Elevated Panel**

Hover and selected cards

**Text colours**

#### **#F4F7FF**

**Primary text**

#### **#A8B4D0**

**Secondary text**

#### **#7584A5**

**Muted text**

#### **#FFFFFF**

**White**

**Cosmic accent colours**

### **#8B7CFF**

**Nebula Purple**

Primary accent, active navigation

### **#45C8E8**

**Cosmic Cyan**

Links, data highlights

### **#F4B860**

**Stellar Gold**

Stars, discoveries, key facts

### **#FF7896**

**Nebula Pink**

Special highlights and accents

**Colour usage rule:** Har jagah purple, cyan aur pink ek saath nahi use karenge. Page ke purpose ke according one dominant accent + one supporting accent choose karenge.

## **2.2 Gradients**

| Purpose           | Gradient                |
| ----------------- | ----------------------- |
| Hero overlay      | `#050816` → transparent |
| Purple nebula     | `#34256F` → `#8B7CFF`   |
| Blue nebula       | `#101E48` → `#45C8E8`   |
| Stellar highlight | `#A76B28` → `#F4B860`   |
| Glass panel       | `rgba(17,26,53,0.72)`   |

Glass panels mein readable text ke liye enough contrast aur solid fallback background maintain karenge.

## **2.3 Typography**

| Usage             | Font          | Size     |
| ----------------- | ------------- | -------- |
| Hero heading      | Space Grotesk | 60–76 px |
| Page heading      | Space Grotesk | 40–48 px |
| Section heading   | Space Grotesk | 26–32 px |
| Card title        | Inter         | 17–20 px |
| Body              | Inter         | 14–16 px |
| Metadata          | Inter         | 12–13 px |
| Scientific labels | IBM Plex Mono | 11–13 px |

Recommended font weights:

- Hero: 600–700.
- Section headings: 600.
- Body: 400.
- Labels: 500.
- Data values: 500–600.

## **2.4 Layout rules**

| Element               | Desktop    |
| --------------------- | ---------- |
| Main content width    | 1280 px    |
| Page padding          | 48–64 px   |
| Section spacing       | 80–110 px  |
| Card radius           | 16–20 px   |
| Panel padding         | 20–24 px   |
| Navbar height         | 76 px      |
| Primary button height | 46–50 px   |
| Sidebar width         | 250–280 px |

Mobile par:

- Main padding 16–20 px.
- Hero heading 36–42 px.
- 3D scenes simplified.
- Sidebars become drawers.
- Cards become one or two columns.
- Charts become scrollable or simplified.
- Essential content remains available without 3D.

# **3. Global Navigation – Website ka main structure**

[Cosmos Explorer | Devpost](https://images.openai.com/static-rsc-4/UdZ1FH_mX694kRvq__1FqislE-Zc1IXr89aB08yvBg61N31Vla56IkbAp25BdTXTp1_RWxhXPzmzO9J7WeC9OOhcbVyuc1eOxKrqd1lDaE1tGO-zirMdN-NEunyo1IH2u98S1xVkWgoAustPE8ZaP4_pN94zt1HCaw_duxx_HCY?purpose=inline)

[devpost.com](https://devpost.com/software/cosmos-explorer-jiao28?utm_source=chatgpt.com)

## **Navbar**

| Position | Content                                            | Action            |
| -------- | -------------------------------------------------- | ----------------- |
| Left     | Cosmos Explorer logo                               | Home              |
| Centre   | Explore, Solar System, Deep Space, Missions, Learn | Page navigation   |
| Right    | Search icon                                        | Global search     |
| Right    | AI Guide                                           | Opens Space Guide |
| Right    | User avatar                                        | Profile/login     |

**Design**

- Background: `rgba(5,8,22,0.82)`
- Text: `#F4F7FF`
- Active item: `#8B7CFF`
- Border: `rgba(168,180,208,0.15)`
- Backdrop blur: 16 px
- Sticky navigation.
- Scroll par slightly compact.

Mobile:

- Logo left.
- AI Guide icon and menu right.
- Navigation drawer.
- Search inside drawer or separate overlay.

**Global interaction rules**

- Active page indicator.
- Hover glow, subtle only.
- Search opens overlay.
- Escape closes overlays.
- Keyboard navigation.
- Reduced-motion preference respected.

# **4. Complete sitemap – Cosmos Explorer ke saare pages**

Ye website ka proposed structure hoga. Har page ka apna purpose, visual identity aur feature set hoga.

## **Cosmos Explorer sitemap**

## **COSMOS EXPLORER**

Main website

**Home**

Welcome and discovery

**Universe Explorer**

Interactive 3D universe

**Solar System**

Sun, planets and moons

**Deep Space**

Stars, nebulae, galaxies

**Missions**

Space missions and spacecraft

**Learn**

Astronomy learning hub

**Space Data Lab**

Charts and scientific data

**AI Space Guide**

Interactive AI companion

**Mars Rover Lab**

Rover and Mars exploration

**Profile**

Learning and saved discoveries

**Page groups:**

1. Discovery: Home, Universe Explorer.
2. Astronomy: Solar System, Planet Detail, Deep Space, Galaxy Detail.
3. Space exploration: Missions, Mission Detail, Spacecraft Detail.
4. Education: Learn, Topic Detail, Quiz.
5. Data and research: Space Data Lab, Object Data Detail.
6. Intelligence: AI Space Guide.
7. Robotics: Mars Rover Lab.
8. Personalisation: Login, Register, Profile, Saved Discoveries.

# **5. Page-by-page complete UI blueprint**

# **Page 1 – Home Page**

First major design target

[Galactic – Space Education Landing Page by BlackDevs on Dribbble](https://images.openai.com/static-rsc-4/g4GMdwNs3u-mBw2xISRqUN7IxyUohYz0Nk1mHCM3vCTqwIt2gWgCLa6HrKXUjNy9FBdHyTCOdmutAmefHiukMp5e7Lf0AXhnyYXnja1mzZY31-qUg6ScE3_PmFJAOaGhf_u0gnpwmlGfkbREnnwFi9FWG6d1IvGw-lZ98ou-HgE?purpose=inline)

[Space Exploration Website by Jose Fernandez on Dribbble](https://images.openai.com/static-rsc-4/D39mfVg_gQ36zY-xxcVE9rxUISQ6FVECJHGlv_9Hr8YZCxVYMYIWWdyH5dIpuB8VYlybPMggJRn8x5rhiaxOyrxxOMRbkWetop4bEXl26Ew6_Faqi9ZJ2WIPCJ9w_inK1JOaoh1XsBViDHtVuiDecjo3GLSXK2ZhGiG0gwyBYzw?purpose=inline)

[StellarScape - educational website by K&Z Design on Dribbble](https://images.openai.com/static-rsc-4/-Neyz2oEM4g6bMWRE5rg5jmiWScs63HMN0dky_JofJydJK0MAAJsm5Q0dPkkBewONVJZlpe16QmXKUQwqtiIwtUJuGomOD9xQL_hrT_Wo_PA8YeByhrFaWxsUJKVX7WzYCSdsBgJ7k4OPfBHSwTFwv-MvdY8pW9_n4HzMphoBXo?purpose=inline)

16

**Purpose:** User ko pehle 5 seconds mein feel hona chahiye ki woh ek immersive universe explore karne aaya hai.

## **5.1 Announcement / status strip**

Small top strip:

Text example:

`A universe of discoveries is waiting for you.`

Optional live astronomy information only if we have a reliable live data source.

- Background: `#0B1026`
- Text: `#A8B4D0`
- Accent: `#45C8E8`
- Height: 30 px.
- Font: 11–12 px.

## **5.2 Navbar**

Use global navbar specification from Section 3.

## **5.3 Hero section – main visual experience**

[Building my Personal Three.js Portfolio | by Franky Hung | Medium](https://images.openai.com/static-rsc-4/kYd8JTQi4mKNcIVs26ubN5kSB1o9HKNT4mgneveVB3lZwjiXbyireR8zy4mrLjCuZ59ecN8FHpYV02_C5hxPgHRbFvLPzVb6nrWF9qOvHsoksYyz8Pe8NvAeHcKVaXaLSwftelgXiwN3vyWj61DUqJOjcPwPSJED--YjUtSbyN8?purpose=inline)

[franky-arkon-digital.medium.com](https://franky-arkon-digital.medium.com/building-my-personal-three-js-portfolio-9941c1477673?utm_source=chatgpt.com)

**Left side text**

Small label:

`AN INTERACTIVE JOURNEY THROUGH SPACE`

Main heading:

`The Universe Is Waiting to Be Explored.`

Description:

`Travel beyond Earth, discover distant worlds, explore galaxies and understand the science behind our universe.`

Primary button:

`Start Exploring`

Secondary button:

`Explore the Solar System`

Small metadata below:

`Explore • Discover • Learn`

**Right side**

- Large 3D Earth or a selected planet.
- Starfield background.
- Distant nebula.
- Soft atmospheric glow.
- Floating information chip: `Our Home Planet – Earth`.
- Small orbital movement.

**Hero colours**

- Background: `#050816`
- Main text: `#F4F7FF`
- Description: `#A8B4D0`
- Primary button: `#8B7CFF`
- Secondary button: transparent, border `#7584A5`
- Accent: `#45C8E8`.

**Interactions**

- Start Exploring → Universe Explorer.
- Explore Solar System → Solar System.
- Planet rotates slowly.
- Cursor movement may produce very subtle parallax on desktop.
- No heavy parallax on mobile.
- 3D scene must have a static image fallback.

## **5.4 Quick exploration section**

Heading:

`Choose Your Destination`

Description:

`Every corner of space holds something extraordinary.`

Six destination cards:

[Earth from space view | Free Photo  - rawpixel](https://images.openai.com/static-rsc-4/8xeV9CW4MKxXWzJeEC4loOxKyWVIjA8dwsYi1BHXIwInzkuoezpWewYEKqgsA1uUgYOQ0D-Cy95_wx_vpffhl9hypN5y7RzH29V9MByJo-lTOMfbs4_1jDnGCAUIDKKKz28yanXACkn6L7SW-VQyWvngXjOFbiyR0f9jwqlQYh0?purpose=inline)

**Solar System**

Explore our planetary neighbourhood.

[APOD: 2015 October 8 - M83: The Thousand Ruby Galaxy](https://images.openai.com/static-rsc-4/p5FNr34lIpsXVr8XT7gqQrfVr4VMdLsO3OLlu1QViO_FKrzx-IqwTuVInB7BgS9-HeBYdD_MQhax6Et0NsdvUIOXfBrLg8deW5doO5SjrbpIa07_Qlq5TGfUAW2yeaDjmO2tnWimuGCkyuBTt5T6TPM7JVlvM6os_n6JKvnbRNs?purpose=inline)

**Galaxies**

Discover enormous systems of stars.

[Omega Nebula | Telescope Live](https://images.openai.com/static-rsc-4/bSM4h8EL_IuvcAFURaQjDAN_-MHItAVV_ZM2zjj4weIOT2ODJHM6SM8XP1v_pzMASGi83Xgy5r4XNRFegIib8UVc8Fj5TX9TO0xuepz9TPu8MHNT1Yu2T-EV1isBr-q-87_lLaHOlJd7II5Xvg8HpHwY_AIjEoG80OF76ZlG8Eo?purpose=inline)

**Nebulae**

Explore vast clouds of gas and dust.

[Planeti Po Redu: Vodič Kroz Sunčev Sustav Za Učenike](https://images.openai.com/static-rsc-4/WKJX8WykhsCr0eVXit6537VYZErpJowiBahzwkwANyq0fRriRg_AuwQ-i964vxmLUr0qzdsn0sHBl0cevc5thROOfRnPQL52z3-cy88I_rRL4TptcfDilkSQWIg687JKtfEfAgmrME8_GkOFwreb8fL5XAY_KrSLTpnl1XxvSfg?purpose=inline)

**Planets**

Travel to fascinating worlds.

[How do astronauts train for zero-gravity environments? - Starlust](https://images.openai.com/static-rsc-4/tpkv-2hQBiWUqHGBVCIfYteGfJrHyQdfsLLKyqnAxbp6RESJXn6ODP6Sbj3qLEEcRsOdPaNXGQMJAH7O13G-5-XuaK4JxpBU-xEKnltvm5FiOhX2pgOmvxNOnSzU70s1g_FTJhP0XtA6a4oVFveCXGWggoBpzARnf4v3w2Q3STY?purpose=inline)

**Missions**

Follow humanity's space journeys.

[Ancient star reveals clues to the Milky Way’s outer halo origin - Earth.com](https://images.openai.com/static-rsc-4/CBQ_a1jBXyfV6-t9yDlT8CqjPtauAIL6mG07fiVuVBvo11f_qjdF4AFIbdKpFQP7JtD-U-JZ9uu4Zo2rXo4O_h4alQIptrFNcQsJRFWpxQ-hSiRRTbfLTX-84CarvpkcDwtiZy0veDX3ZWQk4OyTxfesxesnkVjiq7I2eouDdhE?purpose=inline)

**Deep Space**

Look beyond our neighbourhood.

**Each card structure**

- Image.
- Category label.
- Title.
- One-line description.
- Explore arrow.
- Optional small metadata.
- Hover: image zoom + border glow.

Card background: `#111A35`.

## **5.5 Featured destination – Solar System preview**

[Download wallpapers 4k, Solar system planets, orbits, isometric art, astronomy, universe, Sun, Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune, Solar system, planets, planetary system, galaxy, Solar system concepts for desktop with resolution 3840x2400. High Quality HD pictures wallpapers](https://images.openai.com/static-rsc-4/OtnyZ-Xyc5nol_qlyie7Mhx_ulG6_7gIdoaVbbuBUtdjkYGuz3OjVogfD-wXE-SFTWXoDpcqTvpGODOtDPjra9myiMhZpPtgU5QVfz7jM69hPdCKxSy-bMk2lIvR_-4sDGMqGniOWRu3RxijKBZUgJhmmg7e-IlAHGAt0PvcXHc?purpose=inline)

[wallpapers4screen.com](https://wallpapers4screen.com/men/download/original/111295?utm_source=chatgpt.com)

Heading:

`Our Solar System`

Description:

`Meet the Sun, eight planets and the many smaller worlds that share our cosmic neighbourhood.`

Elements:

- Solar System visual.
- Planet labels.
- Short fact about the Sun.
- Number of planets: 8.
- CTA: `Explore Solar System`.

Interaction:

- Click planet → Planet Detail.
- Hover planet → name and short fact.
- Click CTA → Solar System page.

Scientific note: 3D distances and planet sizes may be scaled for usability. We will explicitly label the scale rather than imply that the display is a physically accurate scale model.

## **5.6 Featured space discoveries**

Heading:

`Discover the Extraordinary`

Cards:

- Black Holes.
- Supernovae.
- Exoplanets.
- Neutron Stars.

Each card:

- Visual.
- Title.
- 2-line explanation.
- Difficulty/reading level optional.
- Learn More.

## **5.7 Space missions preview**

[James Webb Space Telescope - NASA Science](https://images.openai.com/static-rsc-4/tRb0gUy1X4WoMiDqRjNLkqgzcZ7Dvp5hIE4hbbhetyl3b-CKe_VGRvBFkEt23LWQc_WENPWX1Gp0WcwIf9wzab-1mu8vK1Saj2W0MqepKlezA8KWHcYBrxtae4-h7niEqWhPjuGLzk2CnQ0qPUEIdwqsZCQDahOXlbxnDlSpTxc?purpose=inline)

[Perseverance rover reveals rocks on Mars were repeatedly exposed to liquid water | Research | Chemistry World](https://images.openai.com/static-rsc-4/5-_o6emodMeEoOTwdE3J9MjUNwcMxS598_JRLDx6fXUbIfsarzpiDdQxM3HEHG-272I1n4hHWX4wT_aKJGOzvFPBDIZpKxEz237zSalAs_2j3y8hgW9a3DSuiM9ocKZBFlK89WzafUzveMT4yVwg8pEMUiRQUdJ2WhhNzf3bqdA?purpose=inline)

[Rechargeable Hearing Aid Batteries Draw from NASA Research | NASA Spinoff](https://images.openai.com/static-rsc-4/mXfVyPfXkEZ9I_BYU3Lp9NOtPxSQX33fAJFVBMQ_LeIz0kakEAJO6OtgUL3PjJwIVLcaN34_GKsMAgMs3z31fDU9Iy6v3U4Z9GqDCOtkthETTR6-6kTlHzohoTYt7RZ7f_t9FphAsJNZNJeMNza1c95R8zcutUkjUSHEOkTvqRY?purpose=inline)

5

Heading:

`Humanity's Journey Beyond Earth`

Description:

`Explore the missions and machines helping us understand the cosmos.`

Mission card:

- Mission image.
- Mission name.
- Space agency.
- Mission type.
- Mission status, with a verified source.
- Launch date.
- View Mission.

CTA: `Explore All Missions`.

## **5.8 Astronomy learning preview**

Heading:

`Understand the Universe`

Description:

`Start with the basics and gradually explore the science of space.`

Cards:

- Introduction to Astronomy.
- How Stars Are Born.
- Understanding Gravity.
- What Are Black Holes?

Each card:

- Topic image/icon.
- Topic title.
- Learning description.
- Reading time, if defined.
- Beginner/intermediate label.
- Start Learning button.

## **5.9 Space Data preview**

Heading:

`The Universe in Numbers`

Description:

`Explore scientific observations and astronomical data through interactive visualisations.`

Preview elements:

- Planet comparison chart.
- Space object data.
- Mission data.
- CTA: `Open Space Data Lab`.

No fabricated live metrics. Static educational values must have sources and clear units.

## **5.10 AI Space Guide preview**

[Agentes de IA: qué son, cómo funcionan y cuándo tiene sentido usarlos](https://images.openai.com/static-rsc-4/Zmo99FoSMjOCQMDabBCmLpkslQweVL6tDyi7es1Hfi72btHzde-4cHvLgsqeLychC9k5uynpY-I_y17VFZqjrViWa1kJ0PkZAFeX0ugQuvUzFNrSELizFJH4Dk_2rrXFIt5tzznYytraXy3i1DhiIbTpdXeg4jfE3J3L1U5jX-o?purpose=inline)

[nebula.uy](https://nebula.uy/blog/agentes-de-ia-que-son/?utm_source=chatgpt.com)

Heading:

`Meet Your AI Space Guide`

Description:

`Have questions about the universe? Your space companion is here to help you explore, understand and discover.`

Prompt examples:

- Why does Saturn have rings?
- How far away is Mars?
- What is a black hole?
- Explain gravity simply.

Button:

`Meet Your Space Guide`

Later:

- 3D robot.
- Greeting animation.
- Thinking animation.
- Speech animation.
- Voice interaction.
- Lip-sync.

## **5.11 Footer**

Columns:

| Column   | Links                                   |
| -------- | --------------------------------------- |
| Explore  | Universe, Solar System, Deep Space      |
| Discover | Planets, Galaxies, Missions             |
| Learn    | Learning Hub, Space Data Lab            |
| About    | About Cosmos Explorer, Sources, Contact |
| Account  | Profile, Saved Discoveries              |

Bottom text:

`Made for curious minds and explorers of the universe.`

Background: `#03050F`.

Text: `#A8B4D0`.

Accent links: `#8B7CFF`.

# **Page 2 – Universe Explorer**

[Dashboard Design – Sci-Fi Space Exploration Interface by dem1slop on Dribbble](https://images.openai.com/static-rsc-4/9baPP_reUCFQBaVkT72mgCepr6rVp_ebK0EWohC7qgWyLGutfRiMWhTtwie1LZZ7A2fS_ifh2xmUax6JnmULpZNYvD0tPMP70qxgCS_01I9M64ljR8-v7VSCq_H4XL2JgG52ixobeALJlz3TqAo6wiPASN1OyTyQe7fYxDQz8E4?purpose=inline)

[Super Universe — 인터랙티브 3D 우주 지도](https://images.openai.com/static-rsc-4/19E7cfbHNYgSEw1KJsTpYKLU-CfAGejwR13F8ylHCXk8pe83To-RftF79fMZkD6jJYdYZCQLJE3ncyLXMHARK1jvBeD66pvtqmQhh_22Ye5DrAxSQyIMVybyZu7YnL5LC0nhrEpr6EeCA7gP5EbnkQSTsUTtNXG00lDa137zU-c?purpose=inline)

[GAIA Atlas | SiteSee](https://images.openai.com/static-rsc-4/-iPf9NoUk134ggXWtAll4x1S8IUfyMCDuwQKcm6CVXvxvGCKL5_gVD2lmQAsLLzXxx0pdxADhKUzKBasMR5aX5n1KkTYfb06Xf5SEMnOn2WYIiFsdfsH1r5hokJaFwLqFQu0sOqQiBsY0PBSTba9MLpCNX6L9DQrcXRpSaGZ0bo?purpose=inline)

14

**Purpose:** User ko ek interactive cosmic environment mein explore karne dena.

## **Page layout**

1. Full-screen 3D universe canvas.
2. Top navigation bar.
3. Left exploration sidebar.
4. Centre 3D universe.
5. Right object information panel.
6. Bottom navigation/control bar.
7. Search and filters.

## **Left sidebar**

Heading: `Explore Universe`

Categories:

- Solar System.
- Stars.
- Galaxies.
- Nebulae.
- Black Holes.
- Exoplanets.

Each category:

- Icon.
- Name.
- Object count if available.
- Expand/collapse.

## **Centre 3D canvas**

- Starfield.
- Distant galaxies.
- Nebula backgrounds.
- Selected astronomical objects.
- Camera movement.
- Zoom in/out.
- Reset view.
- Object selection.

## **Right object panel**

When user selects an object:

- Object image/3D preview.
- Name.
- Object category.
- Short description.
- Distance, with unit.
- Location/constellation, when available.
- Relevant scientific facts.
- Data source.
- `Explore Details` button.

## **Bottom controls**

- Zoom in.
- Zoom out.
- Reset camera.
- Toggle labels.
- Toggle constellation lines, where applicable.
- Exit immersive view.

**Colours**

- Main background: `#050816`.
- Sidebar: `#0B1026`.
- Info panel: `rgba(17,26,53,0.94)`.
- Selected object glow: `#8B7CFF`.
- Active controls: `#45C8E8`.

**Mobile design:** 3D canvas full screen, bottom sheet for selected object, compact controls and simplified rendering.

# **Page 3 – Solar System**

[Solar system with sun and planets | Premium Stock Video Footage](https://images.openai.com/static-rsc-4/NSZfoIuntRRWbZAlPnzABToU1Sy0_rj4pffTIWOgVIa_wmH-7JFXPWNTHWM805qpbAmSlSf5WVT8vnaa5GlgbxGP-oqUJkLRaCDkJ6T2_d1Ni6FGOsXmGIIGz9eRadjie043BILDow3TofLMmaCRo7o6DAuOANO9WsZgP_7aFNI?purpose=inline)

[magnific.com](https://www.magnific.com/premium-video/solar-system-with-sun-planets_2307764?utm_source=chatgpt.com)

**Purpose:** User Solar System ko visually explore aur compare kar sake.

## **Section 1 – Hero**

Heading:

`Explore Our Solar System`

Description:

`A star, eight planets and countless smaller worlds — discover the neighbourhood we call home.`

Button:

`Start 3D Exploration`

Background: `#050816`.

## **Section 2 – 3D Solar System**

Objects:

- Sun.
- Mercury.
- Venus.
- Earth.
- Mars.
- Jupiter.
- Saturn.
- Uranus.
- Neptune.

Interactions:

- Select planet.
- Zoom.
- Orbit camera.
- Pause/resume animation.
- Toggle orbit paths.
- Show/hide planet labels.
- View details.

## **Section 3 – Planet Explorer cards**

[NASA: 60 Years and Counting - Exploring Our Solar System](https://images.openai.com/static-rsc-4/aNDZVMj6PGU0yf2TG_I7Gl_ilDScyk_mGczvGw83Xv72Q1tjV028vnJ_2RoHZDOLDrqsb64As-uiqgZxOGEtlpDafoLvxyUyceSc_NzVpypM6Isx9m_iORDiFsfOBftgDcj-O3SNQxsNtR96DWjqW8hZeG3XRoeZcZ_Yoq5CMsc?purpose=inline)

[Venus Express - NASA Science](https://images.openai.com/static-rsc-4/d4SfPMxq6etDSjb76c1tHQhg2of3K0xImKra-es34qLhmwgXm4f7-twpMHVAMLd6s6lMgfeko-gihjF3UeRnDRnklNqgEmOwXsENrUtlVSt_5FWeT35Y37R0a1ulgw8HMIIW3ucwp37nBULBZo5tZ6BzQCvZ9i2Pre7PwUflBhY?purpose=inline)

[Earth Day: When is it and why do we celebrate it? | Live Science](https://images.openai.com/static-rsc-4/SxV3o3IAcF2mjYop7XfacIn_JwsyxowAc_TEXhAr4H7BoZCguCWTfqA5Juu5A9tTg0THNMpmlCUPRike1RW2_g9iFr8UM5bzIe6OxyquU-bGpTax2J9-xh2cE5Pky4jYLiNbggTcfvhaI5lIy35RepYVkLDVCNXcaY-oyS5vxsU?purpose=inline)

4

Eight cards, one per planet.

Each planet card:

| Field             | Information                         |
| ----------------- | ----------------------------------- |
| Planet image      | Realistic image/3D preview          |
| Name              | Planet name                         |
| Planet type       | Terrestrial / gas giant / ice giant |
| Distance from Sun | Average distance and unit           |
| Diameter          | Approximate diameter                |
| Day length        | Rotation period                     |
| Year length       | Orbital period                      |
| Moons             | Known moon count with source/date   |
| CTA               | Explore Planet                      |

Planet data should be maintained with source references and a retrieval/update date.

## **Section 4 – Compare Planets**

Heading:

`Compare the Worlds`

- Planet selector.
- Diameter comparison.
- Gravity comparison.
- Day length.
- Year length.
- Temperature, with measurement context.
- Bar charts.
- Unit labels and explanatory tooltips.

CTA: `Compare Selected Planets`.

## **Section 5 – Interesting facts**

Cards:

- Biggest planet.
- Hottest planet.
- Shortest year.
- Longest day.
- Planet with rings.

Each card:

- Fact.
- Explanation.
- Source.

## **Section 6 – Moons and dwarf planets**

- Moon cards.
- Dwarf planet cards.
- Object name.
- Parent planet or classification.
- Size.
- Interesting fact.
- Explore details.

# **Page 4 – Planet Detail**

[El Curiosity de la NASA encontró nuevas pruebas del pasado acuático de Marte | WIRED](https://images.openai.com/static-rsc-4/nENChWmRZn0G2yo7rYK0H1s_HxNZnSCjpCT7JJMU6LxDL3AVigfz4ilbVjTZBEWQFePFd7-mzzfEkPmW5V74NAVICgXUZHb-dLkzhRqh6JsV2E772pRhV7JBnc6xT-C3oG8KobGSzRTvHfAQKwIDHBt3whJcPSxWkHwgGvfcfn8?purpose=inline)

[Cassini registra nova imagem de tirar o fôlego dos anéis de Saturno](https://images.openai.com/static-rsc-4/ZsfkO1jbzCRTF3Kz9g-jhUiWdYjGagMbY6JWLUN5OeAdvlAmUBpkpCP5GqShRXlZBzKKvxoEVkUO_dn72BHuntP10XofHN8NkY6cvRuDNu1qAlbE1qXvQscYOwBzLgfwkbMXJQULdW5Gjp18MKComKR-VZ0GrLPoA61yf22DLrw?purpose=inline)

[Jupiter's Great Red Spot Extends Deep into the Gas Giant | WIRED](https://images.openai.com/static-rsc-4/tAA62aQMXNdfBSWgWw3kMJ4fywtE-EfUCyHjHgcgGb_J-HhfO0X5hriOdovKno_OPEqy4oT0ffYbiBxTLFi4bPmhSFbyrXx28PwftbfquQrcdUy2eCNGHiHqyxxiLP0MBxb1Y2V9uPN5yi6OyHB9YjuOz03Qsg0DfonpLGY585M?purpose=inline)

Har planet ka dedicated detail page hoga. Same template use hoga, content planet ke according change hoga.

## **Hero section**

Example Mars:

Small label: `TERRESTRIAL PLANET`

Heading: `Mars – The Red Planet`

Description:

`Explore a cold desert world with ancient landscapes, giant volcanoes and a history written in rock.`

Hero image: large 3D rotating Mars.

Buttons:

- `Explore in 3D`
- `Discover Mars Missions`

## **Information overview**

Cards:

- Planet type.
- Distance from Sun.
- Diameter.
- Gravity.
- Day length.
- Year length.
- Moons.

## **Surface exploration**

- Surface images.
- Major regions.
- Mountains and craters.
- Atmospheric information.
- Interactive hotspots.

## **3D globe interaction**

- Rotate.
- Zoom.
- Select surface location.
- Show marker.
- Open location information panel.

## **Scientific facts**

- Atmosphere.
- Temperature.
- Composition.
- Geological features.
- Discovery and exploration history.

## **Missions to this planet**

- Mission name.
- Agency.
- Launch date.
- Mission status.
- Mission purpose.
- Explore Mission button.

## **Related objects**

- Moons.
- Nearby planets.
- Related discoveries.

**Planet-specific colours:** Main website palette remains constant. Planet's actual visual colours should come from the model/texture, not from changing the entire UI palette arbitrarily.

# **Page 5 – Deep Space**

[La NASA dévoile d'incroyables images de l'univers](https://images.openai.com/static-rsc-4/wBeAFadM2LfACEy7fWnXstpx7IJFsPoB67l4EZ343Gaw4KKwLYpvG2sS1No-CwcpBEig1AKSbHL9vON9gL2MJCBilf27PKO4F3HgN7D1AnSqy82Nh1P6hUlfibrxcKWFHyPH039sH1U8qLTWuHPp2NGFXnAwN2jqGQL-8F55zpk?purpose=inline)

[M31 - NASA Science](https://images.openai.com/static-rsc-4/1FtP9Q2ZnLml8ZpzbxORymzIuaHODDJn-vI8a57MLEHUBIisYI6ZER3wdHDNCFXiFwlFLXb6u4sTau0ek1X1AWbFAp_zq7PntAIP6HmfLp-aj16FH73XyMSfMg79PH27vEhWYjn2bEjpiiVstOzrLutcKfLFQRmZSZXjQGjVZZ8?purpose=inline)

[Fall into a black hole in mind-bending NASA animation (video) | Space](https://images.openai.com/static-rsc-4/RgHjQR3SslEqviwURcMYUPYsShfli_JeVV415LqOlZZA83gRKHFR8VnrXDSzP9SlbMmXfXaDHSUBsxHO3kK5QBAQ8uqOQDOqLH92U5XY8OypxaB-JxHaF4r-VDAbqxRYTD0eHyx3PV0YSyvx2t2pI40lk5-Jn0t2mhMRYmzUwo8?purpose=inline)

5

**Purpose:** User ko Solar System se beyond universe ke fascinating objects explore karwana.

## **Page structure**

1. Hero – `Beyond Our Solar System`.
2. Category navigation.
3. Featured astronomical objects.
4. Nebula explorer.
5. Galaxy explorer.
6. Star types.
7. Black hole section.
8. Exoplanets.
9. Related discoveries.

## **Object categories**

- Galaxies.
- Nebulae.
- Stars.
- Black Holes.
- Exoplanets.
- Supernova remnants.
- Star clusters.

## **Deep Space object card**

- Image.
- Object name.
- Object type.
- Constellation or sky region.
- Distance and unit.
- Short scientific explanation.
- Source/reference.
- `Discover More`.

## **Galaxy detail page**

Sections:

- Galaxy hero image.
- Galaxy type.
- Distance.
- Estimated size.
- Number of stars, if a sourced estimate exists.
- Structure.
- Neighbouring galaxies.
- Observation history.
- Scientific data.
- Sources.

## **Black hole detail page**

Sections:

- What is a black hole?
- Event horizon.
- Accretion disk.
- Formation.
- Types of black holes.
- Gravitational effects.
- Scientific observations.
- Interactive conceptual simulation.

Important: conceptual simulations must be labelled as illustrations, not real-time views or direct observations.

# **Page 6 – Missions Explorer**

[Aqua - NASA Science](https://images.openai.com/static-rsc-4/mR0udasDhXttcvKx_GYWCHsT4njMd4-iMmGWpFi9GgPzBw4i-ezMuij16TrsoAVdztv32vtg17pQiabAm0sGzyBt-CBIzddi-qeN0u162AUXnl6g0RkRFzJAq6usgzo6kEN_4vClqIZv_KhvM8vbpyCIFQxW-1p1eucYiDJtILo?purpose=inline)

[With Perseverance and a little MOXIE, MIT is going to Mars | MIT News | Massachusetts Institute of Technology](https://images.openai.com/static-rsc-4/BGtgO4t_afE3E2C5t7kQ1R07EAvgX8edQXuNFXbtlYSAXbq8YnMPKWwAoNlct5ibqMt9aWHXk2QuHpEtsUaj4dM0tD9cVO676AZWmuQqOvokPTViqWfWTl74S8B3X1rw8s0Bvru25CDuNr9U7AqmVxB9gX7W-ddKaWgJANJiEIk?purpose=inline)

[The James Webb Space Telescope has captured images of ancient galaxies that shouldn't exist. A cosmologist explains what could be going on. - BBC Science Focus Magazine](https://images.openai.com/static-rsc-4/lut4Y9DUXBHbdFa88h5Wt2Sm2Ln_aL7AcJjzXiuT6AASBDQ_tRitYHxicZOCEJZy0TMMy4807BSBPDUIJdtHdoshmpzEiOd2T_CfrznFpOkrtRG366umgi4kPYtZ0aYfHHxZmqCZTIVAEIqoJwCzOUFTDOBa9Eunv0vXGXqm9Cw?purpose=inline)

5

**Purpose:** Human space exploration ko discover karna.

## **Hero**

Heading:

`Humanity Beyond Earth`

Description:

`Follow the missions, spacecraft and discoveries expanding our understanding of space.`

## **Filters**

- Agency.
- Destination.
- Mission type.
- Mission status.
- Launch period.

## **Mission cards**

| Field        | Content                        |
| ------------ | ------------------------------ |
| Image        | Mission or spacecraft image    |
| Name         | Mission name                   |
| Agency       | NASA, ESA, ISRO etc.           |
| Destination  | Mars, Moon, Jupiter etc.       |
| Launch date  | Actual date                    |
| Status       | Verified current status        |
| Mission type | Orbiter, rover, telescope etc. |
| CTA          | View Mission                   |

## **Mission detail page**

Sections:

1. Mission hero.
2. Mission overview.
3. Objectives.
4. Spacecraft details.
5. Mission timeline.
6. Instruments.
7. Destination.
8. Key discoveries.
9. Images.
10. Scientific data.
11. Sources and references.

Mission timeline card:

- Date.
- Event title.
- Description.
- Image, if available.

Status and dates should not be invented. Use reliable agency sources.

# **Page 7 – Learning Hub**

[COSMOS 101 — Visual Astronomy Course · AI-Built Education App Showcase | Go2Run](https://images.openai.com/static-rsc-4/xwvDwKHaJyXd4Y3TlKLr_IyFWcIr_6i_ugqRtN8r1cMykPqpHtYf2GH2HlOMMDXLiHbIPdh6WSM_VAnT6YvLUuV9b2rTrR3lbPFQSz5Zzy2AiCrwWwWpX5wCl8U8bewBtgQuAxEdbqZaRMs8x0wVMNJduFL44cjnZjC2ZWjlFiU?purpose=inline)

[go2run.ai](https://go2run.ai/showcase/cosmos?utm_source=chatgpt.com)

**Purpose:** User ko beginner se advanced astronomy concepts tak structured learning experience dena.

## **Hero**

Heading:

`Learn the Language of the Universe`

Description:

`Understand space through visual lessons, interactive experiments and guided exploration.`

## **Learning categories**

- Astronomy Basics.
- Solar System.
- Stars and Galaxies.
- Cosmology.
- Space Technology.
- Astrobiology.

## **Learning topic card**

- Topic illustration.
- Topic title.
- Short explanation.
- Difficulty: Beginner / Intermediate / Advanced.
- Estimated learning time.
- Lessons count.
- Start Learning.

## **Lesson detail page**

Example: `Understanding Gravity`

Sections:

1. Lesson title.
2. Learning objective.
3. Simple explanation.
4. Visual illustration.
5. Interactive simulation.
6. Key concepts.
7. Real-world example.
8. Knowledge check.
9. Related lesson.
10. Sources.

## **Quiz card**

- Question.
- Four answer options.
- Submit answer.
- Correct/incorrect feedback.
- Explanation.
- Next question.

Learning progress:

- Lessons completed.
- Quiz scores.
- Saved topics.
- Continue learning.

No arbitrary score or progress should be shown as real progress. Track it using actual user activity.

# **Page 8 – Space Data Lab**

[Astronomy Data Visualization: Exploring the Universe Through Interactive Dashboards](https://images.openai.com/static-rsc-4/plCfuE7JcOMPoNrcL6XjIan3iS9TA5oC2MI6__Hlo8ziF51G3lQ4wMvo6oLdwNM1-5Su8znUVkSO4_HZv8X1QWpwR0GdVEMT1pcP7tHg1rdmR_ZqscieD3sE6WcUYTOoB3VkhhCaoPHC6HC0X71Dc3K1Oxwq_K4sytc8TWYoBFg?purpose=inline)

[Astro-COLIBRI 2—An Advanced Platform for Real-Time Multi-Messenger Discoveries | MDPI](https://images.openai.com/static-rsc-4/TQ-6f0OAtpqFmLKn44MQnDHG8SbyVj9QAA7f7lENgzCMeOzG8quB_6MGauG8JNTz48j3yf97mdt2n_K8hhb3q7I1i2Hv4pgS0lUahAMM5_1_R2XTQDOxko1IzBIU-AP9P3zf3974WIDdU_5_cQOzJeqKwPwkeEVZ1xYuV8SPnh0?purpose=inline)

[2024 Exoplanet Archive News](https://images.openai.com/static-rsc-4/bMmzQAI2bbcOtk4qPOr06a-JccPhjRBwxlLrBJTIrgenPQq5OiOw8SF7T0-NSrWKMNsa_Y0TidvpXGmufuTTwnJZs8Or4kcwDbc38h3A5osiMoeDy6KOdpcQ921kcl5ffb0Zy9vajGYxatMRCFZ0Cztsd_wVaR6wtPXse3-e4_c?purpose=inline)

18

**Purpose:** Cosmos Explorer ko Data Science project banana, sirf visual website nahi.

## **Hero**

Heading:

`Explore the Universe Through Data`

Description:

`Turn astronomical observations into meaningful visualisations and scientific insights.`

## **Main dashboard cards**

- Planetary Data.
- Exoplanet Discoveries.
- Space Missions.
- Stellar Data.
- Galaxy Data.
- Solar Activity.

## **Data card**

- Dataset name.
- Source.
- Last updated date.
- Number of records.
- Variables/fields.
- Open Dataset.

## **Visualisation workspace**

- Dataset selector.
- X-axis selector.
- Y-axis selector.
- Chart type.
- Filter controls.
- Interactive chart.
- Tooltip.
- Explanation panel.
- Export option, when implemented.

## **Charts**

| Chart      | Example                             |
| ---------- | ----------------------------------- |
| Bar        | Planet diameter comparison          |
| Line       | Solar activity over time            |
| Scatter    | Exoplanet properties                |
| Histogram  | Distribution of observed values     |
| Pie        | Categorisation of selected dataset  |
| 3D scatter | Multi-variable astronomical dataset |

## **Data insight card**

- Insight title.
- Chart reference.
- Explanation.
- Calculation/method.
- Data source.
- Limitations.

This page will eventually use Python, Pandas, NumPy, Matplotlib and Scikit-learn, but the first version can use a small, clearly labelled educational dataset.

# **6. AI Space Guide – Your 3D AI Companion**

Ye Cosmos Explorer ke most important signature features mein se ek hoga.

[Maro Character in The AuraVerse | World Anvil](https://images.openai.com/static-rsc-4/dyv1wXlri9JqAnKoRrDsmar3BGfAB8_Ukm16pChCp_nKwYpSYfkq93uQ93Bgcf2iGmmTVgDeZWrrmw0vuUVauxr-053ECCxYV478TW6XLBzXh2idlWNz4hdMG309aJsD9W6LnmcbJINNaaRPSOr-Z5tZa1VnfhEl8DW2GPn35hU?purpose=inline)

[Лучшие промпты для ChatGPT в марте 2026: как добиться идеальных ответов — Евгений Ковалев на TenChat.ru](https://images.openai.com/static-rsc-4/JWpqJy_pRWck_TXGdTIf74Hb36P833tbj9Ky7NTkUJwMksSlLT6qBbL5jpvGAY5ozQ7Ej2VXxGxiCpL_dmBfRfl3GqITRT5BxzRtsXviU1r8OlLOIO-mnSvPptQZrauboR16PNtscN5WZjp_PgCCu7la5KEGiAgoqQ91A1Z29ZY?purpose=inline)

[2XL | AI robot](https://images.openai.com/static-rsc-4/PEPyDdDvoezvLIv1UehStgyTwYCSjNuBaw-3u9WaYmeiFF4pd--r2IDXcQ8SxauKEcINvIBkRkUkckxYe2WaRHOM6kFVfVdPPH96vvsDqWHE4E6-ED98XhHB6Dd2CL_e2hm8ENPIGHfPRCd5gkX0corkOA1q7zwLWnBQygzLJ6w?purpose=inline)

15

Tumhara AI Space Guide sirf chatbot nahi hoga. Woh website ka interactive guide hoga jo user ko explain karega ki woh kahan hai, kya explore kar sakta hai aur astronomy concepts kaise samajh sakta hai.

## **6.1 Robot identity**

**Working name:** COSMO

Personality:

- Curious.
- Friendly.
- Intelligent.
- Encouraging.
- Scientific but beginner-friendly.

Appearance:

- Pearl-white and silver body.
- Purple and cyan accent lights.
- Large expressive digital eyes.
- Rounded premium design.
- Small floating movement.
- Friendly gestures.

## **6.2 AI Guide page/interface**

Sections:

1. Robot introduction.
2. 3D robot scene.
3. Chat interface.
4. Suggested questions.
5. Current page context.
6. Conversation history.
7. Voice interaction.
8. Related learning resources.

## **6.3 Robot greeting text**

`Hello, Explorer! I'm Cosmo, your personal guide to the universe. Where shall we travel today?`

Suggested prompt chips:

- Explain the Solar System.
- Take me to Saturn.
- What is a black hole?
- Teach me about galaxies.
- Help me understand space missions.

## **6.4 Chat message design**

| Element        | Design                       |
| -------------- | ---------------------------- |
| User message   | Purple tinted panel          |
| Cosmo message  | Navy panel with robot avatar |
| Background     | `#050816`                    |
| User text      | `#F4F7FF`                    |
| Assistant text | `#E3E9FA`                    |
| Source links   | Cyan                         |
| Input field    | `#111A35`                    |
| Send button    | `#8B7CFF`                    |

## **6.5 Robot animation states**

| State      | Animation                    |
| ---------- | ---------------------------- |
| Idle       | Gentle floating and blinking |
| Greeting   | Wave                         |
| Thinking   | Eyes/antenna animation       |
| Talking    | Mouth or face animation      |
| Explaining | Pointing gesture             |
| Excited    | Celebration                  |
| Listening  | Listening indicator          |
| Error      | Gentle confused expression   |

## **6.6 AI intelligence**

AI ko ye capabilities gradually denge:

- Astronomy Q&A.
- Planet comparisons.
- Mission explanations.
- Context-aware page explanations.
- Learning recommendations.
- Search for relevant objects.
- Structured data lookup.
- Voice questions and responses.

**Important AI rules:**

- Scientific answer ke liye source/reference dena.
- Uncertain facts ko confidently present nahi karna.
- User ke private profile data ko unnecessary access nahi.
- AI ko sensitive actions ya arbitrary backend commands execute karne ki permission nahi.
- Voice and lip-sync later stages mein.

# **7. Mars Rover Lab – Robotics and Simulation Track**

[The Spectrometers on NASA’s Perseverance | Spectroscopy Online](https://images.openai.com/static-rsc-4/uA9bqHkeqosDQaFNv2HFFD-tEK8VM7nty7G60vr_Hh8PrBYwLNWfDxg0MCoVaiunCAiCSjm6qp6cG15eKcqi5S9G3i7lZDzPhnsmm_u373IiOCEGa0RlMqFC1-5lS06kQLUOCTkH6UwhAgLsQNf657csAt3aDUpxh8sPWPiUh3M?purpose=inline)

[Unigine Developer](https://images.openai.com/static-rsc-4/rEJ3zfpKKPC88D3lmAkZPF9zpvozKdYaMpsS-srsd1kNZ08viZLpBO1MqQU0IyqARco9EfeIKnwwqXK7SZfMKQAojIhPsFD4TeNu1wW1Fhyhm7FfawTTLzREVRedIvb_mw2MU1Gaqtjoty-X9Ifhe-pAuvk4cPmRuLVrLPcZ208?purpose=inline)

[Wie der neue Mars Rover nach Leben suchen wird](https://images.openai.com/static-rsc-4/TgmUHuYdltrdNFjbppkrpXkoJ1Bq9KWIGjYyPOQfw9rX_rldC_yMPfR_iD7kjuu6biA-xe-M3FGo4X19B2yFou8fDfYn1yAaoLDwFg0T0O3Au7Mw61lyDXaN29eeHEWdvQYCEnVftAqKzsLLLoPaYsZbRw_8kj95Y2bt393s0TA?purpose=inline)

11

**Purpose:** User Mars exploration ko ek interactive robotics simulation ke through samajh sake.

## **Page hero**

Heading:

`Drive Across the Red Planet`

Description:

`Explore the challenges of robotic exploration on Mars through an interactive rover simulation.`

Button:

`Start Rover Simulation`

## **Simulation layout**

- Main 3D Mars terrain.
- Rover model.
- Control panel.
- Rover status.
- Mission objective panel.
- Camera controls.
- Information panel.

## **Rover control panel**

| Control  | Function               |
| -------- | ---------------------- |
| Forward  | Rover moves forward    |
| Backward | Rover moves backward   |
| Left     | Rover turns left       |
| Right    | Rover turns right      |
| Stop     | Stop movement          |
| Camera   | Change view            |
| Scan     | Simulated terrain scan |
| Reset    | Reset simulation       |

## **Rover status card**

- Battery level.
- Speed.
- Position.
- Temperature (simulation values, clearly labelled).
- Communication status.
- Current mission task.

## **Mission objectives**

Example:

- Reach a marked location.
- Scan a rock formation.
- Identify a terrain feature.
- Return to the starting point.

## **Technical learning track**

- Coordinate systems.
- Vectors.
- 3D transformations.
- Movement logic.
- Collision detection.
- Camera follow.
- Basic path planning.
- Obstacle avoidance.
- Sensor simulation.
- Robot state management.

This will initially be a web-based simulation, not a claim that the website is controlling a physical rover.

# **8. Remaining supporting pages**

## **Page 9 – Search Results**

Heading: `Search the Cosmos`

Search for:

- Planets.
- Moons.
- Stars.
- Galaxies.
- Missions.
- Learning topics.

Search result card:

- Image.
- Name.
- Object type.
- Short description.
- Relevant category.
- Explore button.

Filters:

- Category.
- Distance range where supported.
- Object type.
- Mission status.
- Learning level.

## **Page 10 – Saved Discoveries**

Heading: `Your Cosmic Collection`

Content:

- Saved planets.
- Saved galaxies.
- Saved missions.
- Saved learning topics.
- Recently explored objects.

Card:

- Image.
- Object name.
- Type.
- Date saved.
- Open details.
- Remove from saved.

## **Page 11 – User Profile**

Sections:

- User avatar.
- Name.
- Email.
- Learning progress.
- Saved discoveries.
- Completed lessons.
- Quiz history.
- Recently explored.
- Settings.
- Logout.

## **Page 12 – About Cosmos Explorer**

Heading:

`Curiosity Is Our Greatest Journey`

Sections:

- Project mission.
- What users can explore.
- Interactive technology.
- Educational purpose.
- Scientific data sources.
- Limitations and methodology.
- Contact/feedback.

## **Page 13 – Login and Register**

Dark cosmic background with subtle starfield.

Login:

- Email.
- Password.
- Remember me, if supported.
- Login.
- Register link.

Register:

- Name.
- Email.
- Password.
- Confirm password.
- Create Account.

Include validation, password visibility, loading, error and success states.

# **9. Reusable Component Blueprint – har card ka exact specification**

Hum same components ko different pages par reuse karenge.

## **9.1 Planet Card**

[Make a CD Saturn | NASA Space Place – NASA Science for Kids](https://images.openai.com/static-rsc-4/wrORCPOVS1w-rkqUq76LHniMF0YrwBp2_WCotghixvGfeX1TbFbsARLCPV6-abU1QtN_LEJ_KEXsEOJoIz8v9aQ0rcILfqrQlZ8H5W3k-YAQM4riIJF-wuq6nRefiTmu-1qPWuJXn_Ey0stRk2cJQ1iRT-SrFc4jNYK1vjj0kKE?purpose=inline)

[spaceplace.nasa.gov](https://spaceplace.nasa.gov/saturn-model/?utm_source=chatgpt.com)

| Position | Information             |
| -------- | ----------------------- |
| Top      | Planet category         |
| Centre   | Planet image/3D preview |
| Title    | Planet name             |
| Subtitle | Planet type             |
| Detail 1 | Distance from Sun       |
| Detail 2 | Diameter                |
| Detail 3 | Moon count              |
| Bottom   | Explore Planet          |

Visual:

- Background: `#111A35`.
- Border: `#28375C`.
- Title: `#F4F7FF`.
- Metadata: `#A8B4D0`.
- Accent: `#8B7CFF`.
- Hover: gentle lift and image zoom.

## **9.2 Galaxy Card**

[Beobachtungstipp: Die Andromeda-Galaxie M 31 - Spektrum der Wissenschaft](https://images.openai.com/static-rsc-4/iEClHEF44jzoQT2aMRTPeUzQhDl_b5TNq6KPcsdmNzTdyPLNtwj23nyJZ2qRhSV3F9MNKB2TK9OYrDrAcJl_Lg6HpU52aJOmiygU1QR_wthosFC1Ed1XqjFNvFmj4_znq8fA9aeJRSibcgkn3BApRHjhq9SMGuOCHsCFx7nABz0?purpose=inline)

[spektrum.de](https://www.spektrum.de/news/die-andromeda-galaxie-m-31/1163901?utm_source=chatgpt.com)

- Galaxy image.
- Galaxy name.
- Galaxy type.
- Distance.
- Constellation/region.
- Short description.
- Explore Galaxy.

## **9.3 Mission Card**

- Mission image.
- Mission name.
- Space agency.
- Launch date.
- Destination.
- Status.
- Mission type.
- View Mission.

## **9.4 Learning Card**

- Topic image.
- Title.
- Description.
- Difficulty level.
- Estimated time.
- Lesson count.
- Start Learning.

## **9.5 Data Insight Card**

- Icon.
- Insight category.
- Metric.
- Explanation.
- Data source.
- Time period.
- View analysis.

## **9.6 Robot Assistant Card**

- Robot avatar.
- Greeting.
- Suggested prompt.
- Current page context.
- Start conversation.

## **9.7 Mission Timeline Card**

- Date.
- Event.
- Description.
- Mission image.
- Source.

## **9.8 Scientific Fact Card**

- Scientific term.
- Fact/value.
- Unit.
- Explanation.
- Source.
- Last updated.

**Rule:** Kisi bhi astronomical value ko display karte waqt unit, context aur source available hone chahiye. Approximate value ko exact value ki tarah present nahi karenge.

# **10. Interaction and Motion Design System**

Cosmos Explorer ka interface static nahi hona chahiye, lekin unnecessary animation se user ko distract bhi nahi karna.

| Interaction       | Expected behaviour           |
| ----------------- | ---------------------------- |
| Hover planet card | Image scale and soft glow    |
| Select planet     | Planet information panel     |
| Click 3D object   | Focus camera                 |
| Scroll hero       | Gentle depth transition      |
| Open sidebar      | Smooth slide-in              |
| Select category   | Update object collection     |
| Click chart point | Show data details            |
| Open AI guide     | Robot greeting               |
| Start rover       | Simulation controls activate |
| Save object       | Favourite state updates      |

### **Motion tokens**

- Small hover: 150–200 ms.
- Card transitions: 200–250 ms.
- Drawer: 250–300 ms.
- Modal: 200–300 ms.
- Page transitions: 250–350 ms.
- Planet rotation: based on educational simulation settings.
- Camera travel: smooth, interruptible.
- Robot movement: idle and state-based.

3D motion should be paused or simplified when the user requests reduced motion or the device has limited rendering capability.

# **11. Complete Technical Roadmap – Design se implementation tak**

Ab hum visual design ko real functionality ke saath connect karenge.

# **Cosmos Explorer – Development Phases**

Phase 0 completed; remaining roadmap starts with product and design planning.

1. **Phase 0 – Foundation and Project Understanding**

   Completed

   Existing project understanding, initial concept, foundation notes and assessment.
2. **Phase 1 – Technology Learning Foundations**
   - React and JavaScript revision through mini-projects.
   - CSS layouts and responsive design.
   - Three.js fundamentals.
   - Blender fundamentals.
   - Node/Express and MongoDB.
   - Python and data fundamentals.

   Each technology: Learn → Practice → Mini-project → Implement.
3. **Phase 2 – Product Design and Engineering Planning**
   - Product requirements.
   - User personas.
   - Sitemap.
   - User journeys.
   - Colour palette and typography.
   - Page-wise content.
   - Wireframes.
   - Component specifications.
   - Architecture and data flow.
4. **Phase 3 – Design System and Frontend Foundation**
   - Global CSS tokens.
   - Typography.
   - Navbar and footer.
   - Buttons and forms.
   - Card components.
   - Responsive layout.
   - Routing and page skeletons.
5. **Phase 4 – Home Page and Navigation**
   - Hero.
   - 3D visual foundation.
   - Discovery cards.
   - Solar System preview.
   - Missions and learning previews.
   - Footer and navigation.
6. **Phase 5 – Solar System and Planets**
   - Three.js scene.
   - Sun and planets.
   - Textures and lighting.
   - Orbit animation.
   - Planet selection.
   - Planet detail pages.
   - Comparison visualisations.
7. **Phase 6 – Universe Explorer**
   - 3D navigation.
   - Camera controls.
   - Object selection.
   - Information panels.
   - Search and category filtering.
   - Performance optimisation.
8. **Phase 7 – Deep Space**
   - Galaxy and nebula pages.
   - Stars and black holes.
   - Exoplanets.
   - Scientific imagery.
   - Object details and sources.
9. **Phase 8 – Missions Explorer**
   - Mission listing.
   - Search and filters.
   - Mission detail.
   - Timelines.
   - Spacecraft details.
   - Agency/source integration.
10. **Phase 9 – Learning Hub**
    - Lessons.
    - Interactive examples.
    - Quizzes.
    - Learning progress.
    - Saved topics.
11. **Phase 10 – Blender and 3D Robot**
    - Robot design.
    - Modelling.
    - Materials.
    - Rigging.
    - Animations.
    - GLB export.
    - Performance optimisation.
12. **Phase 11 – AI Space Guide**
    - LLM fundamentals.
    - Prompt design.
    - Astronomy knowledge retrieval.
    - RAG and vector search.
    - Tool-based object lookup.
    - Voice input/output.
    - Robot animation integration.
13. **Phase 12 – Python and Data Science**
    - Python.
    - NumPy.
    - Pandas.
    - Data cleaning.
    - EDA.
    - Statistics.
    - Matplotlib.
    - Data reports.
14. **Phase 13 – Space Data Lab**
    - Dataset management.
    - Python analysis.
    - API integration.
    - Interactive charts.
    - Data filters.
    - Scientific reports.
15. **Phase 14 – Backend and Database Integration**
    - User authentication.
    - Saved discoveries.
    - Learning progress.
    - User preferences.
    - Object metadata.
    - Data APIs.
    - Admin/data management.
16. **Phase 15 – Machine Learning**
    - Statistics and model foundations.
    - Feature engineering.
    - Classification/regression.
    - Clustering.
    - Model evaluation.
    - Astronomical data experiments.
    - Recommendation experiments.
17. **Phase 16 – Mars Rover Simulation**
    - Mars terrain.
    - Rover model.
    - Movement controls.
    - Camera.
    - Sensors.
    - Obstacle avoidance.
    - Mission tasks.
18. **Phase 17 – Advanced Integration**
    - AI + robot.
    - AI + learning.
    - 3D + scientific data.
    - User personalisation.
    - Cross-page experiences.
19. **Phase 18 – Testing and Deployment**
    - Functional tests.
    - 3D performance.
    - Responsive testing.
    - Accessibility.
    - API and security testing.
    - Deployment.
    - Monitoring and documentation.

# **12. Proposed project architecture**

Ye future target structure hai. Abhi saare folders ek saath create nahi karenge. Features implement karte waqt gradually add karenge.

```
CosmosExplorer/
│
├── Frontend/
│   └── src/
│       ├── components/
│       │   ├── layout/
│       │   ├── common/
│       │   ├── cards/
│       │   └── navigation/
│       │
│       ├── pages/
│       │   ├── Home/
│       │   ├── Universe/
│       │   ├── SolarSystem/
│       │   ├── Planets/
│       │   ├── DeepSpace/
│       │   ├── Missions/
│       │   ├── Learning/
│       │   ├── DataLab/
│       │   ├── AIGuide/
│       │   ├── MarsRover/
│       │   └── Profile/
│       │
│       ├── three/
│       │   ├── scenes/
│       │   ├── planets/
│       │   ├── galaxies/
│       │   ├── robot/
│       │   ├── rover/
│       │   ├── materials/
│       │   └── controls/
│       │
│       ├── services/
│       ├── hooks/
│       ├── context/
│       ├── styles/
│       └── utils/
│
├── Backend/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   └── middleware/
│
├── DataScience/
│   ├── data/
│   ├── notebooks/
│   ├── preprocessing/
│   ├── analysis/
│   ├── visualization/
│   └── models/
│
├── AI-Service/
│   └── app/
│       ├── routes/
│       ├── services/
│       ├── retrieval/
│       └── models/
│
├── 3D-Assets/
│   ├── Blender/
│   ├── Planets/
│   ├── Robot/
│   ├── Rover/
│   ├── Textures/
│   └── Animations/
│
└── docs/
    ├── product/
    ├── design/
    ├── architecture/
    ├── astronomy/
    ├── data/
    └── learning-notes/
```

# **13. Har page ke liye mandatory Design Sheet**

Ab se hum kisi bhi page ka code tab tak start nahi karenge jab tak uska design blueprint clear nahi ho.

## **Cosmos Explorer – Page Design Sheet**

**01. Page identity**

- Page name.
- Purpose.
- Target user.
- Main user action.

**02. Page structure**

- Header.
- Section order.
- Footer.
- Sidebar/panels.

**03. Content**

- Exact heading.
- Description.
- Labels.
- Buttons.
- Information text.

**04. Visual system**

- Background HEX.
- Text HEX.
- Accent HEX.
- Border HEX.
- Gradient.
- Typography.

**05. Components**

- Cards.
- Buttons.
- Search.
- Filters.
- Charts.
- Modals.

**06. Media and 3D**

- Image requirements.
- 3D models.
- Textures.
- Lighting.
- Camera.
- Animation.

**07. Interaction**

- Hover.
- Click.
- Scroll.
- Keyboard.
- Navigation.
- State changes.

**08. Technical requirements**

- React components.
- APIs.
- Database.
- Data structure.
- 3D integration.

**09. Responsive design**

- Desktop.
- Tablet.
- Mobile.
- Reduced-motion fallback.

**10. Testing**

- Visual.
- Functional.
- Data accuracy.
- Performance.
- Accessibility.

**11. Learning notes**

- Concepts.
- Logic.
- Why this implementation?
- What did I learn?

# **14. Home Page – Detailed implementation tracker**

Ye tumhare first major UI task ka breakdown hai.

**Home page task tracker**

0/15

**14.1 Home page purpose and user journey**

Define what the visitor should understand and do.

**14.2 Home page wireframe**

Arrange all sections in the correct order.

**14.3 Navbar and announcement strip**

Exact links, logo, colour, height and responsive behaviour.

**14.4 Hero content and visual**

Heading, description, CTA and Earth/space scene.

**14.5 Hero 3D prototype**

Camera, planet, starfield, lighting and fallback.

**14.6 Destination cards**

Solar System, galaxies, nebulae, planets, missions and deep space.

**14.7 Solar System preview**

Planet labels, facts and explore interaction.

**14.8 Featured discoveries**

Black holes, supernovae, exoplanets and neutron stars.

**14.9 Mission preview**

Mission cards and reliable information.

**14.10 Learning preview**

Topic cards, level and lesson navigation.

**14.11 Data Lab preview**

Scientific data preview and CTA.

**14.12 AI Guide preview**

Robot introduction and prompt suggestions.

**14.13 Footer**

Navigation, source links and project information.

**14.14 Responsive design**

Desktop, tablet and mobile layout.

**14.15 Functional and visual testing**

Test every button, link, data state and fallback.

# **15. Scientific accuracy and content rules**

Cosmos Explorer astronomy project hai, isliye design ke saath scientific credibility bhi important hogi.

1. Planetary facts ke liye reliable scientific sources use karenge.
2. NASA, ESA, ISRO aur other official mission sources ko preference denge.
3. Har dataset ke saath source and date maintain karenge.
4. Distances, diameters, masses aur temperatures ke units display karenge.
5. Approximate values ko clearly approximate label karenge.
6. Simulations aur artistic illustrations ko scientific observations se distinguish karenge.
7. 3D planetary scale ko realistic claim nahi karenge jab tak actual scale maintain nahi hota.
8. Real-time data aur static educational data ko clearly distinguish karenge.
9. AI-generated astronomy explanations ke saath relevant source links denge.
10. Unknown data ko guess karke display nahi karenge.

# **16. Development strategy – kaise seekhna aur build karna hai**

Tumhara goal hai har technology ko Cosmos Explorer ke andar practically samajhna. Isliye learning tracks ko project tasks ke saath connect karenge.

| Track             | What you will learn                  | Project output                  |
| ----------------- | ------------------------------------ | ------------------------------- |
| React             | Components, state, routing, hooks    | Interactive pages               |
| CSS               | Grid, Flexbox, responsive, animation | Cosmic design system            |
| Three.js          | Scene, camera, lights, geometry      | 3D planets                      |
| React Three Fiber | 3D inside React                      | Interactive universe            |
| Blender           | Modelling, textures, rigging         | Robot and rover                 |
| Node.js           | APIs, authentication, services       | Backend                         |
| MongoDB           | Models, queries, aggregation         | User data and saved discoveries |
| Python            | Programming and data handling        | Data notebooks                  |
| Pandas            | Data cleaning and analysis           | Astronomy analysis              |
| Visualisation     | Charts and storytelling              | Space Data Lab                  |
| ML                | Training and evaluation              | Astronomy experiments           |
| AI/RAG            | Retrieval and tool calling           | Cosmo AI Guide                  |
| Voice             | Speech recognition and synthesis     | Voice-based guide               |

## **Suggested project order**

Pehle:

- Product design.
- Design system.
- Home.
- Solar System.
- Planet details.

Phir:

- Universe Explorer.
- Deep Space.
- Missions.
- Learning Hub.

Uske baad:

- Blender robot.
- AI Space Guide.
- Data Science.
- Space Data Lab.
- Backend personalisation.
- ML experiments.
- Mars Rover.

Is sequence se tum pehle ek visually complete and functional website banaogi, phir advanced technology ko integrate karogi.

# **17. Ab tumhara actual starting point**

Current project stage

# **Phase 2 – Product Design and Engineering Planning**

Phase 0 is already complete. We will preserve the completed foundation and move forward from the design and planning stage.

**Task 2.1 – Finalise Product Vision and User Journey**

Is task mein:

- Cosmos Explorer ka final purpose.
- Primary user groups.
- Home page se exploration tak ka user journey.
- 3D exploration journey.
- Learning journey.
- AI Guide journey.
- Data Lab journey.

**Task 2.2 – Finalise Sitemap**

- All pages.
- Navigation hierarchy.
- Parent-child routes.
- Public and protected pages.

**Task 2.3 – Finalise Design Tokens**

- Colours.
- Fonts.
- Spacing.
- Cards.
- Buttons.
- Panels.
- Motion.

**Task 2.4 – Home Page Wireframe**

- Exact section order.
- Desktop layout.
- Mobile layout.
- Text and CTA placement.

**Task 2.5 – Home Page Design Specification**

- Exact content.
- Component inventory.
- Image requirements.
- 3D requirements.
- Interactions.
- API/data needs.

**Task 2.6 – Home Page Development Plan**

- Component hierarchy.
- File structure.
- State management.
- Implementation order.
- Testing plan.

**Mera suggestion:** Abhi Home Page ka code start nahi karna. Pehle Task 2.1 se product vision aur user journeys final karenge. Phir Task 2.2 sitemap, Task 2.3 design system aur Task 2.4 Home Page wireframe.

Is tarah tumhe coding start karte waqt confusion nahi hoga ki next section kya banana hai, usmein text kya hoga, kaunsa colour use hoga, card mein kya information hogi aur click karne par kya hona chahiye.

Cosmos Explorer ka final objective ek website banana nahi, balki ek **interactive digital universe** banana hai jahan user explore bhi kare, seekhe bhi, scientific data samjhe bhi aur AI/robot ke saath interact bhi kare.&#x20;