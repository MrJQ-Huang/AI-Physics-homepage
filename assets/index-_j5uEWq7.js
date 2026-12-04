(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function a(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(n){if(n.ep)return;n.ep=!0;const o=a(n);fetch(n.href,o)}})();const ue={site:{brand:"AI × PHYSICS",labName:"西安电子科技大学 · 物理智能与智能汽车电子团队",labSubtitle:"Xidian University · AI + Physics Research Initiative",apiBaseUrl:"https://weights-blake-stack-challenged.trycloudflare.com",hero:{eyebrow:"AI + PHYSICS RESEARCH INITIATIVE",titleLine1:"以物理第一性原理",titleLine2:"重塑真实世界感知与智能",description:"我们将电磁光学先验、多体动力学与深度表征学习深度耦合，聚焦车载多模态感知、空地异构协同与具身物理交互，探索可解释、全天候的下一代物理智能。",video4k:"/media/hero/hero-4k.mp4",video1080p:"/media/hero/hero-1080p.mp4",poster:"/media/hero/hero-poster.jpg",telemetry:[{label:"CORE PARADIGM",value:"Physics-Informed AI"},{label:"DOMAINS",value:"Vehicle · UAV · Embodied"},{label:"STREAM",value:"3840 × 2160 UHD"}]},pillars:[{id:"01",code:"MULTI-MODAL SENSING",title:"车载传感器多模态感知",subtitle:"光学与电磁波先验驱动的全天候环境理解",description:"融合固态激光雷达、4D 毫米波成像雷达、高动态环视相机与红外热成像，引入散射与传播物理模型，攻克雨雾雪、强眩光及高速遮挡等极端边缘场景下的三维高精感知。",tags:["LiDAR + 4D Radar","物理退化建模","全天候 3D 占据网络"]},{id:"02",code:"UAV-UGV COOPERATION",title:"UAV 与车空地联合感知",subtitle:"突破单车视距盲区的异构跨域协同",description:"构建高空无人机（UAV）广域鸟瞰视场与地面智能车（UGV）近场高精视场的跨视角几何-语义对齐机制，实现低通信带宽约束下的时空同步、盲区穿透感知与协同轨迹规划。",tags:["跨视角特征对齐","超视距协同感知","空地动态拓扑建图"]},{id:"03",code:"EMBODIED INTELLIGENCE",title:"物理内嵌具身智能",subtitle:"连接三维物理规律与闭环灵巧行动",description:"将刚柔体接触力学、运动学约束与三维物理世界模型相结合，赋予移动操作机器人对真实物理材质、惯性与力交互的直觉理解，实现非结构化环境下的泛化操作与自主导航。",tags:["三维物理世界模型","力觉-视觉多模态","灵巧交互与移动操作"]}],joinUs:{title:"诚邀对物理与智能交叉充满热忱的同行者",description:"课题组常年招收具有自动化、车辆工程、计算机视觉、物理、电子信息及机器人学背景的博士后、博士生、硕士生与本科科研实习生。",email:"jiangwen@mail.xidian.edu.cn",address:"西安电子科技大学（西安本部科技楼 / 杭州研究院）",github:"https://github.com/MrJQ-Huang/AI-Physics-homepage"}},resources:[{id:"01-autonomous-vehicle",fileName:"01-autonomous-vehicle.md",order:1,featured:!0,code:"INFRA // 01",title:"全尺寸车载多模态感知实验平台",category:"智能驾驶移动实验终端",specs:"128 线激光雷达 × 3 · 4D 成像毫米波 · 8MP 环视阵列 · 车规级微秒同步域控",image:"/media/resources/res-vehicle.jpg",bodyRaw:"自主集成的多传感器硬同步实验车平台，具备硬件级 PTP/gPTP 亚微秒级时空标定能力，支持城市复杂道路、夜间逆光及恶劣气象条件下的高帧率原始波形与点云数据采集及实车闭环验证。",bodyHtml:"<p>自主集成的多传感器硬同步实验车平台，具备硬件级 PTP/gPTP 亚微秒级时空标定能力，支持城市复杂道路、夜间逆光及恶劣气象条件下的高帧率原始波形与点云数据采集及实车闭环验证。</p>"},{id:"02-uav-ugv-swarm",fileName:"02-uav-ugv-swarm.md",order:2,featured:!1,code:"INFRA // 02",title:"UAV–UGV 空地一体化协同感知矩阵",category:"异构跨域无人系统",specs:"六旋翼重载科研无人机 · 三轴增稳光电/激光吊舱 · RTK 厘米级差分定位 · 自组网图传",image:"/media/resources/res-uav-ugv.jpg",bodyRaw:"由多架挂载轻量化激光雷达与多光谱吊舱的科研无人机与地面无人车组成的空地协同实验群，支持超视距盲区补全、跨视角实时三维重建与动态目标联合追踪外场实验。",bodyHtml:"<p>由多架挂载轻量化激光雷达与多光谱吊舱的科研无人机与地面无人车组成的空地协同实验群，支持超视距盲区补全、跨视角实时三维重建与动态目标联合追踪外场实验。</p>"},{id:"03-embodied-robotics",fileName:"03-embodied-robotics.md",order:3,featured:!1,code:"INFRA // 03",title:"具身智能与高精度力控交互实验台",category:"机器人与物理交互实验室",specs:"双七自由度力控机械臂 · 全向移动操作底盘 · 12 相机亚毫米级光学动捕阵列",image:"/media/resources/res-embodied.jpg",bodyRaw:"配备亚毫米级光学运动捕捉系统、高分辨率视触觉传感器与双臂移动操作平台，用于验证物理内嵌世界模型在复杂接触操作与灵巧抓取中的泛化性能。",bodyHtml:"<p>配备亚毫米级光学运动捕捉系统、高分辨率视触觉传感器与双臂移动操作平台，用于验证物理内嵌世界模型在复杂接触操作与灵巧抓取中的泛化性能。</p>"},{id:"04-compute-cluster",fileName:"04-compute-cluster.md",order:4,featured:!1,code:"INFRA // 04",title:"AI + 物理多尺度仿真与训练集群",category:"高性能计算基础设施",specs:"多节点高性能 GPU 算力矩阵 · 光线追踪电磁/光学物理引擎 · PB 级高速全闪存储",image:"/media/resources/res-compute.jpg",bodyRaw:"专为大规模多模态自动驾驶数据集训练与高保真物理传感器仿真（电磁散射、光线追踪与可微物理引擎）构建的本地高速计算集群。",bodyHtml:"<p>专为大规模多模态自动驾驶数据集训练与高保真物理传感器仿真（电磁散射、光线追踪与可微物理引擎）构建的本地高速计算集群。</p>"}],moments:[{id:"01-field-test",fileName:"01-field-test.md",order:1,date:"2026.10",location:"智能网联封闭试验场",tag:"FIELD TEST",title:"空地协同感知系统秋季外场联调",image:"/media/moments/mom-fieldtest.jpg",bodyRaw:"课题组感知与控制小组赴外场开展连续三天的无人机-智能车异构时空同步与超视距盲区感知实测，在晨雾与逆光条件下完成全链路闭环验证。",bodyHtml:"<p>课题组感知与控制小组赴外场开展连续三天的无人机-智能车异构时空同步与超视距盲区感知实测，在晨雾与逆光条件下完成全链路闭环验证。</p>"},{id:"02-conference-poster",fileName:"02-conference-poster.md",order:2,date:"2026.06",location:"国际学术会议现场",tag:"CONFERENCE",title:"多模态物理感知成果于顶会现场展示交流",image:"/media/moments/mom-conference.jpg",bodyRaw:"课题组成员携全天候 4D 毫米波与激光雷达物理退化建模最新研究成果赴国际顶会做口头报告与 Poster 展示，与全球同行深入探讨物理先验智能。",bodyHtml:"<p>课题组成员携全天候 4D 毫米波与激光雷达物理退化建模最新研究成果赴国际顶会做口头报告与 Poster 展示，与全球同行深入探讨物理先验智能。</p>"},{id:"03-seminar-night",fileName:"03-seminar-night.md",order:3,date:"2026.09",location:"交叉学科楼 408 研讨室",tag:"SEMINAR",title:"周五「物理先验与三维世界模型」手推公式沙龙",image:"/media/moments/mom-seminar.jpg",bodyRaw:"每周五下午固定的无 PPT 自由白板研讨传统——一杯手冲咖啡、一面写满偏微分方程与李代数流形推导的玻璃白板，碰撞跨学科灵感。",bodyHtml:"<p>每周五下午固定的无 PPT 自由白板研讨传统——一杯手冲咖啡、一面写满偏微分方程与李代数流形推导的玻璃白板，碰撞跨学科灵感。</p>"},{id:"04-autumn-retreat",fileName:"04-autumn-retreat.md",order:4,date:"2026.11",location:"西山国家森林步道",tag:"RETREAT",title:"金秋山脊徒步与户外露营团建",image:"/media/moments/mom-retreat.jpg",bodyRaw:"暂别实验室的激光点云与训练日志，全组师生背上行囊走进秋日山林，在山脊清风与篝火夜话中充电蓄力。",bodyHtml:"<p>暂别实验室的激光点云与训练日志，全组师生背上行囊走进秋日山林，在山脊清风与篝火夜话中充电蓄力。</p>"}],members:[{id:"01-jiang-wen",fileName:"01-jiang-wen.md",order:1,name:"姜文",nameEn:"Wen Jiang",role:"pi",title:"西安电子科技大学“华山学者”领军教授 · 博士生导师 · 西电杭州研究院执行院长 · 浙江省智能汽车电子概念验证中心主任",avatar:"jiang-wen-editorial.jpg",research:"AI × Physics 物理智能 · 智能汽车电子与多模态感知 · 复杂空间物理场调控与测量",motto:"以物理第一性原理夯实智能感知底座，推动原创理论在智能汽车与自主无人系统中落地生根。",email:"jiangwen@mail.xidian.edu.cn",scholar:"https://scholar.google.com/scholar?q=Wen+Jiang+Xidian+University",website:"https://faculty.xidian.edu.cn/JW1/zh_CN/index.htm",highlights:["国家级领军人才 · 国家级青年人才","全国“新时代青年先锋奖”（2025）","陕西青年五四奖章（2024）","“强国青年科学家”提名（2023）","中国电子学会优秀科技工作者"],bodyRaw:`长期深耕**物理驱动人工智能（AI × Physics）、智能汽车电子、多模态车载物理感知及复杂空间物理场调控与测量**等前沿交叉方向，致力于将底层电磁与多物理场先验机理深度融入车载多模态感知、空地异构协同与自主智能系统。主持科技部国家重点研发计划、国家自然科学基金等重要科研项目 **100 余项**（累计合同金额超 **2 亿元**、创造经济效益超 **6 亿元**）；发表高水平学术论文 **200 余篇**（含 *Nature Communications* 及多篇 ESI 高被引论文），申请国家发明专利 **100 余件**，出版学术专著/译著 **3 部**。相关成果成功突破多项关键核心技术瓶颈，广泛应用于智能网联汽车、重点空天平台及第 19 届杭州亚运会主场馆空间安全数字孪生保障，并受邀参展世界雷达博览会与中国国际航空航天博览会。

### 代表性科技奖励（第一完成人）

- **2022 年度陕西省科学技术进步奖二等奖**：《面向移动通信的高性能天线关键技术与应用》（第一完成人）
- **2020 年度陕西省科学技术进步奖二等奖**：《天线综合散射特性调控技术》（第一完成人）
- **2021 年度陕西省电子学会科学技术奖（科技进步类）一等奖**：《无线移动终端天线关键技术研究》（第一完成人）

### 代表性学术论文（Selected Publications）

- Y. Gao, T. Liu, T. Hong, Y. Fang, **W. Jiang**\\*, and X. Zhang\\*, "Subwavelength dielectric waveguide for efficient travelling-wave magnetic resonance imaging," *Nature Communications*, vol. 15, art. no. 2298, Mar. 2024. [DOI ↗](https://doi.org/10.1038/s41467-024-46638-5)
- B. Yang, J. Shi, P. Wang, Z. Yang, J. Ge, **W. Jiang**\\*, and T. Hong\\*, "An Antenna Array Fault Diagnosis Method: RSNN Detection Based on Quasi-Far-Field Measurements," *IEEE Transactions on Microwave Theory and Techniques*, vol. 74, no. 10, pp. 9112–9122, 2026. [DOI ↗](https://doi.org/10.1109/TMTT.2026.3722847)
- Z. Yang, Y. Gao, W. Hu, and **W. Jiang**\\*, "Design of Wideband Wide-Angle Low-RCS Quasi-Conformal Array Based on Unit Equivalent Reactance Regulation and Arrangement Optimization," *IEEE Transactions on Antennas and Propagation*, vol. 74, no. 3, pp. 2881–2886, Mar. 2026. [DOI ↗](https://doi.org/10.1109/TAP.2025.3638832)
- Y. Xi, **W. Jiang**\\*, K. Wei, T. Hong, and S. Gong, "An Optically Transparent Hybrid Mechanism Metasurface for Wideband, Wide-Angle and Omnidirectional Scattering Suppression," *IEEE Transactions on Antennas and Propagation*, vol. 71, no. 1, pp. 422–432, Jan. 2023. [DOI ↗](https://doi.org/10.1109/TAP.2022.3217883)
- T. Hong, S. Guo, **W. Jiang**\\*, and S. Gong, "Highly Selective Frequency Selective Surface With Ultrawideband Rejection," *IEEE Transactions on Antennas and Propagation*, vol. 70, no. 5, pp. 3459–3468, May 2022. [DOI ↗](https://doi.org/10.1109/TAP.2021.3137453)
- T. Hong, Z. Zhao, **W. Jiang**, S. Xia, Y. Liu, and S. Gong, "Dual-Band SIW Cavity-Backed Slot Array Using TM020 and TM120 Modes for 5G Applications," *IEEE Transactions on Antennas and Propagation*, vol. 67, no. 5, pp. 3490–3495, May 2019. [DOI ↗](https://doi.org/10.1109/TAP.2019.2900394)
- S. Sun, **W. Jiang**\\*, S. Gong, and T. Hong, "Reconfigurable Linear-to-Linear Polarization Conversion Metasurface Based on PIN Diodes," *IEEE Antennas and Wireless Propagation Letters*, vol. 17, no. 9, pp. 1722–1726, Sept. 2018. [DOI ↗](https://doi.org/10.1109/LAWP.2018.2864797)
- **W. Jiang**, Y. Liu, S. Gong, and T. Hong, "Application of Bionics in Antenna Radar Cross Section Reduction," *IEEE Antennas and Wireless Propagation Letters*, vol. 8, pp. 1275–1278, 2009. [DOI ↗](https://doi.org/10.1109/LAWP.2009.2037168)

### 学术与社会兼职

兼任天线与微波技术国家级重点实验室副主任、电磁信息控制与效应全国重点实验室学术委员会委员、中国电子学会理事及青年工作委员会委员、陕西省电子学会常务理事兼秘书长、陕西省青年科技工作者协会副主席、长三角 G60 科创走廊重大科创平台联盟副理事长兼秘书长等职。`,bodyHtml:`<p>长期深耕<strong>物理驱动人工智能（AI × Physics）、智能汽车电子、多模态车载物理感知及复杂空间物理场调控与测量</strong>等前沿交叉方向，致力于将底层电磁与多物理场先验机理深度融入车载多模态感知、空地异构协同与自主智能系统。主持科技部国家重点研发计划、国家自然科学基金等重要科研项目 <strong>100 余项</strong>（累计合同金额超 <strong>2 亿元</strong>、创造经济效益超 <strong>6 亿元</strong>）；发表高水平学术论文 <strong>200 余篇</strong>（含 <em>Nature Communications</em> 及多篇 ESI 高被引论文），申请国家发明专利 <strong>100 余件</strong>，出版学术专著/译著 <strong>3 部</strong>。相关成果成功突破多项关键核心技术瓶颈，广泛应用于智能网联汽车、重点空天平台及第 19 届杭州亚运会主场馆空间安全数字孪生保障，并受邀参展世界雷达博览会与中国国际航空航天博览会。</p>
<h3>代表性科技奖励（第一完成人）</h3>
<ul>
<li><strong>2022 年度陕西省科学技术进步奖二等奖</strong>：《面向移动通信的高性能天线关键技术与应用》（第一完成人）</li>
<li><strong>2020 年度陕西省科学技术进步奖二等奖</strong>：《天线综合散射特性调控技术》（第一完成人）</li>
<li><strong>2021 年度陕西省电子学会科学技术奖（科技进步类）一等奖</strong>：《无线移动终端天线关键技术研究》（第一完成人）</li>
</ul>
<h3>代表性学术论文（Selected Publications）</h3>
<ul>
<li>Y. Gao, T. Liu, T. Hong, Y. Fang, <strong>W. Jiang</strong>&#42;, and X. Zhang&#42;, &quot;Subwavelength dielectric waveguide for efficient travelling-wave magnetic resonance imaging,&quot; <em>Nature Communications</em>, vol. 15, art. no. 2298, Mar. 2024. <a href="https://doi.org/10.1038/s41467-024-46638-5" target="_blank" rel="noopener noreferrer">DOI ↗</a></li>
<li>B. Yang, J. Shi, P. Wang, Z. Yang, J. Ge, <strong>W. Jiang</strong>&#42;, and T. Hong&#42;, &quot;An Antenna Array Fault Diagnosis Method: RSNN Detection Based on Quasi-Far-Field Measurements,&quot; <em>IEEE Transactions on Microwave Theory and Techniques</em>, vol. 74, no. 10, pp. 9112–9122, 2026. <a href="https://doi.org/10.1109/TMTT.2026.3722847" target="_blank" rel="noopener noreferrer">DOI ↗</a></li>
<li>Z. Yang, Y. Gao, W. Hu, and <strong>W. Jiang</strong>&#42;, &quot;Design of Wideband Wide-Angle Low-RCS Quasi-Conformal Array Based on Unit Equivalent Reactance Regulation and Arrangement Optimization,&quot; <em>IEEE Transactions on Antennas and Propagation</em>, vol. 74, no. 3, pp. 2881–2886, Mar. 2026. <a href="https://doi.org/10.1109/TAP.2025.3638832" target="_blank" rel="noopener noreferrer">DOI ↗</a></li>
<li>Y. Xi, <strong>W. Jiang</strong>&#42;, K. Wei, T. Hong, and S. Gong, &quot;An Optically Transparent Hybrid Mechanism Metasurface for Wideband, Wide-Angle and Omnidirectional Scattering Suppression,&quot; <em>IEEE Transactions on Antennas and Propagation</em>, vol. 71, no. 1, pp. 422–432, Jan. 2023. <a href="https://doi.org/10.1109/TAP.2022.3217883" target="_blank" rel="noopener noreferrer">DOI ↗</a></li>
<li>T. Hong, S. Guo, <strong>W. Jiang</strong>&#42;, and S. Gong, &quot;Highly Selective Frequency Selective Surface With Ultrawideband Rejection,&quot; <em>IEEE Transactions on Antennas and Propagation</em>, vol. 70, no. 5, pp. 3459–3468, May 2022. <a href="https://doi.org/10.1109/TAP.2021.3137453" target="_blank" rel="noopener noreferrer">DOI ↗</a></li>
<li>T. Hong, Z. Zhao, <strong>W. Jiang</strong>, S. Xia, Y. Liu, and S. Gong, &quot;Dual-Band SIW Cavity-Backed Slot Array Using TM020 and TM120 Modes for 5G Applications,&quot; <em>IEEE Transactions on Antennas and Propagation</em>, vol. 67, no. 5, pp. 3490–3495, May 2019. <a href="https://doi.org/10.1109/TAP.2019.2900394" target="_blank" rel="noopener noreferrer">DOI ↗</a></li>
<li>S. Sun, <strong>W. Jiang</strong>&#42;, S. Gong, and T. Hong, &quot;Reconfigurable Linear-to-Linear Polarization Conversion Metasurface Based on PIN Diodes,&quot; <em>IEEE Antennas and Wireless Propagation Letters</em>, vol. 17, no. 9, pp. 1722–1726, Sept. 2018. <a href="https://doi.org/10.1109/LAWP.2018.2864797" target="_blank" rel="noopener noreferrer">DOI ↗</a></li>
<li><strong>W. Jiang</strong>, Y. Liu, S. Gong, and T. Hong, &quot;Application of Bionics in Antenna Radar Cross Section Reduction,&quot; <em>IEEE Antennas and Wireless Propagation Letters</em>, vol. 8, pp. 1275–1278, 2009. <a href="https://doi.org/10.1109/LAWP.2009.2037168" target="_blank" rel="noopener noreferrer">DOI ↗</a></li>
</ul>
<h3>学术与社会兼职</h3>
<p>兼任天线与微波技术国家级重点实验室副主任、电磁信息控制与效应全国重点实验室学术委员会委员、中国电子学会理事及青年工作委员会委员、陕西省电子学会常务理事兼秘书长、陕西省青年科技工作者协会副主席、长三角 G60 科创走廊重大科创平台联盟副理事长兼秘书长等职。</p>`,avatarUrl:"/avatars/jiang-wen-editorial.jpg?v=1796349329343",altAvatarUrl:"",extraAvatarUrls:[],portraitVariants:[]},{id:"02-yang-zeqian",fileName:"02-yang-zeqian.md",order:2,name:"杨泽芊",nameEn:"Zeqian Yang",role:"copi",title:"全职博士后研究员 · 青年导师（汽车电子研究所）",avatar:"yang-zeqian.jpg",altAvatar:"yang-zeqian-candid.jpg",research:"AI × Physics 物理场建模 · 智能超材料（Metamaterials）感知调控",motto:"以人工微结构超材料重塑物理波前，为智能感知注入底层物理自由度。",email:"zeqianyang1997@163.com",highlights:["西安电子科技大学博士 · 汽车电子研究所全职博士后","以第一作者身份在高水平期刊与国际会议发表学术论文 8 篇"],bodyRaw:`杨泽芊，博士毕业于**西安电子科技大学**，现任汽车电子研究所姜文教授 **AI × Physics** 团队全职博士后研究员、核心青年导师。

### 研究定位与学术成果

围绕 **AI × Physics** 核心交叉范式，主要从事**智能超材料（Metamaterials）理论与应用、复杂物理波前散射机理建模及车载智能感知前端物理场协同调控**研究，探索通过可编程人工超结构从物理源头增强多模态环境感知能力。

目前已以**第一作者身份发表高水平学术论文 8 篇**，并作为核心骨干承担团队在智能汽车电子与物理内嵌感知方向的多项前沿科研攻关课题。`,bodyHtml:`<p>杨泽芊，博士毕业于<strong>西安电子科技大学</strong>，现任汽车电子研究所姜文教授 <strong>AI × Physics</strong> 团队全职博士后研究员、核心青年导师。</p>
<h3>研究定位与学术成果</h3>
<p>围绕 <strong>AI × Physics</strong> 核心交叉范式，主要从事<strong>智能超材料（Metamaterials）理论与应用、复杂物理波前散射机理建模及车载智能感知前端物理场协同调控</strong>研究，探索通过可编程人工超结构从物理源头增强多模态环境感知能力。</p>
<p>目前已以<strong>第一作者身份发表高水平学术论文 8 篇</strong>，并作为核心骨干承担团队在智能汽车电子与物理内嵌感知方向的多项前沿科研攻关课题。</p>`,avatarUrl:"/avatars/yang-zeqian.jpg?v=1796349329345",altAvatarUrl:"/avatars/yang-zeqian-candid.jpg?v=1796349329344",extraAvatarUrls:["/avatars/yang-zeqian-candid.jpg?v=1796349329344"],portraitVariants:[]},{id:"03-ge-jiangcheng",fileName:"03-ge-jiangcheng.md",order:3,name:"葛江诚",nameEn:"Jiangcheng Ge",role:"copi",title:"全职博士后研究员 · 青年导师（汽车电子研究所）",avatar:"ge-jiangcheng.jpg",research:"新型智能传感器功能材料 · 频选感知介质与物理场抗干扰设计",motto:"从新型传感器功能材料与波场交互出发，突破复杂环境下智能感知的信噪比极限。",email:"gejc04@outlook.com",highlights:["西安电子科技大学博士 · 汽车电子研究所全职博士后","近五年发表论文 9 篇 · 申请/授权国家发明专利 8 项","荣获 IEEE iWAT 2024 国际会议优秀论文荣誉提名奖"],bodyRaw:`葛江诚，博士毕业于**西安电子科技大学**，现任汽车电子研究所姜文教授 **AI × Physics** 团队全职博士后研究员、核心青年导师。

### 研究定位与学术成果

面向智能网联汽车与 **AI × Physics** 硬件感知底座，重点开展**新型车载传感器功能材料、频率选择感知表面及高性能多物理场吸波与抗干扰介质**研究，致力于提升复杂电磁与恶劣物理工况下智能传感器的探测纯度与鲁棒性。

**近五年累计发表高水平学术论文 9 篇，申请及授权国家发明专利 8 项，曾荣获 IEEE iWAT 2024 国际学术会议优秀论文荣誉提名奖（Honorable Mention Award）**。`,bodyHtml:`<p>葛江诚，博士毕业于<strong>西安电子科技大学</strong>，现任汽车电子研究所姜文教授 <strong>AI × Physics</strong> 团队全职博士后研究员、核心青年导师。</p>
<h3>研究定位与学术成果</h3>
<p>面向智能网联汽车与 <strong>AI × Physics</strong> 硬件感知底座，重点开展<strong>新型车载传感器功能材料、频率选择感知表面及高性能多物理场吸波与抗干扰介质</strong>研究，致力于提升复杂电磁与恶劣物理工况下智能传感器的探测纯度与鲁棒性。</p>
<p><strong>近五年累计发表高水平学术论文 9 篇，申请及授权国家发明专利 8 项，曾荣获 IEEE iWAT 2024 国际学术会议优秀论文荣誉提名奖（Honorable Mention Award）</strong>。</p>`,avatarUrl:"/avatars/ge-jiangcheng.jpg?v=1796349329342",altAvatarUrl:"",extraAvatarUrls:[],portraitVariants:[]}],updatedAt:1796349340953};let M=ue,R="all",Z=!1,te="",Q=!1,ee=0,ye=0,ce=0,be=0,C="create",P="";const _=5,D=840;let S={sourceDataUri:"",croppedDataUri:"",existingUrl:"",zoom:1,panX:0,panY:0,rotation:0},x=[],U={type:"cover",index:-1},T=null,L=0;const ae="ai_physics_submission_draft_v2",Se="ai_physics_cached_members_v1",xe="ai_physics_runtime_api_base",Re="https://raw.githubusercontent.com/MrJQ-Huang/AI-Physics-homepage/main/01-content/site.json";let V="";try{V=sessionStorage.getItem(xe)||""}catch{V=""}const de={},G={},Ee=new Map,Ae=Object.fromEntries((ue.members||[]).map(t=>[t.id,t]));try{const t=localStorage.getItem(Se);if(t){const e=JSON.parse(t);if(Array.isArray(e==null?void 0:e.members)&&e.members.length>0){const a=e.members.map(i=>{const n=Ae[i.id];return(n==null?void 0:n.role)==="pi"?n:n?{...i,email:i.email||n.email||""}:i});M={...ue,members:a},ee=Number(e.updatedAt||0)}}}catch{}function O(){var i;const e=new URLSearchParams(window.location.search).get("api");if(e)return e.replace(/\/+$/,"");if(window.__LAB_API_BASE__)return String(window.__LAB_API_BASE__).replace(/\/+$/,"");if(V)return V.replace(/\/+$/,"");const a=(i=M==null?void 0:M.site)==null?void 0:i.apiBaseUrl;return a?String(a).trim().replace(/\/+$/,""):""}async function Y(){try{const t=await fetch(`${Re}?t=${Date.now()}`,{cache:"no-store"});if(!t.ok)return!1;const e=await t.json(),a=String((e==null?void 0:e.apiBaseUrl)||"").trim().replace(/\/+$/,"");if(!a||!/^https?:\/\//i.test(a))return!1;const i=O();V=a;try{sessionStorage.setItem(xe,a)}catch{}return a!==i}catch{return!1}}function we(t){return new Promise(e=>{const a=new FileReader;a.onerror=()=>e(""),a.onload=()=>{const i=new Image;i.onerror=()=>e(typeof a.result=="string"?a.result:""),i.onload=()=>{let{width:o,height:l}=i;if(o>1600||l>1600){const I=Math.min(1600/o,1600/l);o=Math.max(1,Math.round(o*I)),l=Math.max(1,Math.round(l*I))}const u=document.createElement("canvas");u.width=o,u.height=l;const m=u.getContext("2d");if(!m){e("");return}m.drawImage(i,0,0,o,l);const p=t.type==="image/png"?"image/png":"image/jpeg";e(u.toDataURL(p,.92))},i.src=String(a.result||"")},a.readAsDataURL(t)})}function ke(t,e="restored-avatar.jpg"){try{const a=/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(t||"");if(!a)return null;const i=a[1],n=window.atob(a[2]),o=new Uint8Array(n.length);for(let l=0;l<n.length;l+=1)o[l]=n.charCodeAt(l);return new File([o],e,{type:i})}catch{return null}}const ie={pi:"课题组负责人 · PI",copi:"青年导师 · Co-PI",postdoc:"博士后研究员",phd:"博士研究生",master:"硕士研究生",undergrad:"本科科研实习",alumni:"毕业校友"},Ie=[`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2">
    <circle cx="14" cy="50" r="3.5" fill="currentColor"/>
    <path d="M14 50 L54 12 M14 50 L58 38" stroke-dasharray="2.5 2.5"/>
    <path d="M27 50 A13 13 0 0 0 23.2 40.8"/>
    <path d="M38 50 A24 24 0 0 0 31 33"/>
    <path d="M49 50 A35 35 0 0 0 38.8 25.2" stroke-opacity="0.55"/>
    <circle cx="42" cy="27" r="2.5" fill="currentColor"/>
  </svg>`,`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2">
    <rect x="28" y="9" width="8" height="4" fill="currentColor"/>
    <path d="M19 11 H45 M22 8 V14 M42 8 V14"/>
    <path d="M32 14 L14 49 H50 Z" stroke-dasharray="2.5 2.5" stroke-opacity="0.65"/>
    <rect x="16" y="46" width="14" height="6"/>
    <path d="M30 49 L54 41 V55 Z" stroke-opacity="0.8"/>
  </svg>`,`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2">
    <ellipse cx="32" cy="32" rx="24" ry="10" transform="rotate(-26 32 32)" stroke-opacity="0.5"/>
    <ellipse cx="32" cy="32" rx="24" ry="10" transform="rotate(30 32 32)" stroke-opacity="0.3"/>
    <path d="M17 49 L26 27 L42 21 L50 34" stroke-width="1.5"/>
    <circle cx="17" cy="49" r="3" fill="currentColor"/>
    <circle cx="26" cy="27" r="2.6" fill="#ffffff" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="42" cy="21" r="2.6" fill="#ffffff" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="50" cy="34" r="2.5" fill="currentColor"/>
  </svg>`];function r(t=""){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function B(t=""){if(!t)return"";if(/^(https?:|data:|blob:|mailto:)/i.test(t))return t;const e=String(t).replace(/^\.?\//,""),a="./";return a.endsWith("/")?`${a}${e}`:`${a}/${e}`}function $e(t="",e=""){return t&&/[\u4e00-\u9fa5]/.test(t)?t.slice(-2):(e||t||"AI").split(/\s+/).map(a=>a[0]).join("").toUpperCase().slice(0,2)}function ne(t){if(!t)return[];const e=Array.isArray(t.extraAvatarUrls)&&t.extraAvatarUrls.length?t.extraAvatarUrls:t.altAvatarUrl?[t.altAvatarUrl]:[],a=[];for(const i of[t.avatarUrl,...e]){if(!i)continue;const n=B(i);n&&!a.includes(n)&&a.push(n)}return a}function F(t,e){return e<=1?"":e===2?t===0?"📷":"↺ 还原":t===0?`📷 1/${e}`:t===e-1?`↺ ${t+1}/${e}`:`📷 ${t+1}/${e}`}function Oe(t){if(!t||Ee.has(t))return;const e=new Image;e.decoding="async",e.src=t,Ee.set(t,e),typeof e.decode=="function"&&e.decode().catch(()=>{})}async function Te(t){var e;if(!t)return!1;try{if((e=navigator.clipboard)!=null&&e.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{const a=document.createElement("textarea");a.value=t,a.setAttribute("readonly","true"),a.style.cssText="position:fixed;left:-9999px;top:-9999px;opacity:0",document.body.appendChild(a),a.select();const i=document.execCommand("copy");return a.remove(),i}catch{return!1}}function Ce(t,e=""){const a=e||(t.avatarUrl?B(t.avatarUrl):"");return a?`<img src="${r(a)}" alt="${r(t.name)}" decoding="async" />`:`
    <div class="paper-monogram">
      <span class="glyph">${r($e(t.name,t.nameEn))}</span>
      <span class="role-tag">${r((t.role||"SCHOLAR").toUpperCase())}</span>
    </div>
  `}function re(t,e,a=0){return e.length?(e.forEach(i=>Oe(i)),e.map((i,n)=>`<img class="reel-img ${n===a?"is-active":""}" data-reel-idx="${n}" src="${r(i)}" alt="${r(t.name)}" decoding="async" />`).join("")):Ce(t)}function Le(t){const e=[];return t.email&&e.push(`<button type="button" class="swiss-link" data-copy-email="${r(t.email)}" title="点击复制邮箱到剪贴板">✉ ${r(t.email)} · 点击复制</button>`),t.website&&e.push(`<a class="swiss-link" href="${r(t.website)}" target="_blank" rel="noopener">西电教师主页 ↗</a>`),t.scholar&&e.push(`<a class="swiss-link" href="${r(t.scholar)}" target="_blank" rel="noopener">GOOGLE SCHOLAR ↗</a>`),t.github&&e.push(`<a class="swiss-link" href="${r(t.github)}" target="_blank" rel="noopener">GITHUB ↗</a>`),e.join("")}function Ne(t){const e=Array.isArray(t.portraitVariants)&&t.portraitVariants.length>0?t.portraitVariants:t.avatarUrl?[{label:"官方肖像",url:t.avatarUrl}]:[],a=Math.min(de[t.id]||0,Math.max(e.length-1,0)),i=e[a];return i?(e.forEach(n=>{const o=new Image;o.src=B(n.url)}),`
    <div class="pi-photo-column" data-pi-portrait-root="${r(t.id)}">
      <div class="pi-photo">
        <img
          data-pi-img="${r(t.id)}"
          src="${r(B(i.url))}"
          alt="${r(t.name)}"
        />
        ${e.length>1?`<span class="pi-edition-badge" data-pi-badge="${r(t.id)}">STYLE 0${a+1} // ${r(i.label)}</span>`:""}
      </div>
      ${e.length>1?`
        <div class="pi-style-switcher" role="tablist" aria-label="切换学者肖像风格">
          ${e.map((n,o)=>`
            <button
              class="pi-style-btn ${o===a?"active":""}"
              type="button"
              data-pi-switch="${r(t.id)}"
              data-variant-idx="${o}"
              data-variant-url="${r(B(n.url))}"
              data-variant-label="${r(n.label)}"
            >
              ${r(n.label)}
            </button>
          `).join("")}
        </div>
        <div class="pi-style-hint">
          <span>PORTRAIT EDITIONS</span>
          <span>点击上方按钮可切换肖像风格</span>
        </div>
      `:""}
    </div>
  `):`<div class="pi-photo-column"><div class="pi-photo">${Ce(t)}</div></div>`}function He(t){return R==="all"?t:R==="phd"?t.filter(e=>e.role==="postdoc"||e.role==="phd"):R==="master"?t.filter(e=>e.role==="master"):R==="other"?t.filter(e=>e.role==="undergrad"||e.role==="alumni"):t}function je(){const{site:t,resources:e,moments:a,members:i}=M,n=t.hero||{},o=t.pillars||[],l=t.joinUs||{},u=i.filter(s=>s.role==="pi"),m=i.filter(s=>s.role==="copi"),p=i.filter(s=>s.role!=="pi"&&s.role!=="copi"),I=He(p),c=p.filter(s=>s.role==="postdoc"||s.role==="phd").length,y=p.filter(s=>s.role==="master").length,b=p.filter(s=>s.role==="undergrad"||s.role==="alumni").length,A=B(n.poster||"/media/hero/hero-poster.jpg"),d=B(n.video4k||"/media/hero/hero-4k.mp4"),v=B(n.video1080p||"/media/hero/hero-1080p.mp4"),w=["col-7","col-5","col-5","col-7"];return`
    <!-- 自适应双极导航栏：首屏暗调 4K 视频上为通透白字，滚入白底画册后自动切换为宣纸毛玻璃墨字 -->
    <header class="navbar" id="navbar">
      <div class="container nav-inner">
        <a href="#" class="brand-mark">
          <span class="brand-square"></span>
          <span class="brand-title">${r(t.brand||"AI × PHYSICS")}</span>
          <span class="brand-sub">${r(t.labName||"")}</span>
        </a>

        <nav class="nav-links">
          <a href="#focus"><span>01</span>核心方向</a>
          <a href="#resources"><span>02</span>实验设施</a>
          <a href="#moments"><span>03</span>纪实画册</a>
          <a href="#people"><span>04</span>学术团队</a>
        </nav>

        <div class="nav-actions">
          <a class="nav-cta" href="#contact">加入我们</a>
        </div>
      </div>
    </header>

    <!-- 00 // 暗调 4K 电影首屏 -->
    <section class="hero" id="heroSection">
      <div class="hero-media">
        <img class="hero-poster" src="${r(A)}" alt="AI + Physics" />
        <video
          class="hero-video"
          id="heroVideo"
          autoplay
          muted
          loop
          playsinline
          preload="auto"
          poster="${r(A)}"
        >
          <source src="${r(d)}" type="video/mp4" media="(min-width: 769px)" />
          <source src="${r(v)}" type="video/mp4" />
        </video>
        <div class="hero-shade"></div>
      </div>

      <div class="container hero-main">
        <div class="hero-kicker">${r(n.eyebrow||"AI + PHYSICS RESEARCH INITIATIVE")}</div>
        <h1 class="hero-title">
          ${r(n.titleLine1||"")}
          <span>${r(n.titleLine2||"")}</span>
        </h1>
        <p class="hero-desc">${r(n.description||"")}</p>
        <div class="hero-btns">
          <a href="#focus" class="swiss-btn-light">阅读研究体系 ↓</a>
          <a href="#people" class="swiss-btn-outline">访问团队名录</a>
        </div>
      </div>

      <div class="hero-index-strip">
        <div class="container hero-strip-inner">
          <div class="hero-strip-metrics">
            ${(n.telemetry||[]).map(s=>`<span>${r(s.label)}: <strong style="color:#fff">${r(s.value)}</strong></span>`).join("")}
          </div>
          <button class="hero-video-btn" id="videoToggleBtn" type="button">
            ${Z?"▶ PLAY 4K STREAM":"❚❚ PAUSE 4K"}
          </button>
        </div>
      </div>
    </section>

    <!-- 01 // 瑞士建筑细线三联矩阵：三大核心研究方向 -->
    <section class="gallery-section" id="focus">
      <div class="container">
        <div class="swiss-header reveal">
          <div class="swiss-index">SECTION 01 // FOCUS</div>
          <div>
            <h2 class="swiss-heading">以物理规律锚定智能的边界</h2>
            <p class="swiss-lead">
              从车载全天候多模态成像、无人机与智能车异构视场耦合，到遵循刚柔体接触力学的具身世界模型，我们在第一性原理与大规模表征学习之间架设桥梁。
            </p>
          </div>
        </div>

        <div class="pillars-matrix reveal">
          ${o.map((s,h)=>`
            <article class="matrix-cell">
              <div>
                <div class="matrix-cell-top">
                  <span class="matrix-num">${r(s.id)}.</span>
                  <div class="matrix-svg">${Ie[h%Ie.length]}</div>
                </div>
                <div class="matrix-code" style="margin-top:26px">${r(s.code)}</div>
                <h3 class="matrix-title">${r(s.title)}</h3>
                <div class="matrix-sub">${r(s.subtitle)}</div>
                <p class="matrix-desc">${r(s.description)}</p>
              </div>
              <div class="matrix-tags">
                ${(s.tags||[]).map(E=>`<span class="matrix-tag">${r(E)}</span>`).join("")}
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>

    <!-- 02 // 美术馆无遮挡展签式画廊：实验室硬件与算力资源 -->
    <section class="gallery-section" id="resources">
      <div class="container">
        <div class="swiss-header reveal">
          <div class="swiss-index">SECTION 02 // INFRASTRUCTURE</div>
          <div>
            <h2 class="swiss-heading">实验载体与精密算力设施</h2>
            <p class="swiss-lead">
              每一项理论创新均在真实物理载具与受控标定空间中接受闭环检验。点击任意摄影展板可放大检视完整设备参数。
            </p>
          </div>
        </div>

        <div class="exhibit-grid">
          ${e.map((s,h)=>`
            <article
              class="exhibit-item ${w[h%w.length]} reveal"
              data-lightbox-type="resource"
              data-item-id="${r(s.id)}"
            >
              <div class="exhibit-frame">
                <img src="${r(B(s.image))}" alt="${r(s.title)}" loading="lazy" />
              </div>
              <div class="exhibit-plinth">
                <div class="exhibit-meta-row">
                  <span>${r(s.code||`PLATE 0${h+1}`)} — ${r(s.category||"")}</span>
                  <span>点击检视 ↗</span>
                </div>
                <h3 class="exhibit-title">${r(s.title)}</h3>
                <div class="exhibit-specs">${r(s.specs||"")}</div>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>

    <!-- 03 // 错落纪实摄影画册：实验室文化与活动瞬间 -->
    <section class="gallery-section" id="moments" style="background:var(--paper-warm)">
      <div class="container">
        <div class="swiss-header reveal">
          <div class="swiss-index">SECTION 03 // CHRONICLES</div>
          <div>
            <h2 class="swiss-heading">学术共同体的日常与远行</h2>
            <p class="swiss-lead">
              从清晨试验跑道的传感器联调、国际顶会展厅的思想交锋，到周五白板前手推公式的咖啡香与秋日山脊的清风。
            </p>
          </div>
        </div>

        <div class="essay-grid">
          ${a.map(s=>`
            <article class="essay-card reveal" data-lightbox-type="moment" data-item-id="${r(s.id)}">
              <div class="essay-photo">
                <img src="${r(B(s.image))}" alt="${r(s.title)}" loading="lazy" />
              </div>
              <div class="essay-caption-meta">
                <span>${r(s.date||"")} // ${r(s.tag||"")}</span>
                <span>${r(s.location||"")}</span>
              </div>
              <h3 class="essay-title">${r(s.title)}</h3>
              <p class="essay-text">${r(s.bodyRaw||"")}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>

    <!-- 04 // 学术人物特刊：大老板、小老板与自维护成员名录 -->
    <section class="gallery-section" id="people">
      <div class="container">
        <div class="swiss-header reveal">
          <div class="swiss-index">SECTION 04 // DIRECTORY</div>
          <div>
            <h2 class="swiss-heading">课题组学者与青年研究团队</h2>
            <p class="swiss-lead">
              所有成员档案均通过 <code>01-content/members/</code> 下的独立 Markdown 与自选头像驱动。点击任意学者卡片可展开完整个人主页。
            </p>
          </div>
        </div>

        <!-- 大老板 (PI) -->
        ${u.map(s=>`
          <div class="pi-editorial reveal">
            ${Ne(s)}
            <div>
              <div class="pi-kicker">PRINCIPAL INVESTIGATOR // 课题组负责人</div>
              <h3 class="pi-name">
                ${r(s.name)}
                <small>${r(s.nameEn||"")}</small>
              </h3>
              <div class="pi-pos">${r(s.title||"")}</div>
              ${s.motto?`<blockquote class="pi-quote">“${r(s.motto)}”</blockquote>`:""}
              ${Array.isArray(s.highlights)&&s.highlights.length?`<ul class="pi-badges">${s.highlights.map(h=>`<li>${r(h)}</li>`).join("")}</ul>`:""}
              <div class="pi-prose">${Be(s.bodyHtml||"")}</div>
              <div class="link-row">${Le(s)}</div>
            </div>
          </div>
        `).join("")}

        <!-- 小老板 (Co-PIs) -->
        ${m.length?`
          <div class="tier-divider">
            <span>POSTDOCTORAL FELLOWS & CO-ADVISORS</span>
            <span>核心青年导师团队</span>
          </div>
          <div class="copi-row">
            ${m.map(s=>{const h=ne(s),E=h.length>1,g=E?(G[s.id]||0)%h.length:0;return`
              <article class="copi-sheet reveal" data-member-id="${r(s.id)}">
                <div
                  class="copi-pic ${E?"has-easter-egg":""}"
                  ${E?`data-cycle-member="${r(s.id)}" title="点击切换生活照 (${g+1}/${h.length})"`:""}
                >
                  ${re(s,h,g)}
                  ${E?`<span class="easter-egg-dot">${r(F(g,h.length))}</span>`:""}
                </div>
                <div>
                  <h3 class="copi-sheet-name">
                    ${r(s.name)}<span>${r(s.nameEn||"")}</span>
                  </h3>
                  <div class="copi-sheet-role">${r(s.title||"")}</div>
                  <p class="copi-sheet-topic">${r(s.research||"")}</p>
                  ${Array.isArray(s.highlights)&&s.highlights.length?`<ul class="copi-highlights">${s.highlights.map(f=>`<li>${r(f)}</li>`).join("")}</ul>`:""}
                  <div class="copi-foot-actions">
                    <span class="copi-sheet-cta">查看完整成果与简介 ↗</span>
                    ${s.email?`<button type="button" class="copi-mail-link" data-copy-email="${r(s.email)}" title="点击复制邮箱到剪贴板">✉ ${r(s.email)}</button>`:""}
                  </div>
                </div>
              </article>
            `}).join("")}
          </div>
        `:""}

        <!-- 课题组成员网格 -->
        <div class="tier-divider">
          <span>POSTDOCS, GRADUATE RESEARCHERS & ALUMNI</span>
          <span>研究员与研究生名录</span>
        </div>

        <div class="directory-bar">
          <div class="swiss-tabs" id="memberFilters">
            <button class="swiss-tab ${R==="all"?"active":""}" data-filter="all" type="button">
              全部<span class="num">${p.length}</span>
            </button>
            <button class="swiss-tab ${R==="phd"?"active":""}" data-filter="phd" type="button">
              博后 & 博士<span class="num">${c}</span>
            </button>
            <button class="swiss-tab ${R==="master"?"active":""}" data-filter="master" type="button">
              硕士生<span class="num">${y}</span>
            </button>
            <button class="swiss-tab ${R==="other"?"active":""}" data-filter="other" type="button">
              本科 & 校友<span class="num">${b}</span>
            </button>
          </div>

          <button class="kit-trigger-btn" id="openMemberKitBtn" type="button">
            + 成员提交 / 修改个人档案
          </button>
        </div>

        <div class="scholars-grid">
          ${I.map(s=>{const h=ne(s),E=h.length>1,g=E?(G[s.id]||0)%h.length:0;return`
            <article class="scholar-card reveal visible" data-member-id="${r(s.id)}">
              <div
                class="scholar-portrait ${E?"has-easter-egg":""}"
                ${E?`data-cycle-member="${r(s.id)}" title="点击切换照片 (${g+1}/${h.length})"`:""}
              >
                ${re(s,h,g)}
                ${E?`<span class="easter-egg-dot">${r(F(g,h.length))}</span>`:""}
              </div>
              <div>
                <div class="scholar-meta">${r(s.title||ie[s.role]||"")}</div>
                <h4 class="scholar-name">${r(s.name)}</h4>
              </div>
              <p class="scholar-topic">${r(s.research||s.motto||"")}</p>
            </article>
          `}).join("")}
        </div>
      </div>
    </section>

    <!-- 05 // 瑞士画册风页脚 -->
    <footer class="swiss-footer" id="contact">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="swiss-index">SECTION 05 // CONTACT & ADMISSIONS</div>
            <h2 class="footer-heading">${r(l.title||"")}</h2>
            <p style="color:var(--ink-secondary);font-size:0.94rem;max-width:540px">${r(l.description||"")}</p>
            <button class="copy-mail-box" id="copyEmailBtn" data-email="${r(l.email||"")}" type="button">
              <span>✉ ${r(l.email||"")}</span>
              <span id="copyHint" style="opacity:0.75">点击复制邮箱</span>
            </button>
          </div>

          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;font-size:0.9rem;color:var(--ink-secondary)">
            <div>
              <strong style="color:var(--ink-primary);display:block;margin-bottom:6px">${r(t.brand||"AI × PHYSICS")} — ${r(t.labName||"")}</strong>
              <div>地址：${r(l.address||"")}</div>
            </div>
            ${l.github?`<div><a href="${r(l.github)}" target="_blank" rel="noopener" style="color:var(--swiss-accent);font-family:var(--font-mono);font-size:0.78rem">GITHUB ORGANIZATION / REPOSITORY ↗</a></div>`:""}
          </div>
        </div>

        <div class="colophon">
          <span>© ${new Date().getFullYear()} ${r(t.brand||"AI × PHYSICS")}. ALL RIGHTS RESERVED.</span>
          <span>PHYSICAL INTELLIGENCE & AUTONOMOUS SYSTEMS</span>
        </div>
      </div>
    </footer>

    <!-- 灯箱 -->
    <div class="modal-mask" id="lightboxModal">
      <div class="paper-lightbox" role="dialog" aria-modal="true">
        <div class="paper-lightbox-img-wrap">
          <img id="lightboxImg" src="" alt="" />
        </div>
        <div class="paper-lightbox-foot">
          <div>
            <div id="lightboxMeta" style="font-family:var(--font-mono);font-size:0.72rem;color:var(--swiss-accent);margin-bottom:6px"></div>
            <h3 id="lightboxTitle" style="font-family:var(--font-serif);font-size:1.3rem;margin-bottom:6px"></h3>
            <p id="lightboxDesc" style="color:var(--ink-secondary);font-size:0.9rem;max-width:760px"></p>
          </div>
          <button class="close-square" data-close-modal="lightboxModal" type="button">✕</button>
        </div>
      </div>
    </div>

    <!-- 成员侧滑个人档案页 -->
    <div class="modal-mask drawer-mask" id="memberDrawerModal">
      <aside class="paper-drawer" role="dialog" aria-modal="true">
        <button class="close-square" data-close-modal="memberDrawerModal" type="button">✕</button>
        <div id="memberDrawerBody"></div>
      </aside>
    </div>

    <!-- 成员在线安全提交弹窗（验证码 + 课题组口令校验直推后端待审队列） -->
    <div class="modal-mask" id="memberKitModal">
      <div class="paper-kit" role="dialog" aria-modal="true">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="swiss-index" style="margin-bottom:6px">ONLINE MEMBER SUBMISSION &amp; UPDATE</div>
            <h3 style="font-family:var(--font-serif);font-size:1.35rem">
              在线提交或修改个人主页档案（管理员审核后上线）
            </h3>
          </div>
          <button class="close-square" data-close-modal="memberKitModal" type="button">✕</button>
        </div>
        <p style="color:var(--ink-secondary);font-size:0.86rem;margin-top:8px">
          新成员可直接填写提交；<strong>已上线的同学请切换至「在已有档案基础上修改」并选择自己的姓名</strong>，系统将自动回填您当前的全部内容，修改局部后输入课题组口令与验证码即可推送更新。
        </p>

        <form class="kit-grid" id="memberKitForm">
          <div class="kit-mode-bar" role="tablist" aria-label="选择提交模式">
            <button type="button" class="kit-mode-btn active" id="kitModeCreateBtn" data-kit-mode="create">
              ✦ 新成员首次提交
            </button>
            <button type="button" class="kit-mode-btn" id="kitModeUpdateBtn" data-kit-mode="update">
              ✎ 在已有档案基础上修改
            </button>
          </div>

          <div class="kit-target-picker" id="kitTargetPicker">
            <label for="kitTargetMemberSelect">选择您的姓名以自动回填现有档案 *</label>
            <select id="kitTargetMemberSelect">
              <option value="">— 请选择您要修改的个人档案 —</option>
              ${p.map(s=>`<option value="${r(s.id)}">${r(s.name)} (${r(s.nameEn||"")}) · ${r(s.title||ie[s.role]||"")}</option>`).join("")}
            </select>
            <span class="kit-target-hint">
              选中后将自动带出您现有的全部文字与当前头像；只需改动需要更新的段落即可（不重新选图则默认保留原头像）。
            </span>
          </div>

          <div class="kit-draft-bar" id="kitDraftBar">
            <span id="kitDraftStatus">✓ 本机草稿实时防丢保护已开启（断网或关闭页面不会丢失已填内容）</span>
            <button type="button" class="kit-secondary-action" id="kitClearDraftBtn">清空草稿</button>
          </div>
          <div class="kit-item">
            <label>中文姓名 *</label>
            <input name="name" required maxlength="40" placeholder="例如：李知行" />
          </div>
          <div class="kit-item">
            <label>英文名 / 拼音 *</label>
            <input name="nameEn" required maxlength="60" placeholder="例如：Zhixing Li" />
          </div>
          <div class="kit-item">
            <label>角色分组 *</label>
            <select name="role">
              <option value="phd">博士研究生 (phd)</option>
              <option value="master" selected>硕士研究生 (master)</option>
              <option value="postdoc">博士后研究员 (postdoc)</option>
              <option value="undergrad">本科科研实习 (undergrad)</option>
              <option value="alumni">毕业校友 (alumni)</option>
            </select>
          </div>
          <div class="kit-item">
            <label>年级 / 职称头衔</label>
            <input name="title" maxlength="80" placeholder="例如：2026 级硕士研究生" />
          </div>
          <div class="kit-photo-workbench" id="kitPhotoWorkbench">
            <div class="kit-photo-slots">
              <div class="kit-slot-group">
                <div class="kit-slot-title">
                  <span>① 封面正照 (主页默认展示)</span>
                </div>
                <div class="kit-thumbs-row">
                  <div class="kit-thumb-tile active" id="kitCoverThumbTile" title="点击在下方画布中裁剪调整封面构图">
                    <span style="font-size:0.7rem;color:var(--ink-muted)">待上传</span>
                  </div>
                  <label class="kit-mini-btn" style="cursor:pointer">
                    上传 / 更换封面
                    <input type="file" id="kitAvatarFile" accept="image/jpeg,image/png,image/webp" style="display:none" />
                  </label>
                </div>
              </div>

              <div class="kit-slot-group">
                <div class="kit-slot-title">
                  <span>② 点击切换生活照 / 彩蛋照 (选填，最多 5 张，主页点照片循环切换)</span>
                </div>
                <div class="kit-thumbs-row" id="kitExtraThumbsRow"></div>
                <input type="file" id="kitExtraFilesInput" accept="image/jpeg,image/png,image/webp" multiple style="display:none" />
              </div>
            </div>

            <div class="kit-studio-grid">
              <div class="kit-crop-column">
                <div class="kit-slot-title">
                  <span id="kitCropTargetLabel">✂ 1:1 构图裁剪台（鼠标按住画面拖动移位 · 滚轮或滑块缩放）</span>
                </div>
                <div class="kit-crop-stage" id="kitCropStage">
                  <canvas id="kitCropCanvas" width="840" height="840"></canvas>
                  <div class="kit-crop-grid-overlay"></div>
                  <div class="kit-crop-empty" id="kitCropEmptyHint">上传照片或点击上方缩略图后<br/>可在此自由拖动与缩放裁剪</div>
                </div>
                <div class="kit-crop-controls">
                  <div class="kit-zoom-row">
                    <span>缩放</span>
                    <input type="range" id="kitCropZoom" min="100" max="300" step="2" value="100" />
                    <span id="kitCropZoomVal">100%</span>
                  </div>
                  <div class="kit-mini-btns">
                    <button type="button" class="kit-mini-btn" id="kitCropResetBtn">↺ 居中复原</button>
                    <button type="button" class="kit-mini-btn" id="kitCropRotateBtn">⟳ 旋转 90°</button>
                  </div>
                </div>
              </div>

              <div class="kit-preview-column">
                <div class="kit-slot-title">
                  <span>👁 主页卡片 1:1 实景预览（点击卡片头像可测试切换）</span>
                </div>
                <div class="kit-live-card-shell" id="kitLiveCardPreview"></div>
              </div>
            </div>
          </div>
          <div class="kit-item full">
            <label>研究课题关键词</label>
            <input name="research" maxlength="160" placeholder="例如：车载多模态感知 · 空地异构协同 · 具身智能" />
          </div>
          <div class="kit-item full">
            <label>学术信念 / 一句话签名</label>
            <input name="motto" maxlength="200" placeholder="例如：以物理先验照亮未知视界。" />
          </div>
          <div class="kit-item">
            <label>电子邮箱</label>
            <input name="email" type="email" maxlength="100" placeholder="yourname@stu.xidian.edu.cn" />
          </div>
          <div class="kit-item">
            <label>GitHub / 个人主页链接</label>
            <input name="github" type="url" placeholder="https://github.com/..." />
          </div>
          <div class="kit-item full">
            <label>个人主页正文 (支持 Markdown 标题、列表、加粗与链接)</label>
            <textarea name="body" rows="5" maxlength="5000" placeholder="### 研究方向&#10;- 简述你的研究课题与代表成果...&#10;&#10;### 兴趣爱好&#10;- 平时喜欢运动、摄影或开源项目..."></textarea>
          </div>

          <div class="security-box">
            <div class="kit-item">
              <label>课题组提交口令 (群内获取) *</label>
              <input name="inviteCode" required placeholder="请输入课题组内部口令" autocomplete="off" />
            </div>
            <div class="kit-item">
              <label>图形验证码 (点击图片可刷新) *</label>
              <div class="captcha-row">
                <input name="captchaCode" id="kitCaptchaInput" required placeholder="输入右侧验证码结果" autocomplete="off" style="flex:1" />
                <div class="captcha-img-box" id="kitCaptchaBox" title="点击刷新验证码">加载中...</div>
              </div>
            </div>
          </div>

          <div class="kit-feedback" id="kitFeedbackBox"></div>

          <div class="kit-offline-fallback" id="kitOfflineFallbackBox">
            <h4>⚡ 审核服务器暂时离线或隧道重连中 · 已开启应急保底通道</h4>
            <p>
              您填写的全部内容与头像已安全保存在本机草稿箱中。您可点击下方按钮尝试重连最新服务器地址，或<strong>一键导出应急离线档案包（含资料与头像图片）</strong>发送给课题组管理员，由管理员在后台一键导入上线。
            </p>
            <div class="kit-offline-actions">
              <button type="button" class="kit-offline-btn" id="kitRetryConnectBtn">
                ↻ 重新寻址并连接后端
              </button>
              <button type="button" class="kit-offline-btn primary" id="kitExportOfflineBtn">
                ⬇ 导出应急离线档案包 (.aiphysics.json)
              </button>
            </div>
          </div>

          <div class="kit-item full">
            <button class="copy-mail-box" id="kitSubmitBtn" type="submit" style="justify-content:center;width:100%">
              验证并推送至后端审核
            </button>
          </div>
        </form>
      </div>
    </div>
  `}function oe(t){const e=document.getElementById(t);e&&(e.classList.add("open"),document.body.style.overflow="hidden")}function se(t){const e=document.getElementById(t);e&&(e.classList.remove("open"),document.body.style.overflow="")}function Be(t){return t?String(t).replace(/<a\s+href="(https?:\/\/[^"]+)"(?![^>]*\btarget=)/gi,'<a href="$1" target="_blank" rel="noopener noreferrer"'):""}function qe(t){var l,u;const e=M.members.find(m=>m.id===t);if(!e)return;const a=document.getElementById("memberDrawerBody");if(!a)return;const i=ne(e),n=i.length>1;let o=n?(G[e.id]||0)%i.length:0;a.innerHTML=`
    <div style="display:flex;gap:22px;align-items:center;margin:14px 0 24px">
      <div
        id="drawerAvatarBox"
        class="drawer-avatar-box ${n?"has-easter-egg":""}"
        ${n?`title="点击切换照片 (${o+1}/${i.length})"`:""}
      >
        ${re(e,i,o)}
        ${n?`<span class="easter-egg-dot" style="opacity:1;transform:none">${r(F(o,i.length))}</span>`:""}
      </div>
      <div>
        <div class="scholar-meta">${r(ie[e.role]||e.role)}</div>
        <h3 style="font-family:var(--font-serif);font-size:1.6rem;margin:2px 0">${r(e.name)}</h3>
        <div style="color:var(--ink-muted);font-size:0.86rem">${r(e.nameEn||"")} · ${r(e.title||"")}</div>
      </div>
    </div>
    ${e.motto?`<blockquote class="pi-quote" style="font-size:0.98rem">“${r(e.motto)}”</blockquote>`:""}
    ${e.research?`<div style="font-size:0.88rem;margin-bottom:16px"><strong>研究方向：</strong>${r(e.research)}</div>`:""}
    <div class="link-row">${Le(e)}</div>
    <div class="paper-markdown">
      ${Be(e.bodyHtml)||"<p>暂未添加详细个人介绍。</p>"}
    </div>
    <div class="drawer-foot-bar">
      <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--ink-muted)">
        FILE // 01-content/members/${r(e.fileName||`${e.id}.md`)}
      </div>
      ${e.role!=="pi"&&e.role!=="copi"?`<button type="button" class="drawer-edit-btn" id="drawerEditMemberBtn" data-edit-id="${r(e.id)}">✎ 在此基础上修改我的档案</button>`:""}
    </div>
  `,a.querySelectorAll("[data-copy-email]").forEach(m=>Me(m)),n&&((l=document.getElementById("drawerAvatarBox"))==null||l.addEventListener("click",()=>{o=(o+1)%i.length,G[e.id]=o;const m=document.getElementById("drawerAvatarBox");m==null||m.querySelectorAll(".reel-img").forEach((I,c)=>{I.classList.toggle("is-active",c===o)});const p=m==null?void 0:m.querySelector(".easter-egg-dot");p&&(p.textContent=F(o,i.length))})),(u=document.getElementById("drawerEditMemberBtn"))==null||u.addEventListener("click",()=>{se("memberDrawerModal"),oe("memberKitModal"),X("update",e.id,!0),ve(),N()}),oe("memberDrawerModal")}function Ye(t,e){const i=(t==="resource"?M.resources:M.moments).find(n=>n.id===e);i&&(document.getElementById("lightboxImg").src=B(i.image||""),document.getElementById("lightboxImg").alt=i.title||"",document.getElementById("lightboxMeta").textContent=t==="resource"?`${i.code||""} — ${i.specs||""}`:`${i.date||""} · ${i.location||""}`,document.getElementById("lightboxTitle").textContent=i.title||"",document.getElementById("lightboxDesc").textContent=i.bodyRaw||"",oe("lightboxModal"))}function Me(t){if(!t||t._copyBound)return;t._copyBound=!0;const e=t.textContent;t.addEventListener("click",async a=>{a.preventDefault(),a.stopPropagation();const i=t.dataset.copyEmail||"";i&&(await Te(i),t.classList.add("is-copied"),t.textContent=`✓ 已复制 ${i}`,Ue(`✓ 已复制邮箱：${i}`),clearTimeout(t._resetTimer),t._resetTimer=setTimeout(()=>{t.classList.remove("is-copied"),t.textContent=e},2200))})}function We(){var m,p,I,c,y,b,A;const t=document.getElementById("navbar"),e=document.getElementById("heroSection"),a=()=>{if(!t||!e)return;const d=e.offsetHeight-80;t.classList.toggle("on-paper",window.scrollY>Math.max(80,d*.25))};a(),window.addEventListener("scroll",a,{passive:!0});const i=document.getElementById("heroVideo"),n=document.getElementById("videoToggleBtn");if(i){const d=()=>i.classList.add("ready");i.readyState>=2&&d(),i.addEventListener("loadeddata",d),i.addEventListener("canplay",d),Z&&i.pause()}i&&n&&n.addEventListener("click",()=>{i.paused?(i.play(),Z=!1,n.textContent="❚❚ PAUSE 4K"):(i.pause(),Z=!0,n.textContent="▶ PLAY 4K STREAM")}),document.querySelectorAll("[data-lightbox-type]").forEach(d=>{d.addEventListener("click",()=>Ye(d.dataset.lightboxType,d.dataset.itemId))}),document.querySelectorAll("[data-member-id]").forEach(d=>{d.addEventListener("click",()=>qe(d.dataset.memberId))}),document.querySelectorAll("[data-stop-drawer]").forEach(d=>{d.addEventListener("click",v=>v.stopPropagation())}),document.querySelectorAll("[data-copy-email]").forEach(d=>Me(d)),document.querySelectorAll("[data-cycle-member]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const w=d.dataset.cycleMember,s=(M.members||[]).find(f=>f.id===w),h=ne(s);if(h.length<=1)return;const E=((G[w]||0)+1)%h.length;G[w]=E,d.querySelectorAll(".reel-img").forEach((f,k)=>{f.classList.toggle("is-active",k===E)});const g=d.querySelector(".easter-egg-dot");g&&(g.textContent=F(E,h.length)),d.title=`点击切换照片 (${E+1}/${h.length})`})}),document.querySelectorAll("[data-pi-switch]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.piSwitch,w=Number(d.dataset.variantIdx||0),s=d.dataset.variantUrl,h=d.dataset.variantLabel;if(de[v]===w)return;de[v]=w;const E=document.querySelector(`[data-pi-portrait-root="${v}"]`),g=document.querySelector(`[data-pi-img="${v}"]`),f=document.querySelector(`[data-pi-badge="${v}"]`);E==null||E.querySelectorAll("[data-pi-switch]").forEach(k=>{k.classList.toggle("active",Number(k.dataset.variantIdx)===w)}),g&&s&&(g.classList.add("switching"),setTimeout(()=>{g.src=s,f&&(f.textContent=`STYLE 0${w+1} // ${h}`),g.onload=()=>g.classList.remove("switching"),setTimeout(()=>g.classList.remove("switching"),120)},140))})}),document.querySelectorAll("#memberFilters [data-filter]").forEach(d=>{d.addEventListener("click",()=>{R=d.dataset.filter,ge(!0)})});const o=document.getElementById("copyEmailBtn");o==null||o.addEventListener("click",async()=>{const d=o.dataset.email||"";await Te(d);const v=document.getElementById("copyHint");v&&(v.textContent="已复制 ✓",setTimeout(()=>v.textContent="点击复制邮箱",2200)),Ue(`✓ 已复制课题组邮箱：${d}`)}),(m=document.getElementById("openMemberKitBtn"))==null||m.addEventListener("click",()=>{oe("memberKitModal"),ze(),pe(),N()}),document.querySelectorAll("[data-kit-mode]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.kitMode==="update"?"update":"create";v==="create"&&C==="update"&&le(!0),X(v,P,!1),pe(),K()})}),(p=document.getElementById("kitTargetMemberSelect"))==null||p.addEventListener("change",d=>{const v=String(d.target.value||"").trim();P=v,v&&(De(v),ve())}),(I=document.getElementById("kitCaptchaBox"))==null||I.addEventListener("click",()=>{N()}),(c=document.getElementById("kitClearDraftBtn"))==null||c.addEventListener("click",()=>{le(!0)}),(y=document.getElementById("kitRetryConnectBtn"))==null||y.addEventListener("click",async()=>{const d=document.getElementById("kitRetryConnectBtn");d&&(d.textContent="正在寻址重连..."),await Y();const v=await N();d&&(d.textContent="↻ 重新寻址并连接后端"),v?$("✓ 已成功连接至后端审核服务！请输入验证码后直接点击下方推送。",!0):$("当前仍未连接上审核服务器，建议直接点击「导出应急离线档案包」发给管理员。",!1)}),(b=document.getElementById("kitExportOfflineBtn"))==null||b.addEventListener("click",()=>{Ge()});const l=document.getElementById("memberKitForm");l==null||l.addEventListener("input",()=>{J(),K()}),l==null||l.addEventListener("change",()=>{J(),K()}),Fe(),(A=document.getElementById("memberKitForm"))==null||A.addEventListener("submit",async d=>{var E;d.preventDefault();const v=d.currentTarget;let w=O();if(w||(await Y(),w=O()),!w){q(!0),$("未检测到在线审核地址，已为您开启下方应急离线档案包导出通道。",!1);return}if(Q)return;if(C==="update"&&!P){$("请先在上方下拉框中选择您要修改的个人档案。",!1),(E=document.getElementById("kitTargetMemberSelect"))==null||E.focus();return}if(!te){$("正在获取安全验证码，若服务器维护中可使用下方应急离线包通道...",!1),await N()||q(!0);return}const s=()=>{const g=new FormData(v),f=new FormData;if(f.append("captchaId",te),f.append("captchaCode",String(g.get("captchaCode")||"").trim()),f.append("inviteCode",String(g.get("inviteCode")||"").trim()),C==="update"&&P){f.append("targetMemberId",P);const k=x.filter(z=>z.kind==="existing"&&z.rawRef).map(z=>z.rawRef);f.append("keepExtraAvatars",JSON.stringify(k))}if(f.append("name",String(g.get("name")||"").trim()),f.append("nameEn",String(g.get("nameEn")||"").trim()),f.append("role",String(g.get("role")||"master")),f.append("title",String(g.get("title")||"").trim()),f.append("research",String(g.get("research")||"").trim()),f.append("motto",String(g.get("motto")||"").trim()),f.append("email",String(g.get("email")||"").trim()),f.append("github",String(g.get("github")||"").trim()),f.append("bodyRaw",String(g.get("body")||"").trim()),S.croppedDataUri){const k=ke(S.croppedDataUri,"cover-portrait.jpg");k&&f.append("avatarFile",k)}return x.filter(k=>k.kind==="new"&&k.croppedDataUri).slice(0,_).forEach((k,z)=>{const fe=ke(k.croppedDataUri,`lifestyle-${z+1}.jpg`);fe&&f.append("extraAvatarFiles",fe)}),f},h=document.getElementById("kitSubmitBtn");Q=!0,h&&(h.textContent="正在校验验证码并加密推送...");try{let g;try{g=await fetch(`${w}/api/v1/submissions`,{method:"POST",body:s()})}catch{if(await Y())w=O(),g=await fetch(`${w}/api/v1/submissions`,{method:"POST",body:s()});else throw new Error("network_unreachable")}if(g.status>=502||g.status===404){if(await Y()){await N(),$("检测到服务器隧道已更新，验证码已自动刷新，请重新输入验证码提交。",!1);return}q(!0),$(`审核网关暂时不可达 (HTTP ${g.status})，草稿已自动保存，您可使用下方「导出应急离线档案包」保底回传。`,!1);return}const f=await g.json().catch(()=>({}));if(g.ok){q(!1);const k=C==="update";le(!0),$(`✓ ${k?"档案修改申请已提交！管理员审核通过后将自动更新您的主页内容与生活照。":f.message||"提交成功！待管理员审核通过后将在门户展示。"}（回执单号：${f.submissionId||"OK"}）`,!0),await N()}else{$(f.detail||`提交未通过校验 (HTTP ${g.status})，请重试。`,!1),await N();const k=document.getElementById("kitCaptchaInput");k&&(k.value="")}}catch{q(!0),$("连接后端审核服务器失败！您的资料已保存在本机草稿箱，可直接点击下方「导出应急离线档案包」发给管理员导入。",!1)}finally{Q=!1,h&&(h.textContent=C==="update"?"验证并提交修改申请":"验证并推送至后端审核")}}),document.querySelectorAll("[data-close-modal]").forEach(d=>{d.addEventListener("click",()=>se(d.dataset.closeModal))}),document.querySelectorAll(".modal-mask").forEach(d=>{d.addEventListener("click",v=>{v.target===d&&se(d.id)})});const u=new IntersectionObserver(d=>{d.forEach(v=>{v.isIntersecting&&(v.target.classList.add("visible"),u.unobserve(v.target))})},{threshold:.08});document.querySelectorAll(".reveal:not(.visible)").forEach(d=>u.observe(d))}window.addEventListener("keydown",t=>{t.key==="Escape"&&["lightboxModal","memberDrawerModal","memberKitModal"].forEach(se)});function Ue(t){let e=document.getElementById("paperSyncToast");e||(e=document.createElement("div"),e.id="paperSyncToast",e.style.cssText="position:fixed;bottom:24px;right:24px;z-index:400;padding:10px 18px;background:#111317;color:#fff;font-family:var(--font-mono);font-size:0.74rem;transition:opacity 0.3s ease;",document.body.appendChild(e)),e.textContent=t,e.style.opacity="1",clearTimeout(e._t),e._t=setTimeout(()=>e.style.opacity="0",2600)}function ge(t=!1){const e=window.scrollY;document.getElementById("app").innerHTML=je(),t&&(document.querySelectorAll(".reveal").forEach(a=>a.classList.add("visible")),window.scrollTo({top:e,behavior:"instant"})),We()}function $(t,e=!1){const a=document.getElementById("kitFeedbackBox");a&&(a.textContent=t,a.style.display="block",a.classList.toggle("success",e))}function H(){if(U.type==="cover")return S.sourceDataUri?S:null;const t=x[U.index];return t&&t.kind==="new"&&t.sourceDataUri?t:null}function Pe(t,e){if(!t||!e)return{panX:0,panY:0,scale:1};const a=D,i=e.naturalWidth||1,n=e.naturalHeight||1,o=t.rotation%180===0?i:n,l=t.rotation%180===0?n:i,m=Math.max(a/o,a/l)*(t.zoom||1),p=Math.max(0,(o*m-a)/2),I=Math.max(0,(l*m-a)/2);return t.panX=Math.max(-p,Math.min(p,t.panX||0)),t.panY=Math.max(-I,Math.min(I,t.panY||0)),{panX:t.panX,panY:t.panY,scale:m}}function j(t=!0){const e=document.getElementById("kitCropCanvas"),a=document.getElementById("kitCropEmptyHint"),i=document.getElementById("kitCropZoom"),n=document.getElementById("kitCropZoomVal"),o=document.getElementById("kitCropTargetLabel");if(!e)return;const l=e.getContext("2d");if(!l)return;const u=H();if(o&&(o.textContent=U.type==="cover"?"✂ 正在调整：封面正照（按住画面拖动移位 · 滚轮/滑块缩放）":`✂ 正在调整：生活照 #${U.index+1}（按住画面拖动移位 · 滚轮/滑块缩放）`),!u||!T){l.clearRect(0,0,e.width,e.height),a&&(a.style.display="grid",a.innerHTML=U.type==="cover"&&S.existingUrl?"当前正在使用线上已有封面<br/>上传新照片后可在此自由拖动与裁剪":"上传新照片或点击上方新图片缩略图<br/>可在此自由拖动移位与缩放构图"),i&&(i.value="100",i.disabled=!0),n&&(n.textContent="100%");return}a&&(a.style.display="none"),i&&(i.disabled=!1,i.value=String(Math.round((u.zoom||1)*100))),n&&(n.textContent=`${Math.round((u.zoom||1)*100)}%`);const m=D,{panX:p,panY:I,scale:c}=Pe(u,T);l.clearRect(0,0,m,m),l.fillStyle="#f6f5f0",l.fillRect(0,0,m,m),l.save(),l.translate(m/2+p,m/2+I),l.rotate((u.rotation||0)*Math.PI/180),l.drawImage(T,-T.naturalWidth*c/2,-T.naturalHeight*c/2,T.naturalWidth*c,T.naturalHeight*c),l.restore(),t&&(window.clearTimeout(be),be=window.setTimeout(()=>{u.croppedDataUri=e.toDataURL("image/jpeg",.88),me(),J(),K()},50))}function W(t,e=-1){U={type:t,index:e},t==="cover"?L=0:e>=0&&(L=(!!(S.croppedDataUri||S.existingUrl)?1:0)+e);const a=H();if(!a){T=null,me(),j(!1),J();return}const i=new Image;i.onload=()=>{T=i,a.croppedDataUri?j(!1):j(!0),me(),J()},i.src=a.sourceDataUri}function me(){const t=document.getElementById("kitCoverThumbTile");if(t){t.classList.toggle("active",U.type==="cover");const a=S.croppedDataUri||S.existingUrl;a?t.innerHTML=`<img src="${r(a)}" alt="封面" /><span class="kit-thumb-tag">封面</span>`:t.innerHTML='<span style="font-size:0.7rem;color:var(--ink-muted)">待上传</span>'}const e=document.getElementById("kitExtraThumbsRow");if(e&&(e.innerHTML="",x.forEach((a,i)=>{const n=document.createElement("div");n.className=`kit-thumb-tile ${U.type==="extra"&&U.index===i?"active":""}`;const o=a.kind==="new"?a.croppedDataUri||a.sourceDataUri:a.url;n.title=a.kind==="new"?`点击在下方裁剪调整生活照 #${i+1}`:`已上线生活照 #${i+1}`,n.innerHTML=`
      <img src="${r(o)}" alt="生活照 ${i+1}" />
      <span class="kit-thumb-tag">生活 ${i+1}</span>
    `;const l=document.createElement("button");l.type="button",l.className="kit-thumb-del",l.textContent="✕",l.title="移除这张生活照",l.addEventListener("click",u=>{u.stopPropagation(),x.splice(i,1),L=0,W("cover",-1),K()}),n.appendChild(l),n.addEventListener("click",()=>{a.kind==="new"?W("extra",i):(L=(!!(S.croppedDataUri||S.existingUrl)?1:0)+i,J())}),e.appendChild(n)}),x.length<_)){const a=document.createElement("button");a.type="button",a.className="kit-thumb-add",a.innerHTML=`<strong style="font-size:1rem;line-height:1">+</strong><span>生活照 (${x.length}/${_})</span>`,a.addEventListener("click",()=>{var i;(i=document.getElementById("kitExtraFilesInput"))==null||i.click()}),e.appendChild(a)}}function _e(){const t=S.croppedDataUri||S.existingUrl,e=x.map(a=>a.kind==="new"?a.croppedDataUri||a.sourceDataUri:a.url).filter(Boolean);return[t,...e].filter(Boolean)}function J(){var I;const t=document.getElementById("kitLiveCardPreview"),e=document.getElementById("memberKitForm");if(!t||!e)return;const a=new FormData(e),i=String(a.get("name")||"").trim()||"您的姓名",n=String(a.get("nameEn")||"").trim()||"Your Name",o=String(a.get("role")||"master"),l=String(a.get("title")||"").trim()||ie[o]||"课题组成员",u=String(a.get("research")||a.get("motto")||"").trim()||"在此实时预览主页展示效果…",m=_e();L>=m.length&&(L=0),m[L];const p=m.length>1;t.innerHTML=`
    <article class="scholar-card">
      <div
        class="scholar-portrait ${p?"has-easter-egg":""}"
        id="kitPreviewCardPortrait"
        ${p?'title="点击测试多张照片切换效果"':""}
      >
        ${m.length?re({name:i,nameEn:n,role:o},m,L):`<div class="paper-monogram"><span class="glyph">${r($e(i,n))}</span><span class="role-tag">${r(o.toUpperCase())}</span></div>`}
        ${p?`<span class="easter-egg-dot" style="opacity:1;transform:none">${r(F(L,m.length))} 点击测试</span>`:""}
      </div>
      <div>
        <div class="scholar-meta">${r(l)}</div>
        <h4 class="scholar-name">${r(i)}</h4>
      </div>
      <p class="scholar-topic">${r(u)}</p>
    </article>
  `,p&&((I=document.getElementById("kitPreviewCardPortrait"))==null||I.addEventListener("click",()=>{L=(L+1)%m.length;const c=document.getElementById("kitPreviewCardPortrait");c==null||c.querySelectorAll(".reel-img").forEach((b,A)=>{b.classList.toggle("is-active",A===L)});const y=c==null?void 0:c.querySelector(".easter-egg-dot");y&&(y.textContent=`${F(L,m.length)} 点击测试`)}))}function pe(){W(U.type,U.index)}function Fe(){var m,p,I;(m=document.getElementById("kitCoverThumbTile"))==null||m.addEventListener("click",()=>{W("cover",-1)});const t=document.getElementById("kitAvatarFile");t==null||t.addEventListener("change",async()=>{var b;const c=(b=t.files)==null?void 0:b[0];if(!c)return;if(c.size>5*1024*1024){$("封面照片体积不能超过 5 MB，请压缩后重试。",!1),t.value="";return}const y=await we(c);t.value="",y&&(S={sourceDataUri:y,croppedDataUri:"",existingUrl:"",zoom:1,panX:0,panY:0,rotation:0},W("cover",-1))});const e=document.getElementById("kitExtraFilesInput");e==null||e.addEventListener("change",async()=>{const c=Array.from(e.files||[]);if(e.value="",!c.length)return;const y=_-x.length;if(y<=0){$(`生活照最多可添加 ${_} 张。`,!1);return}let b=-1;for(const A of c.slice(0,y)){if(A.size>5*1024*1024){$(`图片「${A.name}」超过 5 MB，已跳过。`,!1);continue}const d=await we(A);d&&(x.push({kind:"new",sourceDataUri:d,croppedDataUri:"",zoom:1,panX:0,panY:0,rotation:0}),b=x.length-1,await new Promise(v=>{const w=new Image;w.onload=()=>{const s=x[b],h=document.createElement("canvas");h.width=D,h.height=D;const E=h.getContext("2d"),{panX:g,panY:f,scale:k}=Pe(s,w);E.fillStyle="#f6f5f0",E.fillRect(0,0,D,D),E.save(),E.translate(D/2+g,D/2+f),E.drawImage(w,-w.naturalWidth*k/2,-w.naturalHeight*k/2,w.naturalWidth*k,w.naturalHeight*k),E.restore(),s.croppedDataUri=h.toDataURL("image/jpeg",.88),v()},w.onerror=()=>v(),w.src=d}))}b>=0&&W("extra",b)});const a=document.getElementById("kitCropStage");let i=!1,n=0,o=0;a==null||a.addEventListener("pointerdown",c=>{var b;!H()||!T||(i=!0,n=c.clientX,o=c.clientY,(b=a.setPointerCapture)==null||b.call(a,c.pointerId))}),a==null||a.addEventListener("pointermove",c=>{if(!i)return;const y=H();if(!y||!T)return;const b=a.getBoundingClientRect(),A=D/Math.max(b.width,1);y.panX+=(c.clientX-n)*A,y.panY+=(c.clientY-o)*A,n=c.clientX,o=c.clientY,j(!0)});const l=()=>{i=!1};a==null||a.addEventListener("pointerup",l),a==null||a.addEventListener("pointercancel",l),a==null||a.addEventListener("wheel",c=>{const y=H();if(!y||!T)return;c.preventDefault();const b=c.deltaY<0?.08:-.08;y.zoom=Math.max(1,Math.min(3,(y.zoom||1)+b)),j(!0)},{passive:!1});const u=document.getElementById("kitCropZoom");u==null||u.addEventListener("input",()=>{const c=H();!c||!T||(c.zoom=Math.max(1,Math.min(3,Number(u.value||100)/100)),j(!0))}),(p=document.getElementById("kitCropResetBtn"))==null||p.addEventListener("click",()=>{const c=H();!c||!T||(c.zoom=1,c.panX=0,c.panY=0,c.rotation=0,j(!0))}),(I=document.getElementById("kitCropRotateBtn"))==null||I.addEventListener("click",()=>{const c=H();!c||!T||(c.rotation=((c.rotation||0)+90)%360,c.panX=0,c.panY=0,j(!0))})}function X(t,e="",a=!0){var o,l,u;C=t==="update"?"update":"create",(o=document.getElementById("kitModeCreateBtn"))==null||o.classList.toggle("active",C==="create"),(l=document.getElementById("kitModeUpdateBtn"))==null||l.classList.toggle("active",C==="update"),(u=document.getElementById("kitTargetPicker"))==null||u.classList.toggle("visible",C==="update");const i=document.getElementById("kitTargetMemberSelect"),n=document.getElementById("kitSubmitBtn");if(n&&!Q&&(n.textContent=C==="update"?"验证并提交修改申请":"验证并推送至后端审核"),C==="create"){P="",i&&(i.value=""),S.existingUrl="",x=x.filter(m=>m.kind==="new");return}e&&(P=e,i&&(i.value=e),a&&De(e))}function De(t){const e=document.getElementById("memberKitForm"),a=(M.members||[]).find(o=>o.id===t);if(!e||!a)return;e.elements.name.value=a.name||"",e.elements.nameEn.value=a.nameEn||"",["postdoc","phd","master","undergrad","alumni"].includes(a.role)&&(e.elements.role.value=a.role),e.elements.title.value=a.title||"",e.elements.research.value=a.research||"",e.elements.motto.value=a.motto||"",e.elements.email.value=a.email||"",e.elements.github.value=a.github||"",e.elements.body.value=a.bodyRaw||"",S={sourceDataUri:"",croppedDataUri:"",existingUrl:a.avatarUrl?B(a.avatarUrl):"",zoom:1,panX:0,panY:0,rotation:0},x=(Array.isArray(a.extraAvatarUrls)&&a.extraAvatarUrls.length?a.extraAvatarUrls:a.altAvatarUrl?[a.altAvatarUrl]:[]).filter(Boolean).slice(0,_).map(o=>({kind:"existing",url:B(o),rawRef:o})),L=0,W("cover",-1);const n=document.getElementById("kitDraftStatus");n&&(n.textContent=`✓ 已自动载入「${a.name}」的当前主页内容与照片，直接修改即可`)}function q(t){const e=document.getElementById("kitOfflineFallbackBox");e&&e.classList.toggle("visible",!!t)}function ve(){const t=document.getElementById("memberKitForm");if(!t)return;const e=new FormData(t),a={mode:C,targetMemberId:C==="update"?P:"",name:String(e.get("name")||""),nameEn:String(e.get("nameEn")||""),role:String(e.get("role")||"master"),title:String(e.get("title")||""),research:String(e.get("research")||""),motto:String(e.get("motto")||""),email:String(e.get("email")||""),github:String(e.get("github")||""),body:String(e.get("body")||""),coverCropped:S.croppedDataUri||"",extraItems:x.map(n=>n.kind==="existing"?{kind:"existing",url:n.url,rawRef:n.rawRef}:{kind:"new",croppedDataUri:n.croppedDataUri||""}),savedAt:Date.now()};if(a.name||a.nameEn||a.title||a.research||a.motto||a.email||a.body||a.coverCropped||a.extraItems.length>0)try{localStorage.setItem(ae,JSON.stringify(a));const n=document.getElementById("kitDraftStatus");if(n){const o=new Date(a.savedAt).toLocaleTimeString("zh-CN",{hour12:!1});n.textContent=`✓ 草稿已实时暂存于本机 (${o})`}}catch{try{localStorage.setItem(ae,JSON.stringify({...a,coverCropped:"",extraItems:[]}))}catch{}}}function K(){window.clearTimeout(ce),ce=window.setTimeout(ve,260)}function ze(){const t=document.getElementById("memberKitForm");if(t)try{const e=localStorage.getItem(ae);if(!e)return;const a=JSON.parse(e);if(!a||typeof a!="object")return;if(a.mode==="update"){if(X("update",a.targetMemberId||"",!1),a.targetMemberId){const o=(M.members||[]).find(l=>l.id===a.targetMemberId);o!=null&&o.avatarUrl&&!a.coverCropped&&(S.existingUrl=B(o.avatarUrl))}}else X("create","",!1);const i=["name","nameEn","role","title","research","motto","email","github","body"];let n=!1;for(const o of i)a[o]&&t.elements[o]&&(t.elements[o].value=a[o],n=!0);if(a.coverCropped&&(S={sourceDataUri:a.coverCropped,croppedDataUri:a.coverCropped,existingUrl:"",zoom:1,panX:0,panY:0,rotation:0},n=!0),Array.isArray(a.extraItems)&&a.extraItems.length&&(x=a.extraItems.map(o=>o.kind==="existing"?{kind:"existing",url:o.url,rawRef:o.rawRef}:o.croppedDataUri?{kind:"new",sourceDataUri:o.croppedDataUri,croppedDataUri:o.croppedDataUri,zoom:1,panX:0,panY:0,rotation:0}:null).filter(Boolean).slice(0,_),n=!0),n){const o=document.getElementById("kitDraftStatus");if(o&&a.savedAt){const l=new Date(a.savedAt).toLocaleString("zh-CN",{hour12:!1});o.textContent=`✓ 已为您自动恢复上次未提交的草稿（保存于 ${l}）`}}}catch{}}function le(t=!1){window.clearTimeout(ce),S={sourceDataUri:"",croppedDataUri:"",existingUrl:"",zoom:1,panX:0,panY:0,rotation:0},x=[],T=null,U={type:"cover",index:-1},L=0;try{localStorage.removeItem(ae)}catch{}if(t){const e=document.getElementById("memberKitForm");e==null||e.reset(),X("create","",!1),pe();const a=document.getElementById("kitDraftStatus");a&&(a.textContent="✓ 已清空本地草稿")}}function Ge(){const t=document.getElementById("memberKitForm");if(!t)return;if(C==="update"&&!P){$("请先在上方下拉框中选择您要修改的个人档案后再导出。",!1);return}const e=new FormData(t),a=String(e.get("name")||"").trim(),i=String(e.get("nameEn")||"").trim();if(!a||!i){$("请至少填写「中文姓名」和「英文名 / 拼音」后再导出应急档案包。",!1);return}const n=C==="update"?x.filter(p=>p.kind==="existing"&&p.rawRef).map(p=>p.rawRef):void 0,o={schema:"ai-physics-offline-submission/v1",exportedAt:new Date().toISOString(),profile:{...C==="update"&&P?{targetMemberId:P,keepExtraAvatars:n}:{},name:a,nameEn:i,role:String(e.get("role")||"master"),title:String(e.get("title")||"").trim(),research:String(e.get("research")||"").trim(),motto:String(e.get("motto")||"").trim(),email:String(e.get("email")||"").trim(),github:String(e.get("github")||"").trim(),bodyRaw:String(e.get("body")||"").trim()},avatarDataUri:S.croppedDataUri||"",extraAvatarDataUris:x.filter(p=>p.kind==="new"&&p.croppedDataUri).map(p=>p.croppedDataUri)},l=new Blob([JSON.stringify(o,null,2)],{type:"application/json;charset=utf-8"}),u=i.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"member",m=document.createElement("a");m.href=URL.createObjectURL(l),m.download=`member-submission-${u}.aiphysics.json`,document.body.appendChild(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(m.href),2e3),$(`✓ 已导出应急离线包「member-submission-${u}.aiphysics.json」（内含文字资料、裁剪封面与生活照），请直接发送给课题组管理员在后台一键导入！`,!0)}async function N(){let t=O();const e=document.getElementById("kitCaptchaBox");if(!e)return!1;if(t||(await Y(),t=O()),!t)return e.textContent="离线 / 点击重试",q(!0),!1;e.textContent="刷新中...";const a=async i=>{const n=new AbortController,o=setTimeout(()=>n.abort(),4500);try{const l=await fetch(`${i}/api/v1/captcha`,{cache:"no-store",signal:n.signal});if(clearTimeout(o),!l.ok)throw new Error("captcha failed");return await l.json()}catch(l){throw clearTimeout(o),l}};try{let i;try{i=await a(t)}catch{if(!await Y())throw new Error("captcha unreachable");i=await a(O())}return te=i.captchaId||"",q(!1),i.svgDataUri?e.innerHTML=`<img src="${r(i.svgDataUri)}" alt="验证码" />`:e.textContent="点击重试",!0}catch{return te="",e.textContent="离线 / 点击重试",q(!0),!1}}async function he(t=!1){let e=O();if(!e)return;const a=Date.now();if(t&&a-ye<2500)return;ye=a;const i=async n=>{const o=new AbortController,l=setTimeout(()=>o.abort(),4500);try{const u=await fetch(`${n}/api/v1/public/members`,{signal:o.signal,cache:"no-store"});if(clearTimeout(l),!u.ok)throw new Error("members failed");return await u.json()}catch(u){throw clearTimeout(l),u}};try{let n;try{n=await i(e)}catch{if(!await Y())return;e=O(),n=await i(e)}if(!Array.isArray(n.members)||n.members.length===0&&!n.updatedAt||t&&n.updatedAt&&n.updatedAt===ee)return;ee=n.updatedAt||a;const o=n.members.map(m=>{const p=Ae[m.id],I=(c,y)=>{if(!c)return"";if(y){const b=c.split("?")[0].split("/").pop(),A=y.split("?")[0].split("/").pop();if(b&&b===A)return y}return/^(https?:|data:|blob:)/i.test(c)?c:c.startsWith("/api/")?`${e}${c}`:c};return(p==null?void 0:p.role)==="pi"?p:{...m,email:m.email||(p==null?void 0:p.email)||"",avatarUrl:I(m.avatarUrl,p==null?void 0:p.avatarUrl),altAvatarUrl:I(m.altAvatarUrl,p==null?void 0:p.altAvatarUrl),extraAvatarUrls:Array.isArray(m.extraAvatarUrls)?m.extraAvatarUrls.map((c,y)=>{var b;return I(c,(b=p==null?void 0:p.extraAvatarUrls)==null?void 0:b[y])}).filter(Boolean):[],portraitVariants:Array.isArray(m.portraitVariants)?m.portraitVariants.map((c,y)=>{var b,A;return{...c,url:I(c.url,(A=(b=p==null?void 0:p.portraitVariants)==null?void 0:b[y])==null?void 0:A.url)}}):[]}}),l=JSON.stringify(o)!==JSON.stringify(M.members);M={...M,members:o};try{localStorage.setItem(Se,JSON.stringify({updatedAt:ee,members:o}))}catch{}const u=document.querySelector(".modal-mask.open");l&&!u&&ge(!0)}catch{}}ge(!1);he(!1);document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&he(!0)});window.addEventListener("focus",()=>{he(!0)});
