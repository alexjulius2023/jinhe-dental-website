/**
 * 成都高新锦和医院口腔 · 官方网站结构化数据
 */
window.JINHE_DATA = {
  clinic: {
    name: '成都高新锦和医院口腔',
    shortName: '锦和口腔',
    enBadge: 'CHENGDU HI-TECH · XINCHUAN COMMUNITY DENTAL CARE',
    slogan: '成都高新区新川核心生活区 · 全家人的温柔护牙管家',
    address: '成都市高新区锦和西二街215号',
    addressDetail: '成都市高新区锦和西二街215号（近新川核心生活区 · 梓州大道 / 天府五街周边）',
    hours: '周一至周日 09:00 - 18:30（午间无休，支持晚间错峰预约）',
    contactNote: '院内总机与实时坐诊排班以院内挂号窗口及官方小程序公示为准',
    amapUrl: 'https://uri.amap.com/search?keyword=%E6%88%90%E9%83%BD%E9%AB%98%E6%96%B0%E9%94%A6%E5%92%8C%E5%8C%BB%E9%99%A2&city=510100',
    baiduMapUrl: 'https://map.baidu.com/search/%E6%88%90%E9%83%BD%E9%AB%98%E6%96%B0%E9%94%A6%E5%92%8C%E5%8C%BB%E9%99%A2/@11583000,3560000,14z',
    complianceFooter:
      '医疗合规声明：本网站医学科普与项目介绍仅作健康宣教与就诊参考，具体临床诊断、适应症及诊疗方案需由执业口腔医师面诊检查后确定。不开展多级分销，仅提供实名熟人健康礼遇。'
  },

  triageItems: [
    {
      id: 'tri_bleed',
      label: '刷牙易出血 / 牙龈红肿',
      tag: '牙周预警',
      summary:
        '刷牙出血大多与牙龈边缘菌斑及牙结石长期刺激引起的牙龈炎症有关。若一见到出血就彻底停刷，反而容易让菌斑继续堆积。',
      advice:
        '建议保持巴氏软毛轻柔刷牙、配合牙线清洁邻面；若持续一周以上或伴随口臭/牙龈退缩，建议尽早预约牙周基础评估与规范洁治。',
      episodeId: 'ep06',
      serviceId: 'srv_perio_care'
    },
    {
      id: 'tri_sensitive',
      label: '冷热酸甜短暂敏感酸痛',
      tag: '牙本质筛查',
      summary:
        '喝冰水或吃酸甜食物时短暂发酸，常见于牙釉质磨损、刷牙方式不当引起的楔状缺损，或早中期龋坏造成的牙本质暴露。',
      advice:
        '需区分单纯牙本质敏感与实质性龋洞：前者可按规范使用抗敏感牙膏并调整刷牙力度，后者越早做树脂充填越省时省费。',
      episodeId: 'ep03',
      serviceId: 'srv_filling_3m'
    },
    {
      id: 'tri_wisdom',
      label: '智齿反复发炎 / 隐隐胀痛',
      tag: '影像评估',
      summary:
        '位置端正、有正常咬合且能彻底清洁的智齿可定期观察；但倾斜阻生顶撞邻牙、或半萌出盲袋反复嵌塞食物细菌的智齿易引发冠周炎。',
      advice:
        '切忌以“暂时不疼”直接等同于健康，建议先拍一张数字化口腔影像看清牙根与邻牙关系，再由医师制定保留或微创处理建议。',
      episodeId: 'ep05',
      serviceId: 'srv_implant_consult'
    },
    {
      id: 'tri_kids',
      label: '孩子防蛀涂氟 / 六龄齿保护',
      tag: '儿童齿科',
      summary:
        '3–12 岁是乳牙防蛀与恒牙（尤其 6 岁左右萌出的第一恒磨牙“六龄齿”）保护的关键窗口期，深窝沟容易滞留食物残渣。',
      advice:
        '建议每 3–6 个月进行一次儿童全口防蛀涂氟与发育监测；恒磨牙完全萌出且未发生龋坏时，可及时做窝沟封闭。',
      episodeId: 'ep04',
      serviceId: 'srv_kids_fluoride'
    },
    {
      id: 'tri_clean',
      label: '半年常规洁牙 / 清新口气护理',
      tag: '周期守护',
      summary:
        '规范超声洁牙通过高频振动震碎牙结石，不会磨除健康牙釉质；同时牙缝菌斑与舌背乳头滞留物也是引起晨起口臭的重要来源。',
      advice:
        '建议成年人每 6 个月进行一次规范超声洁牙与全口内窥镜建档，日常配合 C 形牙线与轻柔舌面清洁。',
      episodeId: 'ep01',
      serviceId: 'srv_clean_std'
    },
    {
      id: 'tri_ortho',
      label: '牙齿排列 / 缺牙修复初诊评估',
      tag: '口扫/面诊',
      summary:
        '牙列拥挤、牙缝偏大不仅影响笑容美观，也会制造大量刷牙死角；长期缺牙则可能导致邻牙倾斜与对颌牙伸长。',
      advice:
        '可先通过数字化 3D 口扫或初诊影像了解自身咬合与牙槽骨条件，充分听取医师客观分析后再从容决策。',
      episodeId: 'ep02',
      serviceId: 'srv_ortho_scan'
    }
  ],

  services: [
    {
      id: 'srv_clean_std',
      name: '舒适超声洁牙 + 全口数字筛查',
      category: '基础洁治',
      price: 98,
      originalPrice: 198,
      durationMin: 40,
      badge: '高频刚需',
      shortDesc: '规范洗牙不伤健康釉质，含内窥镜全口拍照筛查与一对一刷牙指导。',
      includes: [
        '全口数字内窥镜拍照筛查与讲解',
        '轻柔超声龈上洁治清除牙结石',
        '全口细腻抛光减少外源色素附着',
        'Dr.莫团队手把手巴氏刷牙与牙线指导'
      ],
      suitableFor: '建议每 6 个月常规维护一次的成年人、咖啡茶渍及牙龈易出血人群',
      caution: '孕期、急性牙周脓肿或严重凝血异常人群需先由接诊医师面诊评估。'
    },
    {
      id: 'srv_perio_care',
      name: '牙周基础维护（含探诊建档与上药）',
      category: '牙周维护',
      price: 298,
      originalPrice: 480,
      durationMin: 55,
      badge: '周期守护',
      shortDesc: '针对刷牙反复出血、牙龈红肿人群的精细牙周维护与半年追踪建档。',
      includes: [
        '全口牙周袋探诊与出血指数记录',
        '分象限牙周精细洁治护理',
        '局部温和抑菌上药舒缓牙龈炎症',
        '建立个人半年/季度牙周维护档案'
      ],
      suitableFor: '刷牙常出血、牙龈退缩、有牙周维护需求及种植/正畸期患者',
      caution: '分阶段牙周系统治疗需根据探诊结果由医师现场确认具体次数。'
    },
    {
      id: 'srv_kids_fluoride',
      name: '儿童全口防蛀涂氟（3–12 岁）',
      category: '儿童齿科',
      price: 68,
      originalPrice: 150,
      durationMin: 25,
      badge: '宝妈常约',
      shortDesc: '温和水果味保护漆，趣味安抚引导，减轻孩子看牙紧张感。',
      includes: [
        '儿童全口乳恒牙龋坏风险初查',
        '轻柔牙面清洁去除软垢菌斑',
        '医用防蛀氟保护漆均匀涂布',
        '家长亲子刷牙与护牙习惯指导'
      ],
      suitableFor: '3–12 岁儿童常规预防保健（建议每 3–6 个月维护一次）',
      caution: '对松香或氟制剂严重过敏体质儿童慎用，操作前请告知医师过敏史。'
    },
    {
      id: 'srv_kids_sealant',
      name: '儿童六龄齿窝沟封闭（单颗）',
      category: '儿童齿科',
      price: 88,
      originalPrice: 160,
      durationMin: 25,
      badge: '预防首选',
      shortDesc: '在磨牙深窝沟表面形成保护屏障，减少食物残渣滞留致龋。',
      includes: [
        '磨牙咬合面深窝沟彻底清洁',
        '安全医用封闭树脂填充保护',
        '光固化成型与咬合精细检查'
      ],
      suitableFor: '6–8 岁第一恒磨牙及 11–13 岁第二恒磨牙完全萌出且未龋坏儿童',
      caution: '牙齿需完全萌出且尚未发生明显龋坏，具体由医师现场检查判定。'
    },
    {
      id: 'srv_filling_3m',
      name: '进口纳米树脂美学补牙（浅/中龋）',
      category: '补牙修复',
      price: 198,
      originalPrice: 360,
      durationMin: 40,
      badge: '透明一口价',
      shortDesc: '色泽接近天然牙，早补浅洞省时省费，避免发展至牙髓根管阶段。',
      includes: [
        '数字化龋坏范围检查定位',
        '轻柔去腐保留健康牙体组织',
        '进口纳米树脂分层美学充填',
        '咬合调磨与表面光滑抛光'
      ],
      suitableFor: '冷热轻微敏感、牙面黑线或浅中度龋洞修复',
      caution: '若已波及牙髓引发自发痛或夜间痛，需先进行牙髓评估，不直接按普通补牙处理。'
    },
    {
      id: 'srv_ortho_scan',
      name: '数字化正畸口扫评估与方案初评',
      category: '正畸评估',
      price: 9.9,
      originalPrice: 299,
      durationMin: 35,
      badge: '初诊体验',
      shortDesc: '免传统取模呕吐不适感，几分钟口内光学扫描预见牙列初步分析。',
      includes: [
        '3D 口内光学无感扫描建档',
        '咬合关系与面型协调性初评',
        '口腔医师面对面答疑与方案思路沟通'
      ],
      suitableFor: '牙列不齐、牙缝偏大、深覆合及想了解隐形矫治可行性的成年人/青少年',
      caution: '如需精准测量颌骨与牙根位置，医师会建议配合拍片，费用透明另行告知。'
    },
    {
      id: 'srv_implant_consult',
      name: '缺牙 / 智齿影像评估与医师面诊',
      category: '综合评估',
      price: 0,
      originalPrice: 180,
      durationMin: 30,
      badge: '初诊礼遇',
      shortDesc: '智齿反复肿痛或中老年缺牙困扰，先看清影像结果再从容决定。',
      includes: [
        '初诊数字牙片/基础影像检查（限初诊）',
        '智齿位置或牙槽骨条件客观看片解读',
        '保守观察、拔除或修复的多维建议'
      ],
      suitableFor: '智齿肿痛反复发作人群、单颗/多颗缺牙中老年患者及陪同子女',
      caution: '初诊检查礼遇限本人首次到院使用；后续具体治疗需充分知情同意。'
    },
    {
      id: 'srv_family_card',
      name: '「全家安牙」年度家庭共享护牙卡',
      category: '家庭计划',
      price: 299,
      originalPrice: 680,
      durationMin: 0,
      badge: '4人共享',
      shortDesc: '1 人办理，父母、配偶、孩子 4 口之家共享洁牙涂氟与治疗 9 折礼遇。',
      includes: [
        '全年 2 次成人标准超声洁牙',
        '全年 2 次儿童防蛀涂氟或成人全口检查',
        '家庭成员院内常规自费治疗项目享 9 折',
        '支持子女帮父母/孩子代约及 180 天周期提醒'
      ],
      suitableFor: '重视全家定期预防检查与长期口腔健康管理的新川家庭',
      caution: '激活后有效期 12 个月，部分院内特价体验单品不叠加 9 折优惠。'
    }
  ],

  episodes: [
    {
      id: 'ep01',
      episodeNo: '01',
      title: '洗牙，会把牙齿洗松吗？',
      duration: '01:00',
      tag: '高频误区',
      cover: './assets/images/covers/ep01.jpg',
      video: './assets/videos/ep01.mp4',
      summary:
        '超声洁牙依靠工作尖的高频微振震碎坚硬牙结石，并不是用机器打磨牙釉质。很多人觉得“洗完牙缝变大”，其实是因为原本占据牙缝、压迫牙龈的厚重牙结石被清理掉了。',
      keyTakeaway:
        '规范洁牙不会洗松健康牙齿；真正损伤牙周支持组织的是长期堆积的菌斑与牙结石。如已有明显牙齿松动，应先由牙医查明牙周原因。',
      medicalRef: '医学参考：ADA / MouthHealthy · Gum Disease & Periodontal Maintenance',
      linkedServiceId: 'srv_clean_std',
      linkedServiceName: '舒适超声洁牙 + 全口数字筛查'
    },
    {
      id: 'ep02',
      episodeNo: '02',
      title: '每天认真刷牙，牙缝为什么还是脏？',
      duration: '00:56',
      tag: '牙缝盲区',
      cover: './assets/images/covers/ep02.jpg',
      video: './assets/videos/ep02.mp4',
      summary:
        '两颗牙齿相邻的接触点下方，牙刷刷毛受结构限制很难真正伸进去。每天坚持使用牙线，轻过接触点后贴紧牙面弯成 C 形上下轻刮；牙缝偏宽处可选用合适尺寸的牙间隙刷。',
      keyTakeaway:
        '刷牙只能清洁外侧、内侧与咬合面；“刷牙 + 每日牙缝清洁”组合才能真正减少邻面菌斑残留与牙龈边缘炎症风险。',
      medicalRef: '医学参考：ADA · Flossing Steps & Interdental Cleaners',
      linkedServiceId: 'srv_perio_care',
      linkedServiceName: '牙周基础维护（含探诊建档与上药）'
    },
    {
      id: 'ep03',
      episodeNo: '03',
      title: '一口冰水，突然一酸？',
      duration: '00:58',
      tag: '敏感预警',
      cover: './assets/images/covers/ep03.jpg',
      video: './assets/videos/ep03.mp4',
      summary:
        '冷热酸甜一过性酸痛，常源自牙龈退缩或外层保护损耗后，内部牙本质小管对外界刺激变得敏感；但也可能是浅中度龋坏、隐裂或楔状缺损发出的预警信号。',
      keyTakeaway:
        '抗敏感牙膏需按说明持续使用观察，切忌用力横刷加重磨损；若酸痛反复或转为自发痛，应及时就医检查区分病因。',
      medicalRef: '医学参考：ADA MouthHealthy · Sensitive Teeth & NHS Toothache',
      linkedServiceId: 'srv_filling_3m',
      linkedServiceName: '进口纳米树脂美学补牙（浅/中龋）'
    },
    {
      id: 'ep04',
      episodeNo: '04',
      title: '越用力刷，牙齿就会越白吗？',
      duration: '01:00',
      tag: '刷牙误区',
      cover: './assets/images/covers/ep04.jpg',
      video: './assets/videos/ep04.mp4',
      summary:
        '健康牙齿的底层牙本质本来就呈淡黄色，外层半透明牙釉质磨薄后反而更显黄。用硬毛牙刷大力横刷无法改变内部本色，却可能把牙颈部刷出楔状缺损。',
      keyTakeaway:
        '茶渍、咖啡渍等外源性色渍可通过软毛含氟牙膏每日两次、每次两分钟轻柔刷洗及定期洁牙抛光来改善，需改善内部色泽应先咨询医师。',
      medicalRef: '医学参考：ADA · Whitening & Toothbrushes',
      linkedServiceId: 'srv_clean_std',
      linkedServiceName: '舒适超声洁牙 + 全口数字筛查'
    },
    {
      id: 'ep05',
      episodeNo: '05',
      title: '智齿一定要拔吗？',
      duration: '01:04',
      tag: '智齿评估',
      cover: './assets/images/covers/ep05.jpg',
      video: './assets/videos/ep05.mp4',
      summary:
        '并非所有智齿都必须“一刀切”拔除。位置端正、顺利萌出、咬合正常且日常能刷干净的智齿可保留并定期监测；但阻生顶撞前牙或反复冠周发炎的智齿需要积极评估。',
      keyTakeaway:
        '不能仅凭“现在不疼”就判断智齿健康；一张简单的数字化牙片就能看清智齿牙根与邻牙的真实关系，再做个体化选择。',
      medicalRef: '医学参考：ADA MouthHealthy · Wisdom Teeth & NHS',
      linkedServiceId: 'srv_implant_consult',
      linkedServiceName: '缺牙 / 智齿影像评估与医师面诊'
    },
    {
      id: 'ep06',
      episodeNo: '06',
      title: '刷牙出血就先停刷？别把第一步做反了',
      duration: '00:50',
      tag: '牙龈信号',
      cover: './assets/images/covers/ep06.jpg',
      video: './assets/videos/ep06.mp4',
      summary:
        '牙龈边缘出血往往是菌斑堆积引起轻度炎症的提示。若因害怕出血而停刷该区域，菌斑会继续积聚，炎症反而更难消退。',
      keyTakeaway:
        '换用软毛牙刷以轻柔角度清理牙龈边缘并配合牙线；若反复出血持续不退或出血不止，请及时到院排查牙周炎等原因。',
      medicalRef: '医学参考：ADA MouthHealthy · Gum Disease Prevention',
      linkedServiceId: 'srv_perio_care',
      linkedServiceName: '牙周基础维护（含探诊建档与上药）'
    },
    {
      id: 'ep07',
      episodeNo: '07',
      title: '刷完牙还口臭？这个地方你清洁了吗',
      duration: '00:48',
      tag: '舌面护理',
      cover: './assets/images/covers/ep07.jpg',
      video: './assets/videos/ep07.mp4',
      summary:
        '刷牙认真却仍有口气时，别忘了检查舌背表面。舌面细小乳头间容易滞留食物残渣与菌膜，每天刷牙后用软毛刷或舌苔清洁器从后向前轻柔清洁，用后充分冲洗。',
      keyTakeaway:
        '坚持“刷牙 + 牙缝清洁 + 轻柔舌面清洁”后口臭仍持续不散，建议找牙医排查牙结石、龋洞或牙周袋问题。',
      medicalRef: '医学参考：ADA MouthHealthy · Bad Breath (Halitosis)',
      linkedServiceId: 'srv_clean_std',
      linkedServiceName: '舒适超声洁牙 + 全口数字筛查'
    }
  ],

  referralTiers: [
    {
      step: '01',
      target: '推荐 1 位邻里或亲友到院',
      title: '护牙推荐官',
      reward: '老客自动到账 100 元全家通用抵扣券 + 200 护牙积分；新客享 0 元数字检查与洁牙礼遇'
    },
    {
      step: '02',
      target: '累计 3 位好友完成初诊核销',
      title: '家庭牙医挚友',
      reward: '额外解锁 1 张「免费标准超声洁牙兑换券」（可自用或温情转赠父母配偶）'
    },
    {
      step: '03',
      target: '累计 5 位好友完成初诊核销',
      title: '锦和健康大使',
      reward: '解锁声波电动牙刷护龈礼盒兑换权及全家年度口腔检查优先通道'
    }
  ],

  faqItems: [
    {
      q: '第一次来成都高新锦和医院口腔看牙，流程会很复杂或被强行推销吗？',
      a: '不会。我们坚持“先讲清原理、再轻柔操作”与透明清单原则：所有基础项目价格与包含步骤在网站和小程序内公开标明。初诊先做检查看清真实状况，再由医师客观给出可选方案，不做隐形加项。'
    },
    {
      q: '可以帮家里的老人或小朋友代预约吗？周末中午有人接诊吗？',
      a: '完全可以。在下方预约表单中填写实际就诊人（本人、孩子或父母）即可一键完成代约。门诊实行周一至周日 09:00–18:30 接诊，午间无休，方便新川周边上班族、宝妈和长辈错峰看牙。'
    },
    {
      q: '老客介绍新朋友来看牙，前台核销时会不会当面提“返利”让人尴尬？',
      a: '这是我们非常注重的细节体验。我们采用“无痕关怀礼遇”接待规范：新客通过好友海报领券到店，前台只会微笑说明“老会员特别关心您的口腔健康，为您申请了专属初诊绿色通道”，绝不当面提返现或佣金，保护熟人情谊与个人隐私。'
    },
    {
      q: '没有牙齿疼痛，也需要每半年来做一次洁牙检查吗？',
      a: '很多早中期龋坏和慢性牙周炎症早期并不疼痛。每 6 个月进行一次规范超声洁牙与全口数字筛查，可以在问题还小的时候及时处理，避免小洞拖成根管治疗。'
    }
  ]
};
