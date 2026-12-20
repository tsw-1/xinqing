(function () {
  "use strict";

  const site = {
    name: "心晴",
    tagline: "海外华人的心身健康科普站",
    description:
      "心晴是一个面向海外华人的公益性心身健康科普平台：分享有依据的心身健康知识，提供匿名在线心理自评与求助资源，答案不上传、不保存。",
    reviewedAt: "2026-12-20"
  };

  const categories = [
    {
      slug: "emotion",
      name: "情绪照顾",
      short: "情绪",
      tone: "peach",
      description: "理解情绪，练习温柔地照顾自己。"
    },
    {
      slug: "anxiety",
      name: "焦虑",
      short: "焦虑",
      tone: "blue",
      description: "认识身体的警报，找到安放担忧的方法。"
    },
    {
      slug: "sleep",
      name: "睡眠",
      short: "睡眠",
      tone: "lilac",
      description: "从日常习惯开始，把睡眠还给身体。"
    },
    {
      slug: "stress",
      name: "压力",
      short: "压力",
      tone: "sage",
      description: "分辨能改变的事，给生活留一点余地。"
    },
    {
      slug: "support",
      name: "求助与支持",
      short: "求助",
      tone: "sun",
      description: "知道何时求助，也学习如何陪伴他人。"
    }
  ];

  const articles = [
    {
      slug: "when-feeling-low",
      title: "情绪低落时，可以先做的三件小事",
      category: "emotion",
      tone: "peach",
      coverWord: "停靠",
      coverIcon: "sun",
      excerpt: "不必急着好起来。先做一点很小的事，给自己一个可以停靠的地方。",
      date: "2026-12-16",
      readMinutes: 5,
      author: "小兰姐团队",
      content: `
        <p class="article-lead">每个人都会有情绪低落的时刻。它可能来自疲惫、失落、压力，也可能没有明确原因。先别急着责怪自己“不够积极”，你可以从一些很小的事开始。</p>

        <h2>1. 先允许自己“状态不好”</h2>
        <p>情绪低落时，我们很容易对自己说：“我应该更坚强一点。”但情绪本身并不是需要被打败的敌人。试着把“我怎么这么没用”换成“我现在确实不太好受”，给自己一点空间。承认难受，不等于向困难投降。</p>
        <p>如果暂时没有力气做大事，也没关系。先完成一件最小的事：喝一杯水、拉开窗帘、洗把脸，或者只是从床上坐起来。行动不必很大，能让你感到“我还在照顾自己”就够了。</p>

        <h2>2. 和身体重新建立一点联系</h2>
        <p>情绪会影响身体，身体状态也会影响情绪。规律吃饭、尽量保持固定的起床时间、在白天到户外走一小段路，都是温和的支持。你不需要立刻变得精力充沛，只要让身体收到一个信号：我在照顾你。</p>
        <div class="callout callout--tip">
          <span class="callout-label">一个小练习</span>
          <p>把一只手轻轻放在胸口，慢慢呼吸几次，感受手掌的温度。如果这让你不舒服，就停下来，看看窗外的树，或者摸摸身边柔软的织物。选择让你觉得安全的方式。</p>
        </div>

        <h2>3. 把感受告诉一个可信任的人</h2>
        <p>不需要组织一段完美的倾诉。一句“我最近有点累，想找你聊两句”就可以开始。面对面、电话或信息都可以。如果暂时不想找认识的人，也可以写下此刻的感受，或者联系专业的倾听与心理支持服务。</p>

        <h2>什么时候需要更多帮助？</h2>
        <p>如果情绪低落、提不起兴趣或觉得没有希望，几乎每天出现并持续两周以上，或者已经明显影响你的睡眠、饮食、学习、工作和人际关系，建议让医生或心理专业人士评估。如果你出现伤害自己的念头，请立刻联系当地的危机求助热线或急救服务，不要独自承受。</p>
        <p>情绪会有起伏，这不代表你做错了什么。慢一点，也是一种前进。</p>
      `
    },
    {
      slug: "sleep-habits",
      title: "睡不好时，先调整这几件小事",
      category: "sleep",
      tone: "lilac",
      coverWord: "安睡",
      coverIcon: "moon",
      excerpt: "睡眠不是靠“努力睡着”完成的。比起逼自己入睡，规律和放松更重要。",
      date: "2026-12-12",
      readMinutes: 5,
      author: "小兰姐团队",
      content: `
        <p class="article-lead">睡眠不是一项需要努力完成的任务。越想“赶紧睡着”，大脑有时反而越清醒。与其和失眠较劲，不如先检查几个日常习惯。</p>

        <h2>把“床”还给睡眠</h2>
        <p>只在困了的时候上床；如果躺了约 20 分钟仍很清醒，可以起身离开卧室，到光线较暗的地方做点安静、不刺激的事，等有睡意再回去。这样是在帮助大脑重新建立“床＝睡觉”的联系。尽量不在床上刷手机、处理工作或反复看时间。</p>

        <h2>固定起床时间，比强迫入睡更重要</h2>
        <p>尽量每天在相近的时间起床，包括周末。前一晚没睡好时，第二天也尽量按原时间起床，夜里会更容易积累睡意。白天适量接触自然光、活动身体；午睡如果影响晚上入睡，可以缩短或提前。</p>
        <div class="callout callout--tip">
          <span class="callout-label">睡前 1 小时</span>
          <p>把明亮的屏幕、工作消息和激烈讨论放远一点。可以换成调暗灯光、洗漱、听舒缓音乐、写下明天要做的事，给大脑一个“可以收工了”的提示。</p>
        </div>

        <h2>留意咖啡因和酒精</h2>
        <p>咖啡、浓茶、部分能量饮料中的咖啡因可能在体内停留数小时，下午和晚上尽量少摄入。酒精会让人犯困，却会干扰后半夜的睡眠，并不是睡眠的帮助者。也不建议自行服用助眠药物，如有需要请先咨询医生或药师。</p>

        <h2>什么时候该看医生？</h2>
        <p>偶尔一两晚睡不好很常见。如果睡不好每周出现多次、持续较长时间，并且明显影响白天情绪、注意力、工作或安全，建议专业评估。若打鼾很响、被憋醒、白天异常嗜睡，或情绪持续低落，也应告诉医生，排查其他原因。</p>
      `
    },
    {
      slug: "anxiety-body-alarm",
      title: "焦虑来临时，认识身体的“警报系统”",
      category: "anxiety",
      tone: "blue",
      coverWord: "警报",
      coverIcon: "wind",
      excerpt: "心跳加快、手心出汗，并不等于你“不够坚强”。这是身体在试图保护你。",
      date: "2026-12-10",
      readMinutes: 5,
      author: "小兰姐团队",
      content: `
        <p class="article-lead">心跳加快、呼吸变浅、手心出汗……焦虑来临时，身体的变化常常比想法更先被注意到。这些反应并不说明你“太脆弱”，它们来自身体古老的保护机制。</p>

        <h2>焦虑，是身体在保护你</h2>
        <p>当大脑感觉到威胁，身体会自动进入“战或逃”的准备状态：心跳加快、肌肉紧绷、注意力变窄。问题是，当代的“威胁”常常是一条没回的消息、一场考试或对未来的担忧，身体却仍然拉响了警报。</p>
        <p>所以，焦虑时的心慌、出汗、手抖并不是你的错。它们只是身体在说：“我很在意这件事，我需要支持。”</p>

        <h2>先让身体收到“现在安全”的信号</h2>
        <p>在焦虑升高的那一刻，讲道理往往不太管用。可以先从身体入手：把双脚稳稳踩在地上，感受地面的支撑；环顾四周，慢慢说出你看到的五样东西；用比平常稍长的呼气，比如吸气 4 秒、呼气 6 秒，做几次之后恢复自然的呼吸。</p>
        <div class="callout callout--tip">
          <span class="callout-label">如果中途更不舒服</span>
          <p>可以停下来，改用看看周围的颜色、握住一杯温水、听一段熟悉的声音等更温和的方式。没有哪一种方法适合所有人。</p>
        </div>

        <h2>给担忧留一个位置，而不是被它推着走</h2>
        <p>试着把“如果……怎么办”的念头写下来，然后分开看：哪些是现在能做的，哪些是暂时无法控制的。对能做的部分，只选一个很小的下一步；对暂时无法控制的，允许它先待在那里。这不是逃避，而是让注意力回到当下。</p>
        <p>减少反复搜索令人不安的信息、规律作息、保持适量运动，也有助于降低整体的焦虑水平。</p>

        <h2>什么时候值得寻求专业帮助？</h2>
        <p>如果焦虑持续数周，明显影响睡眠、学习、工作或社交，出现频繁的惊恐发作，或者你开始回避越来越多原本会做的事情，建议咨询医生或心理专业人士。焦虑困扰是可以被评估和治疗的，不必等到“撑不住”才求助。</p>
      `
    },
    {
      slug: "loneliness-abroad",
      title: "身在海外，孤独感来了怎么办",
      category: "emotion",
      tone: "peach",
      coverWord: "连接",
      coverIcon: "globe",
      excerpt: "语言、时差、圈子重建……适应新环境需要时间。孤独不是你的错。",
      date: "2026-12-06",
      readMinutes: 5,
      author: "小兰姐团队",
      content: `
        <p class="article-lead">到了新的国家，生活像是在重新学一遍：语言、规则、节奏、人际关系。即使身边有人，也可能觉得没人真正懂自己。孤独感是一种很普通的感受，不是你不够好，也不是你不够努力。</p>

        <h2>孤独感从哪里来？</h2>
        <p>离开熟悉的环境后，原本自然存在的支持网络突然消失；语言和文化差异让表达自己变得更费力；学业、工作、身份和家庭责任又常常同时压来。这些都会增加适应的负担。如果再加上时差、缺少稳定的社交圈，孤独就更容易出现。</p>

        <h2>从小而稳定的连接开始</h2>
        <p>不必强迫自己立刻交到很多朋友。可以从“频率比强度更重要”的联系开始：固定给家人或老朋友发一条消息，约同学喝一次咖啡，参加一个兴趣小组，和邻居打个招呼。住在同一个城市的人，也可以一起买菜、散步或自习。</p>
        <p>如果你因语言而犯怵，可以先参加不依赖流利表达的活动，比如运动、做饭、志愿服务或艺术活动。你不需要先“变得很外向”，才值得被接纳。</p>

        <h2>照顾孤独时的自己</h2>
        <p>给情绪留一点空间，不要急着用忙碌或刷手机把它盖过去。写下此刻的需求：是想被理解、想有人陪，还是需要实际帮助？这能帮你更具体地告诉别人你需要什么。同时，保持规律作息和白天出门接触阳光，也会让状态更稳一点。</p>
        <div class="callout callout--tip">
          <span class="callout-label">如果孤独持续了很久</span>
          <p>长期孤独会悄悄消耗人的能量和自信。如果它持续影响你的睡眠、学习和生活，或让你感到绝望、不想活，请和医生、心理咨询师或危机热线聊聊。寻求支持不是软弱，而是你在努力照顾自己。</p>
        </div>
      `
    },
    {
      slug: "stress-simplify",
      title: "压力大的时候，给生活做一次“减法”",
      category: "stress",
      tone: "sage",
      coverWord: "减法",
      coverIcon: "layers",
      excerpt: "当所有事情都很重要时，试着先分清：什么现在必须做，什么可以晚一点。",
      date: "2026-12-04",
      readMinutes: 5,
      author: "小兰姐团队",
      content: `
        <p class="article-lead">压力并不总是坏事。适度的压力能帮我们集中精力、应对挑战；但当压力像背景音乐一样一直响着，身体和情绪就可能被慢慢耗空。感到累，不代表你做得不够多，可能只是你需要重新分配力气。</p>

        <h2>把“所有事”写下来，再分三类</h2>
        <p>当脑子里塞满任务时，把它们全部写到纸上。然后在每件事旁边标上：现在必须做、可以晚一点、可以放下或请人帮忙。你不需要一次解决全部，只要选出今天最重要的一件小事。</p>

        <h2>把注意力放在可以影响的部分</h2>
        <p>有些压力来自我们无法控制的事情：别人的态度、结果、遥远的不确定性。试着问自己：“这件事里，哪一小部分是我能影响的？”把精力从反复担忧，移到那个小小的行动上。其余的部分，允许自己暂时放下。</p>

        <h2>给身体和精神都留一点恢复时间</h2>
        <p>恢复不等于“什么都不做”。哪怕每天 10 分钟的散步、拉伸、听音乐，或和信任的人说说话，都能给紧绷的神经系统一个缓冲。尽量保持规律的吃饭、睡眠和活动，减少用酒精或大量甜食来“解压”。</p>
        <div class="callout callout--tip">
          <span class="callout-label">试着换一种说法</span>
          <p>把“我必须把每件事都做好”换成“现在，我先做好眼前这一步”。这不是降低标准，而是给自己一个更可持续的节奏。</p>
        </div>

        <h2>何时该寻求帮助</h2>
        <p>如果压力已经让你持续失眠、心慌、情绪低落、容易发火，或者开始回避工作、社交和日常生活，甚至出现伤害自己的想法，请尽快联系医生、心理专业人士或危机支持服务。你不需要等到完全撑不住才求助。</p>
      `
    },
    {
      slug: "support-a-friend",
      title: "怎样陪伴一个情绪低落的朋友？",
      category: "support",
      tone: "sun",
      coverWord: "倾听",
      coverIcon: "chat",
      excerpt: "很多时候，对方需要的不是一句“想开点”，而是被听见、被认真对待。",
      date: "2026-12-02",
      readMinutes: 4,
      author: "小兰姐团队",
      content: `
        <p class="article-lead">当重要的人情绪低落，我们常常会着急、心疼，想立刻给出解决办法。但很多时候，对方首先需要的不是一句“想开点”，而是被听见、被认真对待。</p>

        <h2>先听，不急着给建议</h2>
        <p>找一个安静、不被打断的时间，试着多听少说。可以用这样的话开场：“我注意到你最近好像不太开心，如果你愿意，我想听听。”对方沉默也不必追问。你可以回应他的感受，而不是马上反驳：“你是不是想太多了”“别人比你更难”。</p>

        <h2>可以直接问对方是否有自伤念头</h2>
        <p>如果你担心，直接、平静地问：“你有没有想过伤害自己？”可靠的研究和临床经验表明，询问并不会把这种想法“种”进对方心里，反而可能给对方一个开口的机会。不要承诺为可能危及生命的事情保密，也不要答应独自承担一切。</p>

        <h2>陪伴，同时连接专业支持</h2>
        <p>你可以鼓励并帮助对方联系医生、心理专业人士或危机热线，陪他一起打电话、预约或前往就诊。如果对方有立即的危险，不要让他独处，尽快联系当地急救服务或陪同前往急诊。</p>
        <div class="callout callout--tip">
          <span class="callout-label">也要照顾好自己</span>
          <p>陪伴别人需要力气。你不需要成为对方的治疗师。保持自己的休息、支持和边界；如果你也感到承受不住，请向可信任的人或专业人士求助。</p>
        </div>

        <h2>不需要完美的话</h2>
        <p>“我在。”“听起来真的很难。”“你想让我怎么陪你？”有时，这些简单的话比任何建议都更有力量。</p>
      `
    },
    {
      slug: "insomnia-when-to-seek-help",
      title: "失眠多久需要看医生？留意三个信号",
      category: "sleep",
      tone: "lilac",
      coverWord: "夜醒",
      coverIcon: "clock",
      excerpt: "偶尔睡不好很常见。持续时间、白天的感受和受影响的程度，是更值得留意的线索。",
      date: "2026-11-28",
      readMinutes: 6,
      author: "小兰姐团队",
      content: `
        <p class="article-lead">“昨晚又没睡好”几乎是每个人都说过的话。但偶尔失眠和需要专业帮助的失眠，不是一回事。与其只盯着睡了几个小时，不如留意下面三个信号。</p>

        <h2>信号一：频率和持续时间</h2>
        <p>入睡困难、夜里频繁醒来、很早醒来且无法再睡……如果这些情况每周至少三个晚上，持续三个月或更久，就是慢性失眠常见的评估线索。即使还没有这么久，只要困扰明显，也可以先和医生谈谈。</p>

        <h2>信号二：白天是否受到影响</h2>
        <p>睡眠问题不只是夜间的事。白天是否疲惫、注意力难以集中、容易发脾气、工作学习出错、开车时打瞌睡？这些“白天功能受影响”的情况，是判断是否需要帮助的重要部分。</p>

        <h2>信号三：是否开始为了睡觉而焦虑</h2>
        <p>当“今晚必须睡着”变成一种压力，我们可能越来越早上床、白天补觉、反复看时间，结果反而打乱了睡眠节律。如果你发现自己开始害怕夜晚、害怕睡不够，或者靠酒精、自行加量服药来应对，也值得告诉专业人士。</p>

        <h2>专业人员会怎么帮？</h2>
        <p>医生或心理专业人士会先了解你的睡眠情况、用药、身体状况和情绪状态，必要时排查其他睡眠问题。对于成人慢性失眠，失眠的认知行为治疗（CBT-I）是常用的首选方法之一，通常包括睡眠习惯调整、认知调整和行为训练。是否需要药物、如何使用，应由医生评估后决定，不建议自行购买或长期服用。</p>
        <div class="callout callout--tip">
          <span class="callout-label">就医前可以准备</span>
          <p>记下几天的入睡时间、醒来次数、早上起床时间、白天困倦程度，以及最近的压力事件、咖啡因和酒精摄入。这些信息能帮助专业人员更快了解你。</p>
        </div>
      `
    },
    {
      slug: "when-to-seek-help",
      title: "什么时候该寻求专业帮助？",
      category: "support",
      tone: "sun",
      coverWord: "求助",
      coverIcon: "compass",
      excerpt: "寻求帮助不是“撑不住了”，而是你开始认真对待自己的需要。",
      date: "2026-11-20",
      readMinutes: 6,
      author: "小兰姐团队",
      content: `
        <p class="article-lead">很多人会问：“我这种情况，需要看心理医生吗？”没有一个分数能替你回答，但有些信号值得认真对待。寻求帮助不是“撑不住了”的标志，而是你开始认真对待自己的需要。</p>

        <h2>这些时候，建议考虑专业支持</h2>
        <ul>
          <li>情绪困扰持续数周，例如持续低落、焦虑、易怒，或大部分时间都提不起兴趣。</li>
          <li>睡眠、食欲、精力、注意力出现明显变化，持续时间较长。</li>
          <li>难以应付学习、工作、家庭或人际关系，或开始明显回避原本的日常。</li>
          <li>出现伤害自己或他人的想法，或行为变得冲动、失控。</li>
          <li>经历重大丧失、创伤、暴力，或难以停止使用酒精、药物来缓解情绪。</li>
        </ul>
        <p>如果出现伤害自己的念头，请不要等待。立即联系当地的危机热线、急救服务，或到最近的急诊室求助。</p>

        <h2>可以找谁？</h2>
        <p>不同国家的医疗体系不同。常见的选择包括：全科医生或家庭医生（可帮助评估、转介）、持有当地执业资格的心理咨询师或心理治疗师、精神科医生（可评估是否需要药物治疗）。如果你不确定从哪里开始，可以先预约全科医生，说明你的情绪和身体感受。</p>

        <h2>第一次咨询会发生什么？</h2>
        <p>专业人员通常会问你最近遇到了什么、症状持续多久、对日常生活的影响、睡眠和身体状况、既往经历，以及你希望得到什么帮助。你可以提前写下想问的问题，例如资质、治疗方式、费用、保密范围和取消政策。你也有权选择让自己感到尊重和安全的专业人士。</p>
        <div class="callout callout--tip">
          <span class="callout-label">不知道怎么说？</span>
          <p>可以从一句简单的话开始：“我最近状态不太好，不知道可以怎么处理，想请你帮我看看。”不需要把一切准备好才去求助。</p>
        </div>
      `
    }
  ];

  const phqFamilySource = {
    organization: "PHQ Screeners（Pfizer 支持维护）",
    officialUrl: "https://www.phqscreeners.com/",
    licenseNote:
      "PHQ Screeners 官网说明：PHQ 与 GAD-7 筛查量表及翻译版本可下载，复制、翻译、展示或分发无需另行许可，具体条款以官网为准。本站中文题目由官方繁体中文版转换为简体字；正式临床或科研用途请确认对应的语言版本与常模。"
  };

  const phqChineseSource = {
    label: "PHQ-9 官方繁体中文版（台湾）",
    url: "https://www.phqscreeners.com/images/sites/g/files/g10060481/f/201412/PHQ9_Traditional%20Chinese%20for%20Taiwan.pdf",
    note: "条目与选项根据 PHQ Screeners 官方繁体中文版仅转换为简体字，并对个别标点作规范化处理。"
  };

  const gadChineseSource = {
    label: "GAD-7 官方繁体中文版（香港）",
    url: "https://www.phqscreeners.com/images/sites/g/files/g10060481/f/201412/GAD7_Traditional%20Chinese%20for%20Hong%20Kong.pdf",
    note: "条目与选项根据 PHQ Screeners 官方繁体中文版仅转换为简体字，并对个别标点、用字作规范化处理。"
  };

  const scales = [
    {
      slug: "phq-9",
      code: "PHQ-9",
      name: "抑郁筛查量表",
      fullName: "Patient Health Questionnaire-9",
      category: "抑郁症状",
      tone: "peach",
      coverIcon: "sun",
      summary:
        "国际常用的抑郁症状自评工具，帮助你了解过去两周在情绪、兴趣、精力等方面的困扰程度。",
      items: 9,
      time: "约 3 分钟",
      recall: "过去两周",
      audience: "成人自评",
      kind: "症状筛查",
      prompt: "在过去两个星期，有多少时候您受到以下任何问题所困扰？",
      options: [
        { value: 0, label: "完全没有" },
        { value: 1, label: "几天" },
        { value: 2, label: "一半以上的天数" },
        { value: 3, label: "几乎每天" }
      ],
      questions: [
        "做事时提不起劲或没有乐趣",
        "感到心情低落、沮丧或绝望",
        "入睡困难、睡不安稳或睡眠过多",
        "感觉疲倦或没有活力",
        "食欲不振或吃太多",
        "觉得自己很糟——或觉得自己很失败，或让自己或家人失望",
        "对事物专注有困难，例如阅读报纸或看电视时",
        "动作或说话速度缓慢到别人已经察觉，或正好相反——烦躁或坐立不安、动来动去的情况更胜于平常",
        "有不如死掉或用某种方式伤害自己的念头"
      ],
      riskItemIndex: 8,
      chineseSource: phqChineseSource,
      intro: [
        "PHQ-9 是 Patient Health Questionnaire-9 的缩写，中文常译为“患者健康问卷-9项”。它询问在过去两周里，你有多少天受到情绪低落、兴趣减退、睡眠、精力、注意力等方面问题的困扰。",
        "它是一个筛查工具，不是考试，也不是诊断。分数可以帮助你更具体地描述自己的状态，但最终判断需要专业人员结合你的完整情况来做。"
      ],
      helps: [
        "了解最近两周抑郁相关症状的总体困扰程度",
        "作为是否需要进一步专业评估的参考",
        "在专业机构中用于随访症状变化"
      ],
      limits: [
        "不能仅凭分数诊断抑郁症",
        "不能说明症状的原因，也不能替代医生面谈",
        "无法覆盖所有情况；分数低也不代表一定没有问题"
      ],
      scoring: [
        "9 个条目分别按 0–3 分计分，总分范围为 0–27 分。分数越高，提示过去两周的抑郁症状负担可能越重。",
        "下面的分级是常用的筛查参考，不是诊断标准。"
      ],
      zonesKind: "severity",
      zones: [
        { range: "0–4", label: "无或极轻", tone: "mint" },
        { range: "5–9", label: "轻度", tone: "sage" },
        { range: "10–14", label: "中度", tone: "sun" },
        { range: "15–19", label: "中重度", tone: "peach" },
        { range: "20–27", label: "重度", tone: "rose" }
      ],
      scoringNote:
        "无论总分多少，第 9 题涉及的自伤或自杀想法都值得特别关注。如果出现这类念头，请尽快联系专业人员或当地危机支持服务，不要独自承担。",
      tips: [
        "按过去两周的实际感受作答，而不是你希望自己成为的样子。",
        "回忆最近两周内每种感受出现的天数，不必纠结于某一天。",
        "如果某道题让你感到不适，可以暂停，先做几次缓慢呼吸。",
        "结果不是标签。它只是此刻的一个切面，不能定义你是谁。"
      ],
      citation:
        "Kroenke K, Spitzer RL, Williams JBW. The PHQ-9: Validity of a Brief Depression Severity Measure. Journal of General Internal Medicine. 2001;16(9):606–613.",
      developers: "Robert L. Spitzer、Janet B. W. Williams、Kurt Kroenke 等",
      source: phqFamilySource
    },
    {
      slug: "gad-7",
      code: "GAD-7",
      name: "焦虑筛查量表",
      fullName: "Generalized Anxiety Disorder-7",
      category: "焦虑症状",
      tone: "blue",
      coverIcon: "wind",
      summary:
        "常用的焦虑症状自评工具，询问过去两周紧张、担忧、难以放松等方面的困扰。",
      items: 7,
      time: "约 2 分钟",
      recall: "过去两周",
      audience: "成人自评",
      kind: "症状筛查",
      prompt: "在过去两个星期，你有多经常受到以下问题的困扰？",
      options: [
        { value: 0, label: "完全没有" },
        { value: 1, label: "几天" },
        { value: 2, label: "超过一半或以上的天数" },
        { value: 3, label: "近乎每天" }
      ],
      questions: [
        "感到紧张、不安或烦躁",
        "无法停止或控制忧虑",
        "过分忧虑不同的事情",
        "难以放松",
        "心绪不宁以至坐立不安",
        "容易心烦或易怒",
        "感到害怕，就像要发生可怕的事情"
      ],
      chineseSource: gadChineseSource,
      intro: [
        "GAD-7 是 Generalized Anxiety Disorder-7 的缩写，中文常译为“广泛性焦虑障碍量表-7项”或“广泛性焦虑量表”。它询问过去两周内，你有多少天受到紧张、担忧、难以放松、烦躁等问题的困扰。",
        "GAD-7 可以帮助梳理焦虑症状的轻重，但不能代替专业评估，也不能区分不同类型的焦虑困扰。"
      ],
      helps: [
        "了解最近两周焦虑相关症状的总体困扰程度",
        "作为是否需要进一步专业评估的参考",
        "在专业机构中用于随访症状变化"
      ],
      limits: [
        "不能仅凭分数诊断焦虑障碍",
        "不能区分担忧的具体来源或其他类型的焦虑困扰",
        "甲状腺问题、咖啡因、部分药物或睡眠不足也可能引起类似感受，需要专业评估"
      ],
      scoring: [
        "7 个条目分别按 0–3 分计分，总分范围为 0–21 分。分数越高，提示过去两周的焦虑症状负担可能越重。",
        "下面的分级是常用的筛查参考，不是诊断标准。"
      ],
      zonesKind: "severity",
      zones: [
        { range: "0–4", label: "无或极轻", tone: "mint" },
        { range: "5–9", label: "轻度", tone: "sage" },
        { range: "10–14", label: "中度", tone: "sun" },
        { range: "15–21", label: "重度", tone: "rose" }
      ],
      scoringNote:
        "总分达到 10 分及以上时，通常建议进一步评估，但分数本身不能说明你一定存在焦虑障碍。即使分数不高，只要焦虑已经让你明显痛苦或影响生活，也值得求助。",
      tips: [
        "按过去两周的实际感受作答，而不是你希望自己成为的样子。",
        "回忆最近两周内每种感受出现的天数，不必纠结于某一天。",
        "尽量在平静、不被打扰的环境里完成。",
        "结果不是标签。它只是此刻的一个切面，不能定义你是谁。"
      ],
      citation:
        "Spitzer RL, Kroenke K, Williams JBW, Löwe B. A Brief Measure for Assessing Generalized Anxiety Disorder: The GAD-7. Archives of Internal Medicine. 2006;166(10):1092–1097.",
      developers: "Robert L. Spitzer、Kurt Kroenke、Janet B. W. Williams、Bernd Löwe",
      source: phqFamilySource
    },
    {
      slug: "phq-2",
      code: "PHQ-2",
      name: "情绪快速筛查",
      fullName: "Patient Health Questionnaire-2",
      category: "抑郁症状",
      tone: "peach",
      coverIcon: "leaf",
      summary:
        "只问两个核心问题：情绪低落和兴趣减退。适合作为进一步评估前的快速入口。",
      items: 2,
      time: "约 1 分钟",
      recall: "过去两周",
      audience: "成人自评",
      kind: "超短筛查",
      prompt: "在过去两个星期，有多少时候您受到以下任何问题所困扰？",
      options: [
        { value: 0, label: "完全没有" },
        { value: 1, label: "几天" },
        { value: 2, label: "一半以上的天数" },
        { value: 3, label: "几乎每天" }
      ],
      questions: [
        "做事时提不起劲或没有乐趣",
        "感到心情低落、沮丧或绝望"
      ],
      chineseSource: {
        label: "PHQ-9 官方繁体中文版（台湾）",
        url: phqChineseSource.url,
        note: "由 PHQ-9 官方繁体中文版的前两个条目组成，仅转换为简体字并规范化个别标点。"
      },
      intro: [
        "PHQ-2 由 PHQ-9 的前两个条目组成，询问过去两周里情绪低落和失去兴趣的频率。它简短、容易完成，但只覆盖两条核心症状。",
        "正因为它很短，PHQ-2 适合作为初步筛查的起点，而不是用来判断问题有多严重。"
      ],
      helps: [
        "用很短的时间了解两条核心情绪症状",
        "作为是否需要进一步评估的提示",
        "帮助不习惯长问卷的人迈出第一步"
      ],
      limits: [
        "只覆盖两条症状，不能判断严重程度",
        "分数低于界值不能排除抑郁或其他困扰",
        "不能替代专业评估，也不能用于自我诊断"
      ],
      scoring: [
        "2 个条目分别按 0–3 分计分，总分范围为 0–6 分。总分达到 3 分及以上时，通常提示需要进一步评估，常结合完整的 PHQ-9 使用。"
      ],
      zonesKind: "threshold",
      zones: [
        { range: "0–2", label: "低于常用界值", tone: "mint" },
        { range: "3–6", label: "达到常用界值", tone: "sun" }
      ],
      scoringNote:
        "低于界值并不代表“没事”。如果你确实感到持续的痛苦，或者生活已经受到影响，仍然可以向医生或心理专业人士求助。",
      tips: [
        "按过去两周的实际感受作答。",
        "两个问题没有“对错”，也不需要挑选听起来更好的答案。",
        "如果结果让你担心，可以带着它和专业人员进行进一步沟通。"
      ],
      citation:
        "Kroenke K, Spitzer RL, Williams JBW. The Patient Health Questionnaire-2: Validity of a Two-Item Depression Screener. Medical Care. 2003;41(11):1284–1292.",
      developers: "Kurt Kroenke、Robert L. Spitzer、Janet B. W. Williams",
      source: phqFamilySource
    },
    {
      slug: "gad-2",
      code: "GAD-2",
      name: "焦虑快速筛查",
      fullName: "Generalized Anxiety Disorder-2",
      category: "焦虑症状",
      tone: "blue",
      coverIcon: "cloud",
      summary:
        "由 GAD-7 的前两个条目组成，用两个问题快速了解焦虑相关困扰。",
      items: 2,
      time: "约 1 分钟",
      recall: "过去两周",
      audience: "成人自评",
      kind: "超短筛查",
      prompt: "在过去两个星期，你有多经常受到以下问题的困扰？",
      options: [
        { value: 0, label: "完全没有" },
        { value: 1, label: "几天" },
        { value: 2, label: "超过一半或以上的天数" },
        { value: 3, label: "近乎每天" }
      ],
      questions: [
        "感到紧张、不安或烦躁",
        "无法停止或控制忧虑"
      ],
      chineseSource: {
        label: "GAD-7 官方繁体中文版（香港）",
        url: gadChineseSource.url,
        note: "由 GAD-7 官方繁体中文版的前两个条目组成，仅转换为简体字并规范化个别标点、用字。"
      },
      intro: [
        "GAD-2 由 GAD-7 的前两个条目组成，询问过去两周里紧张、担忧的频率。它适合用于快速初筛，但不能用来判断焦虑的严重程度。",
        "如果 GAD-2 的结果提示需要关注，专业人员可能会进一步使用 GAD-7，或通过面谈了解更多情况。"
      ],
      helps: [
        "用很短的时间了解两条核心焦虑症状",
        "作为是否需要进一步评估的提示",
        "适合在时间有限时作为初步筛查"
      ],
      limits: [
        "只覆盖两条症状，不能判断严重程度",
        "分数低于界值不能排除焦虑或其他困扰",
        "不能替代专业评估，也不能用于自我诊断"
      ],
      scoring: [
        "2 个条目分别按 0–3 分计分，总分范围为 0–6 分。总分达到 3 分及以上时，通常提示需要进一步评估，常结合完整的 GAD-7 使用。"
      ],
      zonesKind: "threshold",
      zones: [
        { range: "0–2", label: "低于常用界值", tone: "mint" },
        { range: "3–6", label: "达到常用界值", tone: "sun" }
      ],
      scoringNote:
        "低于界值并不代表“没事”。如果你确实感到持续的痛苦，或者生活已经受到影响，仍然可以向医生或心理专业人士求助。",
      tips: [
        "按过去两周的实际感受作答。",
        "两个问题没有“对错”，也不需要挑选听起来更好的答案。",
        "如果结果让你担心，可以带着它和专业人员进行进一步沟通。"
      ],
      citation:
        "Kroenke K, Spitzer RL, Williams JBW, Monahan PO, Löwe B. Anxiety Disorders in Primary Care: Prevalence, Impairment, Comorbidity, and Detection. Annals of Internal Medicine. 2007;146(5):317–325.",
      developers: "Kurt Kroenke、Robert L. Spitzer、Janet B. W. Williams 等",
      source: phqFamilySource
    }
  ];

  const hotlines = [
    {
      region: "美国",
      code: "US",
      tone: "blue",
      numbers: [
        { display: "988", href: "tel:988", mode: "电话 / 短信" }
      ],
      hours: "全天 24 小时",
      note: "也可在线聊天。拨打 988 可请求中文口译服务（仅电话）。",
      site: "https://988lifeline.org/",
      siteLabel: "988lifeline.org"
    },
    {
      region: "加拿大",
      code: "CA",
      tone: "peach",
      numbers: [
        { display: "988", href: "tel:988", mode: "电话 / 短信" }
      ],
      hours: "全天 24 小时",
      note: "为处于危机中或担心他人的人提供即时支持。",
      site: "https://988.ca/",
      siteLabel: "988.ca"
    },
    {
      region: "英国 / 爱尔兰",
      code: "UK / IE",
      tone: "lilac",
      numbers: [
        { display: "116 123", href: "tel:116123", mode: "电话" }
      ],
      hours: "全天 24 小时",
      note: "Samaritans 提供免费、保密的倾听服务。",
      site: "https://www.samaritans.org/",
      siteLabel: "samaritans.org"
    },
    {
      region: "澳大利亚",
      code: "AU",
      tone: "sage",
      numbers: [
        { display: "13 11 14", href: "tel:131114", mode: "电话" },
        { display: "0477 13 11 14", href: "sms:0477131114", mode: "短信" }
      ],
      hours: "全天 24 小时",
      note: "也可通过 Lifeline 官网使用在线聊天。",
      site: "https://www.lifeline.org.au/",
      siteLabel: "lifeline.org.au"
    },
    {
      region: "新西兰",
      code: "NZ",
      tone: "sun",
      numbers: [
        { display: "1737", href: "tel:1737", mode: "电话 / 短信" }
      ],
      hours: "全天 24 小时",
      note: "免费联系受过培训的咨询人员，获得即时支持。",
      site: "https://1737.org.nz/",
      siteLabel: "1737.org.nz"
    },
    {
      region: "新加坡",
      code: "SG",
      tone: "blue",
      numbers: [
        { display: "1767", href: "tel:1767", mode: "电话" },
        { display: "9151 1767", href: "https://wa.me/6591511767", mode: "WhatsApp" }
      ],
      hours: "全天 24 小时",
      note: "Samaritans of Singapore 提供 24 小时热线与 WhatsApp 文字支持。",
      site: "https://www.sos.org.sg/our-services/",
      siteLabel: "sos.org.sg"
    },
    {
      region: "马来西亚",
      code: "MY",
      tone: "peach",
      numbers: [
        { display: "03-7627 2929", href: "tel:+60376272929", mode: "电话" }
      ],
      hours: "全天 24 小时（吉隆坡）",
      note: "以上为 Befrienders Kuala Lumpur 热线；其他州属中心的服务时间可能不同。",
      site: "https://befrienders.org.my/centre-in-malaysia/",
      siteLabel: "befrienders.org.my"
    }
  ];

  window.XQ_DATA = {
    site: site,
    categories: categories,
    articles: articles,
    scales: scales,
    hotlines: hotlines
  };
})();
