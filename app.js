"use strict";
(() => {
  // ── Product catalog and questions ──
  const PRODUCTS = [
    {
      sku: "SPR-C001",
      image: "1.png",
      name: "Bishop’s Cap Cactus",
      category: "Succulents & Cacti",
      description:
        "Broad, velvety ribs give this gray-green cactus a sculptural silhouette. The low burnt-orange bowl makes it a natural fit for a shelf or side table.",
      planter: "Burnt-orange bowl",
      price: "2.69",
      currency: "USD",
      alt: "Bishop’s Cap Cactus in a burnt-orange bowl",
    },
    {
      sku: "SPR-C002",
      image: "2.png",
      name: "Pink Bloom Cactus",
      category: "Succulents & Cacti",
      description:
        "Arching green segments and vivid pink blooms make a cheerful display above a soft blush pedestal planter. Set it where the stems can fan out.",
      planter: "Blush pedestal planter",
      price: "3.99",
      currency: "USD",
      alt: "Pink Bloom Cactus in a blush pedestal planter",
    },
    {
      sku: "SPR-C003",
      image: "3.png",
      name: "Trumpet Bloom Cactus",
      category: "Succulents & Cacti",
      description:
        "A pale pink trumpet bloom rises above a dark green, ribbed globe. The ivory pedestal lifts the whole arrangement and gives it an airy silhouette.",
      planter: "Ivory pedestal planter",
      price: "3.69",
      currency: "USD",
      alt: "Trumpet Bloom Cactus in an ivory pedestal planter",
    },
    {
      sku: "SPR-C004",
      image: "4.png",
      name: "Pink Pincushion Cactus",
      category: "Succulents & Cacti",
      description:
        "Small pink flowers form a bright ring around a globe covered in starry white spines. A speckled beige bowl brings out the texture.",
      planter: "Speckled beige bowl",
      price: "3.49",
      currency: "USD",
      alt: "Pink Pincushion Cactus in a speckled beige bowl",
    },
    {
      sku: "SPR-C005",
      image: "5.png",
      name: "Prickly Pear Cactus",
      category: "Succulents & Cacti",
      description:
        "Broad, oval green pads branch upright from a simple taupe pot. Its clean outline suits a bright windowsill or an uncluttered desk.",
      planter: "Matte taupe tapered pot",
      price: "2.49",
      currency: "USD",
      alt: "Prickly Pear Cactus in a matte taupe tapered pot",
    },
    {
      sku: "SPR-C006",
      image: "6.png",
      name: "Blue Myrtle Cactus",
      category: "Succulents & Cacti",
      description:
        "Blue-green stems branch upwards like a small desert skyline. A sandy, faceted planter picks up the angles of the ribbed stems.",
      planter: "Sand-colored faceted planter",
      price: "3.39",
      currency: "USD",
      alt: "Blue Myrtle Cactus in a sand-colored faceted planter",
    },
    {
      sku: "SPR-C007",
      image: "7.png",
      name: "Blue Torch Cactus",
      category: "Succulents & Cacti",
      description:
        "A single blue-green column with fine golden spines rises from a tall ivory pot. The fluted sides echo the cactus’s vertical ribs.",
      planter: "Ivory fluted cylinder",
      price: "2.89",
      currency: "USD",
      alt: "Blue Torch Cactus in a ivory fluted cylinder",
    },
    {
      sku: "SPR-C008",
      image: "8.png",
      name: "Bunny Ears Cactus",
      category: "Succulents & Cacti",
      description:
        "Two oval pads rise above a rounded base, creating the familiar bunny-ear silhouette. Pale dots on the pads stand out against the soft sage square pot.",
      planter: "Sage-green square planter",
      price: "2.79",
      currency: "USD",
      alt: "Bunny Ears Cactus in a sage-green square planter",
    },
    {
      sku: "SPR-C009",
      image: "9.png",
      name: "Fishbone Cactus",
      category: "Succulents & Cacti",
      description:
        "Flat, zigzag stems spill gently over the rim of a rounded cream planter. The branching shape looks especially good on an open shelf.",
      planter: "Cream ribbed round bowl",
      price: "3.79",
      currency: "USD",
      alt: "Fishbone Cactus in a cream ribbed round bowl",
    },
    {
      sku: "SPR-C010",
      image: "10.png",
      name: "Golden Barrel Cactus",
      category: "Succulents & Cacti",
      description:
        "A neat green globe with bright golden spines sits in a traditional terracotta pot. This classic pairing works well in a sunny corner.",
      planter: "Classic terracotta pot",
      price: "2.19",
      currency: "USD",
      alt: "Golden Barrel Cactus in a classic terracotta pot",
    },
    {
      sku: "SPR-C011",
      image: "11.png",
      name: "Silver Torch Cactus",
      category: "Succulents & Cacti",
      description:
        "The slim upright stem is covered in fine silvery spines. A brick-red pot adds warmth and repeats the vertical lines of the plant.",
      planter: "Brick-red fluted cylinder",
      price: "2.59",
      currency: "USD",
      alt: "Silver Torch Cactus in a brick-red fluted cylinder",
    },
    {
      sku: "SPR-C012",
      image: "12.png",
      name: "Peanut Cactus",
      category: "Succulents & Cacti",
      description:
        "Short finger-shaped stems spread out above an ochre pot, with pops of orange flowers in the pictured arrangement. Its low profile works well at the front of a plant shelf.",
      planter: "Ochre cylindrical pot",
      price: "3.59",
      currency: "USD",
      alt: "Peanut Cactus in a ochre cylindrical pot",
    },
    {
      sku: "SPR-C013",
      image: "13.png",
      name: "Yellow Bloom Ball Cactus",
      category: "Succulents & Cacti",
      description:
        "A sunny yellow flower crowns a tidy ribbed globe. Colorful flecks in the cream terrazzo-style pot add interest without taking attention away from the bloom.",
      planter: "Cream terrazzo-patterned pot",
      price: "3.39",
      currency: "USD",
      alt: "Yellow Bloom Ball Cactus in a cream terrazzo-patterned pot",
    },
    {
      sku: "SPR-C014",
      image: "14.png",
      name: "Star Cactus",
      category: "Succulents & Cacti",
      description:
        "This low, rounded cactus has evenly spaced ribs and tiny white dots that trace a star pattern from above. A shallow gray bowl keeps the silhouette low and wide.",
      planter: "Low light-gray bowl",
      price: "2.49",
      currency: "USD",
      alt: "Star Cactus in a low light-gray bowl",
    },
    {
      sku: "SPR-C015",
      image: "15.png",
      name: "Powder Puff Cactus",
      category: "Succulents & Cacti",
      description:
        "A cluster of small globes covered in fine white hairs sits above a pale green pedestal. The lifted bowl highlights the soft-looking texture of the cluster.",
      planter: "Pale-green pedestal bowl",
      price: "3.69",
      currency: "USD",
      alt: "Powder Puff Cactus in a pale-green pedestal bowl",
    },
    {
      sku: "SPR-C016",
      image: "16.png",
      name: "Thimble Cactus",
      category: "Succulents & Cacti",
      description:
        "Rounded offsets gather beneath a pink-tipped crown, with white spines outlining each little globe. The scalloped green planter echoes the shape of the cluster.",
      planter: "Sage scalloped planter",
      price: "3.79",
      currency: "USD",
      alt: "Thimble Cactus in a sage scalloped planter",
    },
    {
      sku: "SPR-C017",
      image: "17.png",
      name: "Red Moon Cactus",
      category: "Succulents & Cacti",
      description:
        "A vivid red cactus crown sits above a green stem, creating a bold two-tone accent. The smooth sky-blue pot provides a cool contrast.",
      planter: "Sky-blue glazed cylinder",
      price: "3.29",
      currency: "USD",
      alt: "Red Moon Cactus in a sky-blue glazed cylinder",
    },
    {
      sku: "SPR-C018",
      image: "18.png",
      name: "Matucana Cactus",
      category: "Succulents & Cacti",
      description:
        "A warm orange-red flower sits above a round green body with broad ribs. The coral pot picks up the flower color for a coordinated display.",
      planter: "Coral tapered planter",
      price: "3.09",
      currency: "USD",
      alt: "Matucana Cactus in a coral tapered planter",
    },
    {
      sku: "SPR-C019",
      image: "19.png",
      name: "Golden Torch Cactus",
      category: "Succulents & Cacti",
      description:
        "Fine golden spines catch the light along this upright column. A square cream planter with vertical grooves adds structure to the compact arrangement.",
      planter: "Cream fluted square pot",
      price: "2.89",
      currency: "USD",
      alt: "Golden Torch Cactus in a cream fluted square pot",
    },
    {
      sku: "SPR-C020",
      image: "20.png",
      name: "Old Man Cactus",
      category: "Succulents & Cacti",
      description:
        "Wispy white hairs soften the outline of a narrow cactus column. The clean edges of the gray cube let the unusual texture take center stage.",
      planter: "Concrete-gray cube planter",
      price: "2.69",
      currency: "USD",
      alt: "Old Man Cactus in a concrete-gray cube planter",
    },
    {
      sku: "SPR-C021",
      image: "21.png",
      name: "Chin Cactus",
      category: "Succulents & Cacti",
      description:
        "A bright pink flower rises from a low green globe, paired with a rounded butter-yellow pot. Its compact shape is easy to fit on a small shelf.",
      planter: "Butter-yellow rounded pot",
      price: "3.39",
      currency: "USD",
      alt: "Chin Cactus in a butter-yellow rounded pot",
    },
    {
      sku: "SPR-C022",
      image: "22.png",
      name: "Lemon Ball Cactus",
      category: "Succulents & Cacti",
      description:
        "Golden spines brighten a round green cactus from top to base. The low sage planter has a broad footprint that frames the globe without hiding it.",
      planter: "Low sage rectangular planter",
      price: "2.79",
      currency: "USD",
      alt: "Lemon Ball Cactus in a low sage rectangular planter",
    },
    {
      sku: "SPR-C023",
      image: "23.png",
      name: "Domino Cactus",
      category: "Succulents & Cacti",
      description:
        "Bold white tufts dot the ribs of this dark green globe. The flared dusty-blue pot gives the compact plant a clean, everyday silhouette.",
      planter: "Dusty-blue flared planter",
      price: "2.59",
      currency: "USD",
      alt: "Domino Cactus in a dusty-blue flared planter",
    },
    {
      sku: "SPR-C024",
      image: "24.png",
      name: "Saguaro Cactus",
      category: "Succulents & Cacti",
      description:
        "A central green column and two upright arms give this cactus a classic desert profile. The tall ivory square pot keeps the look simple.",
      planter: "Tall ivory square pot",
      price: "2.89",
      currency: "USD",
      alt: "Saguaro Cactus in a tall ivory square pot",
    },
    {
      sku: "SPR-C025",
      image: "25.png",
      name: "Rose Bloom Cactus",
      category: "Succulents & Cacti",
      description:
        "Bright pink star-shaped blooms sit among arching, segmented green stems. The glossy mauve pot ties the colors together with a soft finish.",
      planter: "Mauve glazed round pot",
      price: "3.89",
      currency: "USD",
      alt: "Rose Bloom Cactus in a mauve glazed round pot",
    },
    {
      sku: "SPR-C026",
      image: "26.png",
      name: "Peruvian Apple Cactus",
      category: "Succulents & Cacti",
      description:
        "A blue-green ribbed column stands upright in a smooth lavender pot. Its clean lines make it an easy accent for a narrow windowsill.",
      planter: "Lavender glazed cylinder",
      price: "2.69",
      currency: "USD",
      alt: "Peruvian Apple Cactus in a lavender glazed cylinder",
    },
    {
      sku: "SPR-C027",
      image: "27.png",
      name: "Mammillaria Polythele",
      category: "Succulents & Cacti",
      description:
        "Small green bumps and fine spines give this rounded cactus a textured surface. A matte peach pot keeps the overall look simple and warm.",
      planter: "Matte peach tapered pot",
      price: "2.29",
      currency: "USD",
      alt: "Mammillaria Polythele in a matte peach tapered pot",
    },
    {
      sku: "SPR-C028",
      image: "28.png",
      name: "Fairy Castle Cactus",
      category: "Succulents & Cacti",
      description:
        "Several upright stems of different heights form a miniature skyline. The angled sides of the ivory planter complement its clustered shape.",
      planter: "Ivory hexagonal planter",
      price: "3.49",
      currency: "USD",
      alt: "Fairy Castle Cactus in a ivory hexagonal planter",
    },
    {
      sku: "SPR-C029",
      image: "29.png",
      name: "Ladyfinger Cactus",
      category: "Succulents & Cacti",
      description:
        "Slender green stems fan out in a loose cluster, their fine golden spines catching the light. A low oval bowl leaves the full shape on display.",
      planter: "Sand-colored oval bowl",
      price: "3.09",
      currency: "USD",
      alt: "Ladyfinger Cactus in a sand-colored oval bowl",
    },
    {
      sku: "SPR-C030",
      image: "30.png",
      name: "Mexican Fence Post Cactus",
      category: "Succulents & Cacti",
      description:
        "A simple green column with neat rows of pale spine dots rises from a pale-blue square pot. Its upright form fits comfortably into a compact display.",
      planter: "Pale-blue square tapered planter",
      price: "2.39",
      currency: "USD",
      alt: "Mexican Fence Post Cactus in a pale-blue square tapered planter",
    },
  ];

  const QUESTIONS = [
    {
      id: "Q2",
      text: "I felt like exploring the different succulents available.",
      low: "Strongly disagree",
      high: "Strongly agree",
    },
    {
      id: "Q3",
      text: "I wanted to browse through the available succulents.",
      low: "Strongly disagree",
      high: "Strongly agree",
    },
    {
      id: "Q4",
      text: "I felt like looking around to see what was available.",
      low: "Strongly disagree",
      high: "Strongly agree",
    },
    {
      id: "Q5",
      text: "How difficult was it for you to choose the succulents you wanted?",
      low: "Not at all",
      high: "Very much",
    },
    {
      id: "Q6",
      text: "How frustrated did you feel when choosing the succulents?",
      low: "Not at all",
      high: "Very much",
    },
    {
      id: "Q7",
      text: "How hesitant did you feel when choosing the succulents?",
      low: "Not at all",
      high: "Very much",
    },
    {
      id: "visual_crowding_v2",
      text: "How crowded does the product layout on Sprig look?",
      low: "Not at all crowded",
      high: "Very crowded",
    },
    {
      id: "visual_pleasing_v2",
      text: "How visually pleasing does the product layout on Sprig look?",
      low: "Not at all visually pleasing",
      high: "Very visually pleasing",
    },
    {
      id: "visual_blurry_v2",
      text: "How blurry does the product information on Sprig look?",
      low: "Not at all blurry",
      high: "Very blurry",
    },
    {
      id: "Q13",
      text: "In general, how much do you like succulents?",
      low: "Not at all",
      high: "Very much",
    },
    {
      id: "Q14",
      text: "How knowledgeable do you consider yourself to be about succulents?",
      low: "Not at all knowledgeable",
      high: "Very knowledgeable",
    },
    {
      id: "unselected_thoughts_v4",
      text: "While you were choosing each succulent, to what extent did you keep thinking about the other succulents you hadn’t selected?",
      low: "Not at all",
      high: "Very much",
    },
    {
      id: "unselected_comparison_v4",
      text: "While you were choosing each succulent, to what extent did you try to compare it with the other succulents you hadn’t selected?",
      low: "Not at all",
      high: "Very much",
    },
    {
      id: "fullness_1",
      text: "I find the idea of fullness appealing.",
      low: "Strongly disagree",
      high: "Strongly agree",
    },
    {
      id: "fullness_2",
      text: "I feel drawn to things that look full.",
      low: "Strongly disagree",
      high: "Strongly agree",
    },
    {
      id: "fullness_3",
      text: "I prefer things to look full rather than empty.",
      low: "Strongly disagree",
      high: "Strongly agree",
    },
    {
      id: "possessions_1",
      text: "At this moment, I desire to have a lot of things.",
      low: "Strongly disagree",
      high: "Strongly agree",
    },
    {
      id: "possessions_2",
      text: "At this moment, I desire to own a lot of things.",
      low: "Strongly disagree",
      high: "Strongly agree",
    },
    {
      id: "possessions_3",
      text: "At this moment, having a lot of things would make me happy.",
      low: "Strongly disagree",
      high: "Strongly agree",
    },
    {
      id: "possessions_4",
      text: "My thoughts at this time are geared towards having a lot of things.",
      low: "Strongly disagree",
      high: "Strongly agree",
    },
    {
      id: "possessions_5",
      text: "At this moment, I would prefer having a lot, compared to having little.",
      low: "Strongly disagree",
      high: "Strongly agree",
    },
  ];

  // ── Supabase public configuration ──
  ("use strict");
  // Browser-safe project settings. Never put a secret/service_role key in this file.
  const SPRIG_SUPABASE = Object.freeze({
    Url: "https://adcxdvclrhjcegrqhcos.supabase.co",
    PublishableKey: "sb_publishable_6fh6aGfXFgRdr0IxIay5CQ_aCUy2CXA",
    InstrumentVersion: "Sprig_20261220_v8",
    TimeoutMilliseconds: 12000,
  });

  // ── Research record and variable mapping ──
  ("use strict");
  const SPRIG_SCALE_FIELDS = Object.freeze({
    Q14: "ProductKnowledge",
    Q13: "ProductLiking",
    Q2: "DesireForExplorationItem1",
    Q3: "DesireForExplorationItem2",
    Q4: "DesireForExplorationItem3",
    Q5: "PerceivedChoiceDifficultyItem1",
    Q6: "PerceivedChoiceDifficultyItem2",
    Q7: "PerceivedChoiceDifficultyItem3",
    unselected_thoughts_v4: "ComparisonEngagementItem1",
    unselected_comparison_v4: "ComparisonEngagementItem2",
    fullness_1: "DesireForFullnessItem1",
    fullness_2: "DesireForFullnessItem2",
    fullness_3: "DesireForFullnessItem3",
    possessions_1: "DesireForAbundanceItem1",
    possessions_2: "DesireForAbundanceItem2",
    possessions_3: "DesireForAbundanceItem3",
    possessions_4: "DesireForAbundanceItem4",
    possessions_5: "DesireForAbundanceItem5",
    visual_crowding_v2: "PerceivedVisualCrowding",
    visual_pleasing_v2: "PerceivedVisualAesthetics",
    visual_blurry_v2: "PerceivedVisualBlur",
  });
  const SPRIG_PAGE_NAMES = [
    "GeneralInstructions",
    "TaskIntroduction",
    "TaskTransition",
    "ShoppingTask",
    "Shopping",
    "ExperienceIntroduction",
    "DesireForExploration",
    "PerceivedChoiceDifficulty",
    "ComparisonEngagement",
    "PreferenceForFullness",
    "DesireForPossessions",
    "VisualDesign",
    "AboutYou",
    "Complete",
  ];
  function sprigLinkContext(search) {
    const params = new URLSearchParams(search),
      raw = (params.get("source") || "preview").toLowerCase();
    if (!["preview", "connect"].includes(raw))
      throw Error(
        "Invalid source parameter. Please use the study link provided to you.",
      );
    const keys = ["participantId", "assignmentId", "projectId"];
    const formal = raw === "connect" || keys.some(key => params.has(key));
    const ids = keys.map(key => (params.get(key) || "").trim());
    if (formal && keys.some((key,i) => params.getAll(key).length !== 1 ||
        !ids[i] || /^(x{3,}|null|undefined|\[.*\]|\{.*\})$/i.test(ids[i]))) {
      throw Error("This study link is incomplete. Please reopen the original link from Connect.");
    }
    return {
      Source: formal ? "Connect" : "Preview",
      ParticipantId: ids[0], AssignmentId: ids[1], ProjectId: ids[2],
    };
  }
  function sprigNumber(value) {
    return value === undefined || value === null || String(value).trim() === ""
      ? null
      : Number(value);
  }
  function sprigItemField(product) {
    return "Item_" + product.name.replace(/[^a-zA-Z0-9]/g, "");
  }
  function sprigRecord(state, products, now = new Date().toISOString()) {
    const a = state.answers,
      m = state.metadata,
      checkout = Boolean(state.purchasedAt);
    const row = {
      ResponseId: state.responseId,
      Source: state.link.Source,
      ConnectId: a.connectId?.trim() || "",
      ParticipantId: state.link.ParticipantId || null,
      AssignmentId: state.link.AssignmentId || null,
      ProjectId: state.link.ProjectId || null,
      InstrumentVersion:
        state.instrumentVersion || SPRIG_SUPABASE.InstrumentVersion,
      Condition: state.condition === "compact" ? "Compact" : "Spacious",
      Finished: Boolean(state.completedAt),
      Progress: state.completedAt
        ? 100
        : Math.min(99, Math.round((state.page / 13) * 100)),
      LastPage: state.completedAt ? "Complete" : SPRIG_PAGE_NAMES[state.page],
      StartDate: state.startedAt,
      EndDate: state.completedAt || null,
      LastSavedAt: now,
      DurationSeconds: Math.max(
        0,
        (Date.parse(state.completedAt || now) - Date.parse(state.startedAt)) /
          1000,
      ),
      TimeZone: m.TimeZone,
      InstructionsStartedAt: state.instructionsStart
        ? new Date(state.instructionsStart).toISOString()
        : null,
      InstructionsConfirmedAt: state.instructionsConfirmedAt || null,
      ShoppingStartedAt: state.taskStart
        ? new Date(state.taskStart).toISOString()
        : null,
      CheckoutAt: state.purchasedAt || null,
      ...m,
      SprigUnderstood: Boolean(state.introExpanded),
      InvitationConfirmed: Boolean(a.invitationConfirmed),
      TaskSelectionConfirmed: a.taskInfo0 === true,
      TaskCheckoutConfirmed: a.taskInfo1 === true,
      TaskPreferencesConfirmed: a.taskInfo2 === true,
      TaskNoteConfirmed: a.taskInfo3 === true,
      ExperienceUnderstood: a.experienceUnderstood === true,
    };
    for (const [id, name] of Object.entries(SPRIG_SCALE_FIELDS))
      row[name] = sprigNumber(a[id]);
    Object.assign(row, {
      Gender: sprigNumber(a.gender),
      Age: Number.isInteger(+a.age) && +a.age >= 18 && +a.age <= 100 ? +a.age : null,
      MonthlyIncome: sprigNumber(a.income),
      Feedback: a.feedback || "",
    });
    Object.assign(row, {
      ChosenQuantity: checkout ? state.selected.length : null,
      SelectedSkus: checkout ? [...state.selected] : null,
      PurchaseTotal: checkout ? state.purchaseTotal : null,
      ProductOrder: [...state.order],
      ShoppingDurationSeconds: checkout ? state.shoppingDurationSeconds : null,
      MaxScrollDepth: Number(state.MaxScrollDepth.toFixed(2)),
      DownScrollCount: state.DownScrollCount,
      UpScrollCount: state.UpScrollCount,
    });
    for (const product of products)
      row[sprigItemField(product)] = checkout
        ? state.selected.includes(product.sku)
          ? 1
          : 0
        : null;
    return row;
  }
  function sprigEvents(state) {
    return state.events.map((event, i) => ({
      EventOrder: i + 1,
      ProductSku: event.sku,
      Action: event.selected ? "Add" : "Remove",
      ElapsedMilliseconds: Math.round(event.elapsedMs),
    }));
  }

  // ── Supabase authentication and saving ──
  ("use strict");
  // Auth and Data API via native fetch: no remote JavaScript library is required.
  class SprigCloud {
    constructor({
      config,
      storage,
      storageKey,
      fetcher = (...args) => globalThis.fetch(...args),
      onStatus = () => {},
    }) {
      this.config = config;
      this.storage = storage;
      this.storageKey = storageKey;
      this.fetcher = fetcher;
      this.onStatus = onStatus;
      this.pending = null;
      this.running = null;
      this.timer = null;
      this.session = null;
      this.lastAck = null;
      try {
        this.session = JSON.parse(storage.getItem(storageKey));
      } catch {}
    }
    async request(path, body, token) {
      const controller = new AbortController(),
        timer = setTimeout(
          () => controller.abort(),
          this.config.TimeoutMilliseconds,
        );
      try {
        const response = await this.fetcher(this.config.Url + path, {
          method: "POST",
          signal: controller.signal,
          headers: {
            apikey: this.config.PublishableKey,
            "Content-Type": "application/json",
            ...(token ? { Authorization: "Bearer " + token } : {}),
          },
          body: JSON.stringify(body),
        });
        let data;
        try {
          data = await response.json();
        } catch {
          data = null;
        }
        if (!response.ok) {
          const error = Error(
            data?.message ||
              data?.msg ||
              data?.error_description ||
              "Unable to save your answers. Please try again.",
          );
          error.status = response.status;
          error.code = data?.code;
          throw error;
        }
        return data;
      } catch (error) {
        if (error.name === "AbortError")
          throw Error(
            "Saving timed out. Your answers are kept on this device. Please try again.",
          );
        throw error;
      } finally {
        clearTimeout(timer);
      }
    }
    async identity(force = false) {
      if (
        !force &&
        this.session?.access_token &&
        this.session.expires_at > Date.now() / 1000 + 60
      )
        return this.session;
      const previous = this.session;
      const data = previous?.refresh_token
        ? await this.request("/auth/v1/token?grant_type=refresh_token", {
            refresh_token: previous.refresh_token,
          })
        : await this.request("/auth/v1/signup", {});
      if (!data?.access_token || !data.user?.id)
        throw Error(
          "Could not start a secure study session. Please try again.",
        );
      if (previous?.user?.id && previous.user.id !== data.user.id)
        throw Error(
          "Study session identity changed. Please return using your original browser tab.",
        );
      this.session = {
        ...data,
        expires_at: data.expires_at || Date.now() / 1000 + data.expires_in,
      };
      this.storage.setItem(this.storageKey, JSON.stringify(this.session));
      return this.session;
    }
    schedule(job) {
      this.pending = structuredClone(job);
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.drain().catch(() => {});
      }, 1200);
    }
    async send(job) {
      let identity = await this.identity();
      let ack;
      try {
        ack = await this.request(
          "/rest/v1/rpc/sprig_save_response",
          {
            p_record: job.Record,
            p_events: job.Events,
            p_revision: job.Revision,
          },
          identity.access_token,
        );
      } catch (error) {
        if (error.status !== 401) throw error;
        identity = await this.identity(true);
        ack = await this.request(
          "/rest/v1/rpc/sprig_save_response",
          {
            p_record: job.Record,
            p_events: job.Events,
            p_revision: job.Revision,
          },
          identity.access_token,
        );
      }
      if (
        ack?.ResponseId !== job.Record.ResponseId ||
        ack.Revision !== job.Revision ||
        ack.Finished !== job.Record.Finished ||
        (job.Record.Finished && ack.CompletionCode !== "A992F91650")
      )
        throw Error(
          "The server could not confirm this submission. Please try again.",
        );
      this.lastAck = ack;
      return ack;
    }
    drain() {
      if (this.running) return this.running;
      this.running = (async () => {
        while (this.pending) {
          const job = this.pending;
          this.pending = null;
          try {
            this.onStatus("Saving");
            await this.send(job);
            this.onStatus("Saved");
          } catch (error) {
            if (!this.pending || this.pending.Revision < job.Revision)
              this.pending = job;
            this.onStatus("Error", error);
            throw error;
          }
        }
        return this.lastAck;
      })().finally(() => {
        this.running = null;
      });
      return this.running;
    }
    async flush(job) {
      clearTimeout(this.timer);
      this.pending = null;
      // An older in-flight request may fail; the explicit submission still gets a bounded retry.
      if (this.running) {
        try {
          await this.running;
        } catch {}
      }
      for (let attempt = 0; attempt < 3; attempt++) {
        if (
          this.lastAck?.ResponseId === job.Record.ResponseId &&
          this.lastAck.Revision === job.Revision &&
          this.lastAck.Finished === job.Record.Finished
        )
          return this.lastAck;
        this.pending = structuredClone(job);
        try {
          return await this.drain();
        } catch (error) {
          if (error.status && error.status < 500 && error.status !== 408)
            throw error;
          if (attempt === 2) throw error;
          await new Promise((resolve) =>
            setTimeout(resolve, 500 * 2 ** attempt),
          );
        }
      }
    }
  }

  // ── Shopping scroll measurement ──
  ("use strict");
  // Direction names refer to browsing direction, not finger direction.
  class SprigScrollTracker {
    static MIN_GESTURE_PX = 10;
    constructor({
      state,
      persist,
      root,
      allowed,
      clock = () => performance.now(),
    }) {
      this.state = state;
      this.persist = persist;
      this.root = root;
      this.allowed = allowed;
      this.clock = clock;
      this.gesture = null;
      this.authorizedUntil = 0;
      this.suspended = false;
      this.resumeGeneration = 0;
      this.lastSave = 0;
      const data = state();
      for (const key of [
        "MaxScrollDepth",
        "DownScrollCount",
        "UpScrollCount",
      ]) {
        if (!Number.isFinite(data[key])) data[key] = 0;
      }
    }
    position() {
      const el = this.root();
      const max = Math.max(0, el.scrollHeight - el.clientHeight);
      return { y: Math.max(0, Math.min(max, el.scrollTop)), max };
    }
    eligible() {
      return !this.suspended && this.allowed();
    }
    pause() {
      this.gesture = null;
      this.authorizedUntil = 0;
    }
    // Call before DOM replacement, layout changes, and every app scrollTo.
    suspend() {
      this.suspended = true;
      this.pause();
      return ++this.resumeGeneration;
    }
    resumeAfterLayout() {
      const generation = this.resumeGeneration;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (generation === this.resumeGeneration) this.suspended = false;
        }),
      );
    }
    start(event) {
      this.pause();
      if (!this.eligible() || event.touches.length !== 1) return;
      if (
        event.target.closest(
          "nav, dialog, .top, .search-actions, input, textarea, select, .cart-drawer",
        )
      )
        return;
      const touch = event.touches[0];
      const { y } = this.position();
      this.gesture = {
        id: touch.identifier,
        startY: touch.clientY,
        lastY: touch.clientY,
        startScroll: y,
        width: this.root().clientWidth,
        height: this.root().scrollHeight,
      };
    }
    // Mobile address bars can change viewport height mid-swipe.
    sameLayout(g) {
      return this.root().clientWidth === g.width && this.root().scrollHeight === g.height;
    }
    move(event) {
      if (!this.gesture) return;
      if (!this.eligible() || event.touches.length !== 1) {
        this.pause();
        return;
      }
      const touch = event.touches[0];
      if (touch.identifier !== this.gesture.id) {
        this.pause();
        return;
      }
      this.gesture.lastY = touch.clientY;
    }
    end(event) {
      const gesture = this.gesture;
      if (!gesture) return;
      const touch = Array.from(event.changedTouches).find(
        (t) => t.identifier === gesture.id,
      );
      if (!this.eligible() || event.touches.length || !touch) {
        this.pause();
        return;
      }
      gesture.lastY = touch.clientY;
      const { y } = this.position();
      const fingerDelta = gesture.startY - gesture.lastY;
      const scrollDelta = y - gesture.startScroll;
      if (
        this.sameLayout(gesture) &&
        Math.abs(fingerDelta) >= SprigScrollTracker.MIN_GESTURE_PX &&
        Math.abs(scrollDelta) > 0.5 &&
        Math.sign(fingerDelta) === Math.sign(scrollDelta)
      ) {
        this.state()[fingerDelta > 0 ? "DownScrollCount" : "UpScrollCount"]++;
        this.authorizedUntil = this.clock() + 250;
        this.depth();
        this.flush();
      } else this.authorizedUntil = 0;
      this.gesture = null;
    }
    depth() {
      const { y, max } = this.position();
      if (max <= 0) return;
      const depth =
        max - y <= 1 ? 100 : Math.min(100, Math.max(0, (y / max) * 100));
      this.state().MaxScrollDepth = Math.max(
        this.state().MaxScrollDepth,
        Number(depth.toFixed(2)),
      );
    }
    scroll() {
      if (!this.eligible()) {
        this.pause();
        return;
      }
      const { y } = this.position();
      if (this.gesture) {
        const g = this.gesture;
        if (!this.sameLayout(g)) {
          this.pause();
          return;
        }
        const fingerDelta = g.startY - g.lastY;
        const delta = y - g.startScroll;
        if (
          Math.abs(fingerDelta) < SprigScrollTracker.MIN_GESTURE_PX ||
          Math.abs(delta) <= 0.5 ||
          Math.sign(delta) !== Math.sign(fingerDelta)
        )
          return;
      } else {
        if (this.clock() > this.authorizedUntil) return;
        this.authorizedUntil = this.clock() + 250; // Continuous inertia extends depth sampling, never counts.
      }
      this.depth();
      if (this.clock() - this.lastSave >= 500) this.flush();
    }
    flush() {
      this.persist();
      this.lastSave = this.clock();
    }
    finish() {
      if (this.eligible() && this.clock() <= this.authorizedUntil) this.depth();
      this.pause();
      this.flush();
    }
    bind() {
      // The product list currently scrolls in document.scrollingElement.
      // Change root and the scroll target together if a dedicated scroller is introduced.
      document.addEventListener("touchstart", (e) => this.start(e), {
        passive: true,
      });
      document.addEventListener("touchmove", (e) => this.move(e), {
        passive: true,
      });
      document.addEventListener("touchend", (e) => this.end(e), {
        passive: true,
      });
      document.addEventListener("touchcancel", () => this.pause(), {
        passive: true,
      });
      window.addEventListener("scroll", () => this.scroll(), { passive: true });
      window.addEventListener("resize", () => {
        if (!this.gesture || !this.sameLayout(this.gesture)) this.pause();
      }, { passive: true });
      window.addEventListener("pagehide", () => this.flush());
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          this.pause();
          this.flush();
        }
      });
    }
  }

  // ── Image loading ──
  ("use strict");
  // Keep decoded assets alive while shopping. Failed URLs can be retried independently.
  class SprigImageLoader {
    constructor({ createImage = () => new Image(), timeout = 15000 } = {}) {
      this.createImage = createImage;
      this.timeout = timeout;
      this.cache = new Map();
    }
    load(url) {
      if (this.cache.has(url)) return this.cache.get(url);
      const promise = new Promise((resolve, reject) => {
        const img = this.createImage();
        let settled = false;
        const timer = setTimeout(
          () => finish(Error("Image loading timed out")),
          this.timeout,
        );
        const finish = (error) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          img.onload = null;
          img.onerror = null;
          error ? reject(error) : resolve(img);
        };
        img.onerror = () => finish(Error("An image could not be loaded"));
        img.onload = async () => {
          try {
            if (img.decode) await img.decode();
            if (!img.naturalWidth) throw Error("Invalid image");
            finish();
          } catch (error) {
            finish(error);
          }
        };
        img.src = url;
      });
      this.cache.set(url, promise);
      promise.catch(() => {
        if (this.cache.get(url) === promise) this.cache.delete(url);
      });
      return promise;
    }
    async all(urls, onProgress = () => {}) {
      let loaded = 0;
      const unique = [...new Set(urls)];
      const results = await Promise.allSettled(
        unique.map(async (url) => {
          await this.load(url);
          onProgress(++loaded, unique.length);
        }),
      );
      if (results.some((r) => r.status === "rejected"))
        throw Error(
          "Some images could not be loaded. Please check your connection and try again.",
        );
    }
  }

  // ── Questionnaire and shopping interface ──
  ("use strict");
  const app = document.querySelector("#app");
  let link;
  try {
    link = sprigLinkContext(location.search);
    try {
      sessionStorage.setItem("sprig:check", "1");
      sessionStorage.removeItem("sprig:check");
    } catch {
      throw Error("Please enable site storage and reopen this survey in your browser.");
    }
    if (!crypto.randomUUID || !window.structuredClone || !window.HTMLDialogElement)
      throw Error("Please reopen this survey in an up-to-date browser.");
  } catch (error) {
    app.textContent = error.message;
    return;
  }
  const KEY = "sprig-v7:" + JSON.stringify(link);
  // Preserve in-progress answers and their owner when upgrading a formerly misclassified link.
  if (link.Source === "Connect" && link.ParticipantId && !sessionStorage.getItem(KEY)) {
    const formerKey = "sprig-v7:" + JSON.stringify({ ...link, Source: "Preview" });
    const previous = sessionStorage.getItem(formerKey);
    if (previous) {
      const draft = JSON.parse(previous);
      draft.link = link;
      draft.source = "Connect";
      if (draft.pendingFinal) draft.pendingFinal.Record.Source = "Connect";
      sessionStorage.setItem(KEY, JSON.stringify(draft));
      const identity = sessionStorage.getItem(formerKey + ":auth");
      if (identity) sessionStorage.setItem(KEY + ":auth", identity);
    }
  }

  let cloud;
  function captureMetadata() {
    return {
      TimeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
      UserAgent: navigator.userAgent,
      BrowserLanguage: navigator.language,
      ScreenWidth: screen.width,
      ScreenHeight: screen.height,
      ViewportWidth: window.innerWidth,
      ViewportHeight: window.innerHeight,
      DevicePixelRatio: window.devicePixelRatio || 1,
      MaxTouchPoints: navigator.maxTouchPoints || 0,
    };
  }

  const esc = (x) =>
    String(x ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  function fresh() {
    const condition =
      crypto.getRandomValues(new Uint32Array(1))[0] < 2147483648
        ? "compact"
        : "spacious";
    let order = PRODUCTS.map((p) => p.sku);
    for (let i = order.length - 1; i > 0; i--) {
      let j = Math.floor(
        (crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296) * (i + 1),
      );
      [order[i], order[j]] = [order[j], order[i]];
    }
    return {
      responseId: crypto.randomUUID(),
      instrumentVersion: SPRIG_SUPABASE.InstrumentVersion,
      revision: 0,
      link,
      metadata: captureMetadata(),
      page: 0,
      tab: "Home",
      condition,
      order,
      selected: [],
      answers: { connectId: link.ParticipantId },
      startedAt: new Date().toISOString(),
      taskStart: null,
      MaxScrollDepth: 0,
      DownScrollCount: 0,
      UpScrollCount: 0,
      events: [],
      source: link.Source,
      version: 7,
    };
  }
  let s;
  try {
    s = JSON.parse(sessionStorage.getItem(KEY)) || fresh();
  } catch {
    s = fresh();
  }
  // Retain the instrument version for drafts already in progress.
  if (!s.instrumentVersion) s.instrumentVersion = "Sprig_20261218_v7";
  function localSave() {
    sessionStorage.setItem(KEY, JSON.stringify(s));
  }
  function cloudJob() {
    return {
      Record: sprigRecord(s, PRODUCTS),
      Events: sprigEvents(s),
      Revision: ++s.revision,
    };
  }
  function save() {
    s.lastSavedAt = new Date().toISOString();
    if (cloud && s.page > 0 && !s.finalAck && !s.pendingFinal) {
      const job = cloudJob();
      localSave();
      cloud.schedule(job);
    } else localSave();
  }
  async function finishSurvey() {
    if (!s.pendingFinal) {
      s.completedAt = new Date().toISOString();
      s.pendingFinal = cloudJob();
      localSave();
    }
    const ack = await cloud.flush(s.pendingFinal);
    s.finalAck = ack;
    s.pendingFinal = null;
    s.page = 13;
    localSave();
    render();
    window.scrollTo(0, 0);
  }

  const PRODUCT_BY_SKU = new Map(PRODUCTS.map((p) => [p.sku, p]));
  const QUESTION_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));
  const QUESTION_GROUPS = [
    ["Q2", "Q3", "Q4"],
    ["Q5", "Q6", "Q7"],
    ["unselected_thoughts_v4", "unselected_comparison_v4"],
    ["fullness_1", "fullness_2", "fullness_3"],
    [
      "possessions_1",
      "possessions_2",
      "possessions_3",
      "possessions_4",
      "possessions_5",
    ],
    ["visual_crowding_v2", "visual_pleasing_v2", "visual_blurry_v2"],
  ];

  const logo = '<img class="logo" src="image/Logo.png" alt="Sprig">';
  function shell(title, body, button = "Next") {
    app.innerHTML = `<section class="page">${title ? `<h1${title === "About Sprig’s Visual Design" ? ' class="visual-design-title"' : ""}>${title}</h1>` : ""}<form>${body}<p class="error" role="alert" id="error"></p>${button ? `<button class="primary${button === "Next" ? " next-button" : ""}">${button === "Next" ? 'Next <span aria-hidden="true">→</span>' : button === "Enter Sprig" ? "<strong>Enter Sprig</strong>" : esc(button)}</button>` : ""}</form></section>`;
    const form = app.querySelector("form");
    if (s.pendingFinal) {
      form
        .querySelectorAll("input,textarea,select")
        .forEach((el) => (el.disabled = true));
      app.querySelector("#error").textContent =
        "Your submission still needs confirmation. Tap Retry submission to save it.";
      form.querySelector("button.primary").textContent = "Retry submission";
    }
    form.oninput = (e) => {
      if (s.pendingFinal) return;
      if (e.target.name) {
        s.answers[e.target.name] =
          e.target.type === "checkbox" ||
          ["invitationConfirmed", "experienceUnderstood"].includes(
            e.target.name,
          )
            ? e.target.checked
            : e.target.value;
        try {
          save();
        } catch {
          app.querySelector("#error").textContent =
            "Your answers could not be saved. Please check browser storage.";
        }
      }
    };
    let busy = false;
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (busy) return;
      try {
        if (s.page === 4) return;
        if (s.page === 0) {
          if (!s.answers.connectId?.trim()) {
            app.querySelector("#error").textContent =
              "Please enter your Connect ID.";
            return;
          }
          s.answers.connectId = link.ParticipantId || s.answers.connectId.trim();
          // Verify a real draft before exposing participants to the timed task.
          busy = true;
          const button = form.querySelector("button.primary");
          const input = form.querySelector("#connectId");
          input.readOnly = true;
          button.disabled = true;
          button.textContent = "Connecting…";
          const first = cloudJob();
          first.Record = sprigRecord({...s, page: 1}, PRODUCTS);
          localSave();
          try {
            await cloud.flush(first);
          } catch (error) {
            cloud.pending = null;
            busy = false;
            input.readOnly = !!link.ParticipantId;
            button.disabled = false;
            button.textContent = "Retry →";
            app.querySelector("#error").textContent =
              "We could not start your study session. Please check your connection and retry. If this continues, contact the researcher. " + (error.status || "");
            console.error("Study start failed",error.message);
            return;
          }
        }
        if (s.page === 1 && !s.introExpanded) {
          s.introExpanded = true;
          save();
          render();
          return;
        }
        if (s.page === 1 && !s.answers.invitationConfirmed) {
          app.querySelector("#error").textContent =
            "Please read the shopping introduction and tap Okay, I got it. before continuing.";
          return;
        }
        if (s.page === 5 && !s.answers.experienceUnderstood) {
          app.querySelector("#error").textContent =
            "Please select Okay, I got it. before continuing.";
          return;
        }
        if (s.page === 3) {
          if (!TASK_INFO.every((_, i) => s.answers["taskInfo" + i] === true)) {
            app.querySelector("#error").textContent =
              "Please check all four boxes to confirm that you have read and understood the instructions.";
            return;
          }
          if (Date.now() - s.instructionsStart < 15000) {
            app.querySelector("#error").textContent =
              "Please read the task instructions for at least 15 seconds before continuing.";
            return;
          }
          s.instructionsConfirmedAt = new Date().toISOString();
        }
        if (s.page === 12 && !s.pendingFinal) {
          const age = Number(s.answers.age);
          if (!Number.isInteger(age) || age < 18 || age > 100) {
            app.querySelector("#error").textContent = "Please enter a whole-number age between 18 and 100.";
            return;
          }
        }
        if (s.page === 12) {
          busy = true;
          const button = form.querySelector("button.primary");
          button.disabled = true;
          button.textContent = "Saving…";
          form
            .querySelectorAll("input,textarea,select")
            .forEach((el) => (el.disabled = true));
          try {
            await finishSurvey();
          } catch (error) {
            button.disabled = false;
            button.textContent = "Retry submission";
            app.querySelector("#error").textContent =
              "We could not confirm that your answers were saved. Keep this tab open. Check your connection and tap Retry submission.";
            app.querySelector("#error").textContent +=
              " Reason: " + error.message;
            window.sprigLastSaveError = {
              Message: error.message,
              Status: error.status || null,
              Code: error.code || null,
            };
            console.error("Study submission failed:", error.message);
          } finally {
            busy = false;
          }
          return;
        }
        if (s.page === 3) {
          busy = true;
          await prepareShopping(true);
          busy = false;
          return;
        }
        s.page++;
        save();
        render();
        window.scrollTo(0, 0);
      } catch {
        app.querySelector("#error").textContent =
          "Could not save your answers. Please try again.";
      }
    };
  }
  function field(name, label, type = "text", required = true) {
    return `<div class="field"><label for="${name}">${emphasize(label)}${required ? ' <span class="required">*</span>' : ""}</label>${type === "textarea" ? `<textarea id="${name}" name="${name}" ${required ? "required" : ""} maxlength="5000">${esc(s.answers[name])}</textarea>` : `<input id="${name}" name="${name}" type="${type}" ${name === "connectId" && link.ParticipantId ? "readonly" : ""} ${type === "number" ? (name === "age" ? 'min="18" max="100" step="1"' : 'min="0" step="1"') : ""} ${required ? "required" : ""} value="${esc(s.answers[name])}">`}</div>`;
  }
  const emphasize = (t) =>
    esc(t).replace(
      /4 minutes|mobile devices?|Connect ID|\$200|Enter Sprig|Task Info|indoor plants?|Add to Cart|60 seconds|Checkout|\b30\b/g,
      (m) => `<strong>${m}</strong>`,
    );
  const taskInfoText = (t) =>
    emphasize(t).replace(
      /^(Selection|Checkout|Preferences|Note)\./,
      "<strong>$1.</strong>",
    );
  const paragraphs = (a) => a.map((p) => `<p>${emphasize(p)}</p>`).join("");
  function confirmationQuestion(prompt, name, label, checked, id = name) {
    return `<fieldset class="question-card confirmation-card"><legend>${esc(prompt)} <span class="required" aria-hidden="true">*</span></legend><div class="question-body"><label class="acknowledgement-option"><input type="radio" required id="${id}" name="${name}" value="yes" ${checked ? "checked" : ""}><span>${esc(label)}</span></label></div></fieldset>`;
  }
  function rating(q) {
    return `<fieldset class="question-card"><legend>${esc(q.text)} <span class="required">*</span></legend><div class="question-body"><div class="anchors"><span>1 = ${esc(q.low)}</span><span>7 = ${esc(q.high)}</span></div><div class="scale">${Array.from({ length: 7 }, (_, i) => `<label class="rating"><input type="radio" required name="${q.id}" value="${i + 1}" ${String(s.answers[q.id]) === String(i + 1) ? "checked" : ""}><span>${i + 1}</span></label>`).join("")}</div></div></fieldset>`;
  }
  function render() {
    if (s.page === 0)
      shell(
        "General Instructions",
        paragraphs([
          "Thank you for participating in this survey!",
          "The survey takes about 4 minutes to complete. Please complete it using your mobile device. Careless answers will mislead our research, so please read all the directions and questions carefully before you provide your answers. Please do NOT work on other things during the study.",
          link.ParticipantId ? "Your Connect ID has been filled in automatically. If you are ready, tap Next to start." : "If you are ready, enter your Connect ID below and tap Next to start.",
        ]) + field("connectId", "Your Connect ID:"),
      );
    else if (s.page === 1) {
      shell(
        "Task Introduction",
        confirmationQuestion(
          "This survey is from Sprig, a plant shopping store that is preparing to launch in the U.S. Sprig specializes in succulents, offering more than 1,000 varieties for customers to grow at home or in the workplace. With its local delivery service, customers can have their plants delivered quickly to their doorstep.",
          "sprigUnderstood",
          "Okay, I understand that this survey is from Sprig, a plant shopping store.",
          s.introExpanded,
          "confirm-sprig",
        ) +
          (s.introExpanded
            ? ["Q14", "Q13"]
                .map((id) => rating(QUESTION_BY_ID.get(id)))
                .join("") +
              confirmationQuestion(
                INVITATION,
                "invitationConfirmed",
                "Okay, I got it.",
                s.answers.invitationConfirmed,
                "confirm-invitation",
              )
            : ""),
        s.introExpanded ? "Next" : null,
      );
      app.querySelector("#confirm-sprig").onchange = () => {
        if (!s.introExpanded) {
          s.introExpanded = true;
          s.answers.sprigUnderstood = "yes";
          save();
          render();
        }
      };
      if (s.introExpanded)
        app.querySelector("#confirm-invitation").onchange = () => {
          s.answers.invitationConfirmed = true;
          save();
          app.querySelector("#error").textContent = "";
        };
    } else if (s.page === 2) {
      s.page = 3;
      save();
      render();
      return;
    } else if (s.page === 3) {
      if (!s.instructionsStart) {
        s.instructionsStart = Date.now();
        save();
      }
      shell(
        "Shopping Task",
        `<div class="task-instructions">${paragraphs(TASK_SCENARIO)}</div>` +
          `<aside class="task-notes"><h2>Task Info</h2>${TASK_INFO.map((note, i) => `<label class="consent"><input type="checkbox" name="taskInfo${i}" ${s.answers["taskInfo" + i] === true ? "checked" : ""}><span>${taskInfoText(note)}</span></label>`).join("")}</aside>` +
          paragraphs([
            "If you agree to participate, please check all four boxes to confirm that you have read and understood the instructions. Then tap Enter Sprig to begin.",
          ]),
        "Enter Sprig",
      );
      tick();
    } else if (s.page === 4) {
      if (!shoppingAssetsReady) {
        prepareShopping(false);
        return;
      }
      shop();
    } else if (s.page === 5)
      shell(
        "Experience Survey",
        confirmationQuestion(
          "In this section, we would like to learn about your shopping experience on Sprig and how you feel afterward. Please read each question carefully and respond honestly.",
          "experienceUnderstood",
          "Okay, I got it.",
          s.answers.experienceUnderstood,
        ),
        "Next",
      );
    else if (s.page >= 6 && s.page <= 11) {
      const pre =
        s.page === 6
          ? "Thinking about your shopping experience on Sprig, please indicate how much you agree with the following statements."
          : s.page === 9 || s.page === 10
            ? "Please indicate the extent to which you agree with the following statements based on how you feel right now"
            : "";
      shell(
        s.page === 11 ? "About Sprig’s Visual Design" : "Experience Survey",
        (pre
          ? `<aside class="question-card scale-introduction"><p>${esc(pre.replace(/\.$/, ""))} (1 = Strongly disagree, 7 = Strongly agree).</p></aside>`
          : "") +
          QUESTION_GROUPS[s.page - 6]
            .map((id) => rating(QUESTION_BY_ID.get(id)))
            .join(""),
      );
    } else if (s.page === 12)
      shell(
        "About You",
        `<div class="field gender-field"><p class="field-label" id="gender-prompt">What is your gender? <span class="required">*</span></p><div class="radio-options" role="radiogroup" aria-labelledby="gender-prompt">${["Male", "Female", "Nonbinary/Other", "I prefer not to answer"].map((g, i) => `<label class="choice-option"><input type="radio" name="gender" value="${i + 1}" required ${s.answers.gender == i + 1 ? "checked" : ""}>${g}</label>`).join("")}</div></div>` +
          field("age", "What is your age?", "number") +
          field(
            "income",
            "What is your average monthly income before taxes (in $)?",
            "number",
          ) +
          field(
            "feedback",
            "Do you have any feedback about Sprig, or did you encounter any issues?",
            "textarea",
            false,
          ),
        "Finish",
      );
    else {
      if (!s.finalAck?.Finished) {
        s.page = 12;
        localSave();
        render();
        return;
      }
      app.innerHTML = `<section class="page completion"><h1>Thank you!</h1><p>You have completed the survey. Thank you for your participation.</p><p>Your completion code:</p><button type="button" class="primary code" id="copy-code" aria-label="Copy completion code A992F91650">A992F91650</button><p class="copy-hint">Tap to Copy</p><p class="copy-status" id="copy-status" role="status"></p></section>`;
      app.querySelector("#copy-code").onclick = async () => {
        const status = app.querySelector("#copy-status");
        try {
          await navigator.clipboard.writeText("A992F91650");
          status.textContent = "Code copied!";
        } catch {
          const input = document.createElement("textarea");
          input.value = "A992F91650";
          document.body.append(input);
          input.select();
          const copied = document.execCommand("copy");
          input.remove();
          status.textContent = copied
            ? "Code copied!"
            : "Please copy this code: A992F91650";
        }
      };
    }
  }
  let query = "",
    cartOpen = false;
  let shoppingAssetsReady = false,
    shoppingLoading = false;
  const imageLoader = new SprigImageLoader();
  async function prepareShopping(firstEntry) {
    if (shoppingLoading) return;
    shoppingLoading = true;
    scrollTracker.suspend();
    app.innerHTML = `<section class="shopping-loading" aria-labelledby="loading-title"><div class="loading-card"><div class="loading-brand"><img src="image/Logo.png" alt="Sprig" width="96" height="48" fetchpriority="high"></div><div class="loading-card-body"><span class="loading-ring" aria-hidden="true"></span><h1 id="loading-title">Loading Sprig…</h1><p role="status">We’re getting your recommendations ready.<br>Please wait a moment.</p><p class="error" id="loading-error" role="alert" hidden></p><button type="button" id="retry-images" class="primary" hidden>Try again</button></div></div></section>`;
    try {
      await imageLoader.all([
        ...PRODUCTS.map(productImage),
        "image/Banner.png?v=29",
        "image/Logo.png",
      ]);
      shoppingAssetsReady = true;
      if (firstEntry || !s.taskStart) s.taskStart = Date.now();
      s.page = 4;
      s.tab = "Home";
      save();
      shop();
      window.scrollTo(0, 0);
    } catch (error) {
      const message = app.querySelector("#loading-error");
      message.hidden = false;
      message.textContent = error.message;
      const retry = app.querySelector("#retry-images");
      retry.hidden = false;
      retry.onclick = () => prepareShopping(firstEntry);
    } finally {
      shoppingLoading = false;
    }
  }

  const productImage = (p) =>
    `image/optimized/${p.image.replace(/\.png$/, ".webp")}`;
  function card(p, index = 0) {
    let selected = s.selected.includes(p.sku);
    return `<article class="product"><div class="product-preview"><img class="product-photo" src="${productImage(p)}" alt="${esc(p.alt)}" width="360" height="360" loading="eager" decoding="async" fetchpriority="${index === 0 ? "high" : "auto"}"><img class="product-brand" src="image/Logo.png" alt="" aria-hidden="true"></div><div class="details"><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><footer><strong>$${Number(p.price).toFixed(2)}</strong><button data-sku="${p.sku}" aria-pressed="${selected}">${selected ? "Remove" : "Add to Cart"}</button></footer></div></article>`;
  }
  function cards() {
    return (
      s.order
        .map((id) => PRODUCT_BY_SKU.get(id))
        .filter((p) =>
          (p.name + " " + p.description)
            .toLowerCase()
            .includes(query.toLowerCase()),
        )
        .map(card)
        .join("") || "<p>No plants here yet.</p>"
    );
  }
  function cartContents() {
    return s.selected.length
      ? s.order
          .filter((id) => s.selected.includes(id))
          .map((id) => {
            const p = PRODUCT_BY_SKU.get(id);
            return `<article class="cart-item"><img src="${productImage(p)}" alt="${esc(p.alt)}"><div><h3>${esc(p.name)}</h3><span class="cart-price">$${Number(p.price).toFixed(2)}</span></div><button type="button" data-sku="${p.sku}" aria-label="Remove ${esc(p.name)} from cart">Remove</button></article>`;
          })
          .join("")
      : '<p class="empty-cart">Your cart is empty. Add a succulent to get started.</p>';
  }
  function cartIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h3l3 13h11l3-9H6"/><circle cx="9" cy="21" r="1"/><circle cx="19" cy="21" r="1"/></svg>';
  }

  const INVITATION =
    "Next, we’ll ask you to imagine a shopping scenario and try shopping on Sprig. Afterward, we’ll invite you to share your feedback on your shopping experience. Please complete the task according to the instructions.";
  const TASK_SCENARIO = [
    "Please read the following information carefully before you begin.",
    "Imagine you’ve recently started a new job and have your own office. To make the space more inviting, you’ve set aside $200 for office décor, including plants, artwork, and desk accessories.",
    "You decide to start by looking for some succulents. You visit Sprig, an online shopping store, which recommends 30 succulents based on your preferences for price, plant size, and other features.",
    "On the next page, please shop as you normally would, browsing Sprig’s recommendations and selecting the succulents you’d like to purchase for your office. You can spend up to $200. Any money you don’t spend is yours to keep.",
  ];
  const TASK_INFO = [
    "Selection. You can choose as many succulents as you’d like within your budget. Tap Add to Cart to select a plant and tap the same button again to remove it.",
    "Checkout. Please spend at least 60 seconds shopping. After that, you can tap Checkout whenever you’re ready to complete your purchase.",
    "Preferences. Please choose what you would genuinely want to buy. After checkout, we’ll ask you a few questions about your choices and shopping experience.",
    "Note. You can review these instructions at any time while shopping by tapping Task Info in the upper-right corner of the screen.",
  ];
  const totalCents = () =>
    s.selected.reduce(
      (sum, id) => sum + Math.round(Number(PRODUCT_BY_SKU.get(id).price) * 100),
      0,
    );
  function taskInfo() {
    scrollTracker.pause();
    const dialog = app.querySelector("#task-dialog");
    dialog.showModal();
    dialog.focus({ preventScroll: true });
    dialog.scrollTop = 0;
  }
  function shop() {
    scrollTracker.suspend();
    s.tab = "Home";
    app.innerHTML = `<header class="top">${logo}<input type="search" aria-label="Search plants" placeholder="Search plants" value="${esc(query)}"><button type="button" id="task-info">Task Info</button></header><div class="search-actions" ${query ? "" : "hidden"}><button type="button" id="close-search">Close</button></div><img class="banner" src="image/Banner.png?v=29" width="2172" height="181" alt="Sprig indoor plants"><section class="shopping-guidance" aria-labelledby="shopping-prompt"><h2 id="shopping-prompt">Which succulents would you like to buy?</h2><p>Tap <strong>Add to Cart</strong> to select as many as you’d like!</p></section><hr class="catalog-divider"><div class="scroll-cue" aria-hidden="true"><span>Scroll</span><span>↓</span></div><section class="catalog ${s.condition}"><div id="products">${cards()}</div></section><p class="shop-error" id="shop-error" role="alert" hidden></p><nav class="purchase-bar" aria-label="Shopping cart and checkout"><section id="cart-drawer" class="cart-drawer" aria-labelledby="cart-title" ${cartOpen ? "" : "hidden"}><header><h2 id="cart-title">My Cart (${s.selected.length})</h2><button type="button" id="close-cart">Close</button></header><div class="cart-items">${cartContents()}</div></section><button type="button" id="open-cart" aria-controls="cart-drawer" aria-expanded="${cartOpen}" aria-label="Open cart, ${s.selected.length} items, $${(totalCents() / 100).toFixed(2)}">${cartIcon()}<span><strong>$${(totalCents() / 100).toFixed(2)}</strong><small>${s.selected.length} item${s.selected.length === 1 ? "" : "s"}</small></span></button><div class="buy-area"><button class="primary" id="purchase" disabled>Checkout</button></div><p class="checkout-guidance">When you’re ready, tap Checkout to complete your purchase.</p></nav><dialog id="task-dialog" aria-labelledby="task-title" tabindex="-1"><h2 id="task-title">Task Info</h2>${paragraphs([TASK_SCENARIO[TASK_SCENARIO.length - 1].replace("On the next page, please", "Please")])}<ol>${TASK_INFO.slice(
      0,
      3,
    )
      .map((note) => `<li>${taskInfoText(note)}</li>`)
      .join(
        "",
      )}</ol><button type="button" class="primary" id="close-task">Close</button></dialog>`;
    app.querySelector("#task-info").onclick = taskInfo;
    const dialog = app.querySelector("#task-dialog");
    app.querySelector("#close-task").onclick = () => dialog.close();
    dialog.onclick = (e) => {
      if (e.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          dialog.close();
      }
    };
    const search = app.querySelector("input"),
      actions = app.querySelector(".search-actions");
    search.onfocus = () => {
      actions.hidden = false;
    };
    app.querySelector("#close-search").onclick = () => {
      scrollTracker.suspend();
      scrollTracker.resumeAfterLayout();
      query = "";
      search.value = "";
      search.blur();
      actions.hidden = true;
      app.querySelector("#products").innerHTML = cards();
    };
    search.oninput = (e) => {
      scrollTracker.suspend();
      scrollTracker.resumeAfterLayout();
      actions.hidden = false;
      query = e.target.value;
      app.querySelector("#products").innerHTML = cards();
    };
    const toggleCart = (open) => {
      scrollTracker.pause();
      cartOpen = open;
      app.querySelector("#cart-drawer").hidden = !open;
      app
        .querySelector("#open-cart")
        .setAttribute("aria-expanded", String(open));
    };
    app.querySelector("#open-cart").onclick = () => toggleCart(!cartOpen);
    app.querySelector("#close-cart").onclick = () => {
      toggleCart(false);
      app.querySelector("#open-cart").focus({ preventScroll: true });
    };
    app.querySelector("#cart-drawer").onkeydown = (e) => {
      if (e.key === "Escape") {
        toggleCart(false);
        app.querySelector("#open-cart").focus({ preventScroll: true });
      }
    };
    const toggleProduct = (e) => {
      const b = e.target.closest("[data-sku]");
      if (!b) return;
      const id = b.dataset.sku;
      if (s.selected.includes(id))
        s.selected = s.selected.filter((x) => x !== id);
      else {
        const price = Math.round(Number(PRODUCT_BY_SKU.get(id).price) * 100);
        if (totalCents() + price > 20000) {
          const error = app.querySelector("#shop-error");
          error.hidden = false;
          error.textContent =
            "This plant would exceed your $200 budget. Please remove another plant before adding it.";
          return;
        }
        s.selected.push(id);
      }
      s.events.push({
        sku: id,
        selected: s.selected.includes(id),
        elapsedMs: Date.now() - s.taskStart,
      });
      save();
      const y = window.scrollY;
      shop();
      window.scrollTo(0, y);
    };
    app.querySelector("#products").onclick = toggleProduct;
    app.querySelector(".cart-items").onclick = toggleProduct;
    app.querySelector("#purchase").onclick = () => {
      if (
        Date.now() - s.taskStart < 60000 ||
        !s.selected.length ||
        totalCents() > 20000
      )
        return;
      scrollTracker.finish();
      s.purchaseTotal = totalCents() / 100;
      s.purchasedAt = new Date().toISOString();
      s.shoppingDurationSeconds = (Date.parse(s.purchasedAt) - s.taskStart) / 1000;
      s.page = 5;
      save();
      render();
      window.scrollTo(0, 0);
    };
    tick();
    scrollTracker.resumeAfterLayout();
  }
  function tick() {
    if (s.page === 3) {
      const remaining = Math.max(
        0,
        Math.ceil((15000 - (Date.now() - s.instructionsStart)) / 1000),
      );
      const button = app.querySelector("form>.primary");
      if (button) {
        button.innerHTML = remaining
          ? `<strong>Enter Sprig</strong> (${remaining}s)`
          : "<strong>Enter Sprig</strong>";
        button.setAttribute("aria-disabled", String(remaining > 0));
      }
      return;
    }
    if (s.page !== 4) return;
    const remaining = Math.max(
      0,
      Math.ceil((60000 - (Date.now() - s.taskStart)) / 1000),
    );
    const button = app.querySelector("#purchase");
    if (!button) return;
    button.disabled =
      remaining > 0 || s.selected.length === 0 || totalCents() > 20000;
    button.textContent = remaining ? `Checkout (${remaining}s)` : "Checkout";
  }
  const scrollTracker = new SprigScrollTracker({
    state: () => s,
    persist: save,
    root: () => document.scrollingElement || document.documentElement,
    allowed: () =>
      s.page === 4 &&
      !cartOpen &&
      !query &&
      !document.hidden &&
      !app.querySelector("#task-dialog")?.open &&
      (!window.visualViewport ||
        Math.abs(window.visualViewport.scale - 1) < 0.01),
  });
  scrollTracker.bind();
  // Researcher export; no additional controls or messages are shown to participants.
  window.sprigExportData = () => {
    scrollTracker.flush();
    return { ...sprigRecord(s, PRODUCTS), Events: sprigEvents(s) };
  };
  cloud = new SprigCloud({
    config: SPRIG_SUPABASE,
    storage: sessionStorage,
    storageKey: KEY + ":auth",
  });
  window.addEventListener("online", () => {
    if (s.page > 0 && !s.pendingFinal && !s.finalAck) cloud.drain().catch(() => {});
  });
  setInterval(() => {
    if (s.page > 0 && !s.pendingFinal && !s.finalAck && cloud.pending)
      cloud.drain().catch(() => {});
  }, 10000);
  save();
  render();
  setInterval(tick, 500);
})();
