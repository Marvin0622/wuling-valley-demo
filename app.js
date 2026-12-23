/* 雾岭谷：最后九十天 V2.0 双构建脚本（零外部依赖） */
(function(){
'use strict';
window.__WULING_DATA__ = {"rules":{"version":"1.0.0","opening":800000,"dues":1050000,"minCash":100000,"minRep":80,"baseRep":81,"service":18,"s":[["S0","山脊放晴",1000,680,160,35,13],["S1","雾锁山腰",920,0,330,0,30],["S2","邻城抢客",600,180,120,25,22],["S3","音乐节散场",2240,50,40,4,4]],"e":[["E0","照常",0],["E1","邻线转入",360],["E2","车队撤团",-300]],"h":[["H0","续建栈道",280000,0],["H1","封存并改工坊",100000,5],["H2","只做封存",20000,-1]],"r":[["R0","窄桥往返",0,900,10,60,-3],["R1","沿溪环线",130000,1450,24,80,3],["R2","直达接驳",180000,2000,4,25,0]],"z":[["Z0","山门集散",0,0,0],["Z1","老街落客",12000,150,20]],"p":[["P0","逐日合作"],["P1","保量联营"]],"c":[["C0","原价预约",0,98,0,0],["C1","全园直播降价",30000,68,800,-3],["C2","限量讲解",40000,128,-260,6]],"a":[["A0","保持现状",0,0,0,0,0,0],["A1","预约分流",20000,0,0,600,0,0],["A2","街巷小集",18000,100,20,0,6,2]],"deal":{"visits":4000,"hit":40000,"miss":-50000,"hitRep":4,"missRep":-7},"passNet":10,"schema":{"s":"id,label,base,deckDemand,craftDemand,deckValue,craftValue","e":"id,label,lateDemand","h":"id,label,cost,reputation","r":"id,label,cost,capacity,routeNet,streetPercent,reputation","z":"id,label,cost,capacityLoss,streetPP","p":"id,label","c":"id,label,cost,price,delta,reputation","a":"id,label,cost,capacityLoss,streetPP,diverted,fairNet,rep"},"ids":"All engine indices zero-based. combo order s,e,h,r,z,p,c,a. Money integer CNY."},"content":{"version":"1.0.0","intro":"账上还剩八十万。董事长让你在九十天内，给这座山换一条活路。","news":[["晴窗","摄影营地订满，北坡将在假期持续放晴。","山腰正常开放。"],["雾带","带孩子的客人纷纷问起能躲雨的去处。","栈道五天均关闭。"],["分流","邻县的新乐园启动低价预售。","周边家庭客减少。"],["散场","河对岸的演唱会要提前散场。","停留时间短，换乘需求陡增。"]],"intel":[["营地把闹钟定在五点，都是想拍一次日出的。","剔掉新项目，日需求估计一千。","栈道净增约六百八十，工坊约一百六十，都是每天。"],["小娃想做把扇子。要是山上白茫茫，至少手里还有件东西。","老客底盘约九百二十，山腰还在雾带里。","工坊能多引来三百三十人一天。这次栈道封闭，栈道增量为零。"],["家长群在比隔壁开业价。几车客人改了目的地。","老客还剩每天六百上下，别把扩容当成引流。","栈道约多一百八十，工坊多一百二十。都不够摆满大巴。"],["音乐节散场后，我们还能待半天，怎么上山最快？","每天约两千二百四十人想过来，客流可能超过接待能力。","栈道每天增加五十人，工坊四十人。散场人多，停留时间短。"]],"witness":["林岚 · 一线导游","许遥 · 预订主管","周凯 · 渠道经理"],"events":[["照常","订车量与排班表相符。","后三天每天需求不变。",0],["邻线转入","邻线维修，调度在询问转场车位。","后三天每天增加 360 人需求。",360],["车队撤团","车队迟迟没有付余款。","后三天每天减少 300 人需求。",-300]],"endings":{"F0":["周一的工资单","财务把付款单轻轻推了回来。你得先解释，钱从哪儿来。"],"F1":["没留下过冬的钱","工资付清了。第一场雪之前，山上的车还能跑几趟？"],"F2":["一星长评","评语贴在会议桌上。先查口碑分项，再决定该找谁谈。"],"W0":["灯留到了冬天","没有一纸保量承诺。你拿到了下一季的经营权。"],"W1":["归还钥匙","任命书到了。老街的门还是关着，师傅带走了徒弟。"],"W2":["第二张长凳","师傅把门前的长凳换成了两张。下个假期，他还准备开门。"]},"talks":{"route":["栈道我替你盯，车到哪儿下人？","你给了我们工坊，还得让人找得到门。","你说先把钱留住。现在还要修路吗？"],"contract":["我照常出摊。备多少竹条，我自己担。","四千人次写进合同，我就把徒弟从县城叫回来。"],"crisis":["先按现在的走，别再往里投了。","先把没名额的游客劝回去。桥不会因此变宽。","我能把摊子挪到巷口，但你得给我留一块摆桌子的地。"]},"routeAnswers":["窄桥来回抢一条路，不会因为多摆张桌子就变宽。","直通车会把客人从门外带走。若改了工坊，直达车会让工坊的人均净额减半。","本局不加新项目，每天预计有 {base} 人想来。"],"ticketAnswers":["按原价和已签项目，前两天每天约有 {normalDemand} 人想来。","按原价，每个入园者先留 {normalUnit} 元，还要另算街巷增量。","买不到还可以改天，到了门口进不去，谁来赔我一天？"],"rescueAnswers":["我看的是铺门口的计数器，前两天共 {earlyPass} 人次。","小集每天要从通道里让出一百个接待名额。","{dealText}"],"dealText":["咱们没有签保量，这笔奖赔不存在。","达标收四万，没达标赔五万。两种结果相差九万。"],"templateNotes":{"base":"s 行下标 2","normalDemand":"base + 已签项目对应日增量","normalUnit":"按 C0 计算的 J","earlyPass":"前两天过街合计","dealText":"按 p 索引 dealText。所有值以规则计算为准。"}},"learning":{"planning":[["客源与定位","问导游、预订或渠道，决定服务摄影、自驾、亲子、价格敏感或赶时间的游客。","同一个栈道在晴天与雾天的到访增量。问“项目有吸引力，谁能抵达？” "],["资源适宜性","在坡顶与街区之间选项目。查天气敏感区和已开发用地。","栈道完工与实际开放各有一条状态。建设完成不保证获得运营天数。"],["功能分区","把集散服务牌移至入口或商街。对照等候空间和可摆摊面积。","旅客进入、集散、消费和回程的图层分别亮起。选址造成通行代价。"],["线路组织","比较尽端折返、单向环线与直达快线。","显示服务覆盖、绕行和瓶颈。旁路节约时间，也可能带走商户客流。"],["承载与瓶颈","查看入园上限和街口计数。判断用宣传预算能否解决通行问题。","灰点为未满足意向，只有入园者进入经营账。日容量不能代替真实瞬时核定。"],["存量更新","用旧铺改工坊，再决定是否增加临时小集。","对照改造投入、停留位置和真正增量。改变商户收益时，分清过街与购买。"]],"management":[["沉没成本","查看旧付款单，判断是否续建。","把过去两千万改写为零，保留所有未来条件，模型结果应完全相同。"],["机会成本","选择小集，旁观少掉的名额和经过铺前的人。","仅在需求碰到容量时，少掉的名额才产生被挤掉的贡献。"],["单位贡献","对照票价与每人留下的钱。","98 元门票扣除 18 元服务，再叠加沿途和项目净额。贡献还要覆盖固定投入。"],["需求与定价","把直播票换成讲解票。","同一场降价让更多人想来，原本会付原价的人也跟着少付。模型是离散假设，不能推估真实弹性。"],["渠道与声誉","在直播超额后用预约分流。","A1 不多卖一张票，却可能因白跑投诉减少而保住职位。"],["保底与风险分配","在 P0 和 P1 之间选。","门前少四十人能造成九万元合同差。先问合同是按到达、进店、成交还是核销。"],["现金与利润","查看到期前余额和付清后余额。","现金流出可以含还本。没有折旧、税费等全套科目，不把期末现金称为净利润。"],["情境压力测试","同一方案换撤团事件。","找出在哪种外部变化下先破线。结果好不等于当时掌握的信息足够。"]],"transfer":[["夜游船 120 席。散客预计 104 人，每席净留 100 元。团队要 30 席，每席留 45 元。整接吗？","空余 16 席，挤走 14 人。新增 1,350 元，少了 1,400 元，整接少留 50 元。能拆单时接 16 席，多留 720 元。"],["栈桥旁有 12 间房。原价客 9 间，每间留 352 元。直播要 6 间，每间留 159.2 元。","新增 955.2 元，挤走 3 间损失 1,056 元，少 100.8 元。需求改为 6 间则多 955.2 元。"],["某游线拟从慢路换快线。原线每天接 800 人，每人留 120 元。新线每人留 80 元。另无成本。","需 1,200 人才持平。若上限只有 1,100，即使满载也少留 8,000 元。若有长期效益再单列。"],["两个夜游方案当期投入差 6 万，升级版每位游客多留 20 元。其余不变。","需 3,000 人次才能持平。问能否在运营窗口和容量约束内达到，不把年客流全算进去。"]],"rubric":["识别约束","算出净变化","给出有条件的选择","指出待核实假设"],"pass":"首项通过且至少三分。七天后换题。"},"valleySvg":"<svg role=\"img\" aria-label=\"虚构的雾岭谷景区游线图，西南入口经过老街窄桥至观景台，另有沿溪步道和接驳路线\" viewBox=\"0 0 760 466\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs>\n<linearGradient id=\"cloudsun\" x2=\"0.15\" y2=\"1\"><stop stop-color=\"#f6dfa9\"><\/stop><stop offset=\".42\" stop-color=\"#fbf1d0\"><\/stop><stop offset=\"1\" stop-color=\"#abcbb3\"><\/stop><\/linearGradient>\n<linearGradient id=\"hill\" x2=\".45\" y2=\".8\"><stop stop-color=\"#638e73\"><\/stop><stop offset=\"1\" stop-color=\"#a6b984\"><\/stop><\/linearGradient>\n<linearGradient id=\"river\" x1=\".8\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#78bcac\"><\/stop><stop offset=\".65\" stop-color=\"#52a391\"><\/stop><stop offset=\"1\" stop-color=\"#397e78\"><\/stop><\/linearGradient>\n<linearGradient id=\"pine\" x1=\"0\" y1=\"0\" x2=\"0.8\" y2=\"1\"><stop stop-color=\"#478167\"><\/stop><stop offset=\"1\" stop-color=\"#174b41\"><\/stop><\/linearGradient>\n<linearGradient id=\"cliff\" x2=\".2\" y2=\"1\"><stop stop-color=\"#b39f77\"><\/stop><stop offset=\"1\" stop-color=\"#5d7657\"><\/stop><\/linearGradient>\n<g id=\"t\"><path d=\"M0 0l1 -8\" stroke=\"#4e6745\" stroke-width=\"3\"><\/path><path d=\"M0 -43l-8 18h3l-8 12h5l-9 11h33L7 -13h5L5 -25h4Z\" fill=\"url(#pine)\"><\/path><path d=\"M0 -39l-4 15h2l-6 9h3l-5 10h9Z\" fill=\"#8ca269\" opacity=\".6\"><\/path><\/g>\n<g id=\"o\"><path d=\"M0 0v-12\" stroke=\"#6c5d40\" stroke-width=\"3\"><\/path><circle cx=\"-6\" cy=\"-13\" r=\"9\" fill=\"#a16c32\"><\/circle><circle cx=\"4\" cy=\"-16\" r=\"12\" fill=\"#d68938\"><\/circle><circle cy=\"-24\" r=\"8\" fill=\"#e7ad50\"><\/circle><\/g>\n<g id=\"h\"><path d=\"M-15 -17h31v16h-31\" fill=\"#f5d199\"><\/path><path d=\"M3 -17h13v16H3z\" fill=\"#d09855\"><\/path><path d=\"M-12 -13h5v6h-5zM-3 -13h5v12h-5zM9 -13h4v6H9z\" fill=\"#704a35\"><\/path><path d=\"M-21 -16q4 0 11 -12h19l12 12z\" fill=\"#203f39\"><\/path><path d=\"M-19 -18l21 -3 7 -7h-19z\" fill=\"#41635b\"><\/path><path d=\"M-18 -16h37\" stroke=\"#b75b2e\" stroke-width=\"2\"><\/path><\/g>\n<g id=\"gate\"><path d=\"M-17 1v-30m34 0V1m-38 -18h42\" stroke=\"#a74e2b\" stroke-width=\"5\"><\/path><path d=\"M-30 -26q15 -2 18 -11H12q3 9 18 11z\" fill=\"#213f37\"><\/path><path d=\"M-9 -28H9v11H-9z\" fill=\"#b66630\"><\/path><circle cy=\"-23\" r=\"3\" fill=\"#ffdb8a\"><\/circle><\/g>\n<path id=\"water\" d=\"M547 139Q500 187 426 181C239 180 246 261 460 274S693 341 488 368S303 444 450 509\"><\/path>\n<\/defs>\n<path fill=\"url(#cloudsun)\" d=\"M0 0h760v466H0z\"><\/path><circle cx=\"553\" cy=\"72\" r=\"44\" fill=\"#fff9d8\"><\/circle>\n<path fill=\"#b6c4a8\" d=\"M0 97L95 60l56 20 55-34 24 11 64-39 84 63 63-24 40 24 36-19 66 31 98-53 85 25v158H0Z\"><\/path>\n<path fill=\"#88aa93\" d=\"M0 98L57 66l28 16 48-6 90 46 82-51 46 20 44-36 25 19 32 3 59 42 104-21 71-44 74 13v158H0Z\"><\/path>\n<path fill=\"#678f77\" d=\"M0 63L114 90l62 49 83-13 74-29 52 23 23-6 31 23 120 21 109-59 92-18v174H0Z\"><\/path>\n<g stroke=\"#fff4d4\" stroke-linecap=\"round\" opacity=\".56\"><path d=\"M91 88h152m190 2h96m-180 43h232M21 129h130\" stroke-width=\"5\"><\/path><path d=\"M31 99h131m213 45h133m46-40h74\" stroke-width=\"2\"><\/path><\/g>\n<path d=\"M295 49q8 -2 13 4 2 -8 10 -7m18 9q6 1 9 6 4 -6 10 -4\" stroke=\"#496657\" stroke-width=\"2\" fill=\"none\"><\/path>\n<path fill=\"url(#hill)\" d=\"M0 120Q125 170 180 156T344 161Q473 167 627 131L760 169V466H0Z\"><\/path>\n<path fill=\"#b7c68a\" d=\"M0 224Q100 251 267 209T479 229L623 249L710 270L760 332V466H0Z\"><\/path>\n<path fill=\"#91af73\" d=\"M0 287q106 -9 175 27t231 35l354-64v181H0Z\"><\/path>\n<path fill=\"#799960\" d=\"M0 424l162-35 134 9 109 36 117-24 238-30v86H0Z\"><\/path>\n<g fill=\"none\" stroke=\"#d9d598\" stroke-width=\"2\" opacity=\".59\"><path d=\"M74 386q83 -66 206 -23t231 18m-440 19q74 -61 212 -22t212 27M11 182Q86 198 185 182T344 180M0 200Q121 223 227 190M610 392q60 -26 149-24m-143 39q90 -35 170 -18\"><\/path><\/g>\n<g fill=\"none\"><use href=\"#water\" stroke=\"#d5d495\" stroke-width=\"36\"><\/use><use href=\"#water\" stroke=\"url(#river)\" stroke-width=\"27\"><\/use><path d=\"M486 483Q317 398 503 382T612 306\" stroke=\"url(#river)\" stroke-width=\"36\"><\/path><path d=\"M302 220Q317 252 446 263M490 376q150 -24 123-58M344 200l31-5m37 209l45-13M397 426l23 12\" stroke=\"#c8e8cf\" stroke-width=\"3\" opacity=\".68\"><\/path><\/g>\n<path d=\"M458 224l27-77 40-38 35-4 31 40 31 7 24-29 49 7 48 59 17 7v63L564 265Z\" fill=\"url(#cliff)\"><\/path>\n<path d=\"M481 217l38-99 4 103 26-119 7 114 28-64 16 79 64-97 53 111Z\" fill=\"#688162\" opacity=\".67\"><\/path>\n<path d=\"M473 160l34-58 57-7 15 19-56 7-31 53Zm139 13 40-68 53 20 35 45-62-27Z\" fill=\"#486f51\"><\/path>\n<g id=\"forest1\"><use href=\"#t\" transform=\"translate(161.64307409415164 152.83486091524122) scale(0.5794375580290506)\"><\/use><use href=\"#t\" transform=\"translate(248.54811740878415 153.10779053070945) scale(0.4392465873827443)\"><\/use><use href=\"#t\" transform=\"translate(268.9603370507063 154.1798839621152) scale(0.5253099505930718)\"><\/use><use href=\"#t\" transform=\"translate(153.62135291361312 154.61472922731878) scale(0.6857768562579419)\"><\/use><use href=\"#t\" transform=\"translate(61.165195161553655 154.97860621380553) scale(1.3741044200161028)\"><\/use><use href=\"#o\" transform=\"translate(97.08797325011714 157.35825487801725) scale(0.9033702597293864)\"><\/use><use href=\"#t\" transform=\"translate(92.67029467395986 158.55412910019706) scale(1.0431317525115478)\"><\/use><use href=\"#t\" transform=\"translate(121.62409163854275 159.39830533713024) scale(1.0945722089519596)\"><\/use><use href=\"#o\" transform=\"translate(1.9791738022953151 161.04907882215878) scale(1.4048564619523738)\"><\/use><use href=\"#t\" transform=\"translate(136.53955022084506 161.32690098803812) scale(0.5500053662830057)\"><\/use><use href=\"#t\" transform=\"translate(240.0262046586844 162.4055712387923) scale(0.5914091338759331)\"><\/use><use href=\"#t\" transform=\"translate(144.19383901366677 169.96207771960744) scale(0.6714135364892023)\"><\/use><use href=\"#t\" transform=\"translate(184.00527643412596 170.68837214526178) scale(0.7852793750866686)\"><\/use><use href=\"#t\" transform=\"translate(161.13648811780683 170.75892058934966) scale(0.3946681354705561)\"><\/use><use href=\"#t\" transform=\"translate(502.1414752877976 170.7751620145399) scale(0.5696152701657802)\"><\/use><use href=\"#t\" transform=\"translate(76.39144184132638 173.71470365147792) scale(0.9897511951973436)\"><\/use><use href=\"#o\" transform=\"translate(42.09027412212001 173.87261019128962) scale(0.8625434910308307)\"><\/use><use href=\"#t\" transform=\"translate(31.20201315321122 174.44739802807914) scale(1.0200135932327312)\"><\/use><use href=\"#t\" transform=\"translate(84.19333413904224 174.52331993241017) scale(0.7674815924477213)\"><\/use><use href=\"#t\" transform=\"translate(32.35489352715895 175.28861431325257) scale(1.3526957525069339)\"><\/use><use href=\"#t\" transform=\"translate(277.19005698207303 175.97927373413893) scale(0.349218114206669)\"><\/use><use href=\"#t\" transform=\"translate(496.68888417896295 177.07639583064076) scale(0.8458431540328744)\"><\/use><use href=\"#t\" transform=\"translate(277.7098728463565 177.1462925077166) scale(0.4276764953800833)\"><\/use><use href=\"#t\" transform=\"translate(158.778033060384 177.29231448112628) scale(0.7138275605760643)\"><\/use><use href=\"#t\" transform=\"translate(60.75866051752058 179.3850151497801) scale(0.6475577269739274)\"><\/use><use href=\"#t\" transform=\"translate(59.65051633988065 179.62739963951864) scale(1.1753086759011768)\"><\/use><use href=\"#t\" transform=\"translate(192.3289763575089 180.04063746474714) scale(0.4954472711172175)\"><\/use><use href=\"#t\" transform=\"translate(187.63559962792118 180.6612970669108) scale(0.7459395723468342)\"><\/use><use href=\"#t\" transform=\"translate(269.15144871787703 180.88612737594457) scale(0.47157830724333333)\"><\/use><use href=\"#t\" transform=\"translate(15.390823369562078 180.97538240439044) scale(0.8662414477352246)\"><\/use><use href=\"#o\" transform=\"translate(148.26475594577602 181.23392476338609) scale(0.38686879296874105)\"><\/use><use href=\"#t\" transform=\"translate(159.18406131639335 181.4304371329166) scale(0.34539151409193475)\"><\/use><use href=\"#t\" transform=\"translate(183.99921882897578 182.5479231530558) scale(0.46902032553405515)\"><\/use><use href=\"#t\" transform=\"translate(268.65875947878635 182.77892755799877) scale(0.5527204992052729)\"><\/use><use href=\"#t\" transform=\"translate(93.18601722744575 183.17752800796998) scale(0.9099866563291227)\"><\/use><use href=\"#t\" transform=\"translate(234.55389155380144 183.67366959558507) scale(0.4228630939209196)\"><\/use><use href=\"#t\" transform=\"translate(498.7284440210687 183.95866210197968) scale(0.6858694589223571)\"><\/use><use href=\"#t\" transform=\"translate(24.107943649454015 185.95233583122135) scale(0.6596745410676462)\"><\/use><use href=\"#t\" transform=\"translate(500.1661145506269 186.88725238614123) scale(0.7648968213947476)\"><\/use><use href=\"#t\" transform=\"translate(234.1232590666615 187.36064235417203) scale(0.7703911268130834)\"><\/use><use href=\"#t\" transform=\"translate(6.124528593441718 187.5323923055699) scale(1.4181237019333632)\"><\/use><use href=\"#t\" transform=\"translate(162.3292319915859 187.81945363656592) scale(0.73481742589726)\"><\/use><use href=\"#t\" transform=\"translate(168.1851942726342 188.11679274454565) scale(0.494696637196325)\"><\/use><use href=\"#t\" transform=\"translate(21.654004474009387 189.77944013326402) scale(0.9900804304075802)\"><\/use><use href=\"#t\" transform=\"translate(492.47998712280764 190.1435730281023) scale(0.38724183564760806)\"><\/use><use href=\"#t\" transform=\"translate(20.7765252658988 191.0506429216129) scale(0.7512719587312414)\"><\/use><use href=\"#t\" transform=\"translate(479.7596543006411 191.50983087509397) scale(0.6939670873370334)\"><\/use><use href=\"#t\" transform=\"translate(82.30617564744604 193.25900541630529) scale(1.2056204024565502)\"><\/use><use href=\"#t\" transform=\"translate(7.91763334205264 194.2782220101348) scale(1.129449515912891)\"><\/use><use href=\"#t\" transform=\"translate(95.30689199236544 195.00982023496638) scale(0.9268653758717075)\"><\/use><use href=\"#o\" transform=\"translate(45.52110478771902 195.16790430348735) scale(0.8373686406632739)\"><\/use><use href=\"#t\" transform=\"translate(51.27039094281867 197.04129174912407) scale(1.1157123479296978)\"><\/use><use href=\"#o\" transform=\"translate(444.6233578899984 198.41325913202635) scale(0.4820944950720735)\"><\/use><use href=\"#t\" transform=\"translate(731.0064430064551 200.94186249884862) scale(0.8005605851749706)\"><\/use><use href=\"#t\" transform=\"translate(57.45142229481201 202.5673971295205) scale(1.08099494200479)\"><\/use><use href=\"#t\" transform=\"translate(681.9834315283147 202.58483346672023) scale(1.2214699105161568)\"><\/use><use href=\"#t\" transform=\"translate(697.8297338363853 203.17213390822155) scale(1.179377251343512)\"><\/use><use href=\"#t\" transform=\"translate(0.9274247572419348 203.24326749995504) scale(0.8705993512112644)\"><\/use><use href=\"#t\" transform=\"translate(441.1250491105602 203.35529691975344) scale(0.7293092482934281)\"><\/use><use href=\"#t\" transform=\"translate(66.13106155587874 204.69690412082565) scale(1.1647149782253965)\"><\/use><use href=\"#t\" transform=\"translate(52.870288923322356 205.38485814462643) scale(0.7911508531943666)\"><\/use><use href=\"#t\" transform=\"translate(45.92378684129742 205.4652144110134) scale(1.480574046818341)\"><\/use><use href=\"#t\" transform=\"translate(463.08754234765075 206.96269423093773) scale(0.3800543023683383)\"><\/use><use href=\"#o\" transform=\"translate(749.5263624775812 207.00332125788708) scale(1.2365972018449556)\"><\/use><use href=\"#t\" transform=\"translate(81.5713102144987 207.15020644578627) scale(0.8696244200014622)\"><\/use><use href=\"#t\" transform=\"translate(459.3848444411461 207.81809314052487) scale(0.7353595584348587)\"><\/use><use href=\"#t\" transform=\"translate(94.3935143153153 208.75397616240846) scale(1.205283320211006)\"><\/use><use href=\"#t\" transform=\"translate(755.2070550132576 209.48995386831925) scale(1.2548007245058197)\"><\/use><use href=\"#t\" transform=\"translate(731.6112777868339 210.78625279608474) scale(1.0850605460279903)\"><\/use><use href=\"#t\" transform=\"translate(714.8718502180985 211.1087280647404) scale(0.775845391496944)\"><\/use><use href=\"#t\" transform=\"translate(12.28511304933816 211.11553165042565) scale(1.4411640044516716)\"><\/use><use href=\"#t\" transform=\"translate(711.042074670569 211.81268585278312) scale(0.5914420776848878)\"><\/use><use href=\"#t\" transform=\"translate(96.35008014568596 213.93907692140857) scale(0.623748534493497)\"><\/use><use href=\"#t\" transform=\"translate(724.1125245020318 214.0439365385305) scale(1.1335956964071823)\"><\/use><use href=\"#t\" transform=\"translate(94.31234966931508 215.01267389488066) scale(1.1791560784141328)\"><\/use><use href=\"#t\" transform=\"translate(657.4182559183884 215.0884297029527) scale(0.5162861486134521)\"><\/use><use href=\"#t\" transform=\"translate(756.1651495956653 217.31362123569176) scale(0.8318123149982711)\"><\/use><use href=\"#o\" transform=\"translate(735.1075177765952 217.5930595149254) scale(1.1843062481397328)\"><\/use><use href=\"#t\" transform=\"translate(79.95110829591337 218.247626543626) scale(1.303638611630834)\"><\/use><use href=\"#t\" transform=\"translate(59.840460626799825 218.44613066382993) scale(0.7002422355605488)\"><\/use><use href=\"#t\" transform=\"translate(60.06362024231982 218.8168776975092) scale(1.1949965340783804)\"><\/use><use href=\"#t\" transform=\"translate(64.70455919145819 218.96716656254938) scale(1.2696286008109472)\"><\/use><use href=\"#t\" transform=\"translate(90.81728417231574 219.87076844781208) scale(1.204372571715793)\"><\/use><use href=\"#t\" transform=\"translate(728.6176339949563 220.9017565301162) scale(1.1175246747310854)\"><\/use><use href=\"#t\" transform=\"translate(27.309886949281157 223.42749498338787) scale(1.4306451260837005)\"><\/use><use href=\"#t\" transform=\"translate(657.9394493298323 223.64505585965006) scale(0.8260734832967043)\"><\/use><use href=\"#t\" transform=\"translate(100.67974920416239 224.73784762981248) scale(1.3181201940975713)\"><\/use><use href=\"#t\" transform=\"translate(716.8907948103225 226.03223879729967) scale(0.7207161204184948)\"><\/use><use href=\"#t\" transform=\"translate(725.5786342330177 226.41054437049223) scale(1.0996339257301924)\"><\/use><use href=\"#t\" transform=\"translate(730.1797070457505 228.04230663368585) scale(1.219003954542337)\"><\/use><use href=\"#t\" transform=\"translate(734.6457796351266 228.9800729467441) scale(0.8323472973072658)\"><\/use><use href=\"#t\" transform=\"translate(664.2375946623448 233.10208992897628) scale(0.790065089403682)\"><\/use><use href=\"#t\" transform=\"translate(710.7418383186413 233.7041952855439) scale(0.8653363124399149)\"><\/use><use href=\"#t\" transform=\"translate(681.388796099177 239.13136176445119) scale(0.561531459529666)\"><\/use><use href=\"#t\" transform=\"translate(550.1000616397243 239.42666079077247) scale(0.744099952232372)\"><\/use><use href=\"#t\" transform=\"translate(757.1180112050464 239.80306975953425) scale(1.2700716913631522)\"><\/use><use href=\"#t\" transform=\"translate(578.32623127444 241.43584153169573) scale(0.38922157070446833)\"><\/use><use href=\"#t\" transform=\"translate(674.892458520314 242.09701594808) scale(0.5094288465107927)\"><\/use><use href=\"#t\" transform=\"translate(745.9757084296903 242.22958006115147) scale(0.6682637571339793)\"><\/use><use href=\"#t\" transform=\"translate(540.4555577465592 242.98862400557317) scale(0.31687773726618745)\"><\/use><use href=\"#t\" transform=\"translate(715.8511875438742 243.09087908924133) scale(0.8553595526215433)\"><\/use><use href=\"#t\" transform=\"translate(570.043931670973 244.59988723443817) scale(0.4837440591311287)\"><\/use><use href=\"#t\" transform=\"translate(704.5481661169548 244.64079893643074) scale(0.6519450136665)\"><\/use><use href=\"#t\" transform=\"translate(669.430686241682 245.0180504815737) scale(0.8550577714736843)\"><\/use><use href=\"#t\" transform=\"translate(527.7102439509287 245.07502312728903) scale(0.6538822438527747)\"><\/use><use href=\"#t\" transform=\"translate(543.8009955467661 246.53670958268302) scale(0.5496646699948072)\"><\/use><use href=\"#t\" transform=\"translate(740.312490667362 251.07571451928268) scale(0.72748608787427)\"><\/use><use href=\"#o\" transform=\"translate(752.4745812087667 251.70751653924003) scale(0.9973481389448735)\"><\/use><use href=\"#t\" transform=\"translate(707.0099260504404 252.54021528108987) scale(1.103395085487233)\"><\/use><use href=\"#t\" transform=\"translate(675.3495713096809 252.8458809507293) scale(1.1264477582715675)\"><\/use><use href=\"#t\" transform=\"translate(742.6187638522213 254.864158818435) scale(1.057134255621179)\"><\/use><use href=\"#t\" transform=\"translate(722.297441608411 256.39803604194805) scale(0.8988954114443136)\"><\/use><use href=\"#t\" transform=\"translate(702.1395262433866 257.79989106710997) scale(1.087228168289749)\"><\/use><use href=\"#t\" transform=\"translate(674.4889080536035 257.84384163089277) scale(0.5778973631010845)\"><\/use><use href=\"#t\" transform=\"translate(692.3464759571228 257.9489953494393) scale(0.8688561140880251)\"><\/use><use href=\"#o\" transform=\"translate(652.3325481360464 259.3498637039912) scale(0.89261860780633)\"><\/use><use href=\"#t\" transform=\"translate(17.106544770815663 261.0570085239862) scale(0.941942549788832)\"><\/use><use href=\"#t\" transform=\"translate(49.37979478080747 261.8971327235443) scale(0.6579942857813995)\"><\/use><use href=\"#t\" transform=\"translate(756.7807437487788 263.25457649876114) scale(1.241856114162065)\"><\/use><use href=\"#t\" transform=\"translate(21.07870646336987 264.5319885595385) scale(0.7716465739564257)\"><\/use><use href=\"#t\" transform=\"translate(27.1903399951711 264.90014465288266) scale(0.8737685196747857)\"><\/use><use href=\"#t\" transform=\"translate(734.4302343346319 265.0641528754794) scale(0.6550180315780538)\"><\/use><use href=\"#t\" transform=\"translate(29.333393439340124 265.39027282753506) scale(0.651556500357835)\"><\/use><use href=\"#t\" transform=\"translate(724.4251521064085 265.49059944715844) scale(1.223542382016565)\"><\/use><use href=\"#t\" transform=\"translate(42.77485208435676 266.36557361174636) scale(1.0720598244001436)\"><\/use><use href=\"#t\" transform=\"translate(54.380466084173165 268.9117290749735) scale(0.6524898270645597)\"><\/use><use href=\"#t\" transform=\"translate(0.262867859687129 271.4122618508582) scale(0.94796204292819)\"><\/use><use href=\"#t\" transform=\"translate(6.861072295746334 271.4482256520764) scale(1.2271365423696752)\"><\/use><use href=\"#t\" transform=\"translate(755.4154499817712 271.9205548450912) scale(1.1881744112624666)\"><\/use><use href=\"#t\" transform=\"translate(44.64896913461804 273.3845400849285) scale(0.8918758915070799)\"><\/use><use href=\"#t\" transform=\"translate(654.0879866136647 273.7267616040664) scale(0.6100114830629955)\"><\/use><use href=\"#t\" transform=\"translate(718.1027558492975 273.8924738177529) scale(0.8097347430222365)\"><\/use><use href=\"#t\" transform=\"translate(755.8806143253486 274.2343733754169) scale(0.6043651060184302)\"><\/use><use href=\"#t\" transform=\"translate(33.70955574312692 275.47966551290807) scale(0.630668127301926)\"><\/use><use href=\"#t\" transform=\"translate(756.8960264906734 275.720935843755) scale(0.8093503946370215)\"><\/use><use href=\"#t\" transform=\"translate(310.9817003123377 276.2393913707879) scale(0.8602225992480399)\"><\/use><use href=\"#t\" transform=\"translate(299.27438807872795 279.08881193217303) scale(0.4141969844043241)\"><\/use><use href=\"#t\" transform=\"translate(749.6502194803442 281.23705047566307) scale(0.9108349014263762)\"><\/use><use href=\"#t\" transform=\"translate(338.1309401975623 281.31842166386474) scale(0.5578367781531237)\"><\/use><use href=\"#t\" transform=\"translate(337.69363535134755 281.4375012444507) scale(0.5666323849370855)\"><\/use><use href=\"#t\" transform=\"translate(35.20058529134867 281.59507260732124) scale(0.5629651543255734)\"><\/use><use href=\"#t\" transform=\"translate(308.1662597130827 284.39335592761324) scale(0.5440721376645714)\"><\/use><use href=\"#t\" transform=\"translate(745.8966902140047 284.778936742702) scale(1.3501431579422871)\"><\/use><use href=\"#t\" transform=\"translate(25.69686157242249 286.37038848193845) scale(1.2011241713008491)\"><\/use><use href=\"#o\" transform=\"translate(719.0450340695888 292.7223246105585) scale(0.9186312306619395)\"><\/use><use href=\"#t\" transform=\"translate(310.48626064764625 293.2952908283543) scale(0.5397961684580874)\"><\/use><use href=\"#t\" transform=\"translate(6.261437639715819 294.2815347734287) scale(0.8982768579215169)\"><\/use><use href=\"#t\" transform=\"translate(322.97388934249705 296.3485267857781) scale(0.6047639113412071)\"><\/use><use href=\"#t\" transform=\"translate(720.8900755112479 296.70370216560724) scale(0.988728979471479)\"><\/use><use href=\"#t\" transform=\"translate(756.2080452955365 296.9956380864585) scale(0.9309169263955749)\"><\/use><use href=\"#t\" transform=\"translate(8.307951151536754 297.1521615247019) scale(0.7898593069728741)\"><\/use><use href=\"#o\" transform=\"translate(716.1017564870891 298.487864545308) scale(0.9764176565997383)\"><\/use><use href=\"#t\" transform=\"translate(752.0023841564555 300.5859845278719) scale(0.8449930217838814)\"><\/use><use href=\"#t\" transform=\"translate(48.65999360785819 301.7016188086484) scale(0.6903961479363014)\"><\/use><use href=\"#t\" transform=\"translate(724.4526434119105 301.8393298307617) scale(1.023683621424103)\"><\/use><use href=\"#o\" transform=\"translate(7.98725454229268 303.7892029265823) scale(0.9418722320286894)\"><\/use><use href=\"#t\" transform=\"translate(729.6901599637653 304.1633801242166) scale(1.0261202599555814)\"><\/use><use href=\"#t\" transform=\"translate(714.1356267766728 306.536934859835) scale(0.6398325830371271)\"><\/use><use href=\"#t\" transform=\"translate(710.4730720387181 307.6302175794869) scale(1.4549644545023164)\"><\/use><use href=\"#t\" transform=\"translate(49.04688861269825 312.4208067904323) scale(0.9934714698225594)\"><\/use><use href=\"#t\" transform=\"translate(727.2355072820725 313.18690419112653) scale(0.6712124242732359)\"><\/use><use href=\"#t\" transform=\"translate(3.290871543479558 313.43815465152176) scale(0.9818444806043266)\"><\/use><use href=\"#t\" transform=\"translate(16.697821694751187 314.4392456880022) scale(1.0656289921564186)\"><\/use><use href=\"#t\" transform=\"translate(33.67992366183545 314.7467849053195) scale(0.6102074300242623)\"><\/use><use href=\"#o\" transform=\"translate(719.7617131382049 315.51376352855647) scale(1.0408504123756896)\"><\/use><use href=\"#t\" transform=\"translate(726.780489749173 319.41358839274085) scale(1.2302897972987452)\"><\/use><use href=\"#t\" transform=\"translate(43.93976260998276 319.8459942777855) scale(0.7108093325355135)\"><\/use><use href=\"#t\" transform=\"translate(0.0749273337772709 322.6526100945904) scale(1.1224921266443526)\"><\/use><use href=\"#o\" transform=\"translate(51.10752730495647 324.13938566070954) scale(1.1487283752596604)\"><\/use><use href=\"#t\" transform=\"translate(720.5387837437628 325.95364821653516) scale(1.59417669682958)\"><\/use><use href=\"#t\" transform=\"translate(2.214772158402378 329.8135913022857) scale(1.038287826181989)\"><\/use><use href=\"#t\" transform=\"translate(32.728039589118225 330.60914757689886) scale(0.8430669495081842)\"><\/use><use href=\"#t\" transform=\"translate(16.04286177458375 334.23957440966717) scale(1.0585354686638042)\"><\/use><use href=\"#t\" transform=\"translate(56.601955058333445 338.63057265460054) scale(0.9329647002173425)\"><\/use><use href=\"#t\" transform=\"translate(718.5818886303258 339.4525185434392) scale(1.2015045745351838)\"><\/use><use href=\"#t\" transform=\"translate(14.690454254248392 344.2093424052975) scale(0.9117548472931398)\"><\/use><use href=\"#t\" transform=\"translate(756.882847594974 344.9306003879433) scale(0.9224500457069138)\"><\/use><use href=\"#t\" transform=\"translate(348.3638986592944 362.38212787983105) scale(0.5458702698586836)\"><\/use><use href=\"#o\" transform=\"translate(341.51021157228865 363.5002453301569) scale(0.35476996669069394)\"><\/use><use href=\"#t\" transform=\"translate(339.95539882218253 364.12000121135264) scale(0.7525788004964491)\"><\/use><use href=\"#t\" transform=\"translate(392.75893735036203 366.3315198725702) scale(0.48293520803467144)\"><\/use><use href=\"#o\" transform=\"translate(359.05841969142597 366.9889736426943) scale(0.7236603126901482)\"><\/use><use href=\"#t\" transform=\"translate(369.76933245024145 367.07410718038403) scale(0.4992248275057528)\"><\/use><use href=\"#t\" transform=\"translate(339.62674562848485 370.784596697327) scale(0.5530589533960721)\"><\/use><use href=\"#t\" transform=\"translate(25.890348865599535 373.5692893823466) scale(1.5333163592304642)\"><\/use><use href=\"#t\" transform=\"translate(324.043584999183 375.666597607856) scale(0.3518968832618076)\"><\/use><use href=\"#t\" transform=\"translate(736.3160987865721 376.19040285199435) scale(0.6385612603130569)\"><\/use><use href=\"#t\" transform=\"translate(1.804112876674213 376.60590568864995) scale(1.1204959099392853)\"><\/use><use href=\"#t\" transform=\"translate(41.27060703061083 378.18349631884297) scale(1.025396038894726)\"><\/use><use href=\"#t\" transform=\"translate(390.529230636791 379.2957020673415) scale(0.7036838223173673)\"><\/use><use href=\"#o\" transform=\"translate(376.3265652485781 380.885515849984) scale(0.7036898216971613)\"><\/use><use href=\"#o\" transform=\"translate(33.78983645783264 385.9015539921362) scale(0.9798140520718013)\"><\/use><use href=\"#t\" transform=\"translate(39.99944343976651 386.8991063334509) scale(1.4324025604209873)\"><\/use><use href=\"#t\" transform=\"translate(14.579755327934285 390.70899606715375) scale(1.6566957614299356)\"><\/use><use href=\"#o\" transform=\"translate(42.1749401177163 395.6367982205175) scale(0.9841846141541305)\"><\/use><use href=\"#t\" transform=\"translate(24.196402151229048 403.38187196915123) scale(1.5346382466888233)\"><\/use><use href=\"#t\" transform=\"translate(47.16898100039408 403.53500802700177) scale(1.4253984218232327)\"><\/use><use href=\"#t\" transform=\"translate(16.610355366305612 409.5107401905166) scale(1.3226816852100574)\"><\/use><use href=\"#o\" transform=\"translate(39.527724565718195 419.0001261834987) scale(1.464613406099199)\"><\/use><use href=\"#t\" transform=\"translate(0.21012504036078467 424.890253858124) scale(1.3836903860832983)\"><\/use><use href=\"#t\" transform=\"translate(2.6606503960958916 427.1744698272899) scale(1.2230017770770945)\"><\/use><use href=\"#t\" transform=\"translate(3.4744388924326928 428.7243828264644) scale(1.3872878767840042)\"><\/use><use href=\"#t\" transform=\"translate(9.854175769656047 428.99864685675067) scale(1.2045101246468306)\"><\/use><use href=\"#t\" transform=\"translate(17.4405845596644 429.8900318610901) scale(0.8808960634776838)\"><\/use><\/g>\n<path id=\"trail0\" d=\"M110 378Q116 334 195 307T276 269Q330 248 390 265Q415 223 472 224L547 198\" fill=\"none\" stroke=\"#79532d\" stroke-width=\"12\" opacity=\".58\"><\/path>\n<path d=\"M110 378Q116 334 195 307T276 269Q330 248 390 265Q415 223 472 224L547 198\" fill=\"none\" stroke=\"#f8df9c\" stroke-width=\"7\"><\/path>\n<path id=\"loop\" d=\"M194 307Q264 324 382 314T615 315Q673 299 625 254L547 198\" fill=\"none\" stroke=\"#f7e8b9\" stroke-dasharray=\"8 7\" stroke-width=\"4\" style=\"stroke-dasharray: 8, 8; stroke: rgb(253, 240, 198); stroke-width: 4; opacity: 0.8;\"><\/path>\n<path id=\"van\" d=\"M115 375C8 224 191 148 338 162S490 182 547 198\" fill=\"none\" stroke=\"#f9ecc1\" stroke-dasharray=\"8 8\" stroke-width=\"3\" style=\"stroke-dasharray: 8, 8; stroke: rgb(253, 240, 198); stroke-width: 4; opacity: 0.8;\"><\/path>\n<g transform=\"translate(384 264) rotate(22)\"><rect x=\"-12\" y=\"-26\" width=\"24\" height=\"53\" rx=\"3\" fill=\"#fde7b9\" stroke=\"#7e6037\" stroke-width=\"3\"><\/rect><path d=\"M-12 -22h24m-24 8h24m-24 8h24m-24 8h24m-24 8h24m-24 8h24\" stroke=\"#99653d\" stroke-width=\"2\"><\/path><\/g>\n<g transform=\"translate(225 268)\"><use href=\"#h\" x=\"-37\" y=\"18\"><\/use><use href=\"#h\" x=\"-8\" y=\"5\"><\/use><use href=\"#h\" x=\"28\" y=\"0\"><\/use><use href=\"#o\" x=\"-58\" y=\"21\"><\/use><use href=\"#h\" x=\"47\" y=\"31\"><\/use><use href=\"#h\" x=\"13\" y=\"45\"><\/use><\/g>\n<g id=\"village\" style=\"opacity: 0;\"><path d=\"M162 282l16-5 16 4 21-9 18 5 28-11\" stroke=\"#83442c\" stroke-width=\"1.6\" fill=\"none\"><\/path><g fill=\"#ce4925\"><circle cx=\"173\" cy=\"282\" r=\"6\"><\/circle><circle cx=\"194\" cy=\"285\" r=\"6\"><\/circle><circle cx=\"216\" cy=\"276\" r=\"6\"><\/circle><circle cx=\"235\" cy=\"280\" r=\"6\"><\/circle><\/g><\/g>\n<g transform=\"translate(541 201)\"><use href=\"#gate\"><\/use><\/g>\n<g transform=\"translate(112 376)\"><use href=\"#gate\"><\/use><use href=\"#h\" x=\"-44\" y=\"14\"><\/use><\/g>\n<path id=\"deck\" d=\"M545 187Q599 193 623 146L676 175\" stroke=\"#f4eecf\" stroke-width=\"6\" stroke-dasharray=\"10 7\" fill=\"none\" style=\"stroke-dasharray: 8, 8; stroke: rgb(253, 240, 198); stroke-width: 4; opacity: 0.8;\"><\/path>\n<g id=\"forest2\"><use href=\"#t\" transform=\"translate(293.3437927283085 369.1929269890268) scale(0.8243346640278281)\"><\/use><use href=\"#t\" transform=\"translate(227.41396601470836 379.2989815894044) scale(0.676770023674597)\"><\/use><use href=\"#t\" transform=\"translate(310.00356629165054 381.12611327885) scale(0.6712022868554118)\"><\/use><use href=\"#t\" transform=\"translate(313.10243492019475 384.72294800249995) scale(0.923219092237865)\"><\/use><use href=\"#o\" transform=\"translate(264.81330304491024 387.43995260654015) scale(0.7929684136845024)\"><\/use><use href=\"#t\" transform=\"translate(228.11640851856973 389.6322912693174) scale(0.6198710878467517)\"><\/use><use href=\"#t\" transform=\"translate(269.7983014433637 399.3954212439225) scale(0.7168278524800333)\"><\/use><use href=\"#t\" transform=\"translate(683.7570679298402 403.96054750492823) scale(0.9264279930998702)\"><\/use><use href=\"#t\" transform=\"translate(668.7217322870724 404.8357169352638) scale(1.780768107863035)\"><\/use><use href=\"#t\" transform=\"translate(741.3249848323525 407.08720363075247) scale(1.788739929526923)\"><\/use><use href=\"#t\" transform=\"translate(630.1713064080902 407.18677203505615) scale(0.85238487176941)\"><\/use><use href=\"#t\" transform=\"translate(652.9618641049424 407.89643781627365) scale(1.3646559086533523)\"><\/use><use href=\"#t\" transform=\"translate(673.6865738936172 408.05155216159835) scale(1.0077294925519868)\"><\/use><use href=\"#t\" transform=\"translate(626.914574032144 410.4073814770241) scale(0.947399785179831)\"><\/use><use href=\"#t\" transform=\"translate(701.7168223120816 411.49704219377463) scale(1.530799085603002)\"><\/use><use href=\"#t\" transform=\"translate(633.6453265015247 413.3591158843409) scale(0.9452381369053563)\"><\/use><use href=\"#t\" transform=\"translate(745.9068968919604 413.5269067825409) scale(1.7031775459685254)\"><\/use><use href=\"#t\" transform=\"translate(728.1976840496984 414.51671829191815) scale(0.7918759581758064)\"><\/use><use href=\"#o\" transform=\"translate(732.1962682866474 417.82085932224095) scale(1.7947029854169594)\"><\/use><use href=\"#t\" transform=\"translate(749.4059791645994 420.6578581177899) scale(1.1611768088797931)\"><\/use><use href=\"#t\" transform=\"translate(642.925846904016 427.2712909836654) scale(1.723356357569972)\"><\/use><use href=\"#t\" transform=\"translate(740.1357945893592 433.235449783148) scale(0.8537578308017728)\"><\/use><use href=\"#t\" transform=\"translate(622.9346351339177 433.32426095070514) scale(1.531509274699031)\"><\/use><use href=\"#t\" transform=\"translate(1.0297491322410055 434.0695347590696) scale(0.760716022109015)\"><\/use><use href=\"#t\" transform=\"translate(746.5916236893235 435.6866293613271) scale(1.4701255839202205)\"><\/use><use href=\"#t\" transform=\"translate(59.13178179838312 435.95613713932977) scale(1.105262033760204)\"><\/use><use href=\"#t\" transform=\"translate(755.0381732895216 436.5973747785191) scale(1.652933673261634)\"><\/use><use href=\"#t\" transform=\"translate(51.79453281489878 437.83596962403317) scale(1.0359830212900334)\"><\/use><use href=\"#t\" transform=\"translate(23.50279514468405 439.6232878023867) scale(1.5193266602369615)\"><\/use><use href=\"#t\" transform=\"translate(652.3895220795597 439.8338216263027) scale(1.057524429006746)\"><\/use><use href=\"#t\" transform=\"translate(680.8444428540973 441.29010978214916) scale(1.6615579928255444)\"><\/use><use href=\"#t\" transform=\"translate(28.917844016532342 442.3841882117019) scale(1.5493781074040467)\"><\/use><use href=\"#t\" transform=\"translate(593.275830292737 444.0029593762024) scale(1.1267052520027874)\"><\/use><use href=\"#o\" transform=\"translate(29.557288129142155 445.56110024524907) scale(0.9902948182822645)\"><\/use><use href=\"#t\" transform=\"translate(629.0332463798268 448.5350688027847) scale(1.6185693490801236)\"><\/use><use href=\"#t\" transform=\"translate(550.6258159459688 451.9245302490539) scale(0.5884026044157347)\"><\/use><use href=\"#t\" transform=\"translate(641.6865700491176 452.0007836222652) scale(1.0589336718171525)\"><\/use><use href=\"#t\" transform=\"translate(684.1106968671598 453.8074792799575) scale(1.114473339197912)\"><\/use><use href=\"#t\" transform=\"translate(494.87923144590076 454.0074298586731) scale(0.6100586681184633)\"><\/use><use href=\"#t\" transform=\"translate(683.560987423901 454.61942632432067) scale(1.183644519098403)\"><\/use><use href=\"#o\" transform=\"translate(657.9133489904522 454.73009341616654) scale(1.0752659468912824)\"><\/use><use href=\"#t\" transform=\"translate(18.906676551749314 454.84841038046795) scale(1.135107490432033)\"><\/use><use href=\"#t\" transform=\"translate(666.5181325220121 455.19901943169486) scale(1.845948275546985)\"><\/use><use href=\"#t\" transform=\"translate(585.1088999589481 455.76553203713405) scale(0.8849706531828132)\"><\/use><use href=\"#t\" transform=\"translate(14.82677172768245 455.90119205969444) scale(1.3078531042290167)\"><\/use><use href=\"#t\" transform=\"translate(503.9804320540188 459.7948763742088) scale(1.0388078352547288)\"><\/use><use href=\"#t\" transform=\"translate(189.1324917995988 460.0943835685469) scale(1.170152338577971)\"><\/use><use href=\"#t\" transform=\"translate(255.9786307662626 460.9379229373009) scale(0.8458840519054254)\"><\/use><use href=\"#t\" transform=\"translate(725.4523479591368 460.9809743803837) scale(1.167830265636011)\"><\/use><use href=\"#t\" transform=\"translate(757.5056698813595 461.1236182931455) scale(0.9235150631510256)\"><\/use><use href=\"#t\" transform=\"translate(638.5820082736118 461.16076272966376) scale(1.0798517835488786)\"><\/use><use href=\"#t\" transform=\"translate(696.9808983229943 461.2528043013312) scale(1.802267745848404)\"><\/use><use href=\"#t\" transform=\"translate(205.74027012369606 461.87888075219416) scale(0.9659525879290667)\"><\/use><use href=\"#o\" transform=\"translate(169.67522161112876 464.2370061642663) scale(1.0433068057933388)\"><\/use><use href=\"#t\" transform=\"translate(182.78749951337812 464.24354438401923) scale(0.7837618634238662)\"><\/use><use href=\"#t\" transform=\"translate(290.82202065867466 464.5061207583668) scale(0.8638707040291609)\"><\/use><use href=\"#t\" transform=\"translate(679.5800756567996 464.6890858675768) scale(1.841043180658502)\"><\/use><use href=\"#t\" transform=\"translate(628.2419144558916 465.2492909353456) scale(0.9441569080898339)\"><\/use><use href=\"#o\" transform=\"translate(28.69365811426829 466.79688760209683) scale(1.356301623408823)\"><\/use><use href=\"#t\" transform=\"translate(158.4608851650082 466.82433883977325) scale(0.6660139217698081)\"><\/use><use href=\"#o\" transform=\"translate(709.5594310432483 467.0666416162004) scale(0.9710392340114523)\"><\/use><use href=\"#t\" transform=\"translate(554.4456797411879 467.1950181430183) scale(0.8744749103251263)\"><\/use><use href=\"#t\" transform=\"translate(285.3728942258157 468.27489083086834) scale(1.1646483230402918)\"><\/use><use href=\"#t\" transform=\"translate(626.7666406309077 468.47302435826185) scale(0.8317978210080406)\"><\/use><use href=\"#t\" transform=\"translate(334.82054554988656 468.953273738247) scale(1.205240780413263)\"><\/use><use href=\"#t\" transform=\"translate(492.2971286225585 469.32072740295933) scale(0.6199653344391685)\"><\/use><use href=\"#t\" transform=\"translate(562.399263864569 469.4916297679262) scale(0.9607078770202157)\"><\/use><use href=\"#t\" transform=\"translate(534.5541019721675 470.1799045951012) scale(0.5562071303656358)\"><\/use><use href=\"#t\" transform=\"translate(162.9727184488311 470.2166099009181) scale(1.0227735214344105)\"><\/use><use href=\"#t\" transform=\"translate(255.34110730064154 470.27773727675793) scale(1.211880535416715)\"><\/use><use href=\"#t\" transform=\"translate(131.6258119473354 470.40096400789963) scale(1.2393867397328777)\"><\/use><use href=\"#o\" transform=\"translate(38.19345006821372 470.8509331321581) scale(1.0665061142186196)\"><\/use><use href=\"#t\" transform=\"translate(191.88580487430366 470.9628512854515) scale(1.0761332343011785)\"><\/use><use href=\"#t\" transform=\"translate(555.922384074853 470.9710172056085) scale(0.5935294454444803)\"><\/use><use href=\"#t\" transform=\"translate(365.5413299750263 471.0118992351982) scale(0.6744214467329073)\"><\/use><use href=\"#t\" transform=\"translate(710.3760790035017 471.3112807419669) scale(1.6163414725760656)\"><\/use><use href=\"#t\" transform=\"translate(699.3890225977586 471.73791470087036) scale(1.8374320841685088)\"><\/use><use href=\"#o\" transform=\"translate(523.3776356463217 475.7495326296191) scale(0.5350886440603476)\"><\/use><use href=\"#t\" transform=\"translate(259.00288506364586 476.0744141070519) scale(0.8203993620003571)\"><\/use><use href=\"#t\" transform=\"translate(256.6286337313376 476.6669867637879) scale(0.8041945005763297)\"><\/use><use href=\"#t\" transform=\"translate(189.1708769170432 477.20259100534145) scale(0.8529736871821684)\"><\/use><use href=\"#t\" transform=\"translate(123.83373549386567 477.64053132275143) scale(1.1215218314093174)\"><\/use><use href=\"#t\" transform=\"translate(237.46852105318965 477.7410367679508) scale(0.5875272796780464)\"><\/use><use href=\"#o\" transform=\"translate(238.37987901334645 478.48126422077473) scale(1.1265991364100945)\"><\/use><use href=\"#t\" transform=\"translate(593.9974518427614 479.02508594515973) scale(1.1414565180504959)\"><\/use><use href=\"#t\" transform=\"translate(27.368866695262895 479.1823263630189) scale(1.381649994911463)\"><\/use><use href=\"#t\" transform=\"translate(304.4643750919329 479.3329286991306) scale(1.2273379214025744)\"><\/use><use href=\"#t\" transform=\"translate(58.57028286139028 479.3863811508689) scale(1.2536230325063797)\"><\/use><use href=\"#t\" transform=\"translate(533.3716003668362 479.98999246302526) scale(0.7930121971843821)\"><\/use><use href=\"#t\" transform=\"translate(622.2285504537767 480.79356914423107) scale(1.2569084230539893)\"><\/use><use href=\"#t\" transform=\"translate(236.14089848433662 480.80647325646436) scale(0.8644978825000571)\"><\/use><use href=\"#o\" transform=\"translate(663.6962579301075 480.9340960350512) scale(1.9479904792332046)\"><\/use><use href=\"#t\" transform=\"translate(537.7057333941133 481.6709691368374) scale(0.9298538646962744)\"><\/use><use href=\"#t\" transform=\"translate(7.36871988017518 481.7468618777333) scale(1.1629678435311501)\"><\/use><use href=\"#t\" transform=\"translate(348.41732762028334 482.2341012871983) scale(0.7142019045069823)\"><\/use><use href=\"#t\" transform=\"translate(325.7324656386545 482.774899067718) scale(0.6933681991781893)\"><\/use><use href=\"#t\" transform=\"translate(670.0520895002652 482.8678957525957) scale(1.3137405228376111)\"><\/use><use href=\"#t\" transform=\"translate(251.6437869657035 483.08297202134645) scale(1.1497762444171946)\"><\/use><use href=\"#t\" transform=\"translate(529.0573165579966 483.4347591863176) scale(1.2649605699628408)\"><\/use><use href=\"#t\" transform=\"translate(524.7706553324921 484.04172130955465) scale(1.0843856142877535)\"><\/use><use href=\"#t\" transform=\"translate(340.90635460657364 484.1556023127193) scale(1.0906737933986235)\"><\/use><use href=\"#o\" transform=\"translate(511.51562354691123 484.82220148799115) scale(1.2104372755090882)\"><\/use><use href=\"#t\" transform=\"translate(55.44012639645493 484.9157926258239) scale(0.9206516122215668)\"><\/use><use href=\"#t\" transform=\"translate(137.09902626513457 485.02005236457103) scale(0.5468490112022726)\"><\/use><use href=\"#t\" transform=\"translate(153.75183392304547 487.259690592652) scale(1.101241294707284)\"><\/use><use href=\"#t\" transform=\"translate(126.5715104106681 487.2958731592148) scale(0.539664797691938)\"><\/use><use href=\"#t\" transform=\"translate(680.2231964190598 487.42031189492917) scale(0.7994236500814667)\"><\/use><use href=\"#t\" transform=\"translate(729.4193746193403 487.55153569744505) scale(0.8586905061936427)\"><\/use><use href=\"#t\" transform=\"translate(746.0208193613313 487.9300760607841) scale(1.8553467343795798)\"><\/use><use href=\"#t\" transform=\"translate(297.19579243249996 488.16933223426776) scale(0.8021494410173733)\"><\/use><use href=\"#o\" transform=\"translate(324.49569243727984 488.33897928629955) scale(0.8344381974681458)\"><\/use><use href=\"#t\" transform=\"translate(636.2666027416785 488.62250523577563) scale(1.6136376567271713)\"><\/use><use href=\"#t\" transform=\"translate(306.7540223583365 488.7873039714933) scale(0.9625914547860585)\"><\/use><use href=\"#t\" transform=\"translate(271.56917671233845 489.3011558890814) scale(0.8678603799607887)\"><\/use><use href=\"#t\" transform=\"translate(165.81973255324164 489.31215406363464) scale(0.9922492526924468)\"><\/use><use href=\"#t\" transform=\"translate(28.107437599034718 489.47212858380385) scale(1.1452975728899695)\"><\/use><use href=\"#t\" transform=\"translate(749.2696043705891 489.7605158154669) scale(1.468066177788687)\"><\/use><use href=\"#t\" transform=\"translate(633.6511135816812 489.7804028912356) scale(1.513957796967103)\"><\/use><use href=\"#t\" transform=\"translate(5.5924521077389135 490.1190630561295) scale(1.0598866085195384)\"><\/use><use href=\"#o\" transform=\"translate(757.441315547303 491.2924599094747) scale(1.547951829672303)\"><\/use><use href=\"#t\" transform=\"translate(728.6866719502428 491.8464389312297) scale(1.1230722676534541)\"><\/use><use href=\"#t\" transform=\"translate(700.7316785867939 492.18157790702844) scale(1.3684369207049891)\"><\/use><use href=\"#t\" transform=\"translate(32.319291674215016 494.1621959815557) scale(1.463341309583439)\"><\/use><use href=\"#t\" transform=\"translate(8.553970338569009 494.40960033350143) scale(1.4403718631856013)\"><\/use><use href=\"#o\" transform=\"translate(641.1817543679763 495.6573063114925) scale(1.439483099386321)\"><\/use><use href=\"#t\" transform=\"translate(15.082975663283364 496.42731423137116) scale(1.3389110115305105)\"><\/use><use href=\"#o\" transform=\"translate(639.016074258376 496.76861898357447) scale(1.1996665068597843)\"><\/use><use href=\"#t\" transform=\"translate(13.799992466252293 500.37810663524) scale(1.3507681763548254)\"><\/use><use href=\"#t\" transform=\"translate(9.146607358076892 500.9416376691971) scale(0.7537777508999116)\"><\/use><use href=\"#t\" transform=\"translate(755.4928670895719 501.05635134086776) scale(1.3502310299758011)\"><\/use><use href=\"#t\" transform=\"translate(19.468786892699445 501.8241069362611) scale(1.1416246523203442)\"><\/use><use href=\"#o\" transform=\"translate(34.47724963001779 502.0602852748988) scale(0.7673790364886537)\"><\/use><use href=\"#t\" transform=\"translate(51.11677644546925 502.59414582447806) scale(0.9216586820369858)\"><\/use><use href=\"#t\" transform=\"translate(42.186176082206046 506.03687456903833) scale(1.1904483023846746)\"><\/use><use href=\"#t\" transform=\"translate(747.6216764969852 508.0489809382935) scale(1.8384084507233502)\"><\/use><use href=\"#t\" transform=\"translate(707.5717742031309 509.0642394447067) scale(0.793909937734208)\"><\/use><use href=\"#t\" transform=\"translate(620.1998827327974 509.5514279555303) scale(1.3151007439243143)\"><\/use><use href=\"#t\" transform=\"translate(670.0124677969201 509.64349222818555) scale(1.3943356013248374)\"><\/use><\/g>\n<g id=\"signs\" fill=\"#fff8db\" font-weight=\"700\" font-size=\"19\" text-anchor=\"middle\">\n<g transform=\"translate(109 399)\"><rect x=\"-59\" y=\"-16\" width=\"118\" height=\"33\" rx=\"6\" fill=\"#16463d\"><\/rect><text y=\"7\">南门入口<\/text><\/g>\n<g transform=\"translate(216 213)\"><rect x=\"-57\" y=\"-16\" width=\"114\" height=\"33\" rx=\"6\" fill=\"#16463d\"><\/rect><text id=\"shopLabel\" y=\"7\">老茶街<\/text><\/g>\n<g transform=\"translate(401 328)\"><rect x=\"-80\" y=\"-16\" width=\"160\" height=\"33\" rx=\"6\" fill=\"#fdf2d6\"><\/rect><text id=\"routeLabel\" fill=\"#253f34\" y=\"7\">窄桥 · 900人/日<\/text><\/g>\n<g transform=\"translate(609 90)\"><rect x=\"-79\" y=\"-16\" width=\"158\" height=\"33\" rx=\"6\" fill=\"#984524\"><\/rect><text id=\"deckLabel\" y=\"7\">未完工的栈道<\/text><\/g><\/g>\n<g fill=\"#173e35\" transform=\"translate(44 33)\"><path d=\"M0 1l-8 28 8-6 8 6z\"><\/path><text x=\"-6\" y=\"-4\" font-size=\"14\" font-weight=\"700\">N<\/text><\/g><g id=\"stop\" opacity=\"0\"><path d=\"M228 299h59l-10 -20h-39Z\" fill=\"#be5328\"/><path d=\"M232 299v18h49v-18\" stroke=\"#66381d\" fill=\"#f3cd80\" stroke-width=\"3\"/><path d=\"M238 298l7-18m9 18v-18m14 18l-6-18\" stroke=\"#ffefcf\" stroke-width=\"7\"/><\/g><g id=\"flows\" fill=\"#fff8db\" stroke=\"#a44321\" stroke-width=\"1.3\"><circle cx=\"130\" cy=\"344\" r=\"5\"/><circle cx=\"148\" cy=\"331\" r=\"5\"/><circle cx=\"174\" cy=\"316\" r=\"5\"/><circle cx=\"193\" cy=\"308\" r=\"5\"/><circle cx=\"297\" cy=\"319\" r=\"5\"/><circle cx=\"323\" cy=\"319\" r=\"5\"/><circle cx=\"361\" cy=\"315\" r=\"5\"/><circle cx=\"464\" cy=\"312\" r=\"5\"/><circle cx=\"489\" cy=\"312\" r=\"5\"/><circle cx=\"529\" cy=\"314\" r=\"5\"/><circle cx=\"553\" cy=\"313\" r=\"5\"/><circle cx=\"573\" cy=\"312\" r=\"5\"/><\/g><\/svg>"};

// ==== engine.ts ====
// 《雾岭谷：最后九十天》核心规则与演进仿真引擎
// 严格兼容 V1.0.0 整数元结算基准（3,888 条路径 / 38,880 次单项归因零误差）
// 另提供 V2.0 演进实况对讲微调度与互动番外急救单计算（独立分列，不污染主账本）

const DECISION_KEYS = ['s', 'e', 'h', 'r', 'z', 'p', 'c', 'a']         ;
                                                         
                                                                  
                                                                 

                                
            
            
            
            
            
            
            
            
 

                              
                  
                  
               
                  
                 
                  
                  
                                                                
                                
                                        
                                                                
                                                
                        
                                                        
                                                                        
         
                   
                
                 
                   
                    
    
                  
 

                            
              
               
              
                 
                
                   
                   
              
                   
               
                  
                   
                
                
                
               
                       
               
               
 

                                   
             
                 
               
               
                    
                 
               
                       
                      
               
               
              
               
              
              
                     
 

                               
                 
               
                 
                   
                
 

                                
                      
                      
                 
                    
                      
 

                                      
             
             
                         
                
               
                    
                   
                           
                   
 

                                                                
                               
                  
                      
                       
                      
                                
 

                                     
                         
                
                                                              
                 
                         
 

function createEngine(rules             ) {
  const R              = JSON.parse(JSON.stringify(rules));

  function check(d                         )                             {
    if (!d || typeof d !== 'object') throw new RangeError('input');
    for (const k of DECISION_KEYS) {
      const val = d[k];
      if (!Number.isInteger(val) || (val          ) < 0 || (val          ) >= R[k].length) {
        throw new RangeError(k);
      }
    }
    if (Object.keys(d).some((k) => !(DECISION_KEYS                     ).includes(k))) {
      throw new RangeError('unknown');
    }
  }

  function simulate(d               )                   {
    check(d                                      );
    const { s, e, h, r, z, p, c, a } = d;
    const S = R.s[s];
    const H = R.h[h];
    const U = R.r[r];
    const Z = R.z[z];
    const C = R.c[c];
    const A = R.a[a];
    const B = R.deal;

    const proj = h === 0 ? S[5] : h === 1 ? (r === 2 ? Math.ceil(S[6] / 2) : S[6]) : 0;
    const demand = S[2] + [S[3], S[4], 0][h] + C[4];
    const unit = C[3] - R.service + U[4] + proj;
    const paid = H[2] + U[2] + Z[2] + C[2];
    let cash = R.opening - paid;
    if (cash < 0) throw new RangeError('funds');

    const before = cash;
    const days              = [];

    for (let day = 1; day <= 5; day++) {
      const late = day >= 3;
      const X = late ? A : R.a[0];
      if (day === 3) cash -= A[2];
      if (cash < 0) throw new RangeError('funds');

      const want = Math.max(0, demand + (late ? R.e[e][2] : 0));
      const cap = Math.max(0, U[3] - Z[3] - X[3]);
      const served = Math.min(want, cap);
      const unmet = want - served;
      const pct = Math.min(100, U[5] + Z[4] + X[4]);
      const basePass = Math.floor((served * U[5]) / 100);
      const pass = Math.floor((served * pct) / 100);
      const diverted = c === 1 ? Math.min(unmet, X[5]) : 0;
      const stranded = c === 1 ? unmet - diverted : 0;
      const loss = Math.min(24, 3 * Math.ceil(stranded / 80));
      const tickets = served * C[3];
      const variable = served * R.service;
      const shops = served * U[4];
      const extra = served * proj;
      const delta = (pass - basePass) * R.passNet;
      const fair = pass * X[6];
      const contribution = tickets - variable + shops + extra + delta + fair;
      cash += contribution;

      days.push({
        day,
        want,
        cap,
        served,
        unmet,
        diverted,
        stranded,
        pct,
        basePass,
        pass,
        tickets,
        variable,
        shops,
        extra,
        delta,
        fair,
        contribution,
        loss,
        cash,
      });
    }

    const sum = (k                 ) => days.reduce((n, x) => n + (x[k]          ), 0);
    const pass = sum('pass');
    const hit = p === 1 ? pass >= B.visits : null;
    const deal = p === 0 ? 0 : hit ? B.hit : B.miss;
    const bond = p === 0 ? 0 : hit ? B.hitRep : B.missRep;
    cash += deal - R.dues;
    const pen = Math.floor((sum('loss') + 2) / 5);
    const rep = Math.max(0, Math.min(100, R.baseRep + H[3] + U[6] + C[5] + A[7] + bond - pen));
    const ok = cash >= R.minCash && rep >= R.minRep;
    const ending             =
      cash < 0 ? 'F0' : cash < R.minCash ? 'F1' : rep < R.minRep ? 'F2' : hit === false ? 'W1' : hit === true ? 'W2' : 'W0';

    return {
      id: DECISION_KEYS.map((k) => d[k]).join(''),
      before,
      unit,
      cost: paid + A[2],
      days,
      served: sum('served'),
      pass,
      contribution: sum('contribution'),
      hit,
      deal,
      bond,
      pen,
      cash,
      rep,
      ok,
      ending,
    };
  }

  function compare(d               , k                   , v        )                {
    const allowed                    = DECISION_KEYS.slice(2);
    if (!allowed.includes(k) || d[k] === v) throw new RangeError('one changed decision');
    const x = simulate(d);
    const y = simulate({ ...d, [k]: v });
    const split               = {
      volume: (y.served - x.served) * x.unit,
      unit: y.served * (y.unit - x.unit),
      street: y.contribution - y.unit * y.served - (x.contribution - x.unit * x.served),
      contract: y.deal - x.deal,
      spend: x.cost - y.cost,
    };
    const change = y.cash - x.cash;
    if (Object.values(split).reduce((a, b) => a + b, 0) !== change) {
      throw new Error('reconcile');
    }
    return { x, y, change, repChange: y.rep - x.rep, split };
  }

  // V2.0 演进实况模式：在基础 1.0 模拟上独立叠加 D86/D87 现场对讲微调度，确保主账本与微调项完全可拆分透明审计
  function simulateLive(d               , opsLog                        = [])                       {
    const baseResult = simulate(d);
    const activeOps = opsLog.filter((op) => op.chosen === 'act');
    if (activeOps.length === 0) {
      return {
        ...baseResult,
        baseResult,
        opsCost: 0,
        opsNetDelta: 0,
        opsPassBonus: 0,
        opsRepDelta: 0,
        opsLog,
      };
    }

    const days              = baseResult.days.map((row) => ({ ...row }));
    let opsCost = 0;
    let opsNetDelta = 0;
    let opsPassBonus = 0;
    let opsRepDelta = 0;

    for (const op of activeOps) {
      const idx = op.day - 1;
      if (idx < 0 || idx >= days.length) continue;
      const row = days[idx];
      opsCost += op.cost;
      const maxExtraPass = Math.max(0, row.served - row.pass);
      const actualPassGain = Math.min(maxExtraPass, op.extraPass);
      row.pass += actualPassGain;
      opsPassBonus += actualPassGain;

      const passDeltaMoney = actualPassGain * R.passNet;
      const totalExtraMoney = passDeltaMoney + op.extraNet;
      row.delta += passDeltaMoney;
      row.contribution += totalExtraMoney;
      opsNetDelta += totalExtraMoney;

      if (op.strandedCutRatio > 0 && row.stranded > 0) {
        const cut = Math.floor(row.stranded * op.strandedCutRatio);
        row.diverted += cut;
        row.stranded = Math.max(0, row.stranded - cut);
        row.loss = Math.min(24, 3 * Math.ceil(row.stranded / 80));
      }
      opsRepDelta += op.repDelta;
    }

    // Recompute running cash accurately day by day
    let runningCash = baseResult.before;
    const A = R.a[d.a];
    for (let i = 0; i < 5; i++) {
      const dayNum = i + 1;
      if (dayNum === 3) runningCash -= A[2];
      for (const op of activeOps) {
        if (op.day === dayNum) runningCash -= op.cost;
      }
      runningCash += days[i].contribution;
      days[i].cash = runningCash;
    }

    const totalPass = days.reduce((n, x) => n + x.pass, 0);
    const totalContribution = days.reduce((n, x) => n + x.contribution, 0);
    const B = R.deal;
    const hit = d.p === 1 ? totalPass >= B.visits : null;
    const deal = d.p === 0 ? 0 : hit ? B.hit : B.miss;
    const bond = d.p === 0 ? 0 : hit ? B.hitRep : B.missRep;
    const cash = runningCash + deal - R.dues;
    const pen = Math.floor((days.reduce((n, x) => n + x.loss, 0) + 2) / 5);
    const H = R.h[d.h];
    const U = R.r[d.r];
    const C = R.c[d.c];
    const rep = Math.max(0, Math.min(100, R.baseRep + H[3] + U[6] + C[5] + A[7] + bond + opsRepDelta - pen));
    const ok = cash >= R.minCash && rep >= R.minRep;
    const ending             =
      cash < 0 ? 'F0' : cash < R.minCash ? 'F1' : rep < R.minRep ? 'F2' : hit === false ? 'W1' : hit === true ? 'W2' : 'W0';

    return {
      ...baseResult,
      days,
      pass: totalPass,
      contribution: totalContribution,
      cost: baseResult.cost + opsCost,
      hit,
      deal,
      bond,
      pen,
      cash,
      rep,
      ok,
      ending,
      baseResult,
      opsCost,
      opsNetDelta,
      opsPassBonus,
      opsRepDelta,
      opsLog,
    };
  }

  // 按 V1.0 第 39 页优先级挑出最值得玩家验证的单步回拨疑问（只给疑问，不剧透最优解）
  function suggestCounterfactual(d               )                            {
    const base = simulate(d);
    const order                      = ['h', 'r', 'z', 'p', 'c', 'a'];
    const candidates                                                                  = [];

    for (const k of order) {
      for (let v = 0; v < R[k].length; v++) {
        if (v === d[k]) continue;
        try {
          candidates.push({ key: k, value: v, cmp: compare(d, k, v) });
        } catch {
          // ignore unaffordable single swap
        }
      }
    }

    const labels                                    = {
      h: '立项方案',
      r: '景区游线',
      z: '落客点',
      p: '商户合同',
      c: '票务策略',
      a: '第 87 天补救',
    };
    const optName = (k                   , v        ) => String(R[k][v][1]);

    if (!base.ok) {
      const fix = candidates.find((item) => item.cmp.y.ok);
      if (fix) {
        return {
          key: fix.key,
          value: fix.value,
          reason: 'rescue_fail',
          prompt: `如果当初只把「${labels[fix.key]}」换成「${optName(fix.key, fix.value)}」，这一局能跨过董事会双底线吗？`,
          preview: fix.cmp,
        };
      }
    } else if (base.hit === false) {
      const fixDeal = candidates.find((item) => item.cmp.y.ok && item.cmp.y.hit === true);
      if (fixDeal) {
        return {
          key: fixDeal.key,
          value: fixDeal.value,
          reason: 'rescue_deal',
          prompt: `你保住了职位，却丢了竹匠。如果只把「${labels[fixDeal.key]}」改成「${optName(fixDeal.key, fixDeal.value)}」，能不能两头都保住？`,
          preview: fixDeal.cmp,
        };
      }
    }

    const conflict = candidates.find((item) => item.cmp.change > 0 && item.cmp.y.pass < item.cmp.x.pass);
    if (conflict) {
      return {
        key: conflict.key,
        value: conflict.value,
        reason: 'tradeoff_conflict',
        prompt: `如果把「${labels[conflict.key]}」换成「${optName(conflict.key, conflict.value)}」，现金会变多，但老街的人流会发生什么？`,
        preview: conflict.cmp,
      };
    }

    return null;
  }

  return { rules: R, simulate, compare, simulateLive, suggestCounterfactual };
}

function* enumeratePaths(rules             , prefix                         = {})                           {
  const k = DECISION_KEYS.find((key) => !(key in prefix));
  if (!k) {
    yield prefix                 ;
    return;
  }
  for (let v = 0; v < rules[k].length; v++) {
    yield* enumeratePaths(rules, { ...prefix, [k]: v });
  }
}

// =========================================================================
// 60 秒互动番外急救单引擎：将 V1.0 书面迁移题转化为可视觉操作微模拟
// =========================================================================

                                  
                    
                       
                       
                         
                        
                       
                          
                     
                       
                        
                  
                   
                            
                        
                       
                  
 

function simulateNightBoat(params   
                                               
                        
                     
                    
                        
 )                  {
  const boatSeats = params.boatSeats ?? 120;
  const walkInDemand = params.walkInDemand ?? 104;
  const baseBusCap = params.busLimit ?? 120; // 基础迁移题默认 120 无车限，进阶变体可切 110
  const extraBusCost = params.addExtraBus ? 700 : 0;
  const effectiveCap = Math.min(boatSeats, baseBusCap + (params.addExtraBus ? 10 : 0));

  const groupAccepted = params.groupAction === 'reject' ? 0 : params.groupAction === 'split16' ? 16 : 30;
  const clampedGroup = Math.min(groupAccepted, effectiveCap);
  const remainingForWalkIn = Math.max(0, effectiveCap - clampedGroup);
  const walkInServed = Math.min(walkInDemand, remainingForWalkIn);
  const maxWalkInWithoutGroup = Math.min(walkInDemand, effectiveCap);
  const walkInDisplaced = Math.max(0, maxWalkInWithoutGroup - walkInServed);
  const emptySeats = Math.max(0, effectiveCap - clampedGroup - walkInServed);

  const groupRevenue = clampedGroup * 45;
  const walkInRevenue = walkInServed * 100;
  const totalNet = groupRevenue + walkInRevenue - extraBusCost;

  const baselineRejectNet = Math.min(walkInDemand, effectiveCap) * 100 - extraBusCost;
  const deltaVsReject = totalNet - baselineRejectNet;

  let verdictTitle = '守住散客，放弃低价团';
  let insight = `不接低价团，${walkInServed} 位散客全数上船，净留 ${totalNet.toLocaleString('zh-CN')} 元，尚空 ${emptySeats} 席。`;
  if (params.groupAction === 'full30') {
    verdictTitle = deltaVsReject < 0 ? '满舱反而少赚了！' : '满舱成交，净额上升';
    insight = `整接 30 席低价团收 ${groupRevenue.toLocaleString('zh-CN')} 元，却挤走 ${walkInDisplaced} 位原价散客（少收 ${(walkInDisplaced * 100).toLocaleString('zh-CN')} 元），净变化 ${deltaVsReject >= 0 ? '+' : ''}${deltaVsReject.toLocaleString('zh-CN')} 元。`;
  } else if (params.groupAction === 'split16') {
    verdictTitle = '拆单填满空席，不挤走一位散客';
    insight = `只接 ${clampedGroup} 席正好填平空位，新增团客收入 ${groupRevenue.toLocaleString('zh-CN')} 元，挤走 ${walkInDisplaced} 位散客，净变化 ${deltaVsReject >= 0 ? '+' : ''}${deltaVsReject.toLocaleString('zh-CN')} 元。`;
  }

  return {
    boatSeats,
    effectiveCap,
    walkInDemand,
    groupRequested: 30,
    groupAccepted: clampedGroup,
    walkInServed,
    walkInDisplaced,
    emptySeats,
    groupRevenue,
    walkInRevenue,
    busCost: extraBusCost,
    totalNet,
    baselineRejectNet,
    deltaVsReject,
    verdictTitle,
    insight,
  };
}



// ==== incidents.ts ====
// V2.0 演进实况对讲机微调度、人物台词辅助、经理人风格画像与互动番外数据

                                                                                                                    

                                 
                         
                
               
                  
                    
                   
                           
                   
 

                                
             
             
                  
               
                   
                   
                  
                                            
 

function getFieldIncidentForDay(
  day       ,
  d               ,
  dayPreview           ,
  earlyPassSoFar        
)                {
  if (day === 1) {
    if (dayPreview.stranded > 0 || dayPreview.unmet >= 180) {
      return {
        id: 'd86_gate_overflow',
        day: 1,
        speaker: '唐师傅',
        role: '值班经理',
        avatarId: 'tang',
        headline: '对讲突发 · 南门通道告警',
        message: `南门外已有 ${dayPreview.unmet} 位游客进不来，大巴把坡道堵住了。要不要现在支起临时茶歇帐篷并派人劝导改期？`,
        options: [
          {
            chosen: 'act',
            label: '紧急支茶歇＋现场疏导',
            cost: 6000,
            summary: '今日白跑人数减半，安抚情绪口碑 +2',
            extraPass: 0,
            extraNet: 0,
            strandedCutRatio: 0.5,
            repDelta: 2,
          },
          {
            chosen: 'hold',
            label: '守住预算，仅常规广播',
            cost: 0,
            summary: '不新增支出，按原计划承压',
            extraPass: 0,
            extraNet: 0,
            strandedCutRatio: 0,
            repDelta: 0,
          },
        ],
      };
    }

    return {
      id: 'd86_street_voucher',
      day: 1,
      speaker: '林岚',
      role: '一线导游',
      avatarId: 'lin',
      headline: '对讲突发 · 散客中巴分叉口',
      message: '刚到两辆散客中巴，游客在南门纠结直接上观景台还是先拐进老茶街。发一批手绘竹编体验抵用券能把人引去街口。',
      options: [
        {
          chosen: 'act',
          label: '发手绘茶街体验券',
          cost: 5000,
          summary: '今日老街过街最多 +80 人次（不超入园上限），另带回 1,600 元茶饮净额',
          extraPass: 80,
          extraNet: 1600,
          strandedCutRatio: 0,
          repDelta: 1,
        },
        {
          chosen: 'hold',
          label: '不发券，按既定动线走',
          cost: 0,
          summary: '保留 5,000 元现金，观察自然分流',
          extraPass: 0,
          extraNet: 0,
          strandedCutRatio: 0,
          repDelta: 0,
        },
      ],
    };
  }

  // Day 2 (D87)
  if (d.p === 1 && earlyPassSoFar < 1650) {
    return {
      id: 'd87_bamboo_showcase',
      day: 2,
      speaker: '何师傅',
      role: '老街竹匠',
      avatarId: 'he',
      headline: '对讲突发 · 铺门计数器告警',
      message: `照前头这个走法，五天怕是悬。县里茶商刚问下午要不要加急拉一批青竹，在街口摆个半天现编展台拉客过街？`,
      options: [
        {
          chosen: 'act',
          label: '批准街口青竹现编展台',
          cost: 4500,
          summary: '今日老街过街最多 +100 人次（不超入园上限），口碑 +1',
          extraPass: 100,
          extraNet: 0,
          strandedCutRatio: 0,
          repDelta: 1,
        },
        {
          chosen: 'hold',
          label: '暂缓加码，晚间看总账再定',
          cost: 0,
          summary: '把钱留给今晚第 87 天的正式补救签字',
          extraPass: 0,
          extraNet: 0,
          strandedCutRatio: 0,
          repDelta: 0,
        },
      ],
    };
  }

  return {
    id: 'd87_local_creator',
    day: 2,
    speaker: '周凯',
    role: '渠道经理',
    avatarId: 'zhou',
    headline: '对讲突发 · 本地探店团队到访',
    message: '两位本地文旅博主正好在山脚，愿意顺手拍一条老茶街与山谷实景，需要我们安排一位讲解陪同并减免随行茶点费。',
    options: [
      {
        chosen: 'act',
        label: '安排陪同与茶点接待',
        cost: 2000,
        summary: '支出 2,000 元，口碑 +2（不虚增当日虚假客流）',
        extraPass: 0,
        extraNet: 0,
        strandedCutRatio: 0,
        repDelta: 2,
      },
      {
        chosen: 'hold',
        label: '婉拒，全力服务在园游客',
        cost: 0,
        summary: '不新增接待支出，专注一线履约',
        extraPass: 0,
        extraNet: 0,
        strandedCutRatio: 0,
        repDelta: 0,
      },
    ],
  };
}

function buildFieldChoice(inc               , opt                )                      {
  return {
    id: inc.id,
    day: inc.day,
    chosen: opt.chosen,
    title: `${inc.headline} · ${opt.label}`,
    cost: opt.cost,
    extraPass: opt.extraPass,
    extraNet: opt.extraNet,
    strandedCutRatio: opt.strandedCutRatio,
    repDelta: opt.repDelta,
  };
}

                                 
                
              
                  
                
 

function deriveManagerPersona(d               , res                      )                 {
  if (res.ending === 'W2') {
    if (d.a === 2 && d.p === 1) {
      return {
        title: '守灯的操盘手',
        tag: '现金与人情双赢',
        summary: '你没有把景区只当成冷冰冰的流量漏斗，也没有被情怀拖垮账面。关键时刻的一步补救，保住了职位，也给老街添了第二张长凳。',
        quote: '“路越快，人流未必越值钱；守住承诺，钱和人都能留下来。”',
      };
    }
    return {
      title: '山谷共赢架构师',
      tag: '结构稳健 · 履约达标',
      summary: '从第一天起就把动线、承载和承诺放进同一张账本里推演，不赌奇迹，凭结构把现金、口碑和街坊同时稳住。',
      quote: '“真正的经营，是让每一笔签约在纸上和地上同时成立。”',
    };
  }
  if (res.ending === 'W1') {
    return {
      title: '赢了董事会的经理人',
      tag: '财务达标 · 痛失老街',
      summary: '现金与口碑双双过线，但合同门前差的那一步，让你看清了“全园人多”不等于“商户活下来”。',
      quote: '“报表保住了我的位置，却没保住何师傅门前的灯。”',
    };
  }
  if (res.ending === 'W0') {
    return {
      title: '克制的稳健派',
      tag: '轻装过关 · 避险优先',
      summary: '你没有签下高风险保底对赌，稳健把景区带过了这个长假。但下一季，老街商户敢不敢为你加派学徒？',
      quote: '“先活下来是对的；但活下来之后，还要回答为谁而活。”',
    };
  }
  if (res.ending === 'F2') {
    return {
      title: '流量透支的冒险家',
      tag: '账面有钱 · 口碑崩盘',
      summary: '你拉来了热热闹闹的订单，却忽略了山谷物理承载的红线。门口白跑的游客，把一星差评贴满了会议室。',
      quote: '“宣传能拉来想来的人，却不会把窄桥变宽一寸。”',
    };
  }
  if (res.ending === 'F1') {
    return {
      title: '差一口气的守城人',
      tag: '没破产 · 缺过冬现金',
      summary: '工资发完了，账上却没留够过冬的十万周转金。每一分固定投入和隐性赔付，在淡季来临前都变得格外沉重。',
      quote: '“不是每一笔好心投入，都能在五天假期里收回成本。”',
    };
  }
  return {
    title: '被沉没成本绑架的破局者',
    tag: '现金流击穿',
    summary: '重投入撞上了错误的需求窗口或天气边界。但这局交出的学费，恰恰能通过时空回拨一眼看清病灶。',
    quote: '“过去的两千万收不回来了，真正决定生死的是今天签下的每一笔。”',
  };
}

                                
             
                
              
                 
            
               
                  
                   
                     
                         
                        
      
                  
                            
 

const EXTRA_MINI_CASES                  = [
  {
    id: 'inn_rooms',
    title: '番外二 · 栈桥民宿 12 间房',
    tag: '挤出效应与边际贡献',
    prompt: '假期栈桥旁有 12 间精品房。原价散客预计 9 间，每间净留 352 元；直播团申请包 6 间，每间净留 159.2 元（不可拆单）。接还是不接？',
    options: [
      {
        id: 'accept',
        label: '整接 6 间直播房（拉满入住率）',
        detail: '看似 100% 满房，但会挤走 3 间原价散客',
        correct: false,
        netDeltaText: '净少留 100.8 元',
        explanation: '6 间直播新增 955.2 元，但挤走 3 间原价客损失 1,056 元，总净贡献反而少 100.8 元！满房率≠赚钱。',
      },
      {
        id: 'reject',
        label: '拒绝整包，守住原价散客（或仅放 3 间尾房）',
        detail: '避免用 159.2 元低价房挤掉 352 元高贡献客',
        correct: true,
        netDeltaText: '保住 100.8 元（若可拆 3 间则多赚 477.6 元）',
        explanation: '正确！空余只有 3 间，超过 3 间的低价单都在亏本替代高价客。若原价需求跌到 6 间，再接这 6 间才多赚 955.2 元。',
      },
    ],
    concept: '机会成本与受限容量定价',
    assumptionToCheck: '待核实假设：原价 9 间预测是否可靠？直播客是否有高概率二次餐饮消费？',
  },
  {
    id: 'fast_vs_slow',
    title: '番外三 · 慢路换快线值不值？',
    tag: '量价平衡与承载上限',
    prompt: '原慢行游线每天接 800 人，每人留 120 元。拟改直达快线，每人仅留 80 元（另无改造费），但景区山顶上限只有 1,100 人/日。要改吗？',
    options: [
      {
        id: 'switch',
        label: '换快线，先冲上 1,100 人满载再说',
        detail: '日接待量多 300 人，看起来热火朝天',
        correct: false,
        netDeltaText: '满载仍日亏 8,000 元',
        explanation: '原线日贡献 96,000 元；快线需 1,200 人才持平，但物理上限仅 1,100 人（满载也只有 88,000 元），怎么跑都亏。',
      },
      {
        id: 'keep',
        label: '保留慢行线，不盲目换低客单快线',
        detail: '先算盈亏平衡量（1,200 人）是否超过物理天花板（1,100 人）',
        correct: true,
        netDeltaText: '避免每日 8,000 元结构性失血',
        explanation: '正确！这就是雾岭谷 R2 直达车绕开老茶街的翻版：以客单换客量，必须先核对承载上限能否撑得起盈亏平衡点。',
      },
    ],
    concept: '盈亏平衡客流与物理瓶颈',
    assumptionToCheck: '待核实假设：快线是否能显著拉升复游率或承接团队刚需？需单列长期账。',
  },
  {
    id: 'night_upgrade',
    title: '番外四 · 夜游升级的 6 万元门槛',
    tag: '增量投入回收窗口',
    prompt: '夜游有两个方案，升级版当期多投 60,000 元，每位夜游游客多留 20 元，其余不变。你需要先核实什么数字再签字？',
    options: [
      {
        id: 'annual',
        label: '看全年景区总客流 20 万人，稳赚直接签',
        detail: '用全年大盘客流摊薄当期夜游升级费',
        correct: false,
        netDeltaText: '易落入分母放大陷阱',
        explanation: '错把全年白日客流算进夜游增量！升级费必须靠本运营窗口内、真实购票夜游的人次覆盖。',
      },
      {
        id: 'window',
        label: '核实本运营窗口内夜游能否真实突破 3,000 人次',
        detail: '60,000 ÷ 20 = 3,000 人次，还要查每晚船/灯光承载上限',
        correct: true,
        netDeltaText: '锁定 3,000 人次盈亏平衡线',
        explanation: '正确！3,000 人次必须落在当期开放夜数 × 每晚容量上限之内，且要考虑雨天停航与设备折旧边界。',
      },
    ],
    concept: '相关增量成本与有效经营窗口',
    assumptionToCheck: '待核实假设：每多留 20 元是否已扣除灯光电费与演艺变动成本？',
  },
];

function formatYuan(n        )         {
  const sign = n < 0 ? '−' : '';
  return `${sign}¥${Math.abs(n).toLocaleString('zh-CN')}`;
}

function formatWan(n        )         {
  const sign = n < 0 ? '−' : '';
  const abs = Math.abs(n);
  if (abs >= 10000) {
    const val = Number((abs / 10000).toFixed(4));
    return `${sign}${val} 万`;
  }
  return `${sign}${abs.toLocaleString('zh-CN')} 元`;
}

function buildTriggerEcho(
  stage                                                 ,
  snap                                                  ,
  rules             ,
  earlyDays              
)                                                                             {
  const [h, r, z, p] = snap.dec;

  if (stage === 'after_h') {
    if (snap.s === 1 && h === 0) {
      return {
        speaker: '唐师傅 · 值班经理',
        avatarId: 'tang',
        text: '“架子搭好了，但雾锁山腰这五天谁也上不去。28 万工程款不会退。”',
        tone: 'warn',
      };
    }
    if (h === 1) {
      return {
        speaker: '何师傅 · 老街竹匠',
        avatarId: 'he',
        text: '“工坊的灯亮起来了。可接下来路怎么画，游客能不能走到我铺门前？”',
        tone: 'info',
      };
    }
    return {
      speaker: '刘董 · 董事长',
      avatarId: 'liu',
      text: '“围挡贴上暂停通知了。手里留着现金，就看你接下来怎么把人带进山。”',
      tone: 'info',
    };
  }

  if (stage === 'after_z') {
    if (r === 2 && h === 1) {
      return {
        speaker: '何师傅 · 老街竹匠',
        avatarId: 'he',
        text: '“车走直达快线，我的竹扇还得走到人面前才卖得动。直达车会让工坊人均贡献折半。”',
        tone: 'warn',
      };
    }
    const basePct = r !== null ? rules.r[r][5] : 0;
    const addPct = z !== null ? rules.z[z][4] : 0;
    if (basePct + addPct >= 100) {
      return {
        speaker: '唐师傅 · 值班经理',
        avatarId: 'tang',
        text: '“过街率已经拉满 100%，再加也按每人每天一次算，不会重复计数。”',
        tone: 'info',
      };
    }
    const capLoss = z === 1 ? '每日接待少 150 人，过街率 +20 个百分点' : '保持山门原容量，过街率不变';
    return {
      speaker: '唐师傅 · 值班经理',
      avatarId: 'tang',
      text: `“落客牌定好了：${capLoss}。下一步得去老茶街签商户协议。”`,
      tone: 'info',
    };
  }

  if (stage === 'after_p') {
    if (p === 1 && r !== null && z !== null) {
      const cap = Math.max(0, rules.r[r][3] - rules.z[z][3]);
      const pct = Math.min(100, rules.r[r][5] + rules.z[z][4]);
      const maxFiveDayPass = Math.floor((cap * pct) / 100) * 5;
      if (maxFiveDayPass < rules.deal.visits) {
        return {
          speaker: '何师傅 · 老街竹匠',
          avatarId: 'he',
          text: `“就算天天接满，照现在这条线五天满打满算也才 ${maxFiveDayPass.toLocaleString('zh-CN')} 人次（未补救上界），够四千吗？”`,
          tone: 'warn',
        };
      }
      return {
        speaker: '何师傅 · 老街竹匠',
        avatarId: 'he',
        text: '“行，四千人次写进纸里了。我这就给县里的徒弟打电话叫他回来。”',
        tone: 'info',
      };
    }
    return {
      speaker: '何师傅 · 老街竹匠',
      avatarId: 'he',
      text: '“逐日合作也好，备多少竹条我自己担，不拿合同卡你的脖子。”',
      tone: 'info',
    };
  }

  // d87_brief (strictly follows V1.0 p.39 priority: stranded > deal pace > event)
  const strandedEarly = (earlyDays ?? []).reduce((acc, d) => acc + d.stranded, 0);
  const passEarly = (earlyDays ?? []).reduce((acc, d) => acc + d.pass, 0);
  if (strandedEarly > 0) {
    return {
      speaker: '林岚 · 一线导游',
      avatarId: 'lin',
      text: `“客服工单堆满桌了！前两天共有 ${strandedEarly.toLocaleString('zh-CN')} 位直播游客白跑一趟，差评正在刷屏！”`,
      tone: 'warn',
    };
  }
  if (p === 1 && passEarly * 2.5 < rules.deal.visits) {
    const gap = Math.max(0, rules.deal.visits - passEarly);
    const needPerDay = Math.ceil(gap / 3);
    return {
      speaker: '何师傅 · 老街竹匠',
      avatarId: 'he',
      text: `“我把计数器摆桌上了。前两天一共 ${passEarly.toLocaleString('zh-CN')} 人次，后三天每天得过 ${needPerDay.toLocaleString('zh-CN')} 人才能保住四千。”`,
      tone: 'warn',
    };
  }
  const evText = ['后三天订车量照常，无新增波动。', '邻线维修确认转入，后三天每天新增 360 人意向。', '预订主管送来撤单传真：后三天每天减少 300 人意向。'][snap.e];
  return {
    speaker: '许遥 · 预订主管',
    avatarId: 'xu',
    text: `“最新排班确认：${evText}”`,
    tone: snap.e === 2 ? 'warn' : 'info',
  };
}



// ==== state.ts ====
// 游戏状态机、零泄题视图过滤、幂等防重复扣费、存读档校验与同机双人盲玩隔离

const NODE_SIGNED_COUNT                         = {
  HOME: 0,
  INTRO: 0,
  BUILD: 0,
  ROUTE: 1,
  STOP: 2,
  DEAL: 3,
  TICKET: 4,
  DAY1: 5,
  DAY2: 5,
  RESCUE: 5,
  PASS: 6,
  LATE: 6,
  RESULT: 6,
  COMPARE: 6,
};

const ASK_NODE_INDEX                         = {
  BUILD: 0,
  ROUTE: 1,
  TICKET: 2,
  RESCUE: 3,
};

function makeRunId(prefix = 'r')         {
  const rand = Math.floor(Math.random() * 9000 + 1000);
  return `${prefix}${Date.now().toString(36).slice(-4)}${rand}`;
}

function createInitialSnapshot(opts   
            
            
                 
                       
                       
                         
                                  
                        
 )              {
  return {
    v: 1,
    rules: opts.rulesVersion,
    edition: opts.edition,
    mode: opts.mode,
    run: makeRunId(opts.mode === 'blind' ? 'b' : 's'),
    rev: 1,
    node: 'INTRO',
    s: opts.s,
    e: opts.e,
    dec: [null, null, null, null, null, null],
    asked: [null, null, null, null],
    guess: null,
    late: 0,
    parent: opts.parent ?? null,
    ops: [],
    sunkChecked: false,
    trialWalked: false,
    blindFirst: opts.blindFirst ?? null,
    blindSeat: opts.blindSeat ?? 'A',
  };
}

function createDefaultStats()              {
  return {
    completedPairs: [],
    naturalReplays: 0,
    singleSwaps: 0,
    branches: 0,
    blindMatches: 0,
    completedMiniCases: [],
  };
}

function snapshotToDecision(snap             , fallbackA = 0)                       {
  const [h, r, z, p, c, a] = snap.dec;
  if (h === null || r === null || z === null || p === null || c === null) return null;
  return {
    s: snap.s,
    e: snap.e,
    h,
    r,
    z,
    p,
    c,
    a: a === null ? fallbackA : a,
  };
}

function computeAvailableCash(snap             , rules             )         {
  let spent = 0;
  const [h, r, z, , c, a] = snap.dec;
  if (h !== null) spent += rules.h[h][2];
  if (r !== null) spent += rules.r[r][2];
  if (z !== null) spent += rules.z[z][2];
  if (c !== null) spent += rules.c[c][2];
  if (a !== null && snap.node !== 'RESCUE') spent += rules.a[a][2];

  const engine = createEngine(rules);
  const full = snapshotToDecision(snap, 0);
  if (!full) return rules.opening - spent;

  const sim = snap.edition === 'live' ? engine.simulateLive(full, snap.ops) : engine.simulate(full);
  if (snap.node === 'DAY1') return sim.days[0].cash;
  if (snap.node === 'DAY2' || snap.node === 'RESCUE') return sim.days[1].cash;
  if (snap.node === 'LATE') {
    const idx = Math.max(0, Math.min(4, 1 + snap.late));
    return sim.days[idx].cash;
  }
  if (snap.node === 'RESULT' || snap.node === 'COMPARE') return sim.cash;
  return rules.opening - spent;
}

// 严格零泄题视图：在未到达对应节点前绝不暴露后段事件数值、后三天实况或终局余额
                             
               
                        
                                            
                         
                          
                                           
                                                
                              
                            
                           
                            
                                  
 

function getPublicView(snap             , rules             )             {
  const engine = createEngine(rules);
  const [h, r, z, , c] = snap.dec;
  const S = rules.s[snap.s];

  const normalDemand = h !== null ? S[2] + [S[3], S[4], 0][h] : null;
  const proj = h === 0 ? S[5] : h === 1 ? (r === 2 ? Math.ceil(S[6] / 2) : S[6]) : 0;
  const normalUnit = h !== null && r !== null ? rules.c[0][3] - rules.service + rules.r[r][4] + proj : null;
  const currentCap = r !== null ? Math.max(0, rules.r[r][3] - (z !== null ? rules.z[z][3] : 0)) : null;
  const currentStreetPct = r !== null ? Math.min(100, rules.r[r][5] + (z !== null ? rules.z[z][4] : 0)) : null;

  const showEventHint = ['ROUTE', 'STOP', 'DEAL', 'TICKET', 'DAY1', 'DAY2', 'RESCUE', 'LATE', 'RESULT', 'COMPARE'].includes(snap.node);
  const showExactEvent = ['DAY2', 'RESCUE', 'LATE', 'RESULT', 'COMPARE'].includes(snap.node);

  // PASS 节点严格清屏：绝不暴露甲的任何结果数据
  if (snap.node === 'PASS') {
    return {
      node: 'PASS',
      availableCash: rules.opening,
      visibleDays: [],
      showEventHint: false,
      showExactEvent: false,
      finalResult: null,
      blindFirstResult: null,
      normalDemand: null,
      normalUnit: null,
      earlyPass: null,
      currentCap: null,
      currentStreetPct: null,
    };
  }

  let visibleDays                               = [];
  let finalResult                              = null;
  let blindFirstResult                              = null;
  let earlyPass                = null;

  if (c !== null) {
    const dInput = snapshotToDecision(snap, 0) ;
    const sim = engine.simulateLive(dInput, snap.edition === 'live' ? snap.ops : []);
    if (snap.node === 'DAY1') {
      visibleDays = sim.days.slice(0, 1);
    } else if (snap.node === 'DAY2' || snap.node === 'RESCUE') {
      visibleDays = sim.days.slice(0, 2);
      earlyPass = sim.days[0].pass + sim.days[1].pass;
    } else if (snap.node === 'LATE') {
      const count = Math.max(2, Math.min(5, 2 + snap.late));
      visibleDays = sim.days.slice(0, count);
      earlyPass = sim.days[0].pass + sim.days[1].pass;
    } else if (snap.node === 'RESULT' || snap.node === 'COMPARE') {
      visibleDays = sim.days.slice(0, 5);
      earlyPass = sim.days[0].pass + sim.days[1].pass;
      finalResult = sim;
      if (snap.mode === 'blind' && snap.blindSeat === 'B' && snap.blindFirst) {
        const firstInput = snapshotToDecision(snap.blindFirst, 0);
        if (firstInput) {
          blindFirstResult = engine.simulateLive(
            firstInput,
            snap.blindFirst.edition === 'live' ? snap.blindFirst.ops : []
          );
        }
      }
    }
  }

  return {
    node: snap.node,
    availableCash: computeAvailableCash(snap, rules),
    visibleDays,
    showEventHint,
    showExactEvent,
    finalResult,
    blindFirstResult,
    normalDemand,
    normalUnit,
    earlyPass,
    currentCap,
    currentStreetPct,
  };
}

// 幂等动作校验与状态流转
function assertRevision(snap             , expectedRun        , expectedNode        , expectedRev        )       {
  if (snap.run !== expectedRun || snap.node !== expectedNode || snap.rev !== expectedRev) {
    throw new Error('stale_action');
  }
}

function advanceNode(snap             , expectedRun        , expectedNode        , expectedRev        )              {
  assertRevision(snap, expectedRun, expectedNode, expectedRev);
  const next = cloneSnap(snap);
  next.rev += 1;

  if (snap.node === 'INTRO') next.node = 'BUILD';
  else if (snap.node === 'DAY1') next.node = 'DAY2';
  else if (snap.node === 'DAY2') next.node = 'RESCUE';
  else if (snap.node === 'LATE') {
    if (snap.late < 3) {
      next.late = snap.late + 1;
    } else {
      next.node = 'RESULT';
    }
  } else if (snap.node === 'RESULT') {
    next.node = 'COMPARE';
  } else if (snap.node === 'COMPARE') {
    next.node = 'RESULT';
  } else {
    throw new Error('invalid_advance');
  }
  return next;
}

function skipLateToResult(snap             , expectedRun        , expectedRev        )              {
  assertRevision(snap, expectedRun, 'LATE', expectedRev);
  const next = cloneSnap(snap);
  next.late = 3;
  next.node = 'RESULT';
  next.rev += 1;
  return next;
}

function askWitness(
  snap             ,
  witnessIdx        ,
  expectedRun        ,
  expectedNode        ,
  expectedRev        
)              {
  assertRevision(snap, expectedRun, expectedNode, expectedRev);
  const slot = ASK_NODE_INDEX[snap.node];
  if (slot === undefined) throw new Error('cannot_ask_here');
  if (!Number.isInteger(witnessIdx) || witnessIdx < 0 || witnessIdx > 2) throw new RangeError('witness');
  if (snap.asked[slot] !== null) throw new Error('already_asked');

  const next = cloneSnap(snap);
  next.asked[slot] = witnessIdx;
  next.rev += 1;
  return next;
}

function recordGuess(snap             , guess           , expectedRun        , expectedRev        )              {
  assertRevision(snap, expectedRun, 'TICKET', expectedRev);
  const next = cloneSnap(snap);
  next.guess = guess;
  next.rev += 1;
  return next;
}

function recordFieldDispatch(
  snap             ,
  choice                     ,
  rules             ,
  expectedRun        ,
  expectedNode        ,
  expectedRev        
)              {
  assertRevision(snap, expectedRun, expectedNode, expectedRev);
  if (snap.edition !== 'live') throw new Error('ops_disabled_in_classic');
  if (snap.ops.some((o) => o.day === choice.day)) throw new Error('ops_already_recorded');
  const cashNow = computeAvailableCash(snap, rules);
  if (choice.chosen === 'act' && cashNow < choice.cost) throw new RangeError('funds');

  const next = cloneSnap(snap);
  next.ops.push(choice);
  next.rev += 1;
  return next;
}

function signDecision(
  snap             ,
  key                   ,
  value        ,
  rules             ,
  expectedRun        ,
  expectedNode        ,
  expectedRev        
)              {
  assertRevision(snap, expectedRun, expectedNode, expectedRev);
  const keyMap                                                                         = {
    h: { node: 'BUILD', idx: 0, next: 'ROUTE' },
    r: { node: 'ROUTE', idx: 1, next: 'STOP' },
    z: { node: 'STOP', idx: 2, next: 'DEAL' },
    p: { node: 'DEAL', idx: 3, next: 'TICKET' },
    c: { node: 'TICKET', idx: 4, next: 'DAY1' },
    a: { node: 'RESCUE', idx: 5, next: 'LATE' },
  };
  const spec = keyMap[key];
  if (snap.node !== spec.node) throw new Error('wrong_node');
  if (!Number.isInteger(value) || value < 0 || value >= rules[key].length) throw new RangeError(key);
  if (snap.dec[spec.idx] !== null) throw new Error('already_signed');

  // Check affordability before committing
  const cashBefore = computeAvailableCash(snap, rules);
  const itemCost = key === 'p' ? 0 : (rules[key][value][2]          );
  if (cashBefore - itemCost < 0) throw new RangeError('funds');

  const next = cloneSnap(snap);
  next.dec[spec.idx] = value;
  next.rev += 1;

  if (key === 'a') {
    if (snap.mode === 'blind' && snap.blindSeat === 'A') {
      next.node = 'PASS';
      next.late = 0;
    } else {
      next.node = 'LATE';
      next.late = 1;
    }
  } else {
    next.node = spec.next;
  }

  return next;
}

function handoffToSecondPlayer(snap             , expectedRun        , expectedRev        )              {
  assertRevision(snap, expectedRun, 'PASS', expectedRev);
  if (snap.mode !== 'blind' || snap.blindSeat !== 'A') throw new Error('not_blind_first');
  const sealedFirst = cloneSnap(snap);
  sealedFirst.node = 'RESULT';
  sealedFirst.late = 3;
  return createInitialSnapshot({
    s: snap.s,
    e: snap.e,
    mode: 'blind',
    edition: snap.edition,
    rulesVersion: snap.rules,
    parent: null,
    blindFirst: sealedFirst,
    blindSeat: 'B',
  });
}

// 从某项签字前另开新分支（保留改签之前的事实，清掉本节点及之后所有问话、预判、微调度与签字）
function branchFromDecision(snap             , fromKey                   )              {
  const idxMap                                                                                 = {
    h: { idx: 0, node: 'BUILD', keepAskCount: 0 },
    r: { idx: 1, node: 'ROUTE', keepAskCount: 1 },
    z: { idx: 2, node: 'STOP', keepAskCount: 2 },
    p: { idx: 3, node: 'DEAL', keepAskCount: 2 },
    c: { idx: 4, node: 'TICKET', keepAskCount: 2 },
    a: { idx: 5, node: 'RESCUE', keepAskCount: 3 },
  };
  const info = idxMap[fromKey];
  const next = cloneSnap(snap);
  next.mode = 'solo';
  next.blindFirst = null;
  next.blindSeat = 'A';
  next.parent = snap.run;
  next.run = makeRunId('br');
  next.rev = 1;
  next.node = info.node;
  next.late = 0;
  for (let i = info.idx; i < 6; i++) next.dec[i] = null;
  for (let i = info.keepAskCount; i < 4; i++) next.asked[i] = null;
  if (info.idx <= 4) {
    next.guess = null;
    next.ops = [];
  }
  return next;
}

function cloneSnap(snap             )              {
  return JSON.parse(JSON.stringify(snap));
}

// =========================================================================
// 严格存档导入校验（≤128 KB，拒绝未知版本、非法编号、缺位、时间倒流、越权问话）
// =========================================================================

const ALLOWED_SNAP_KEYS = new Set([
  'v',
  'rules',
  'edition',
  'mode',
  'run',
  'rev',
  'node',
  's',
  'e',
  'dec',
  'asked',
  'guess',
  'late',
  'parent',
  'ops',
  'sunkChecked',
  'trialWalked',
  'blindFirst',
  'blindSeat',
]);

function validateImportedSnapshot(rawText        , rules             )              {
  const bytes = new TextEncoder().encode(rawText).length;
  if (bytes > 128 * 1024) throw new Error('导入文件超过 128 KB 上限，已拒绝。');

  let parsed         ;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('JSON 格式损坏，无法解析。');
  }
  return validateSnapObject(parsed, rules, false);
}

function validateSnapObject(obj         , rules             , isNestedBlind         )              {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    throw new Error('存档顶层必须是 JSON 对象。');
  }
  const rec = obj                           ;
  for (const k of Object.keys(rec)) {
    if (!ALLOWED_SNAP_KEYS.has(k)) throw new Error(`包含未知字段：${k}`);
  }
  if (rec.v !== 1) throw new Error(`不支持的存档版本：${String(rec.v)}`);
  if (rec.rules !== rules.version) throw new Error(`规则版本不匹配（期望 ${rules.version}，收到 ${String(rec.rules)}）。`);

  const edition              = rec.edition === undefined ? 'classic' : (rec.edition               );
  if (edition !== 'live' && edition !== 'classic') throw new Error('非法玩法模式字段。');

  const mode = rec.mode            ;
  if (mode !== 'solo' && mode !== 'blind') throw new Error('非法局制模式。');
  if (typeof rec.run !== 'string' || rec.run.length < 1 || rec.run.length > 40) throw new Error('局号无效。');
  if (!Number.isInteger(rec.rev) || (rec.rev          ) < 1) throw new Error('修订号 rev 必须为正整数。');

  const node = rec.node          ;
  if (!(node in NODE_SIGNED_COUNT)) throw new Error(`非法节点：${String(node)}`);

  if (!Number.isInteger(rec.s) || (rec.s          ) < 0 || (rec.s          ) >= rules.s.length) {
    throw new Error('客群局势编号 S 越界。');
  }
  if (!Number.isInteger(rec.e) || (rec.e          ) < 0 || (rec.e          ) >= rules.e.length) {
    throw new Error('外部事件编号 E 越界。');
  }

  if (!Array.isArray(rec.dec) || rec.dec.length !== 6) throw new Error('签字数组 dec 必须为 6 项。');
  const expectedSigned = NODE_SIGNED_COUNT[node];
  const playerKeys                      = ['h', 'r', 'z', 'p', 'c', 'a'];
  for (let i = 0; i < 6; i++) {
    const val = rec.dec[i];
    if (i < expectedSigned) {
      if (!Number.isInteger(val) || (val          ) < 0 || (val          ) >= rules[playerKeys[i]].length) {
        throw new Error(`节点 ${node} 缺少或非法签字项 ${playerKeys[i].toUpperCase()}。`);
      }
    } else if (val !== null) {
      throw new Error(`节点 ${node} 出现提前签字（时间倒流：${playerKeys[i].toUpperCase()}）。`);
    }
  }

  if (!Array.isArray(rec.asked) || rec.asked.length !== 4) throw new Error('问话记录 asked 必须为 4 项。');
  const maxAskSlot =
    node === 'HOME' || node === 'INTRO'
      ? -1
      : node === 'BUILD'
      ? 0
      : node === 'ROUTE' || node === 'STOP' || node === 'DEAL'
      ? 1
      : node === 'TICKET' || node === 'DAY1' || node === 'DAY2'
      ? 2
      : 3;
  for (let i = 0; i < 4; i++) {
    const a = rec.asked[i];
    if (a !== null) {
      if (i > maxAskSlot) throw new Error(`节点 ${node} 存在越权问话记录（轮次 ${i + 1}）。`);
      if (!Number.isInteger(a) || (a          ) < 0 || (a          ) > 2) throw new Error('问话序号越界。');
    }
  }

  const guess = rec.guess             ;
  if (![null, 'demand', 'cap', 'pass', 'cash'].includes(guess)) throw new Error('预判字段 guess 非法。');

  const late = rec.late          ;
  if (!Number.isInteger(late) || late < 0 || late > 3) throw new Error('晚报进度 late 越界。');
  if (node !== 'LATE' && node !== 'RESULT' && node !== 'COMPARE' && late !== 0) {
    throw new Error('尚未进入后三日却存在非零 late。');
  }

  let blindFirst                     = null;
  if (rec.blindFirst !== undefined && rec.blindFirst !== null) {
    if (isNestedBlind) throw new Error('双人存档禁止嵌套。');
    blindFirst = validateSnapObject(rec.blindFirst, rules, true);
  }

  const ops = Array.isArray(rec.ops) ? (rec.ops                         ) : [];

  return {
    v: 1,
    rules: rules.version,
    edition,
    mode,
    run: rec.run,
    rev: rec.rev          ,
    node,
    s: rec.s          ,
    e: rec.e          ,
    dec: rec.dec                      ,
    asked: rec.asked                        ,
    guess,
    late,
    parent: typeof rec.parent === 'string' ? rec.parent : null,
    ops,
    sunkChecked: Boolean(rec.sunkChecked),
    trialWalked: Boolean(rec.trialWalked),
    blindFirst,
    blindSeat: rec.blindSeat === 'B' ? 'B' : 'A',
  };
}

function pickNextScenario(completedPairs          , lastPair         )                           {
  const recommendedOrder                     = [
    [1, 0], // S1E0 默认雾天
    [3, 0], // S3E0 散场爆流
    [0, 0], // S0E0 晴天栈道
    [1, 2], // S1E2 雾天撤团反例
    [2, 0], // S2E0 邻城抢客
  ];
  for (const [s, e] of recommendedOrder) {
    const key = `${s}${e}`;
    if (!completedPairs.includes(key) && key !== lastPair) return { s, e };
  }
  const remaining                     = [];
  for (let s = 0; s < 4; s++) {
    for (let e = 0; e < 3; e++) {
      const key = `${s}${e}`;
      if (!completedPairs.includes(key) && key !== lastPair) remaining.push([s, e]);
    }
  }
  if (remaining.length > 0) {
    const [s, e] = remaining[Math.floor(Math.random() * remaining.length)];
    return { s, e };
  }
  const all                     = [];
  for (let s = 0; s < 4; s++) {
    for (let e = 0; e < 3; e++) {
      if (`${s}${e}` !== lastPair) all.push([s, e]);
    }
  }
  const [s, e] = all[Math.floor(Math.random() * all.length)];
  return { s, e };
}

function checkChallenges(snap             , result                  , engine                                 ) {
  const d = snapshotToDecision(snap, 0);
  if (!d) return [];
  const list                                                               = [
    {
      id: 'keep_master',
      title: '留住竹匠',
      done: result.ending === 'W2',
      desc: '同时通过董事会双底线与 4,000 人次保量合同（达成 W2）',
    },
    {
      id: 'no_new_build',
      title: '不盖新景点',
      done: d.h === 2 && result.ok,
      desc: '选择 H2 只做封存并仍获董事会续任',
    },
  ];
  // 救场挑战：若本局 A != 0 且把 A 改回 0 后会失败但当前成功
  let rescueFlip = false;
  if (d.a !== 0 && result.ok) {
    try {
      const withoutRescue = engine.simulate({ ...d, a: 0 });
      if (!withoutRescue.ok) rescueFlip = true;
    } catch {
      rescueFlip = false;
    }
  }
  list.push({
    id: 'clutch_rescue',
    title: '第 87 天逆转救场',
    done: rescueFlip,
    desc: '第 87 天补救（A1/A2）将原本未过线的局扭转为续任',
  });
  return list;
}

const DECISION_FIELD_LABELS = DECISION_KEYS;



// ==== audio.ts ====
// 程序化 Web Audio API 音效合成器（无外部音频依赖、无版权风险）
// 规范：默认静音；用户主动开启后播放；标签页失去焦点自动暂停溪水底噪

                                                                                    

class SoundDesk {
          ctx                      = null;
          ambientGain                  = null;
          ambientSource                               = null;
         muted = true;

  constructor(initialMuted = true) {
    this.muted = initialMuted;
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.stopAmbient();
        } else if (!this.muted) {
          this.startAmbient();
        }
      });
    }
  }

          ensureContext()                      {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window                                                           ).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

         setMuted(mute         )       {
    this.muted = mute;
    if (mute) {
      this.stopAmbient();
    } else {
      this.ensureContext();
      this.startAmbient();
      this.play('tap');
    }
  }

         startAmbient()       {
    if (this.muted || this.ambientSource) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const length = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 1.8;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 480;
    filter.Q.value = 0.7;

    const gain = ctx.createGain();
    gain.gain.value = 0.025;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();

    this.ambientSource = src;
    this.ambientGain = gain;
  }

         stopAmbient()       {
    if (this.ambientSource) {
      try {
        this.ambientSource.stop();
        this.ambientSource.disconnect();
      } catch {
        // ignore already stopped
      }
      this.ambientSource = null;
    }
    if (this.ambientGain) {
      this.ambientGain.disconnect();
      this.ambientGain = null;
    }
  }

         play(name         )       {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (name === 'stamp') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
      return;
    }

    if (name === 'tick') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.04);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
      return;
    }

    if (name === 'tap') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
      return;
    }

    if (name === 'radio') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.setValueAtTime(1320, now + 0.07);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
      return;
    }

    if (name === 'alert') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.setValueAtTime(260, now + 0.12);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
      return;
    }

    if (name === 'lock') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(84, now + 0.24);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.32);
      return;
    }

    if (name === 'win') {
      const notes = [440, 554.37, 659.25];
      notes.forEach((freq, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + idx * 0.09);
        g.gain.setValueAtTime(0.09, now + idx * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.38);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now + idx * 0.09);
        o.stop(now + idx * 0.09 + 0.4);
      });
    }
  }
}



// ==== art.ts ====
// 原创矢量角色肖像、六结局动态条件静帧与离屏 PNG 决策风格名片渲染器
// 所有图形均为自有原创代码生成，无第三方版权与外链依赖

function renderAvatarSvg(id          , size = 44)         {
  const palette                                                                                                                   = {
    liu: { bg: '#e6dfd0', coat: '#1c3b36', accent: '#a44d25', badge: '董', mood: 'neutral' },
    he: { bg: '#efe2c6', coat: '#6e4c2e', accent: '#c97c32', badge: '匠', mood: 'neutral' },
    he_sad: { bg: '#e3d9c8', coat: '#564336', accent: '#8c3d22', badge: '匠', mood: 'sad' },
    he_happy: { bg: '#f3e5c1', coat: '#73502b', accent: '#1d705b', badge: '匠', mood: 'happy' },
    lin: { bg: '#dfece4', coat: '#2b6f5e', accent: '#d9923b', badge: '导', mood: 'neutral' },
    xu: { bg: '#dde7ea', coat: '#2c5463', accent: '#4d929e', badge: '订', mood: 'neutral' },
    zhou: { bg: '#f2e2d4', coat: '#984323', accent: '#e08b3b', badge: '渠', mood: 'neutral' },
    chen: { bg: '#e2e6df', coat: '#334d47', accent: '#6b7e72', badge: '财', mood: 'neutral' },
    tang: { bg: '#e6e4d5', coat: '#3f5a44', accent: '#b36b2c', badge: '值', mood: 'neutral' },
  };
  const p = palette[id] || palette.liu;
  const mouth =
    p.mood === 'happy'
      ? '<path d="M27 33q5 5 10 0" fill="none" stroke="#4a3121" stroke-width="2" stroke-linecap="round"/>'
      : p.mood === 'sad'
      ? '<path d="M27 35q5 -4 10 0" fill="none" stroke="#4a3121" stroke-width="2" stroke-linecap="round"/>'
      : '<path d="M28 33h8" fill="none" stroke="#4a3121" stroke-width="2" stroke-linecap="round"/>';
  const hat =
    id.startsWith('he')
      ? '<path d="M18 22q14 -9 28 0z" fill="#c79e58" stroke="#6c4d26" stroke-width="1.5"/>'
      : id === 'tang'
      ? '<path d="M20 20h24l-2-5H22z" fill="#23483f"/>'
      : id === 'liu'
      ? '<path d="M21 20q11-11 22 0" fill="#273230"/>'
      : '';
  const glasses =
    id === 'chen' || id === 'xu'
      ? '<rect x="24" y="24" width="6" height="4" rx="1.5" fill="none" stroke="#223732" stroke-width="1.4"/><rect x="34" y="24" width="6" height="4" rx="1.5" fill="none" stroke="#223732" stroke-width="1.4"/><path d="M30 26h4" stroke="#223732" stroke-width="1.3"/>'
      : '';

  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" class="avatar-svg">
    <rect width="64" height="64" rx="12" fill="${p.bg}"/>
    <circle cx="32" cy="59" r="21" fill="${p.coat}"/>
    <path d="M24 42l8 7 8-7" fill="none" stroke="${p.accent}" stroke-width="2.6"/>
    <circle cx="32" cy="27" r="11" fill="#f2cfab"/>
    <path d="M21 24q11-12 22 0q-2-10-11-10t-11 10z" fill="#2b312e"/>
    ${hat}
    <circle cx="27.5" cy="26.5" r="1.4" fill="#262d2a"/>
    <circle cx="36.5" cy="26.5" r="1.4" fill="#262d2a"/>
    ${glasses}
    ${mouth}
    <rect x="44" y="4" width="16" height="16" rx="4" fill="${p.accent}"/>
    <text x="52" y="15.5" fill="#fffdf5" font-size="10" font-weight="700" text-anchor="middle">${p.badge}</text>
  </svg>`;
}

// 结局专属叙事静帧：动态遵循“文画一致”铁律（没建工坊画茶杯、闭山画封锁牌、未签合同不画钥匙违约）
function renderEndingSceneSvg(ending            , d               , res                      )         {
  const hasWorkshop = d.h === 1;
  const deckClosed = d.s === 1 && d.h === 0;
  const shopName = hasWorkshop ? '何记竹艺工坊' : '老茶街茶铺';
  const warmSky = ending.startsWith('W');
  const skyTop = warmSky ? '#f6dfa9' : '#cfd5c9';
  const skyBot = warmSky ? '#dbe9d5' : '#96a79c';

  let centerpiece = '';
  if (ending === 'W2') {
    // 第二张长凳：暖光灯笼 + 两张长凳 + 计数器亮绿
    centerpiece = `
      <rect x="92" y="96" width="156" height="72" rx="4" fill="#f7dcb0" stroke="#7d4f28" stroke-width="2.5"/>
      <path d="M80 98l18-30h144l18 30z" fill="#1e463d"/>
      <rect x="128" y="76" width="84" height="18" rx="3" fill="#a44d25"/>
      <text x="170" y="89" fill="#fff8de" font-size="10.5" font-weight="700" text-anchor="middle">${shopName}</text>
      <circle cx="116" cy="108" r="8" fill="#e56b32"/><circle cx="224" cy="108" r="8" fill="#e56b32"/>
      <rect x="106" y="152" width="54" height="12" rx="3" fill="#9c5628"/>
      <rect x="180" y="152" width="54" height="12" rx="3" fill="#b9642c"/>
      <text x="170" y="146" fill="#12463c" font-size="10" font-weight="700" text-anchor="middle">门前添了第二张长凳 · ${res.pass.toLocaleString('zh-CN')} 人次</text>
    `;
  } else if (ending === 'W1') {
    // 归还钥匙：任命书与一把黄铜钥匙并排在柜台，店门落锁
    centerpiece = `
      <rect x="86" y="88" width="168" height="84" rx="5" fill="#e6dcc6" stroke="#736a5c" stroke-width="2"/>
      <rect x="102" y="102" width="66" height="54" rx="3" fill="#fffdf6" stroke="#18473e" stroke-width="2"/>
      <path d="M112 116h44M112 126h36M112 136h28" stroke="#60736a" stroke-width="2"/>
      <circle cx="150" cy="144" r="7" fill="none" stroke="#a44d25" stroke-width="2"/>
      <text x="135" y="110" fill="#18473e" font-size="8.5" font-weight="700" text-anchor="middle">续聘任命书</text>
      <circle cx="206" cy="128" r="11" fill="none" stroke="#a56c2a" stroke-width="4"/>
      <path d="M217 128h28m-8 0v8m-9-8v6" stroke="#a56c2a" stroke-width="4" stroke-linecap="round"/>
      <text x="170" y="168" fill="#8b3b1e" font-size="10" font-weight="700" text-anchor="middle">${shopName}落锁 · 差 ${(4000 - res.pass).toLocaleString('zh-CN')} 人次</text>
    `;
  } else if (ending === 'W0') {
    // 灯留到了冬天：夕阳巴士离去，老街一盏暖灯仍亮
    centerpiece = `
      <rect x="104" y="96" width="132" height="68" rx="4" fill="#f1d7ab" stroke="#6c5132" stroke-width="2"/>
      <path d="M94 98l16-26h120l16 26z" fill="#234941"/>
      <rect x="148" y="122" width="44" height="42" fill="#f7c462" opacity=".88"/>
      <circle cx="170" cy="112" r="7" fill="#e57a2e"/>
      <text x="170" y="91" fill="#fff7da" font-size="10" font-weight="700" text-anchor="middle">${shopName} · 逐日灯火</text>
      <text x="170" y="176" fill="#264b41" font-size="10" font-weight="700" text-anchor="middle">未签保量对赌 · 稳健过关</text>
    `;
  } else if (ending === 'F2') {
    // 一星长评：南门拥堵红牌 + 差评贴纸
    centerpiece = `
      <rect x="76" y="76" width="188" height="92" rx="6" fill="#fffdf6" stroke="#a44d25" stroke-width="2.4"/>
      <text x="170" y="99" fill="#a44d25" font-size="13" font-weight="700" text-anchor="middle">★☆☆☆☆  景区口碑 ${res.rep} 分</text>
      <path d="M96 112h148M96 125h120M96 138h134" stroke="#b99c8c" stroke-width="3" stroke-linecap="round"/>
      <text x="170" y="157" fill="#5e3728" font-size="10" text-anchor="middle">${res.pen > 0 ? '门口滞留白跑引发差评浪潮' : '服务与合同失约拖低综合口碑'}</text>
    `;
  } else if (ending === 'F1') {
    // 过冬：取暖器亮红光，余额不足十万
    centerpiece = `
      <rect x="98" y="88" width="144" height="80" rx="6" fill="#243a35"/>
      <rect x="128" y="114" width="84" height="36" rx="6" fill="#3a4c48" stroke="#6f8079" stroke-width="2"/>
      <rect x="138" y="124" width="64" height="6" rx="3" fill="#e26e37"/>
      <rect x="138" y="135" width="64" height="6" rx="3" fill="#e26e37" opacity=".75"/>
      <text x="170" y="106" fill="#f7e8c4" font-size="10" text-anchor="middle">距过冬底线差 ${(100000 - res.cash).toLocaleString('zh-CN')} 元</text>
    `;
  } else {
    // F0 工资单：付款单退回红章
    centerpiece = `
      <rect x="92" y="78" width="156" height="90" rx="4" fill="#fffdf6" stroke="#8a371e" stroke-width="2.2"/>
      <text x="170" y="100" fill="#2d433c" font-size="11" font-weight="700" text-anchor="middle">周一工资与到期付款单</text>
      <path d="M108 112h124M108 124h92" stroke="#9aa89e" stroke-width="2"/>
      <g transform="translate(170 143) rotate(-8)">
        <rect x="-54" y="-13" width="108" height="26" rx="3" fill="none" stroke="#b93a23" stroke-width="2.4"/>
        <text y="4" fill="#b93a23" font-size="11" font-weight="700" text-anchor="middle">余额不足 · 退回</text>
      </g>
    `;
  }

  const closedBadge = deckClosed
    ? '<rect x="234" y="16" width="92" height="22" rx="4" fill="#8b3b1e"/><text x="280" y="31" fill="#fff7e2" font-size="10" text-anchor="middle">雾锁栈道 · 关闭</text>'
    : '';

  return `<svg viewBox="0 0 340 190" role="img" aria-label="结局画面：${ending}" class="ending-scene-svg">
    <defs><linearGradient id="esky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${skyTop}"/><stop offset="1" stop-color="${skyBot}"/></linearGradient></defs>
    <rect width="340" height="190" rx="10" fill="url(#esky)"/>
    <path d="M0 132L65 98l62 24 72-36 74 30 67-22v96H0z" fill="#6b8f77" opacity=".42"/>
    <rect y="148" width="340" height="42" fill="#51715c" opacity=".32"/>
    ${closedBadge}
    ${centerpiece}
  </svg>`;
}

// 离屏 Canvas 生成 750×1040 经理人决策风格名片 PNG（用于微信/小红书自然裂变传播）
function renderShareCardDataUrl(
  d               ,
  res                      ,
  rules             ,
  edition                    
)         {
  const canvas = document.createElement('canvas');
  canvas.width = 750;
  canvas.height = 1040;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const persona = deriveManagerPersona(d, res);
  const scenarioName = `${rules.s[d.s][1]} · ${rules.e[d.e][1]}`;
  const endingTitleMap                             = {
    F0: '周一的工资单',
    F1: '没留下过冬的钱',
    F2: '一星长评',
    W0: '灯留到了冬天',
    W1: '归还钥匙',
    W2: '第二张长凳',
  };

  // Paper background
  ctx.fillStyle = '#f5f0e2';
  ctx.fillRect(0, 0, 750, 1040);

  // Outer editorial border
  ctx.strokeStyle = '#12463c';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 702, 992);
  ctx.strokeStyle = '#c5ccb8';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(34, 34, 682, 972);

  // Top header band
  ctx.fillStyle = '#12463c';
  ctx.fillRect(34, 34, 682, 108);
  ctx.fillStyle = '#fdf1ca';
  ctx.font = '600 22px "PingFang SC", "Noto Sans CJK SC", sans-serif';
  ctx.fillText('雾岭谷 · 最后九十天', 66, 82);
  ctx.font = '400 18px "PingFang SC", "Noto Sans CJK SC", sans-serif';
  ctx.fillStyle = '#b9d6c9';
  ctx.fillText(`局势：${scenarioName}  |  ${edition === 'live' ? '演进实况版' : '经典 1.0 严格版'}`, 66, 118);

  // Stamp badge top right
  ctx.save();
  ctx.translate(618, 90);
  ctx.rotate(-0.14);
  ctx.strokeStyle = res.ok ? '#f6d186' : '#f29572';
  ctx.lineWidth = 3;
  ctx.strokeRect(-58, -22, 116, 44);
  ctx.fillStyle = res.ok ? '#fdf1ca' : '#ffd5c2';
  ctx.font = '700 20px "Songti SC", serif';
  ctx.textAlign = 'center';
  ctx.fillText(res.ok ? '董事会续任' : '未获续任', 0, 7);
  ctx.restore();
  ctx.textAlign = 'left';

  // Persona headline
  ctx.fillStyle = '#a44d25';
  ctx.font = '700 19px "PingFang SC", sans-serif';
  ctx.fillText(`你的景区总经理画像  /  ${persona.tag}`, 66, 200);

  ctx.fillStyle = '#143934';
  ctx.font = '700 50px "Songti SC", "Noto Serif CJK SC", serif';
  ctx.fillText(persona.title, 66, 268);

  ctx.fillStyle = '#435a52';
  ctx.font = '600 22px "PingFang SC", sans-serif';
  ctx.fillText(`达成结局：${endingTitleMap[res.ending]}（${res.ending}）`, 66, 314);

  // Quote box
  ctx.fillStyle = '#faeed5';
  ctx.fillRect(66, 344, 618, 108);
  ctx.fillStyle = '#c26b31';
  ctx.fillRect(66, 344, 6, 108);
  ctx.fillStyle = '#253f39';
  ctx.font = '600 22px "Songti SC", serif';
  wrapCanvasText(ctx, persona.quote, 90, 388, 574, 34);

  // Metrics 3 cards
  const metrics = [
    { label: '期末可用现金', value: formatWan(res.cash), sub: res.cash >= 100000 ? '达到 10 万底线' : '低于 10 万底线' },
    { label: '景区综合口碑', value: `${res.rep} 分`, sub: res.rep >= 80 ? '达到 80 分底线' : '低于 80 分底线' },
    {
      label: '老街五日过街',
      value: `${res.pass.toLocaleString('zh-CN')} 人`,
      sub: res.hit === null ? '逐日无保量合同' : res.hit ? '保量合同已兑现' : `差 ${(4000 - res.pass).toLocaleString('zh-CN')} 人违约`,
    },
  ];
  metrics.forEach((m, idx) => {
    const x = 66 + idx * 212;
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(x, 484, 196, 134);
    ctx.strokeStyle = '#cbd4c3';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, 484, 196, 134);
    ctx.fillStyle = '#586d64';
    ctx.font = '500 17px "PingFang SC", sans-serif';
    ctx.fillText(m.label, x + 16, 518);
    ctx.fillStyle = '#12463c';
    ctx.font = '700 30px "PingFang SC", sans-serif';
    ctx.fillText(m.value, x + 16, 566);
    ctx.fillStyle = '#a44d25';
    ctx.font = '500 15px "PingFang SC", sans-serif';
    ctx.fillText(m.sub, x + 16, 600);
  });

  // 6 signed decisions
  ctx.fillStyle = '#12463c';
  ctx.font = '700 20px "PingFang SC", sans-serif';
  ctx.fillText('本局六项核心签字', 66, 672);

  const decRows = [
    `D01 立项：${rules.h[d.h][1]}`,
    `D31 游线：${rules.r[d.r][1]}`,
    `D31 落客：${rules.z[d.z][1]}`,
    `D31 合同：${rules.p[d.p][1]}`,
    `D76 票务：${rules.c[d.c][1]}`,
    `D87 补救：${rules.a[d.a][1]}`,
  ];
  ctx.font = '500 19px "PingFang SC", sans-serif';
  decRows.forEach((txt, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 66 + col * 318;
    const y = 712 + row * 40;
    ctx.fillStyle = '#24423c';
    ctx.fillText(`• ${txt}`, x, y);
  });

  // Summary paragraph
  ctx.fillStyle = '#405850';
  ctx.font = '400 19px "PingFang SC", sans-serif';
  wrapCanvasText(ctx, persona.summary, 66, 856, 618, 30);

  // Footer
  ctx.strokeStyle = '#cbd4c3';
  ctx.beginPath();
  ctx.moveTo(66, 944);
  ctx.lineTo(684, 944);
  ctx.stroke();

  ctx.fillStyle = '#5c7067';
  ctx.font = '500 17px "PingFang SC", sans-serif';
  ctx.fillText(`决策编码 ${res.id}  ·  你能保住现金的同时留住老街手艺人吗？`, 66, 980);

  return canvas.toDataURL('image/png');
}

function wrapCanvasText(
  ctx                          ,
  text        ,
  x        ,
  y        ,
  maxWidth        ,
  lineHeight        
) {
  let line = '';
  let currY = y;
  for (const ch of text) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line.length > 0) {
      ctx.fillText(line, x, currY);
      line = ch;
      currY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, currY);
}



// ==== mapSim.ts ====
// 活地图实时客流粒子微模拟引擎（760×466 逻辑坐标系，SVG 底图 + 高清 Canvas 叠加层 + 拖拽/轻点交互）
// 支持：3 条动线分色客流、窄桥拥堵脉冲、南门直播溢出红点、直达车绕店轨迹、100 人试走爆发、暂停/倍速/省动模式

                                 
                                    
                                       
                                       
                                 
                                 
                                       
                                       
               
              
                 
                
                   
              
                      
                          
                                                      
                                                     
                    
 

                 
            
            
 

                 
                    
                   
                
                                                    
                  
                  
                   
 

const LOGICAL_W = 760;
const LOGICAL_H = 466;

// 与 valley.svg 760x466 节点精确对齐的采样折线
const PATH_NARROW_STREET          = [
  { x: 112, y: 376 },
  { x: 145, y: 334 },
  { x: 196, y: 306 },
  { x: 247, y: 292 }, // M 铺前计数门
  { x: 295, y: 266 },
  { x: 384, y: 264 }, // B 窄桥
  { x: 460, y: 226 },
  { x: 541, y: 201 }, // V 观景台
  { x: 460, y: 226 },
  { x: 384, y: 264 },
  { x: 295, y: 266 },
  { x: 225, y: 290 },
  { x: 145, y: 334 },
  { x: 112, y: 376 },
];

const PATH_NARROW_BYPASS          = [
  { x: 112, y: 376 },
  { x: 170, y: 328 },
  { x: 280, y: 274 },
  { x: 384, y: 264 },
  { x: 465, y: 226 },
  { x: 541, y: 201 },
  { x: 384, y: 264 },
  { x: 170, y: 328 },
  { x: 112, y: 376 },
];

const PATH_LOOP_STREET          = [
  { x: 112, y: 376 },
  { x: 146, y: 332 },
  { x: 196, y: 306 },
  { x: 247, y: 294 }, // M 铺前计数门
  { x: 302, y: 265 },
  { x: 384, y: 264 }, // B 窄桥
  { x: 465, y: 225 },
  { x: 541, y: 201 }, // V 观景台
  { x: 632, y: 258 },
  { x: 615, y: 315 }, // L 溪口
  { x: 488, y: 318 },
  { x: 365, y: 318 },
  { x: 230, y: 316 },
  { x: 146, y: 342 },
  { x: 112, y: 376 },
];

const PATH_LOOP_BYPASS          = [
  { x: 112, y: 376 },
  { x: 186, y: 318 },
  { x: 350, y: 317 },
  { x: 615, y: 315 },
  { x: 632, y: 258 },
  { x: 541, y: 201 },
  { x: 384, y: 264 },
  { x: 295, y: 274 },
  { x: 186, y: 318 },
  { x: 112, y: 376 },
];

const PATH_SHUTTLE_DIRECT          = [
  { x: 112, y: 376 },
  { x: 84, y: 292 },
  { x: 122, y: 214 },
  { x: 225, y: 170 },
  { x: 358, y: 164 },
  { x: 472, y: 180 },
  { x: 541, y: 201 },
  { x: 472, y: 180 },
  { x: 358, y: 164 },
  { x: 225, y: 170 },
  { x: 122, y: 214 },
  { x: 84, y: 292 },
  { x: 112, y: 376 },
];

const PATH_SHUTTLE_STOP_STREET          = [
  { x: 112, y: 376 },
  { x: 174, y: 318 },
  { x: 247, y: 296 }, // Z1 老街落客后经过铺门
  { x: 196, y: 230 },
  { x: 265, y: 172 },
  { x: 412, y: 170 },
  { x: 541, y: 201 },
  { x: 358, y: 164 },
  { x: 122, y: 214 },
  { x: 112, y: 376 },
];

const PATH_DECK_EXTENSION          = [
  { x: 541, y: 201 },
  { x: 590, y: 182 },
  { x: 623, y: 146 },
  { x: 668, y: 172 },
];

function samplePolyline(pts         , t        )        {
  if (pts.length === 0) return { x: 0, y: 0 };
  if (t <= 0) return pts[0];
  if (t >= 1) return pts[pts.length - 1];
  const segCount = pts.length - 1;
  const scaled = t * segCount;
  const idx = Math.min(segCount - 1, Math.floor(scaled));
  const localT = scaled - idx;
  const a = pts[idx];
  const b = pts[idx + 1];
  return { x: a.x + (b.x - a.x) * localT, y: a.y + (b.y - a.y) * localT };
}

class ValleyMapSimulator {
          container             ;
          canvas                   ;
          ctx                          ;
          svgRoot                       = null;
          agents          = [];
          rafId = 0;
          lastTs = 0;
          paused = false;
          reducedMotion = false;
          speedMult = 1;
          trialCounter = { active: false, total: 0, passedStreet: 0, bypassed: 0, timer: 0 };
          onTrialTick                                                            ;
          onStopMoved                     ;
          onRouteClicked                         ;
          state                ;
          draggingPin = false;

  constructor(
    container             ,
    valleySvgMarkup        ,
    initialState                ,
    callbacks   
                                       
                                              
                                                                              
     
  ) {
    this.container = container;
    this.state = initialState;
    this.onStopMoved = callbacks.onStopMoved;
    this.onRouteClicked = callbacks.onRouteClicked;
    this.onTrialTick = callbacks.onTrialTick;

    this.container.innerHTML = `
      <div class="valley-stage">
        <div class="valley-svg-wrap">${valleySvgMarkup}</div>
        <canvas class="valley-canvas" width="${LOGICAL_W}" height="${LOGICAL_H}" aria-hidden="true"></canvas>
        <div class="valley-overlay-ui">
          <div class="map-pill-bar" id="map-pill-bar"></div>
          <button type="button" class="stop-hotspot hotspot-g" data-stop-target="0" aria-label="把落客牌放在南门集散">
            <span class="pin-dot"></span><span>南门落客点 (G)</span>
          </button>
          <button type="button" class="stop-hotspot hotspot-t" data-stop-target="1" aria-label="把落客牌放在老茶街">
            <span class="pin-dot"></span><span>老街落客点 (T)</span>
          </button>
          <div class="counter-gate-pill" id="counter-gate-pill" aria-live="off">
            <span class="cg-label">铺门计数</span>
            <strong id="cg-val">0</strong>
          </div>
        </div>
      </div>
    `;

    this.svgRoot = this.container.querySelector('svg');
    if (this.svgRoot) {
      this.svgRoot.setAttribute('role', 'img');
      this.svgRoot.setAttribute('aria-label', '雾岭谷景区实时客流与动线地图');
    }

    this.canvas = this.container.querySelector('.valley-canvas')                     ;
    this.ctx = this.canvas.getContext('2d')                            ;

    this.bindInteractions();
    this.syncSvgLayers();
    this.respawnAgents();
    this.startLoop();
  }

          bindInteractions()       {
    const hotspots = this.container.querySelectorAll                   ('[data-stop-target]');
    hotspots.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.state.interactiveStop) return;
        const target = Number(btn.dataset.stopTarget)         ;
        this.onStopMoved?.(target);
      });
    });

    // Pointer drag directly on the stage during STOP phase
    const stage = this.container.querySelector('.valley-stage')               ;
    stage.addEventListener('pointerdown', (e) => {
      if (!this.state.interactiveStop) return;
      const target = e.target               ;
      if (target.closest('.stop-hotspot')) {
        this.draggingPin = true;
      }
    });
    stage.addEventListener('pointerup', (e) => {
      if (!this.draggingPin || !this.state.interactiveStop) return;
      this.draggingPin = false;
      const rect = stage.getBoundingClientRect();
      const lx = ((e.clientX - rect.left) / rect.width) * LOGICAL_W;
      const ly = ((e.clientY - rect.top) / rect.height) * LOGICAL_H;
      const distG = Math.hypot(lx - 112, ly - 376);
      const distT = Math.hypot(lx - 225, ly - 268);
      if (Math.min(distG, distT) < 130) {
        this.onStopMoved?.(distT < distG ? 1 : 0);
      }
    });

    // Clicking SVG route lines on ROUTE stage
    const routeIds                        = [
      ['trail0', 0],
      ['loop', 1],
      ['van', 2],
    ];
    routeIds.forEach(([id, idx]) => {
      const el = this.svgRoot?.querySelector(`#${id}`)                     ;
      if (!el) return;
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        if (this.state.interactiveRoute) this.onRouteClicked?.(idx);
      });
    });
  }

         setMotionPrefs(paused         , reducedMotion         , speedMult = 1)       {
    this.paused = paused;
    this.reducedMotion = reducedMotion;
    this.speedMult = speedMult;
    if (this.reducedMotion) {
      this.drawFrame(0);
    }
  }

         updateState(next                )       {
    const structureChanged =
      next.r !== this.state.r ||
      next.z !== this.state.z ||
      next.h !== this.state.h ||
      next.a !== this.state.a ||
      next.want !== this.state.want ||
      next.cap !== this.state.cap ||
      next.unmet !== this.state.unmet ||
      next.pct !== this.state.pct;

    this.state = next;
    this.syncSvgLayers();
    if (structureChanged) {
      this.respawnAgents();
    }
    this.drawFrame(0);
  }

  // D31 试放 100 位游客动画
         triggerTrialWalk()       {
    this.trialCounter = { active: true, total: 100, passedStreet: 0, bypassed: 0, timer: 0 };
    this.respawnAgents(true);
    if (this.reducedMotion || this.paused) {
      const pct = this.state.pct;
      this.trialCounter.active = false;
      this.trialCounter.passedStreet = pct;
      this.trialCounter.bypassed = 100 - pct;
      this.onTrialTick?.(pct, 100 - pct, true);
    }
  }

          syncSvgLayers()       {
    if (!this.svgRoot) return;
    const { s, h, r, z, a, showClosedShop, interactiveStop, passDisplay } = this.state;

    const trail0 = this.svgRoot.querySelector('#trail0')                     ;
    const loop = this.svgRoot.querySelector('#loop')                     ;
    const van = this.svgRoot.querySelector('#van')                     ;
    const deck = this.svgRoot.querySelector('#deck')                     ;
    const village = this.svgRoot.querySelector('#village')                     ;
    const stopStall = this.svgRoot.querySelector('#stop')                     ;
    const shopLabel = this.svgRoot.querySelector('#shopLabel');
    const routeLabel = this.svgRoot.querySelector('#routeLabel');
    const deckLabel = this.svgRoot.querySelector('#deckLabel');

    // Highlight active route
    if (trail0) {
      trail0.style.stroke = r === 0 ? '#ffcb5a' : '#79532d';
      trail0.style.opacity = r === 0 ? '0.95' : '0.42';
    }
    if (loop) {
      loop.style.stroke = r === 1 ? '#ffcb5a' : '#f7e8b9';
      loop.style.strokeWidth = r === 1 ? '8' : '3.5';
      loop.style.strokeDasharray = r === 1 ? 'none' : '8 7';
      loop.style.opacity = r === 1 ? '0.98' : '0.45';
    }
    if (van) {
      van.style.stroke = r === 2 ? '#7bdff2' : '#f9ecc1';
      van.style.strokeWidth = r === 2 ? '7' : '3';
      van.style.strokeDasharray = r === 2 ? 'none' : '8 8';
      van.style.opacity = r === 2 ? '0.96' : '0.4';
    }
    if (deck) {
      if (h === 0 && s !== 1) {
        deck.style.stroke = '#ffd166';
        deck.style.strokeDasharray = 'none';
        deck.style.strokeWidth = '7';
      } else if (h === 0 && s === 1) {
        deck.style.stroke = '#c85a2b';
        deck.style.strokeDasharray = '6 6';
        deck.style.strokeWidth = '6';
      } else {
        deck.style.stroke = '#e8e2c4';
        deck.style.strokeDasharray = '10 7';
        deck.style.strokeWidth = '4';
      }
    }

    if (village) {
      village.style.opacity = showClosedShop ? '0.18' : h === 1 || a === 2 ? '1' : '0.35';
    }
    if (stopStall) {
      stopStall.setAttribute('opacity', a === 2 ? '1' : '0');
    }

    if (shopLabel) {
      shopLabel.textContent = showClosedShop
        ? '工坊落锁'
        : a === 2
        ? '巷口小集'
        : h === 1
        ? '竹艺工坊'
        : '老茶街';
    }

    if (deckLabel) {
      if (h === 0 && s === 1) deckLabel.textContent = '栈道完工(雾封)';
      else if (h === 0) deckLabel.textContent = '悬崖栈道 · 开放';
      else if (h === 1 || h === 2) deckLabel.textContent = '栈道封存';
      else deckLabel.textContent = s === 1 ? '栈道(雾锁山腰)' : '未完工栈道';
    }

    if (routeLabel) {
      const cap = this.state.cap;
      const rName = r === 1 ? '环线' : r === 2 ? '直达车' : '窄桥';
      routeLabel.textContent = `${rName} · ${cap}人/日`;
    }

    // Update HTML hotspots & counter pill
    const gBtn = this.container.querySelector('.hotspot-g')                     ;
    const tBtn = this.container.querySelector('.hotspot-t')                     ;
    if (gBtn && tBtn) {
      gBtn.classList.toggle('is-active-pin', z === 0 || z === null);
      tBtn.classList.toggle('is-active-pin', z === 1);
      gBtn.classList.toggle('is-draggable', interactiveStop);
      tBtn.classList.toggle('is-draggable', interactiveStop);
      gBtn.disabled = !interactiveStop;
      tBtn.disabled = !interactiveStop;
    }

    const cgVal = this.container.querySelector('#cg-val');
    if (cgVal) {
      cgVal.textContent = passDisplay > 0 ? passDisplay.toLocaleString('zh-CN') : `${this.state.pct}%`;
    }
    const pillBar = this.container.querySelector('#map-pill-bar');
    if (pillBar) {
      const badges           = [];
      if (s === 1) badges.push('<span class="map-chip chip-fog">雾锁山腰 · 栈道关闭</span>');
      if (s === 0) badges.push('<span class="map-chip chip-sun">北坡放晴</span>');
      if (s === 2) badges.push('<span class="map-chip chip-warn">邻城低价分流</span>');
      if (s === 3) badges.push('<span class="map-chip chip-rush">散场高峰</span>');
      if (this.state.unmet > 0) {
        badges.push(`<span class="map-chip chip-alert">南门溢出 ${this.state.unmet} 人</span>`);
      }
      if (this.state.dayBanner) {
        badges.push(`<span class="map-chip chip-day">${this.state.dayBanner}</span>`);
      }
      pillBar.innerHTML = badges.join('');
    }
  }

          respawnAgents(trialBurst = false)       {
    const { s, r, z, pct, served, unmet, cap } = this.state;
    const activeRoute = r ?? 0;
    const totalVisual = trialBurst ? 36 : Math.max(12, Math.min(46, Math.round((served || 900) / 48)));
    const streetCount = Math.round((totalVisual * pct) / 100);
    const overflowCount = Math.min(20, Math.round(unmet / 55));

    const kindForScenario = ()                                 => {
      if (s === 0) return Math.random() < 0.65 ? 'photo' : 'family';
      if (s === 1) return Math.random() < 0.72 ? 'family' : 'photo';
      if (s === 3) return Math.random() < 0.75 ? 'express' : 'family';
      return Math.random() < 0.5 ? 'family' : 'express';
    };

    const nextAgents          = [];
    for (let i = 0; i < totalVisual; i++) {
      const goesStreet = i < streetCount;
      let routePts = PATH_NARROW_BYPASS;
      if (activeRoute === 0) {
        routePts = goesStreet ? PATH_NARROW_STREET : PATH_NARROW_BYPASS;
      } else if (activeRoute === 1) {
        routePts = goesStreet ? PATH_LOOP_STREET : PATH_LOOP_BYPASS;
      } else {
        routePts = goesStreet ? PATH_SHUTTLE_STOP_STREET : PATH_SHUTTLE_DIRECT;
      }

      if (this.state.h === 0 && this.state.s !== 1 && i % 3 === 0) {
        routePts = [...routePts.slice(0, Math.floor(routePts.length / 2)), ...PATH_DECK_EXTENSION, ...routePts.slice(Math.floor(routePts.length / 2))];
      }

      const crowded = served >= cap && cap > 0;
      const baseSpeed = activeRoute === 2 ? 0.14 : crowded ? 0.065 : 0.095;
      nextAgents.push({
        routePts,
        progress: trialBurst ? (i / totalVisual) * 0.18 : Math.random(),
        speed: baseSpeed * (0.85 + Math.random() * 0.35),
        kind: kindForScenario(),
        jitterX: (Math.random() - 0.5) * 9,
        jitterY: (Math.random() - 0.5) * 9,
        counted: false,
      });
    }

    for (let j = 0; j < overflowCount; j++) {
      nextAgents.push({
        routePts: [
          { x: 45 + Math.random() * 44, y: 392 + Math.random() * 46 },
          { x: 96 + Math.random() * 14, y: 382 + Math.random() * 18 },
        ],
        progress: Math.random(),
        speed: 0.32,
        kind: 'overflow',
        jitterX: 0,
        jitterY: 0,
        counted: false,
      });
    }

    this.agents = nextAgents;
  }

          startLoop()       {
    const step = (ts        ) => {
      const dt = this.lastTs ? Math.min(0.05, (ts - this.lastTs) / 1000) : 0.016;
      this.lastTs = ts;
      if (!this.paused && !this.reducedMotion) {
        this.drawFrame(dt * this.speedMult);
      }
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }

         destroy()       {
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

          drawFrame(dt        )       {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);

    // 1. Fog veil on S1 (雾锁山腰)
    if (this.state.s === 1) {
      const fogGrad = ctx.createLinearGradient(420, 80, 740, 240);
      fogGrad.addColorStop(0, 'rgba(245, 244, 236, 0.08)');
      fogGrad.addColorStop(0.55, 'rgba(245, 244, 236, 0.56)');
      fogGrad.addColorStop(1, 'rgba(245, 244, 236, 0.22)');
      ctx.fillStyle = fogGrad;
      ctx.beginPath();
      ctx.ellipse(602, 152, 145, 64, -0.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Narrow bridge congestion halo when near/at capacity
    const crowded = this.state.served > 0 && this.state.cap > 0 && this.state.served >= this.state.cap * 0.92;
    if (crowded && this.state.r !== 2) {
      const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 260);
      ctx.save();
      ctx.fillStyle = `rgba(210, 68, 38, ${0.18 + pulse * 0.22})`;
      ctx.beginPath();
      ctx.arc(384, 264, 26 + pulse * 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8b2615';
      ctx.font = '700 12px "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('承载逼近上限', 384, 232);
      ctx.restore();
    }

    // 3. Street counter gate pulse at M (247, 296)
    ctx.save();
    ctx.strokeStyle = this.state.p === 1 ? '#c85a2b' : '#1d705b';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(247, 296, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 4. Advance & draw tourist agents
    if (this.trialCounter.active && dt > 0) {
      this.trialCounter.timer += dt;
      const ratio = Math.min(1, this.trialCounter.timer / 1.9);
      const passedNow = Math.round(this.state.pct * ratio);
      const bypassedNow = Math.round((100 - this.state.pct) * ratio);
      const done = ratio >= 1;
      this.trialCounter.passedStreet = passedNow;
      this.trialCounter.bypassed = bypassedNow;
      this.onTrialTick?.(passedNow, bypassedNow, done);
      if (done) this.trialCounter.active = false;
    }

    for (const ag of this.agents) {
      if (dt > 0) {
        ag.progress += ag.speed * dt;
        if (ag.progress >= 1) ag.progress -= 1;
      }

      if (ag.kind === 'overflow') {
        const pt = samplePolyline(ag.routePts, ag.progress < 0.5 ? ag.progress * 2 : (1 - ag.progress) * 2);
        ctx.fillStyle = '#e04f3e';
        ctx.strokeStyle = '#fff5ee';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        continue;
      }

      const pt = samplePolyline(ag.routePts, ag.progress);
      const x = pt.x + ag.jitterX;
      const y = pt.y + ag.jitterY;

      if (this.state.r === 2 && ag.routePts === PATH_SHUTTLE_DIRECT) {
        // Draw mini shuttle bus rectangle
        ctx.fillStyle = '#12463c';
        ctx.strokeStyle = '#fdf1ca';
        ctx.lineWidth = 1.5;
        ctx.fillRect(x - 6, y - 4, 12, 8);
        ctx.strokeRect(x - 6, y - 4, 12, 8);
      } else {
        ctx.fillStyle =
          ag.kind === 'photo' ? '#ffd166' : ag.kind === 'express' ? '#7bdff2' : '#fff8e7';
        ctx.strokeStyle = '#8b3e1f';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 4.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 5. Reduced-motion static legend cue when paused
    if (this.reducedMotion || this.paused) {
      ctx.save();
      ctx.fillStyle = 'rgba(18, 70, 60, 0.84)';
      ctx.fillRect(14, 14, 152, 26);
      ctx.fillStyle = '#fdf1ca';
      ctx.font = '600 12px "PingFang SC", sans-serif';
      ctx.fillText(this.reducedMotion ? '省动模式 · 静态图示' : '客流已暂停', 24, 31);
      ctx.restore();
    }
  }
}



// ==== app.ts ====
// 《雾岭谷：最后九十天》主界面控制器（完整九十天主线 + 双模式 + 活地图微模拟 + 时空回拨 + 双人盲玩 + 夜游船番外 + 风格名片 + 课堂复盘）







const STORAGE_KEY = 'wuling_valley_v2_save';

const STEP_LIST                                                   = [
  { id: 'intro', label: 'D01 任命', nodes: ['INTRO'] },
  { id: 'build', label: 'D01 立项', nodes: ['BUILD'] },
  { id: 'route', label: 'D31 动线', nodes: ['ROUTE', 'STOP'] },
  { id: 'deal', label: 'D31 合同', nodes: ['DEAL'] },
  { id: 'ticket', label: 'D76 定价', nodes: ['TICKET'] },
  { id: 'live', label: 'D86-87 实况', nodes: ['DAY1', 'DAY2', 'RESCUE'] },
  { id: 'result', label: 'D90 结算', nodes: ['LATE', 'RESULT', 'COMPARE'] },
];

function esc(s        )         {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

class WulingApp {
          rules             ;
          content               ;
          learning                ;
          valleySvg        ;
          engine                                 ;
          sound           ;
          bundle               ;
          snap                     = null;
          mapSim                            = null;
          storageWarning = '';

  // Transient UI selections (never committed until signed)
          selectedOption                = null;
          homeS = 1;
          homeE = 0;
          homeEdition              = 'live';
          simPaused = false;
          simSpeed = 1;
          trialText = '';
          sunkFeedback = '';
          sunkPicked                               = null;
          compareKey                    = 'a';
          compareVal = 2;
          boatAction                                  = 'reject';
          boatBusConstraint = false;
          boatExtraBus = false;
          extraCasePicks                         = {};
          lastEcho                                                                                    = null;

  constructor(data             ) {
    this.rules = data.rules;
    this.content = data.content;
    this.learning = data.learning;
    this.valleySvg = data.valleySvg;
    this.engine = createEngine(this.rules);

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.bundle = this.loadPersist(prefersReduced);
    this.homeEdition = this.bundle.prefs.edition;
    this.sound = new SoundDesk(this.bundle.prefs.muted);

    this.installDialogBackdropFallback();
    this.render();
  }

          loadPersist(prefersReduced         )                {
    const fallback                = {
      v: 1,
      active: null,
      backup: null,
      stats: createDefaultStats(),
      prefs: {
        muted: true,
        reducedMotion: prefersReduced,
        facilitatorMode: false,
        edition: 'live',
      },
    };
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw)                          ;
      if (parsed.v !== 1) return fallback;
      let active                     = null;
      if (parsed.active) {
        try {
          active = validateImportedSnapshot(JSON.stringify(parsed.active), this.rules);
        } catch {
          active = null;
        }
      }
      return {
        v: 1,
        active,
        backup: parsed.backup ?? null,
        stats: { ...createDefaultStats(), ...(parsed.stats ?? {}) },
        prefs: { ...fallback.prefs, ...(parsed.prefs ?? {}) },
      };
    } catch {
      this.storageWarning = '浏览器当前禁用本地存储，已自动切换至内存运行（可随时点击顶栏“存档”手动导出备份）。';
      return fallback;
    }
  }

          savePersist()       {
    const prevActive = this.bundle.active;
    this.bundle.active = this.snap;
    if (prevActive && (!this.snap || prevActive.rev !== this.snap.rev)) {
      this.bundle.backup = prevActive;
    }
    this.bundle.prefs.muted = this.sound.muted;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.bundle));
    } catch {
      this.storageWarning = '本地存储写入受限，当前进度保存在内存中，建议通过顶栏“存档”手动导出。';
    }
  }

          announce(msg        )       {
    const el = document.getElementById('live-announcer');
    if (el) el.textContent = msg;
  }

          installDialogBackdropFallback()       {
    if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
      document.addEventListener('pointerdown', (e) => {
        const dlg = (e.target               )?.closest('dialog[open]')                            ;
        if (!dlg || dlg.getAttribute('closedby') !== 'any') return;
        const r = dlg.getBoundingClientRect();
        const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        if (outside) dlg.dataset.outsideDown = '1';
        else delete dlg.dataset.outsideDown;
      });
      document.addEventListener('pointerup', (e) => {
        const dlg = (e.target               )?.closest('dialog[open]')                            ;
        if (!dlg || dlg.dataset.outsideDown !== '1') return;
        delete dlg.dataset.outsideDown;
        const r = dlg.getBoundingClientRect();
        const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        if (outside) dlg.close('');
      });
    }
  }

  // 启动新局
          startNewRun(opts                                                                                           )       {
    if (opts.isNaturalReplay) {
      this.bundle.stats.naturalReplays += 1;
    }
    this.bundle.prefs.edition = opts.edition;
    this.homeEdition = opts.edition;
    this.snap = createInitialSnapshot({
      s: opts.s,
      e: opts.e,
      mode: opts.mode,
      edition: opts.edition,
      rulesVersion: this.rules.version,
    });
    this.selectedOption = null;
    this.trialText = '';
    this.sunkFeedback = '';
    this.sunkPicked = null;
    this.lastEcho = null;
    this.sound.play('tap');
    this.savePersist();
    this.render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // 90 秒快速序章入口：直入经典 1011012? 的第 87 天晚
          startQuickPrologue()       {
    const quick = createInitialSnapshot({
      s: 1,
      e: 0,
      mode: 'solo',
      edition: 'classic',
      rulesVersion: this.rules.version,
    });
    quick.node = 'RESCUE';
    quick.dec = [1, 1, 0, 1, 2, null];
    quick.asked = [null, null, null, null];
    quick.rev = 10;
    this.snap = quick;
    this.selectedOption = null;
    this.lastEcho = null;
    this.sound.play('tap');
    this.savePersist();
    this.render();
  }

          render()       {
    const root = document.getElementById('app-root');
    if (!root) return;

    // Destroy previous canvas animation cleanly before DOM swap
    if (this.mapSim) {
      this.mapSim.destroy();
      this.mapSim = null;
    }

    const nodeTitleMap                         = {
      HOME: '首页',
      INTRO: '第 1 天 · 任命书',
      BUILD: '第 1 天 · 项目立项',
      ROUTE: '第 31 天 · 游线规划',
      STOP: '第 31 天 · 落客点选址',
      DEAL: '第 31 天 · 商户合同',
      TICKET: '第 76 天 · 票务渠道',
      DAY1: '第 86 天 · 首日实况',
      DAY2: '第 87 天 · 次日实况',
      RESCUE: '第 87 天晚 · 最终补救',
      PASS: '同机双人 · 交接遮挡',
      LATE: '第 88–90 天 · 余波演进',
      RESULT: '第 90 天 · 终局清算',
      COMPARE: '时空回拨仪 · 单项对照',
    };
    const titleSuffix = this.snap ? nodeTitleMap[this.snap.node] : '首页';
    document.title = `${titleSuffix} | 雾岭谷：最后九十天`;

    root.innerHTML = `
      <a href="#main-content" class="skip-link visually-hidden">跳至主内容</a>
      ${this.renderHeader()}
      <main id="main-content" class="app-main" tabindex="-1">
        ${this.storageWarning ? `<div class="speech-callout is-warn" role="status"><p class="speech-text">${esc(this.storageWarning)}</p></div>` : ''}
        ${!this.snap || this.snap.node === 'HOME' ? this.renderHome() : this.snap.node === 'PASS' ? this.renderPassShield() : this.renderPlayWorkspace()}
      </main>
      <footer class="app-footer">
        <span>雾岭谷 · 最后九十天（V2.0 竖切 · 兼容 V1.0.0 规则内核）</span>
        <span>全部参数与剧情均为虚构教学推演，不构成真实投资或工程定额；无联网追踪。</span>
      </footer>
      <div id="live-announcer" class="visually-hidden" aria-live="polite"></div>
      <dialog id="modal-dialog" class="app-dialog" closedby="any" aria-labelledby="modal-title">
        <div class="dialog-head">
          <h1 id="modal-title">窗口</h1>
          <button type="button" class="dialog-close" data-close-modal aria-label="关闭窗口">✕</button>
        </div>
        <div class="dialog-body" id="modal-body"></div>
      </dialog>
    `;

    this.bindGlobalEvents();
    if (this.snap && this.snap.node !== 'HOME' && this.snap.node !== 'PASS') {
      this.mountMapSimulator();
    }
  }

          renderHeader()         {
    const editionLabel = this.snap
      ? this.snap.edition === 'live'
        ? '演进实况版'
        : '经典 1.0 严格版'
      : this.homeEdition === 'live'
      ? '演进实况版'
      : '经典 1.0 严格版';

    return `
      <header class="app-header">
        <div class="header-inner">
          <div class="brand-group">
            <button type="button" class="brand-title" data-action="go-home">雾岭谷 · 最后九十天</button>
            <span class="brand-badge">${editionLabel}</span>
            ${this.snap && this.snap.mode === 'blind' ? `<span class="brand-badge">同机双人 · ${this.snap.blindSeat === 'A' ? '第一位经理（甲）' : '第二位经理（乙）'}</span>` : ''}
          </div>
          <nav class="header-controls" aria-label="顶部工具">
            <button type="button" class="hdr-btn" data-action="open-minicase">番外急救单</button>
            <button type="button" class="hdr-btn" data-action="toggle-facilitator" aria-pressed="${this.bundle.prefs.facilitatorMode}">
              ${this.bundle.prefs.facilitatorMode ? '课堂复盘：开' : '课堂复盘：关'}
            </button>
            <button type="button" class="hdr-btn" data-action="open-save">存档/导入</button>
            <button type="button" class="hdr-btn" data-action="toggle-motion" aria-pressed="${this.bundle.prefs.reducedMotion}">
              ${this.bundle.prefs.reducedMotion ? '省动：开' : '省动：关'}
            </button>
            <button type="button" class="hdr-btn" data-action="toggle-sound" aria-pressed="${!this.sound.muted}">
              ${this.sound.muted ? '音效：静音' : '音效：已开'}
            </button>
          </nav>
        </div>
      </header>
    `;
  }

          renderHome()         {
    const hasActive = Boolean(this.bundle.active && this.bundle.active.node !== 'HOME');
    const st = this.bundle.stats;

    return `
      <section class="hero-shell">
        <article class="paper-card">
          <div class="map-card-top">
            <strong>雾岭谷全景沙盘 · 实时客流预览</strong>
            <span>V2.0 升级竖切</span>
          </div>
          <div id="home-map-preview" class="valley-stage">
            <div class="valley-svg-wrap">${this.valleySvg}</div>
            <div class="valley-overlay-ui">
              <div class="map-pill-bar">
                <span class="map-chip">90 天经营任期</span>
                <span class="map-chip chip-warn">账面 80 万 / 期末到期 105 万</span>
                <span class="map-chip chip-day">目标：现金≥10万 · 口碑≥80</span>
              </div>
            </div>
          </div>
          <div class="card-pad">
            <div class="eyebrow">核心戏剧冲突 · 差四十人</div>
            <h1 class="hero-title">你把亏损景区救活了，老街竹匠为什么还是还回了钥匙？</h1>
            <p class="lead-copy">${esc(this.content.intro)} 你可以直接在活地图上移动落客点、试放游客看分流与拥堵、应对现场对讲突发，并在局后用「时空回拨仪」只改一笔签字，亲眼验证每一元钱的来龙去脉。</p>
            <div class="challenge-row">
              <span class="badge-pill">已通关局势：${st.completedPairs.length} / 12</span>
              <span class="badge-pill">自然重开：${st.naturalReplays} 次</span>
              <span class="badge-pill">单步回拨：${st.singleSwaps} 次</span>
              <span class="badge-pill">番外急救：${st.completedMiniCases.length} / 4</span>
            </div>
          </div>
        </article>

        <aside class="paper-card card-pad">
          <div class="eyebrow">开局设置 / 总经理就任台</div>
          <h2 style="font-size:1.45rem;margin-block-end:10px">选择玩法版本与外部局势</h2>

          <div class="mode-toggle-grid" role="group" aria-label="玩法模式选择">
            <button type="button" class="choice-card ${this.homeEdition === 'live' ? 'is-selected' : ''}" data-pick-edition="live" aria-pressed="${this.homeEdition === 'live'}">
              <div class="choice-head"><strong>演进实况模式</strong><span class="choice-cost">推荐</span></div>
              <small class="choice-desc">实时客流 + D86/87 现场对讲微调度，独立列账，体验当总经理一线救火。</small>
            </button>
            <button type="button" class="choice-card ${this.homeEdition === 'classic' ? 'is-selected' : ''}" data-pick-edition="classic" aria-pressed="${this.homeEdition === 'classic'}">
              <div class="choice-head"><strong>经典 1.0 严格模式</strong><span class="choice-cost">基准</span></div>
              <small class="choice-desc">关闭现场微调度，严格对齐 V1.0 全部 3,888 条账本，适合对照复盘。</small>
            </button>
          </div>

          <div style="margin-block:12px">
            <label for="sel-s" style="display:block;font-weight:700;font-size:0.88rem;margin-block-end:4px">客群与天气局势（首局建议：雾锁山腰）</label>
            <select id="sel-s" style="width:100%;min-block-size:44px;padding:8px 10px;border-radius:8px;border:1.5px solid var(--border-strong);font:inherit;background:#fffdf8">
              ${this.rules.s
                .map(
                  (row, i) =>
                    `<option value="${i}" ${this.homeS === i ? 'selected' : ''}>${esc(row[1])}（${esc(this.content.news[i][0])}：${esc(this.content.news[i][2])}）</option>`
                )
                .join('')}
            </select>
          </div>

          <div style="margin-block:12px">
            <label for="sel-e" style="display:block;font-weight:700;font-size:0.88rem;margin-block-end:4px">后段外部变化（首局建议：照常；二周目试撤团）</label>
            <select id="sel-e" style="width:100%;min-block-size:44px;padding:8px 10px;border-radius:8px;border:1.5px solid var(--border-strong);font:inherit;background:#fffdf8">
              ${this.rules.e
                .map((row, i) => `<option value="${i}" ${this.homeE === i ? 'selected' : ''}>${esc(row[1])} — ${esc(this.content.events[i][1])}</option>`)
                .join('')}
            </select>
          </div>

          <div class="btn-row">
            <button type="button" class="btn-primary btn-full" data-action="start-solo">进入雾岭谷 · 开始完整九十天</button>
            <button type="button" class="btn-seal btn-full" data-action="start-blind">同机双人盲玩 PK（甲乙先后签字对照）</button>
          </div>

          <div class="btn-row">
            ${hasActive ? `<button type="button" class="btn-secondary" style="flex:1" data-action="resume-save">继续上次进度</button>` : ''}
            <button type="button" class="btn-secondary" style="flex:1" data-action="start-prologue">先试 90 秒：差四十人</button>
            <button type="button" class="btn-ghost" style="flex:1" data-action="open-minicase">玩 60 秒番外：夜游船</button>
          </div>
        </aside>
      </section>
    `;
  }

          renderPassShield()         {
    return `
      <section class="handoff-shield" aria-labelledby="handoff-title">
        <div class="brand-badge">同机双人盲玩 · 零泄题遮挡</div>
        <h1 id="handoff-title">第一位经理（甲）已完成全部六项签字</h1>
        <p style="font-size:1rem;line-height:1.7;margin-block:16px">
          甲的问话记录、路线选择与财务结果已密封封存，本屏不展示任何线索。<br>
          现在请把设备交给 <strong>第二位经理（乙）</strong>。乙将在完全相同的天气与客群下独立就任，签完后一同拆封对照！
        </p>
        <div class="btn-row" style="justify-content:center">
          <button type="button" class="btn-seal" data-action="handoff-player-b">我是第二位经理（乙），开始就任</button>
        </div>
      </section>
    `;
  }

          renderPlayWorkspace()         {
    const snap = this.snap ;
    const view = getPublicView(snap, this.rules);
    const activeStepIdx = STEP_LIST.findIndex((st) => st.nodes.includes(snap.node));

    // Compute live KPI bar values without leaking future data
    const lastDay = view.visibleDays.length > 0 ? view.visibleDays[view.visibleDays.length - 1] : null;
    const totalPassSoFar = view.visibleDays.reduce((a, b) => a + b.pass, 0);
    const isFinal = snap.node === 'RESULT' || snap.node === 'COMPARE';
    const finalRes = view.finalResult;
    const cashVal = isFinal && finalRes ? finalRes.cash : view.availableCash;
    const cashLabel = isFinal ? '期末可用现金' : '当前可用现金';
    const repDisplay = isFinal && finalRes ? `${finalRes.rep} 分` : `基数 ${this.rules.baseRep} 分`;
    const passDisplay = isFinal && finalRes ? finalRes.pass : totalPassSoFar;
    const passPercent = Math.min(100, (passDisplay / 5500) * 100);
    const goalPosPercent = (4000 / 5500) * 100;

    return `
      <div class="progress-strip" aria-label="任期进度">
        <div class="step-pills">
          ${STEP_LIST.map((st, idx) => {
            const cls = idx < activeStepIdx ? 'is-done' : idx === activeStepIdx ? 'is-now' : '';
            return `<span class="step-pill ${cls}">${esc(st.label)}</span>`;
          }).join('')}
        </div>
        <span style="font-size:0.84rem;color:var(--ink-secondary)">
          局势：<strong>${esc(this.rules.s[snap.s][1])}</strong>
          ${view.showExactEvent ? ` · <strong>${esc(this.rules.e[snap.e][1])}</strong>` : ''}
        </span>
      </div>

      <div class="play-grid">
        <article class="paper-card">
          <div class="map-card-top">
            <strong>雾岭谷活沙盘 · ${this.describeRouteBanner(snap)}</strong>
            <div class="map-toolbar">
              <button type="button" class="mini-pill-btn" data-action="toggle-sim-pause">
                ${this.simPaused ? '继续客流' : '暂停客流'}
              </button>
              <button type="button" class="mini-pill-btn" data-action="toggle-sim-speed">
                倍速：${this.simSpeed}x
              </button>
            </div>
          </div>

          <div id="live-map-host"></div>

          <div class="kpi-bar" aria-label="关键指标">
            <div class="kpi-cell ${isFinal && cashVal < 100000 ? 'is-warn' : isFinal ? 'is-good' : ''}">
              <small>${cashLabel}</small>
              <strong>${formatWan(cashVal)}</strong>
              <span class="kpi-sub">${isFinal ? '续任底线 ≥ 10 万' : '期末需付 105 万到期款'}</span>
            </div>
            <div class="kpi-cell ${isFinal && finalRes && finalRes.rep < 80 ? 'is-warn' : isFinal ? 'is-good' : ''}">
              <small>${isFinal ? '最终综合口碑' : '口碑状态'}</small>
              <strong>${repDisplay}</strong>
              <span class="kpi-sub">续任底线 ≥ 80 分</span>
            </div>
            <div class="kpi-cell">
              <small>${lastDay ? `第 ${85 + lastDay.day} 天接待 / 上限` : '当前日容量上限'}</small>
              <strong>${lastDay ? `${lastDay.served.toLocaleString('zh-CN')} / ${lastDay.cap}` : view.currentCap ? `${view.currentCap} 人/日` : '待定路线'}</strong>
              <span class="kpi-sub">${lastDay && lastDay.unmet > 0 ? `未满足 ${lastDay.unmet} 人` : '过街率 ' + (view.currentStreetPct ?? 60) + '%'}</span>
            </div>
            <div class="kpi-cell">
              <small>${snap.dec[3] === 1 ? '铺前累计过街' : '过街计数'}</small>
              <strong>${passDisplay.toLocaleString('zh-CN')} 人</strong>
              <span class="kpi-sub">${snap.dec[3] === 1 ? '保量合同线 4,000' : '逐日合作无保量'}</span>
            </div>
          </div>

          ${
            snap.dec[3] === 1
              ? `<div class="contract-ribbon">
                  <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700">
                    <span>折角便条 · 何师傅保量联营合同（五日铺前过街 ≥ 4,000 人次）</span>
                    <span>${passDisplay >= 4000 ? '已达约（+4 万）' : `尚差 ${(4000 - passDisplay).toLocaleString('zh-CN')} 人次`}</span>
                  </div>
                  <div class="meter-track" role="progressbar" aria-valuenow="${passDisplay}" aria-valuemin="0" aria-valuemax="4000" aria-label="保量合同进度">
                    <div class="meter-fill ${passDisplay < 4000 && isFinal ? 'is-warn' : ''}" style="width:${passPercent}%"></div>
                    <div class="meter-goal-line" style="left:${goalPosPercent}%" title="4,000 人次合同线"></div>
                  </div>
                </div>`
              : ''
          }

          <div class="map-legend">
            <span><i class="legend-dot" style="background:#ffd166;border:1px solid #8b3e1f"></i>摄影/观景客</span>
            <span><i class="legend-dot" style="background:#fff8e7;border:1px solid #8b3e1f"></i>亲子/逛街客</span>
            <span><i class="legend-dot" style="background:#7bdff2;border:1px solid #12463c"></i>快线/散场客</span>
            <span><i class="legend-dot" style="background:#e04f3e"></i>南门溢出/白跑客</span>
          </div>
        </article>

        <aside class="paper-card desk-panel" aria-live="polite">
          ${this.renderDeskStage(snap, view)}
        </aside>
      </div>
    `;
  }

          describeRouteBanner(snap             )         {
    const rIdx = snap.node === 'ROUTE' && this.selectedOption !== null ? this.selectedOption : snap.dec[1];
    if (rIdx === null) return '路线尚未敲定';
    return String(this.rules.r[rIdx][1]);
  }

          renderDeskStage(snap             , view                                  )         {
    switch (snap.node) {
      case 'INTRO':
        return this.renderIntroStage(snap);
      case 'BUILD':
        return this.renderBuildStage(snap);
      case 'ROUTE':
        return this.renderRouteStage(snap);
      case 'STOP':
        return this.renderStopStage(snap);
      case 'DEAL':
        return this.renderDealStage(snap, view);
      case 'TICKET':
        return this.renderTicketStage(snap, view);
      case 'DAY1':
        return this.renderDayReportStage(snap, view, 1);
      case 'DAY2':
        return this.renderDayReportStage(snap, view, 2);
      case 'RESCUE':
        return this.renderRescueStage(snap, view);
      case 'LATE':
        return this.renderLateStage(snap, view);
      case 'RESULT':
        return this.renderResultStage(snap, view);
      case 'COMPARE':
        return this.renderCompareStage(snap);
      default:
        return '';
    }
  }

          renderIntroStage(snap             )         {
    const news = this.content.news[snap.s];
    return `
      <div class="eyebrow">上任第 1 天  /  董事会任命书</div>
      <h1>把这座山带过九十天</h1>
      <p class="lead-copy">你刚签下雾岭谷总经理任命书。账面可用现金 <strong>800,000 元</strong>，第 90 天需支付净到期款项 <strong>1,050,000 元</strong>。</p>

      <div class="speech-callout">
        ${renderAvatarSvg('liu', 46)}
        <div>
          <div class="speech-meta">最新气象与客源快报 · ${esc(news[0])}</div>
          <p class="speech-text">${esc(news[1])}<strong> ${esc(news[2])}</strong></p>
        </div>
      </div>

      <div class="sunk-desk">
        <div style="font-weight:700;font-size:0.9rem;color:var(--brand-green)">桌上压着一份 2,000 万元的旧付款凭证</div>
        <div class="voucher-card">
          <div style="font-size:0.84rem"><strong>前任工程付款单（已结清）</strong> · 付款日期：去年 10 月</div>
          <div style="font-size:0.82rem;color:var(--ink-secondary)">悬崖栈道前期已支付 2,000 万元。董事长想让你“对得起这笔旧账”。你怎么归档这张凭证？</div>
        </div>
        <div class="btn-row" style="margin-block-start:8px">
          <button type="button" class="btn-secondary" style="flex:1" data-sunk-pick="sunk" aria-pressed="${this.sunkPicked === 'sunk'}">归入「已发生（沉没成本）」</button>
          <button type="button" class="btn-secondary" style="flex:1" data-sunk-pick="changeable" aria-pressed="${this.sunkPicked === 'changeable'}">归入「今天还能救回来」</button>
        </div>
        ${
          this.sunkFeedback
            ? `<div class="speech-callout ${this.sunkPicked === 'sunk' ? 'is-good' : 'is-warn'}" style="margin-block:10px 0">
                ${renderAvatarSvg('chen', 40)}
                <div>
                  <div class="speech-meta">陈姐 · 财务</div>
                  <p class="speech-text">${esc(this.sunkFeedback)}</p>
                </div>
              </div>`
            : ''
        }
      </div>

      <div class="inline-note"><strong>董事会两条续任底线（缺一不可）：</strong>期末可用现金 ≥ 100,000 元，且综合口碑 ≥ 80 分。</div>

      <div class="btn-row">
        <button type="button" class="btn-primary btn-full" data-action="advance">翻开第一份项目方案（D01 立项）</button>
      </div>
    `;
  }

          renderWitnessBlock(
    snap             ,
    slot               ,
    names                                       ,
    answers          
  )         {
    const askedIdx = snap.asked[slot];
    return `
      <div class="inline-note"><strong>有限取证（本场会最多追问 1 人，问后其余人散会）：</strong></div>
      <div class="witness-strip">
        ${names
          .map(
            (w, idx) => `
            <button type="button" class="witness-btn ${askedIdx === idx ? 'is-asked' : ''}" data-ask-witness="${idx}" ${askedIdx !== null ? 'disabled' : ''}>
              ${renderAvatarSvg(w.avatar, 36)}
              <span>${esc(w.label)}</span>
            </button>`
          )
          .join('')}
      </div>
      ${
        askedIdx !== null
          ? `<div class="speech-callout">
              ${renderAvatarSvg(names[askedIdx].avatar, 44)}
              <div>
                <div class="speech-meta">${esc(names[askedIdx].label)} · 已核实线索</div>
                <p class="speech-text">“${esc(answers[askedIdx])}”</p>
              </div>
            </div>`
          : `<div class="inline-note" style="padding:8px 10px;background:#f4efe0;border-radius:6px">还没决定先听谁的？点上方任意一位负责人获取独家一线信息，或直接比对方案。</div>`
      }
    `;
  }

          renderBuildStage(snap             )         {
    const intel = this.content.intel[snap.s];
    const cash = this.rules.opening;
    const hDescs = [
      '补完悬崖栈道最后一截。晴朗时吸引摄影与观景客；若雾锁山腰则五天全部关闭，增量为零且工程款不退。口碑 +0。',
      '封存栈道并把老街旧铺改造成全天候竹艺工坊。全天候吸引客群；但若后续走直达车绕店，工坊人均额外贡献折半。口碑 +5。',
      '仅做施工围护保留最多现金，不新增吸引物。客流极旺或低价竞争局下有机会轻装取胜。口碑 −1。',
    ];

    return `
      <div class="eyebrow">第 1 天 · 签字 1 / 6  ·  项目立项 (H)</div>
      <h1>把钱投向山顶，还是老街？</h1>
      ${
        snap.s === 1
          ? `<div class="speech-callout is-warn">${renderAvatarSvg('tang', 40)}<div><div class="speech-meta">重要预警（永不隐藏）</div><p class="speech-text">气象台确认本假期<strong>雾锁山腰，悬崖栈道五天全闭</strong>。若此时强行续建栈道（H0），本任期已无续任机会（仍保留你坚持长远投入的签字权）。</p></div></div>`
          : ''
      }
      ${this.renderWitnessBlock(
        snap,
        0,
        [
          { label: '问导游林岚', avatar: 'lin' },
          { label: '问预订许遥', avatar: 'xu' },
          { label: '问渠道周凯', avatar: 'zhou' },
        ],
        [intel[0], intel[1], intel[2]]
      )}
      <div class="choice-stack" role="radiogroup" aria-label="立项方案">
        ${this.rules.h
          .map((row, i) => {
            const cost = row[2];
            const rem = cash - cost;
            const warn = snap.s === 1 && i === 0 ? '雾天全闭 · 本任期将无续任解' : '';
            return `
              <button type="button" class="choice-card ${this.selectedOption === i ? 'is-selected' : ''}" data-select-opt="${i}" aria-pressed="${this.selectedOption === i}">
                <div class="choice-head"><strong>${esc(row[1])}</strong><span class="choice-cost">投入 ${formatWan(cost)}（余 ${formatWan(rem)}）</span></div>
                <small class="choice-desc">${esc(hDescs[i])}</small>
                ${warn ? `<span class="choice-warn-note">${warn}</span>` : ''}
              </button>
            `;
          })
          .join('')}
      </div>
      <div class="btn-row">
        <button type="button" class="btn-primary btn-full" data-sign-key="h" ${this.selectedOption === null ? 'disabled' : ''}>
          ${this.selectedOption === null ? '请先点选一项立项方案预览' : `落章确认：${esc(this.rules.h[this.selectedOption][1])}`}
        </button>
      </div>
    `;
  }

          renderRouteStage(snap             )         {
    const baseDemand = this.rules.s[snap.s][2];
    const answers = [
      this.content.routeAnswers[0],
      this.content.routeAnswers[1],
      this.content.routeAnswers[2].replace('{base}', String(baseDemand)),
    ];
    const eventHint = this.content.events[snap.e][1];
    const rDescs = [
      '零改造成本，沿旧窄桥折返。日容量仅 900 人，沿途每人净留 10 元，过街率 60%，口碑 −3。',
      '单向闭环组织：南门→老茶街→窄桥→观景台→溪口回程。日容量 1,450 人，沿途每人净留 24 元，过街率 80%，口碑 +3。',
      '景区大巴从南门直达观景台。日容量高达 2,000 人，但绕开老街（过街率 25%、沿途仅留 4 元，且使工坊贡献折半），口碑 0。',
    ];
    const cash = getPublicView(snap, this.rules).availableCash;

    return `
      <div class="eyebrow">第 31 天 · 签字 2 / 6  ·  景区游线 (R)</div>
      <h1>修一条快路，还是一条留人的路？</h1>
      ${this.lastEcho ? `<div class="speech-callout ${this.lastEcho.tone === 'warn' ? 'is-warn' : ''}">${renderAvatarSvg(this.lastEcho.avatarId            , 40)}<div><div class="speech-meta">${esc(this.lastEcho.speaker)}</div><p class="speech-text">${esc(this.lastEcho.text)}</p></div></div>` : ''}
      <div class="inline-note">排班风声：${esc(eventHint)}</div>
      ${this.renderWitnessBlock(
        snap,
        1,
        [
          { label: '问值班唐师傅', avatar: 'tang' },
          { label: '问竹匠何师傅', avatar: 'he' },
          { label: '问预订许遥', avatar: 'xu' },
        ],
        answers
      )}
      <div class="choice-stack">
        ${this.rules.r
          .map((row, i) => {
            const cost = row[2];
            const warn = snap.dec[0] === 1 && i === 2 ? '提示：直达车绕店，已建工坊人均贡献折半' : '';
            return `
              <button type="button" class="choice-card ${this.selectedOption === i ? 'is-selected' : ''}" data-select-opt="${i}" aria-pressed="${this.selectedOption === i}" ${cash < cost ? 'disabled' : ''}>
                <div class="choice-head"><strong>${esc(row[1])}（${row[3]} 人/日 · 过街 ${row[5]}%）</strong><span class="choice-cost">${cost === 0 ? '0 元' : formatWan(cost)}</span></div>
                <small class="choice-desc">${esc(rDescs[i])}</small>
                ${warn ? `<span class="choice-warn-note">${warn}</span>` : ''}
              </button>
            `;
          })
          .join('')}
      </div>
      <div class="btn-row">
        <button type="button" class="btn-secondary" data-action="trial-walk">在活地图上试放 100 位游客</button>
        <button type="button" class="btn-primary" style="flex:1" data-sign-key="r" ${this.selectedOption === null ? 'disabled' : ''}>
          ${this.selectedOption === null ? '请选一条游线' : `确认动线：${esc(this.rules.r[this.selectedOption][1])}`}
        </button>
      </div>
      ${this.trialText ? `<div class="inline-note" style="font-weight:700;color:var(--brand-green)">${esc(this.trialText)}</div>` : ''}
    `;
  }

          renderStopStage(snap             )         {
    const r = this.rules.r[snap.dec[1] ];
    const cash = getPublicView(snap, this.rules).availableCash;
    const picked = this.selectedOption ?? 0;

    return `
      <div class="eyebrow">第 31 天 · 签字 3 / 6  ·  落客与咨询牌选址 (Z)</div>
      <h1>把下车点放在山门，还是直接拉到老街？</h1>
      <p class="lead-copy">你既可以直接<strong>点击或拖拽左侧活地图上的落客牌（G ↔ T）</strong>，也可以点下方卡片对比容量与过街率变化。</p>

      <div class="choice-stack">
        ${this.rules.z
          .map((row, i) => {
            const capAfter = Math.max(0, r[3] - row[3]);
            const pctAfter = Math.min(100, r[5] + row[4]);
            const desc =
              i === 0
                ? `不改原集散位置。保持日容量 ${capAfter} 人、过街率 ${pctAfter}%。`
                : `花 1.2 万把落客牌移到老茶街口。过街率由 ${r[5]}% 升至 ${pctAfter}%（新增过街每人另留 10 元），但换乘占道使日容量由 ${r[3]} 降至 ${capAfter} 人。`;
            return `
              <button type="button" class="choice-card ${picked === i ? 'is-selected' : ''}" data-select-opt="${i}" aria-pressed="${picked === i}" ${cash < row[2] ? 'disabled' : ''}>
                <div class="choice-head"><strong>${esc(row[1])}（${capAfter} 人/日 · 过街 ${pctAfter}%）</strong><span class="choice-cost">${row[2] === 0 ? '0 元' : formatWan(row[2])}</span></div>
                <small class="choice-desc">${esc(desc)}</small>
              </button>
            `;
          })
          .join('')}
      </div>
      <div class="btn-row">
        <button type="button" class="btn-secondary" data-action="trial-walk">试放 100 位游客看落点差异</button>
        <button type="button" class="btn-primary" style="flex:1" data-sign-key="z">
          确认落客点：${esc(this.rules.z[picked][1])}
        </button>
      </div>
      ${this.trialText ? `<div class="inline-note" style="font-weight:700;color:var(--brand-green)">${esc(this.trialText)}</div>` : ''}
    `;
  }

          renderDealStage(snap             , view                                  )         {
    const cap = view.currentCap ?? 0;
    const pct = view.currentStreetPct ?? 0;
    const maxFiveDay = Math.floor((cap * pct) / 100) * 5;
    const picked = this.selectedOption;

    return `
      <div class="eyebrow">第 31 天 · 签字 4 / 6  ·  老街商户协议 (P)</div>
      <h1>“你敢保证五天有多少人从我门前走过？”</h1>
      ${this.lastEcho ? `<div class="speech-callout ${this.lastEcho.tone === 'warn' ? 'is-warn' : ''}">${renderAvatarSvg(this.lastEcho.avatarId            , 40)}<div><div class="speech-meta">${esc(this.lastEcho.speaker)}</div><p class="speech-text">${esc(this.lastEcho.text)}</p></div></div>` : ''}

      <div class="speech-callout">
        ${renderAvatarSvg('he', 44)}
        <div>
          <div class="speech-meta">何师傅 · 茶街商户联盟代表</div>
          <p class="speech-text">“我认的不是山门验票数，而是经过铺前计数门 M 的入园人次（每人每天最多计一次）。若你敢签五天 4,000 人次保量，我就把县城里的徒弟叫回来备货。”</p>
        </div>
      </div>

      <div class="inline-note">按你刚签的路线与落点（${cap} 人/日 × 过街 ${pct}%），不补救状态下五天满载过街上界约 <strong>${maxFiveDay.toLocaleString('zh-CN')} 人次</strong>。</div>

      <div class="choice-stack">
        <button type="button" class="choice-card ${picked === 0 ? 'is-selected' : ''}" data-select-opt="0" aria-pressed="${picked === 0}">
          <div class="choice-head"><strong>P0 · 逐日合作（不签保量对赌）</strong><span class="choice-cost">奖赔 0 元</span></div>
          <small class="choice-desc">何师傅自己决定出摊与备货，不加派学徒。期末无合同奖赔，口碑无合同增减。</small>
        </button>
        <button type="button" class="choice-card ${picked === 1 ? 'is-selected' : ''}" data-select-opt="1" aria-pressed="${picked === 1}">
          <div class="choice-head"><strong>P1 · 保量联营（承诺五日过街 ≥ 4,000）</strong><span class="choice-cost">+4 万 / −5 万</span></div>
          <small class="choice-desc">五日铺前累计 ≥ 4,000 人次：收绩效款 4 万元、口碑 +4；只要少一人，赔付 5 万元、口碑 −7，且竹匠退铺。</small>
          ${maxFiveDay < 4000 ? `<span class="choice-warn-note">注意：当前路线满载上界不足 4,000（未含第 87 天补救）</span>` : ''}
        </button>
      </div>
      <div class="btn-row">
        <button type="button" class="btn-primary btn-full" data-sign-key="p" ${picked === null ? 'disabled' : ''}>
          ${picked === null ? '请先决定是否签下这份承诺' : `签字落章：${esc(this.rules.p[picked][1])}`}
        </button>
      </div>
    `;
  }

          renderTicketStage(snap             , view                                  )         {
    const answers = [
      this.content.ticketAnswers[0].replace('{normalDemand}', String(view.normalDemand ?? 0)),
      this.content.ticketAnswers[1].replace('{normalUnit}', String(view.normalUnit ?? 0)),
      this.content.ticketAnswers[2],
    ];
    const cash = view.availableCash;
    const cap = view.currentCap ?? 900;
    const cDescs = [
      '98 元原价预约制，不追加推广预算。约满即停，超出意向不计入收入也不产生白跑扣分。口碑 +0。',
      '68 元全园直播降价（投 3 万），每日意向暴涨 +800 人，但原价客也跟着打折；超容量且未提前通知的游客产生白跑投诉！口碑 −3。',
      '128 元限量深度讲解（投 4 万），每日意向减少 260 人，高单客贡献但也会同步减少老街过街人次。口碑 +6。',
    ];
    const guessOpts                                     = [
      { id: 'demand', label: '客流不足' },
      { id: 'cap', label: '接待满额/溢出' },
      { id: 'pass', label: '过街承诺告急' },
      { id: 'cash', label: '现金底线告急' },
      { id: null, label: '先不猜' },
    ];

    return `
      <div class="eyebrow">第 76 天 · 签字 5 / 6  ·  定价与渠道 (C)</div>
      <h1>直播间很热闹，钱会留在谁手里？</h1>
      ${this.lastEcho ? `<div class="speech-callout ${this.lastEcho.tone === 'warn' ? 'is-warn' : ''}">${renderAvatarSvg(this.lastEcho.avatarId            , 40)}<div><div class="speech-meta">${esc(this.lastEcho.speaker)}</div><p class="speech-text">${esc(this.lastEcho.text)}</p></div></div>` : ''}
      <div class="inline-note">排班再提醒：${esc(this.content.events[snap.e][1])}（当前承载上限：<strong>${cap} 人/日</strong>，入园量绝不能超过上限）。</div>

      ${this.renderWitnessBlock(
        snap,
        2,
        [
          { label: '问渠道周凯', avatar: 'zhou' },
          { label: '问财务陈姐', avatar: 'chen' },
          { label: '问导游林岚', avatar: 'lin' },
        ],
        answers
      )}

      <div class="choice-stack">
        ${this.rules.c
          .map((row, i) => {
            const cost = row[2];
            const estWant = view.normalDemand !== null ? Math.max(0, view.normalDemand + row[4]) : null;
            const overflowNote =
              estWant !== null && estWant > cap
                ? `预计意向 ${estWant} > 容量 ${cap}（超载 ${estWant - cap} 人/日${i === 1 ? '，直播将产生白跑扣分' : '，预约制自动停售'}）`
                : '';
            return `
              <button type="button" class="choice-card ${this.selectedOption === i ? 'is-selected' : ''}" data-select-opt="${i}" aria-pressed="${this.selectedOption === i}" ${cash < cost ? 'disabled' : ''}>
                <div class="choice-head"><strong>${esc(row[1])}（票价 ${row[3]} 元）</strong><span class="choice-cost">${cost === 0 ? '0 元' : formatWan(cost)}</span></div>
                <small class="choice-desc">${esc(cDescs[i])}</small>
                ${overflowNote ? `<span class="choice-warn-note">${overflowNote}</span>` : ''}
              </button>
            `;
          })
          .join('')}
      </div>

      <div class="inline-note"><strong>留下一句可被事实验证的预判（不扣分）：开园后最先撞上哪条线？</strong></div>
      <div class="btn-row" style="margin-block:6px 12px;gap:6px">
        ${guessOpts
          .map(
            (g) =>
              `<button type="button" class="hdr-btn" style="color:var(--ink-primary);border-color:var(--border-strong);background:${snap.guess === g.id ? 'var(--ok-bg)' : 'var(--bg-card)'}" data-pick-guess="${g.id ?? 'none'}">${g.label}</button>`
          )
          .join('')}
      </div>

      <div class="btn-row">
        <button type="button" class="btn-primary btn-full" data-sign-key="c" ${this.selectedOption === null ? 'disabled' : ''}>
          ${this.selectedOption === null ? '请选择票务方案' : `开票落章：${esc(this.rules.c[this.selectedOption][1])}`}
        </button>
      </div>
    `;
  }

          renderDayReportStage(snap             , view                                  , dayNum       )         {
    const row = view.visibleDays[dayNum - 1];
    if (!row) return '';
    const calDay = 85 + dayNum;
    const d = snapshotToDecision(snap, 0) ;
    const earlyPassSoFar = view.visibleDays.reduce((a, b) => a + b.pass, 0);
    const hasOpsToday = snap.ops.some((o) => o.day === dayNum);
    const incident = snap.edition === 'live' && !hasOpsToday ? getFieldIncidentForDay(dayNum, d, row, earlyPassSoFar) : null;
    const opsDone = snap.ops.find((o) => o.day === dayNum);

    const guessMap                         = {
      demand: '你之前预判：客流不足',
      cap: '你之前预判：接待满额/溢出',
      pass: '你之前预判：过街承诺告急',
      cash: '你之前预判：现金底线告急',
    };

    return `
      <div class="eyebrow">长假实况 · 第 ${calDay} 天闭园日报</div>
      <h1>${dayNum === 1 ? '首日开园：活地图上的第一张账单' : '假期第二晚：坏消息在还能补救前抵达'}</h1>

      ${
        dayNum === 1 && snap.guess
          ? `<div class="inline-note" style="padding:8px 10px;background:var(--bg-warm);border-radius:6px">
              <strong>预判对照：</strong>${guessMap[snap.guess]} ｜ <strong>实测观测：</strong>意向 ${row.want}、实接 ${row.served}/${row.cap}、未满足 ${row.unmet}、过街 ${row.pass} 人。
            </div>`
          : ''
      }

      ${
        dayNum === 2
          ? `<div class="speech-callout ${snap.e === 2 ? 'is-warn' : 'is-good'}">
              ${renderAvatarSvg('xu', 44)}
              <div>
                <div class="speech-meta">后三天外部局势正式确认 · ${esc(this.rules.e[snap.e][1])}</div>
                <p class="speech-text">“${esc(this.content.events[snap.e][1])} <strong>${esc(this.content.events[snap.e][2])}</strong>”</p>
              </div>
            </div>`
          : ''
      }

      <div class="table-wrapper" tabindex="0" role="region" aria-label="第 ${calDay} 天经营实况">
        <table class="data-table">
          <caption>第 ${calDay} 天分项收支与客流（单位：人 / 元）</caption>
          <thead>
            <tr><th scope="col">项目</th><th scope="col">数值</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">来客意向 / 容量上限</th><td>${row.want.toLocaleString('zh-CN')} / ${row.cap.toLocaleString('zh-CN')}</td></tr>
            <tr><th scope="row">实际入园 / 未满足</th><td>${row.served.toLocaleString('zh-CN')} / ${row.unmet.toLocaleString('zh-CN')}</td></tr>
            <tr><th scope="row">直播白跑（日扣分）</th><td class="${row.stranded > 0 ? 'num-neg' : ''}">${row.stranded} 人（−${row.loss} 分）</td></tr>
            <tr><th scope="row">老街铺前过街（比例）</th><td>${row.pass.toLocaleString('zh-CN')} 人（${row.pct}%）</td></tr>
            <tr class="is-highlight"><th scope="row">当日净贡献 / 闭园余额</th><td>+${formatYuan(row.contribution)} / ${formatYuan(row.cash)}</td></tr>
          </tbody>
        </table>
      </div>

      ${
        incident
          ? `<div class="speech-callout is-warn">
              ${renderAvatarSvg(incident.avatarId            , 44)}
              <div>
                <div class="speech-meta">${esc(incident.headline)} · ${esc(incident.speaker)}（演进实况模式）</div>
                <p class="speech-text">“${esc(incident.message)}”</p>
                <div class="choice-stack" style="margin-block:8px 0">
                  ${incident.options
                    .map(
                      (opt, idx) => `
                      <button type="button" class="choice-card" data-field-op="${idx}" ${opt.cost > view.availableCash ? 'disabled' : ''}>
                        <div class="choice-head"><strong>${esc(opt.label)}</strong><span class="choice-cost">${opt.cost === 0 ? '0 元' : formatYuan(opt.cost)}</span></div>
                        <small class="choice-desc">${esc(opt.summary)}</small>
                      </button>`
                    )
                    .join('')}
                </div>
              </div>
            </div>`
          : ''
      }

      ${
        opsDone
          ? `<div class="inline-note" style="padding:8px 10px;background:var(--ok-bg);border-radius:6px">
              <strong>已记录今日对讲调度：</strong>${esc(opsDone.title)}（将在终局账本中与 V1.0 基础账单清晰分列）。
            </div>`
          : ''
      }

      <div class="btn-row">
        <button type="button" class="btn-primary btn-full" data-action="advance" ${incident ? 'disabled' : ''}>
          ${incident ? '请先处理上方现场对讲机呼叫' : dayNum === 1 ? '进入第 87 天实况' : '进入第 87 天晚 · 节中补救决策'}
        </button>
      </div>
    `;
  }

          renderRescueStage(snap             , view                                  )         {
    const d = snapshotToDecision(snap, 0) ;
    const earlyPass = view.earlyPass ?? 0;
    const echo = buildTriggerEcho('d87_brief', snap, this.rules, view.visibleDays);
    const cash = view.availableCash;
    const answers = [
      this.content.rescueAnswers[0].replace('{earlyPass}', earlyPass.toLocaleString('zh-CN')),
      this.content.rescueAnswers[1],
      this.content.dealText[snap.dec[3] ],
    ];
    const aDescs = [
      '不追加投入，保持现有路线、容量与票价。有时克制本身就是最好的选择。',
      '后三天每日最多为 600 位直播溢出客提前通知改期，减少白跑差评；不增加入园人数与过街数。',
      '后三天把摊位挪到巷口，过街率 +20 个百分点（新增过街另留 10 元 + 小集每过街另留 6 元），口碑 +2；但摆摊占道使日容量少 100 人。',
    ];
    const isLivestream = d.c === 1;

    return `
      <div class="eyebrow">第 87 天晚 · 签字 6 / 6  ·  最后的补救 (A)</div>
      <h1>还剩三天，你签还是不签？</h1>

      <div class="speech-callout ${echo.tone === 'warn' ? 'is-warn' : ''}">
        ${renderAvatarSvg(echo.avatarId            , 44)}
        <div>
          <div class="speech-meta">${esc(echo.speaker)}</div>
          <p class="speech-text">${esc(echo.text)}</p>
        </div>
      </div>

      <div class="inline-note">
        前两天已锁定过街 <strong>${earlyPass.toLocaleString('zh-CN')} 人次</strong>；后三天外部变化：<strong>${esc(this.rules.e[snap.e][1])}（${esc(this.content.events[snap.e][2])}）</strong>。
      </div>

      ${this.renderWitnessBlock(
        snap,
        3,
        [
          { label: '问竹匠何师傅', avatar: 'he' },
          { label: '问值班唐师傅', avatar: 'tang' },
          { label: '问财务陈姐', avatar: 'chen' },
        ],
        answers
      )}

      <div class="choice-stack">
        ${this.rules.a
          .map((row, i) => {
            const cost = row[2];
            const warn =
              i === 1 && !isLivestream
                ? '提醒：本局非直播售票，预约分流不会产生新增名额或降投诉（仍允许确认）'
                : i === 2 && view.visibleDays[1] && view.visibleDays[1].want > view.visibleDays[1].cap - 100
                ? '提醒：后三天若需求顶满容量，小集少 100 名额会挤掉正价入园客'
                : '';
            return `
              <button type="button" class="choice-card ${this.selectedOption === i ? 'is-selected' : ''}" data-select-opt="${i}" aria-pressed="${this.selectedOption === i}" ${cash < cost ? 'disabled' : ''}>
                <div class="choice-head"><strong>${esc(row[1])}</strong><span class="choice-cost">${cost === 0 ? '0 元' : formatWan(cost)}</span></div>
                <small class="choice-desc">${esc(aDescs[i])}</small>
                ${warn ? `<span class="choice-warn-note">${warn}</span>` : ''}
              </button>
            `;
          })
          .join('')}
      </div>

      <div class="btn-row">
        <button type="button" class="btn-seal btn-full" data-sign-key="a" ${this.selectedOption === null ? 'disabled' : ''}>
          ${this.selectedOption === null ? '请选择最后三天方案' : `落章执行：${esc(this.rules.a[this.selectedOption][1])}，看三天后谁还在`}
        </button>
      </div>
    `;
  }

          renderLateStage(snap             , view                                  )         {
    const shownCount = Math.max(3, Math.min(5, 2 + snap.late));
    const currentRow = view.visibleDays[shownCount - 1];
    const calDay = 85 + shownCount;
    const cumulativePass = view.visibleDays.reduce((a, b) => a + b.pass, 0);

    return `
      <div class="eyebrow">长假后半程 · 第 ${calDay} 天日签（${snap.late} / 3）</div>
      <h1>第 ${calDay} 天闭园：铺前计数来到 ${cumulativePass.toLocaleString('zh-CN')} 人次</h1>
      <p class="lead-copy">你签下的补救方案「<strong>${esc(this.rules.a[snap.dec[5] ][1])}</strong>」正在地图上实时生效。</p>

      <div class="table-wrapper" tabindex="0" role="region" aria-label="已发生每日实况">
        <table class="data-table">
          <caption>截至第 ${calDay} 天累计客流与日结余额</caption>
          <thead>
            <tr><th scope="col">营业日</th><th scope="col">实接/上限</th><th scope="col">过街</th><th scope="col">白跑</th><th scope="col">日贡献</th><th scope="col">日终现金</th></tr>
          </thead>
          <tbody>
            ${view.visibleDays
              .map(
                (r, idx) => `
                <tr class="${idx === view.visibleDays.length - 1 ? 'is-highlight' : ''}">
                  <th scope="row">第 ${85 + r.day} 天</th>
                  <td>${r.served}/${r.cap}</td>
                  <td>${r.pass}</td>
                  <td class="${r.stranded > 0 ? 'num-neg' : ''}">${r.stranded}</td>
                  <td>${formatYuan(r.contribution)}</td>
                  <td>${formatYuan(r.cash)}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>

      ${currentRow ? `<div class="inline-note">提示：日终现金尚未扣除第 90 天最终到期款 105 万及商户合同奖赔，终局清算页将统一核销。</div>` : ''}

      <div class="btn-row">
        <button type="button" class="btn-primary" style="flex:1" data-action="advance">
          ${snap.late < 3 ? `翻开第 ${calDay + 1} 天日签` : '进入第 90 天最终清算'}
        </button>
        ${snap.late < 3 ? `<button type="button" class="btn-secondary" data-action="skip-late">直接看第 90 天结局</button>` : ''}
      </div>
    `;
  }

          renderResultStage(snap             , view                                  )         {
    const res = view.finalResult ;
    const d = snapshotToDecision(snap, 0) ;
    const endingMeta = this.content.endings[res.ending];
    const persona = deriveManagerPersona(d, res);
    const hint = this.engine.suggestCounterfactual(d);
    const challenges = checkChallenges(snap, res, this.engine);

    // Master He independent echo (respects facts: no workshop -> tea shop, no P1 -> no breach)
    const masterAvatar           = res.hit === true ? 'he_happy' : res.hit === false ? 'he_sad' : 'he';
    const masterLine =
      res.hit === true
        ? '“明年这时候，门口得再添一张长凳。我徒弟也能教小朋友编竹扇了。”'
        : res.hit === false
        ? res.ok
          ? '“您保住了董事会的位置。门前差了那点人，按合同办，钥匙我放柜台了。”'
          : '“账面没过线，门前也没到四千。这把钥匙，还是先放您这儿吧。”'
        : '“咱们按日算账，没签保量。最后一班车走了，街上这盏灯我还留着。”';

    const hasOpsAdjust = res.opsCost > 0 || res.opsNetDelta > 0 || res.opsRepDelta !== 0;

    return `
      <div class="eyebrow">第 90 天清算  /  ${res.ok ? '董事会续聘通过' : '未获董事会续聘'}（${res.ending}）</div>
      <h1>${esc(endingMeta[0])}</h1>
      ${renderEndingSceneSvg(res.ending, d, res)}

      <div class="speech-callout ${res.ok && res.hit !== false ? 'is-good' : 'is-warn'}">
        ${renderAvatarSvg(masterAvatar, 46)}
        <div>
          <div class="speech-meta">先看人，再看账 · ${esc(persona.title)}（${esc(persona.tag)}）</div>
          <p class="speech-text">${esc(endingMeta[1])}<br><strong>何师傅：</strong>${esc(masterLine)}</p>
        </div>
      </div>

      ${view.blindFirstResult && snap.blindFirst ? this.renderBlindComparison(snap.blindFirst, view.blindFirstResult, snap, res) : ''}

      <div class="table-wrapper" tabindex="0" role="region" aria-label="五日经营总账单">
        <table class="data-table">
          <caption>第 90 天最终清算账本（决策码 ${res.id}）</caption>
          <thead>
            <tr><th scope="col">项目</th><th scope="col">入园</th><th scope="col">过街</th><th scope="col">白跑</th><th scope="col">净贡献</th></tr>
          </thead>
          <tbody>
            ${res.days
              .map(
                (r) => `
                <tr>
                  <th scope="row">第 ${85 + r.day} 天</th>
                  <td>${r.served}</td>
                  <td>${r.pass}</td>
                  <td class="${r.stranded > 0 ? 'num-neg' : ''}">${r.stranded}</td>
                  <td>+${formatYuan(r.contribution)}</td>
                </tr>`
              )
              .join('')}
            <tr><th scope="row">开局可用现金 − 前期/补救投入</th><td colspan="3">80 万 − ${formatYuan(res.baseResult.cost)}</td><td>${formatYuan(800000 - res.baseResult.cost)}</td></tr>
            <tr><th scope="row">五日累计经营净贡献</th><td colspan="3">人均基础 ${res.unit} 元 + 街巷增量</td><td class="num-pos">+${formatYuan(res.contribution)}</td></tr>
            <tr><th scope="row">商户保量合同清算</th><td colspan="3">${res.hit === null ? '逐日合作（无奖赔）' : res.hit ? '达标 ≥4,000' : '未达标违约'}</td><td class="${res.deal >= 0 ? 'num-pos' : 'num-neg'}">${res.deal >= 0 ? '+' : ''}${formatYuan(res.deal)}</td></tr>
            ${
              hasOpsAdjust
                ? `<tr><th scope="row">演进模式 · 现场对讲微调度（独立列示）</th><td colspan="3">投入 ${formatYuan(res.opsCost)} · 过街+${res.opsPassBonus} · 口碑+${res.opsRepDelta}</td><td>−${formatYuan(res.opsCost)}</td></tr>`
                : ''
            }
            <tr><th scope="row">第 90 天净到期款项</th><td colspan="3">前 85 天运营净支出与待付款合并</td><td class="num-neg">−¥1,050,000</td></tr>
            <tr class="is-highlight"><th scope="row">期末可用现金 / 口碑</th><td colspan="3">口碑 ${res.rep} 分（投诉扣 ${res.pen} 分）</td><td class="${res.cash >= 100000 ? 'num-pos' : 'num-neg'}">${formatYuan(res.cash)}</td></tr>
          </tbody>
        </table>
      </div>

      ${
        hint
          ? `<div class="speech-callout" style="margin-block:10px">
              ${renderAvatarSvg('chen', 40)}
              <div>
                <div class="speech-meta">留给你验证的一个问题</div>
                <p class="speech-text">${esc(hint.prompt)}</p>
              </div>
            </div>`
          : ''
      }

      <div class="challenge-row">
        ${challenges.map((c) => `<span class="badge-pill ${c.done ? 'is-hit' : ''}" title="${esc(c.desc)}">${c.done ? '✓ ' : '○ '}${esc(c.title)}</span>`).join('')}
      </div>

      <div class="btn-row">
        <button type="button" class="btn-seal" style="flex:1" data-action="open-compare">打开时空回拨仪（只改一笔）</button>
        <button type="button" class="btn-primary" style="flex:1" data-action="replay-next">换一场假期再战</button>
      </div>
      <div class="btn-row">
        <button type="button" class="btn-secondary" style="flex:1" data-action="open-share">生成经理人名片 PNG</button>
        <button type="button" class="btn-secondary" style="flex:1" data-action="open-minicase">挑战 60 秒番外急救单</button>
        <button type="button" class="btn-ghost" data-action="open-debrief">课堂/经理人复盘</button>
      </div>
    `;
  }

          renderBlindComparison(
    firstSnap             ,
    firstRes                                                             ,
    secondSnap             ,
    secondRes                                                             
  )         {
    const labels                                = [
      ['h', 'D01 立项'],
      ['r', 'D31 游线'],
      ['z', 'D31 落客'],
      ['p', 'D31 合同'],
      ['c', 'D76 票务'],
      ['a', 'D87 补救'],
    ];
    let firstDiffIdx = -1;
    for (let i = 0; i < 6; i++) {
      if (firstSnap.dec[i] !== secondSnap.dec[i]) {
        firstDiffIdx = i;
        break;
      }
    }
    const diffSummary =
      firstDiffIdx === -1
        ? '两位经理六次签字完全一致！'
        : `两位经理的首次分歧发生在 <strong>${labels[firstDiffIdx][1]}</strong>（甲选「${this.rules[labels[firstDiffIdx][0]][firstSnap.dec[firstDiffIdx] ][1]}」，乙选「${this.rules[labels[firstDiffIdx][0]][secondSnap.dec[firstDiffIdx] ][1]}」）。`;

    let singleSwapNote = '';
    if (firstDiffIdx !== -1) {
      const k = labels[firstDiffIdx][0];
      const firstD = snapshotToDecision(firstSnap, 0) ;
      try {
        const cmp = this.engine.compare(firstD, k, secondSnap.dec[firstDiffIdx] );
        singleSwapNote = `仅把乙的「${labels[firstDiffIdx][1]}」套进甲的原局重算，单项现金变化为 <strong>${cmp.change >= 0 ? '+' : ''}${formatYuan(cmp.change)}</strong>（整局实际相差 ${secondRes.cash - firstRes.cash >= 0 ? '+' : ''}${formatYuan(secondRes.cash - firstRes.cash)}）。`;
      } catch {
        singleSwapNote = '';
      }
    }

    return `
      <div class="sunk-desk" style="margin-block:12px">
        <div class="eyebrow">同机双人盲玩 · 拆封对照</div>
        <p class="inline-note">${diffSummary} ${singleSwapNote}</p>
        <div class="table-wrapper" tabindex="0" role="region" aria-label="双人盲玩对照表">
          <table class="data-table">
            <thead><tr><th scope="col">对比项</th><th scope="col">第一位（甲）</th><th scope="col">第二位（乙）</th></tr></thead>
            <tbody>
              ${labels
                .map(([k, title], i) => {
                  const aTxt = String(this.rules[k][firstSnap.dec[i] ][1]);
                  const bTxt = String(this.rules[k][secondSnap.dec[i] ][1]);
                  return `<tr class="${i === firstDiffIdx ? 'is-highlight' : ''}"><th scope="row">${title}</th><td>${esc(aTxt)}</td><td>${esc(bTxt)}</td></tr>`;
                })
                .join('')}
              <tr><th scope="row">期末现金</th><td>${formatYuan(firstRes.cash)}</td><td>${formatYuan(secondRes.cash)}</td></tr>
              <tr><th scope="row">综合口碑</th><td>${firstRes.rep} 分</td><td>${secondRes.rep} 分</td></tr>
              <tr><th scope="row">老街过街</th><td>${firstRes.pass.toLocaleString('zh-CN')} 人</td><td>${secondRes.pass.toLocaleString('zh-CN')} 人</td></tr>
              <tr class="is-highlight"><th scope="row">结局</th><td>${firstRes.ending}（${firstRes.ok ? '续任' : '未过'}）</td><td>${secondRes.ending}（${secondRes.ok ? '续任' : '未过'}）</td></tr>
            </tbody>
          </table>
        </div>
        <p class="inline-note"><strong>主持讨论两问：</strong>① 你当时问到了哪条线索，是对方没问到的？ ② 如果只允许改一次签字，你还会改现金最少的那一项吗？</p>
      </div>
    `;
  }

          renderCompareStage(snap             )         {
    const d = snapshotToDecision(snap, 0) ;
    const keyMeta                                                           = [
      { key: 'h', label: 'D01 立项', idx: 0 },
      { key: 'r', label: 'D31 游线', idx: 1 },
      { key: 'z', label: 'D31 落客', idx: 2 },
      { key: 'p', label: 'D31 合同', idx: 3 },
      { key: 'c', label: 'D76 票务', idx: 4 },
      { key: 'a', label: 'D87 补救', idx: 5 },
    ];

    // Ensure compareVal differs from original d[compareKey]
    if (this.compareVal === d[this.compareKey] || this.compareVal >= this.rules[this.compareKey].length) {
      this.compareVal = (d[this.compareKey] + 1) % this.rules[this.compareKey].length;
    }

    let cmpError = '';
    let cmp                                                                = null;
    try {
      cmp = this.engine.compare(d, this.compareKey, this.compareVal);
    } catch {
      cmpError = '该项单步替换后前期现金不足，无法单独实施。';
    }

    return `
      <div class="eyebrow">时空回拨仪  /  冻结同局势，只改一笔签字</div>
      <h1>到底哪一笔签字改变了命运？</h1>
      <p class="inline-note">选择要回拨的决策槽与替代方案，下面用五笔严格精确（零误差勾稽）的财务差额告诉你原因；原局存档不会被覆盖。</p>

      <div class="rewind-slots" role="group" aria-label="选择要回拨的签字节点">
        ${keyMeta
          .map(
            (m) => `
            <button type="button" class="rewind-slot ${this.compareKey === m.key ? 'is-active' : ''}" data-cmp-key="${m.key}">
              <small>${m.label}</small>
              <strong>原选：${esc(String(this.rules[m.key][d[m.key]][1]))}</strong>
            </button>`
          )
          .join('')}
      </div>

      <div class="btn-row" style="margin-block:8px 12px">
        ${this.rules[this.compareKey]
          .map((row, idx) => {
            const isOrig = idx === d[this.compareKey];
            const isAlt = idx === this.compareVal;
            return `<button type="button" class="btn-secondary" style="flex:1;background:${isAlt ? 'var(--brand-seal-soft)' : ''};border-color:${isAlt ? 'var(--brand-seal)' : ''}" data-cmp-val="${idx}" ${isOrig ? 'disabled' : ''}>
              ${esc(String(row[1]))}${isOrig ? '（原局）' : ''}
            </button>`;
          })
          .join('')}
      </div>

      ${
        cmpError
          ? `<div class="speech-callout is-warn"><p class="speech-text">${esc(cmpError)}</p></div>`
          : cmp
          ? `
            <div class="speech-callout ${cmp.y.ok ? 'is-good' : 'is-warn'}">
              ${renderAvatarSvg('chen', 42)}
              <div>
                <div class="speech-meta">现金净差：${cmp.change >= 0 ? '+' : ''}${formatYuan(cmp.change)} ｜ 口碑变化：${cmp.repChange >= 0 ? '+' : ''}${cmp.repChange} 分</div>
                <p class="speech-text">
                  原结局 <strong>${cmp.x.ending}</strong>（现金 ${formatWan(cmp.x.cash)}，过街 ${cmp.x.pass}）→ 改后 <strong>${cmp.y.ending}</strong>（现金 ${formatWan(cmp.y.cash)}，过街 ${cmp.y.pass}）。
                  ${!cmp.y.ok ? '<strong>只改这一项还不足以过线。</strong>' : '<strong>仅改这一项即可跨过董事会双底线！</strong>'}
                </p>
              </div>
            </div>

            <div class="bridge-grid" aria-label="五维现金归因拆分">
              <div class="bridge-box"><small>① 客量变化</small><strong class="${cmp.split.volume >= 0 ? 'num-pos' : 'num-neg'}">${cmp.split.volume >= 0 ? '+' : ''}${formatYuan(cmp.split.volume)}</strong></div>
              <div class="bridge-box"><small>② 人均变化</small><strong class="${cmp.split.unit >= 0 ? 'num-pos' : 'num-neg'}">${cmp.split.unit >= 0 ? '+' : ''}${formatYuan(cmp.split.unit)}</strong></div>
              <div class="bridge-box"><small>③ 沿街增量</small><strong class="${cmp.split.street >= 0 ? 'num-pos' : 'num-neg'}">${cmp.split.street >= 0 ? '+' : ''}${formatYuan(cmp.split.street)}</strong></div>
              <div class="bridge-box"><small>④ 合同变化</small><strong class="${cmp.split.contract >= 0 ? 'num-pos' : 'num-neg'}">${cmp.split.contract >= 0 ? '+' : ''}${formatYuan(cmp.split.contract)}</strong></div>
              <div class="bridge-box"><small>⑤ 少花投入</small><strong class="${cmp.split.spend >= 0 ? 'num-pos' : 'num-neg'}">${cmp.split.spend >= 0 ? '+' : ''}${formatYuan(cmp.split.spend)}</strong></div>
            </div>
            <div class="inline-note">勾稽核对：五项之和 = ${formatYuan(Object.values(cmp.split).reduce((a, b) => a + b, 0))}（误差 0 元）。</div>
          `
          : ''
      }

      <div class="btn-row">
        <button type="button" class="btn-seal" style="flex:1" data-action="branch-here">从「${keyMeta.find((m) => m.key === this.compareKey)?.label}」另开新分支重走</button>
        <button type="button" class="btn-secondary" data-action="back-result">返回原局结算</button>
      </div>
    `;
  }

          mountMapSimulator()       {
    const host = document.getElementById('live-map-host');
    if (!host || !this.snap) return;
    const snap = this.snap;
    const vis = this.buildMapVisualState(snap);

    this.mapSim = new ValleyMapSimulator(host, this.valleySvg, vis, {
      onStopMoved: (z) => {
        if (!this.snap || this.snap.node !== 'STOP') return;
        this.selectedOption = z;
        this.sound.play('tap');
        this.render();
      },
      onRouteClicked: (r) => {
        if (!this.snap || this.snap.node !== 'ROUTE') return;
        this.selectedOption = r;
        this.sound.play('tap');
        this.render();
      },
      onTrialTick: (passed, bypassed, done) => {
        this.trialText = done
          ? `百人试走完成：${passed} 人走过老茶街铺门（计入合同），${bypassed} 人绕开老街。`
          : `正在试放 100 位游客……经过铺门 ${passed} 人，绕开 ${bypassed} 人`;
        const noteEl = document.querySelector('.desk-panel .inline-note[style*="brand-green"]');
        if (noteEl) noteEl.textContent = this.trialText;
        else if (done) this.render();
        if (!done && passed % 15 === 0) this.sound.play('tick');
      },
    });
    this.mapSim.setMotionPrefs(this.simPaused, this.bundle.prefs.reducedMotion, this.simSpeed);
  }

          buildMapVisualState(snap             )                 {
    const view = getPublicView(snap, this.rules);
    let h = snap.dec[0];
    let r = snap.dec[1];
    let z = snap.dec[2];
    let p = snap.dec[3];
    let c = snap.dec[4];
    let a = snap.dec[5];

    // Live preview before signing
    if (snap.node === 'BUILD' && this.selectedOption !== null) h = this.selectedOption;
    if (snap.node === 'ROUTE' && this.selectedOption !== null) r = this.selectedOption;
    if (snap.node === 'STOP') z = this.selectedOption ?? 0;
    if (snap.node === 'DEAL' && this.selectedOption !== null) p = this.selectedOption;
    if (snap.node === 'TICKET' && this.selectedOption !== null) c = this.selectedOption;
    if (snap.node === 'RESCUE' && this.selectedOption !== null) a = this.selectedOption;

    if (snap.node === 'COMPARE') {
      const d = snapshotToDecision(snap, 0) ;
      const alt = { ...d, [this.compareKey]: this.compareVal };
      h = alt.h;
      r = alt.r;
      z = alt.z;
      p = alt.p;
      c = alt.c;
      a = alt.a;
    }

    const rRow = this.rules.r[r ?? 0];
    const zRow = this.rules.z[z ?? 0];
    const aRow = this.rules.a[a ?? 0];
    const cRow = c !== null ? this.rules.c[c] : null;
    const sRow = this.rules.s[snap.s];
    const baseCap = Math.max(0, rRow[3] - zRow[3] - (snap.node === 'RESCUE' || snap.node === 'LATE' || snap.node === 'RESULT' || snap.node === 'COMPARE' ? aRow[3] : 0));
    const pct = Math.min(100, rRow[5] + zRow[4] + (snap.node === 'RESCUE' || snap.node === 'LATE' || snap.node === 'RESULT' || snap.node === 'COMPARE' ? aRow[4] : 0));

    let want = sRow[2] + (h === 0 ? sRow[3] : h === 1 ? sRow[4] : 0) + (cRow ? cRow[4] : 0);
    let served = Math.min(want, baseCap);
    let unmet = Math.max(0, want - served);
    let stranded = c === 1 ? Math.max(0, unmet - aRow[5]) : 0;
    let passDisplay = view.visibleDays.reduce((acc, x) => acc + x.pass, 0);
    let showClosedShop = false;
    let dayBanner = '';

    if (view.visibleDays.length > 0 && snap.node !== 'COMPARE') {
      const last = view.visibleDays[view.visibleDays.length - 1];
      want = last.want;
      served = last.served;
      unmet = last.unmet;
      stranded = last.stranded;
      dayBanner = snap.node === 'RESULT' ? '第 90 天 · 已清算' : `第 ${85 + last.day} 天实况`;
    }
    if (snap.node === 'RESULT' && view.finalResult) {
      passDisplay = view.finalResult.pass;
      showClosedShop = view.finalResult.hit === false;
    }
    if (snap.node === 'COMPARE') {
      const d = snapshotToDecision(snap, 0) ;
      try {
        const altRes = this.engine.simulate({ ...d, [this.compareKey]: this.compareVal });
        const last = altRes.days[4];
        want = last.want;
        served = last.served;
        unmet = last.unmet;
        stranded = last.stranded;
        passDisplay = altRes.pass;
        showClosedShop = altRes.hit === false;
        dayBanner = '时空回拨预览';
      } catch {
        dayBanner = '资金不足';
      }
    }

    return {
      s: snap.s,
      h,
      r,
      z,
      p,
      c,
      a,
      want,
      cap: baseCap,
      served,
      unmet,
      stranded,
      pct,
      passDisplay,
      showClosedShop,
      interactiveStop: snap.node === 'STOP',
      interactiveRoute: snap.node === 'ROUTE',
      dayBanner,
    };
  }

          bindGlobalEvents()       {
    const root = document.getElementById('app-root');
    if (!root) return;

    root.querySelector('[data-action="go-home"]')?.addEventListener('click', () => {
      if (this.snap && this.snap.node !== 'HOME') {
        this.savePersist();
      }
      this.snap = null;
      this.render();
    });

    root.querySelector('[data-action="toggle-sound"]')?.addEventListener('click', () => {
      this.sound.setMuted(!this.sound.muted);
      this.savePersist();
      this.render();
    });

    root.querySelector('[data-action="toggle-motion"]')?.addEventListener('click', () => {
      this.bundle.prefs.reducedMotion = !this.bundle.prefs.reducedMotion;
      this.savePersist();
      this.render();
    });

    root.querySelector('[data-action="toggle-facilitator"]')?.addEventListener('click', () => {
      this.bundle.prefs.facilitatorMode = !this.bundle.prefs.facilitatorMode;
      this.savePersist();
      if (this.bundle.prefs.facilitatorMode) {
        this.openDebriefModal();
      } else {
        this.render();
      }
    });

    root.querySelector('[data-action="open-minicase"]')?.addEventListener('click', () => this.openMiniCaseModal());
    root.querySelector('[data-action="open-save"]')?.addEventListener('click', () => this.openSaveModal());
    root.querySelector('[data-action="open-share"]')?.addEventListener('click', () => this.openShareModal());
    root.querySelector('[data-action="open-debrief"]')?.addEventListener('click', () => this.openDebriefModal());

    // Home screen controls
    root.querySelectorAll                   ('[data-pick-edition]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.homeEdition = btn.dataset.pickEdition               ;
        this.sound.play('tap');
        this.render();
      });
    });

    const selS = document.getElementById('sel-s')                            ;
    const selE = document.getElementById('sel-e')                            ;
    selS?.addEventListener('change', () => {
      this.homeS = Number(selS.value);
    });
    selE?.addEventListener('change', () => {
      this.homeE = Number(selE.value);
    });

    root.querySelector('[data-action="start-solo"]')?.addEventListener('click', () => {
      this.startNewRun({ s: this.homeS, e: this.homeE, mode: 'solo', edition: this.homeEdition });
    });
    root.querySelector('[data-action="start-blind"]')?.addEventListener('click', () => {
      this.startNewRun({ s: this.homeS, e: this.homeE, mode: 'blind', edition: this.homeEdition });
    });
    root.querySelector('[data-action="start-prologue"]')?.addEventListener('click', () => this.startQuickPrologue());
    root.querySelector('[data-action="resume-save"]')?.addEventListener('click', () => {
      if (this.bundle.active) {
        this.snap = this.bundle.active;
        this.selectedOption = null;
        this.render();
      }
    });

    // Map playback controls
    root.querySelector('[data-action="toggle-sim-pause"]')?.addEventListener('click', () => {
      this.simPaused = !this.simPaused;
      this.mapSim?.setMotionPrefs(this.simPaused, this.bundle.prefs.reducedMotion, this.simSpeed);
      this.render();
    });
    root.querySelector('[data-action="toggle-sim-speed"]')?.addEventListener('click', () => {
      this.simSpeed = this.simSpeed === 1 ? 2 : 1;
      this.mapSim?.setMotionPrefs(this.simPaused, this.bundle.prefs.reducedMotion, this.simSpeed);
      this.render();
    });

    // Sunk cost check on INTRO
    root.querySelectorAll                   ('[data-sunk-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pick = btn.dataset.sunkPick                         ;
        this.sunkPicked = pick;
        this.sunkFeedback =
          pick === 'sunk'
            ? '判断准确！去年 10 月付出去的两千万，今天签哪一份方案都收不回来。接下来只比较未来的增量现金流。'
            : '翻到付款日期看一眼：去年 10 月已结清的两千万属于沉没成本。如果为了“不浪费旧钱”强行再砸 28 万，很可能连过冬的钱都赔进去。';
        if (this.snap) this.snap.sunkChecked = true;
        this.sound.play('tap');
        this.render();
      });
    });

    // Witness ask buttons
    root.querySelectorAll                   ('[data-ask-witness]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.snap) return;
        const idx = Number(btn.dataset.askWitness);
        try {
          this.snap = askWitness(this.snap, idx, this.snap.run, this.snap.node, this.snap.rev);
          this.sound.play('tap');
          this.savePersist();
          this.render();
        } catch {
          // ignore duplicate click
        }
      });
    });

    // Option selection preview
    root.querySelectorAll                   ('[data-select-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedOption = Number(btn.dataset.selectOpt);
        this.sound.play('tap');
        this.render();
      });
    });

    // Trial walk 100 visitors
    root.querySelector('[data-action="trial-walk"]')?.addEventListener('click', () => {
      if (this.snap) this.snap.trialWalked = true;
      this.trialText = '正在试放 100 位游客……';
      this.mapSim?.triggerTrialWalk();
      this.sound.play('tick');
    });

    // Guess picker on TICKET
    root.querySelectorAll                   ('[data-pick-guess]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.snap || this.snap.node !== 'TICKET') return;
        const raw = btn.dataset.pickGuess;
        const g            = raw === 'none' ? null : (raw             );
        try {
          this.snap = recordGuess(this.snap, g, this.snap.run, this.snap.rev);
          this.sound.play('tap');
          this.savePersist();
          this.render();
        } catch {
          // ignore
        }
      });
    });

    // Field radio dispatch (演进实况模式)
    root.querySelectorAll                   ('[data-field-op]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.snap || (this.snap.node !== 'DAY1' && this.snap.node !== 'DAY2')) return;
        const dayNum        = this.snap.node === 'DAY1' ? 1 : 2;
        const view = getPublicView(this.snap, this.rules);
        const row = view.visibleDays[dayNum - 1];
        const earlyPass = view.visibleDays.reduce((a, b) => a + b.pass, 0);
        const d = snapshotToDecision(this.snap, 0) ;
        const inc = getFieldIncidentForDay(dayNum, d, row, earlyPass);
        const opt = inc.options[Number(btn.dataset.fieldOp)];
        try {
          this.snap = recordFieldDispatch(
            this.snap,
            buildFieldChoice(inc, opt),
            this.rules,
            this.snap.run,
            this.snap.node,
            this.snap.rev
          );
          this.sound.play('radio');
          this.savePersist();
          this.render();
        } catch {
          // ignore
        }
      });
    });

    // Sign decision button (with strict idempotency on run+node+rev)
    root.querySelectorAll                   ('[data-sign-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.snap) return;
        const key = btn.dataset.signKey                     ;
        const val = key === 'z' ? this.selectedOption ?? 0 : this.selectedOption;
        if (val === null) return;
        btn.disabled = true;
        try {
          const prevSnap = this.snap;
          const next = signDecision(prevSnap, key, val, this.rules, prevSnap.run, prevSnap.node, prevSnap.rev);
          this.snap = next;
          this.selectedOption = null;
          this.trialText = '';
          this.sound.play('stamp');

          if (key === 'h') this.lastEcho = buildTriggerEcho('after_h', next, this.rules);
          else if (key === 'z') this.lastEcho = buildTriggerEcho('after_z', next, this.rules);
          else if (key === 'p') this.lastEcho = buildTriggerEcho('after_p', next, this.rules);
          else this.lastEcho = null;

          this.savePersist();
          this.render();
          this.announce(`已签署 ${key.toUpperCase()} 决策`);
        } catch {
          btn.disabled = false;
        }
      });
    });

    // Advance / Skip / Handoff
    root.querySelector('[data-action="advance"]')?.addEventListener('click', () => {
      if (!this.snap) return;
      try {
        this.snap = advanceNode(this.snap, this.snap.run, this.snap.node, this.snap.rev);
        if (this.snap.node === 'RESULT') this.onEnterResult(this.snap);
        this.sound.play(this.snap.node === 'DAY1' || this.snap.node === 'DAY2' ? 'radio' : 'tap');
        this.savePersist();
        this.render();
      } catch {
        // ignore stale click
      }
    });

    root.querySelector('[data-action="skip-late"]')?.addEventListener('click', () => {
      if (!this.snap || this.snap.node !== 'LATE') return;
      try {
        this.snap = skipLateToResult(this.snap, this.snap.run, this.snap.rev);
        this.onEnterResult(this.snap);
        this.savePersist();
        this.render();
      } catch {
        // ignore
      }
    });

    root.querySelector('[data-action="handoff-player-b"]')?.addEventListener('click', () => {
      if (!this.snap || this.snap.node !== 'PASS') return;
      try {
        this.snap = handoffToSecondPlayer(this.snap, this.snap.run, this.snap.rev);
        this.selectedOption = null;
        this.lastEcho = null;
        this.savePersist();
        this.render();
      } catch {
        // ignore
      }
    });

    // Result & Compare actions
    root.querySelector('[data-action="open-compare"]')?.addEventListener('click', () => {
      if (!this.snap || this.snap.node !== 'RESULT') return;
      const d = snapshotToDecision(this.snap, 0) ;
      const hint = this.engine.suggestCounterfactual(d);
      if (hint) {
        this.compareKey = hint.key;
        this.compareVal = hint.value;
      } else {
        this.compareKey = 'a';
        this.compareVal = (d.a + 1) % 3;
      }
      this.bundle.stats.singleSwaps += 1;
      this.snap = advanceNode(this.snap, this.snap.run, 'RESULT', this.snap.rev);
      this.savePersist();
      this.render();
    });

    root.querySelector('[data-action="back-result"]')?.addEventListener('click', () => {
      if (!this.snap || this.snap.node !== 'COMPARE') return;
      this.snap = advanceNode(this.snap, this.snap.run, 'COMPARE', this.snap.rev);
      this.savePersist();
      this.render();
    });

    root.querySelectorAll                   ('[data-cmp-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.snap) return;
        const k = btn.dataset.cmpKey                     ;
        const d = snapshotToDecision(this.snap, 0) ;
        this.compareKey = k;
        this.compareVal = (d[k] + 1) % this.rules[k].length;
        this.bundle.stats.singleSwaps += 1;
        this.sound.play('tap');
        this.render();
      });
    });

    root.querySelectorAll                   ('[data-cmp-val]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.compareVal = Number(btn.dataset.cmpVal);
        this.bundle.stats.singleSwaps += 1;
        this.sound.play('tap');
        this.render();
      });
    });

    root.querySelector('[data-action="branch-here"]')?.addEventListener('click', () => {
      if (!this.snap) return;
      this.snap = branchFromDecision(this.snap, this.compareKey);
      this.bundle.stats.branches += 1;
      this.selectedOption = null;
      this.lastEcho = null;
      this.sound.play('stamp');
      this.savePersist();
      this.render();
    });

    root.querySelector('[data-action="replay-next"]')?.addEventListener('click', () => {
      const lastPair = this.snap ? `${this.snap.s}${this.snap.e}` : undefined;
      const nextPair = pickNextScenario(this.bundle.stats.completedPairs, lastPair);
      this.startNewRun({
        s: nextPair.s,
        e: nextPair.e,
        mode: 'solo',
        edition: this.snap ? this.snap.edition : this.homeEdition,
        isNaturalReplay: true,
      });
    });

    // Dialog close
    const modal = document.getElementById('modal-dialog')                            ;
    root.querySelector('[data-close-modal]')?.addEventListener('click', () => modal?.close(''));
    modal?.addEventListener('close', () => {
      modal.returnValue = '';
    });
  }

          onEnterResult(snap             )       {
    const view = getPublicView(snap, this.rules);
    if (!view.finalResult) return;
    const pairKey = `${snap.s}${snap.e}`;
    if (!this.bundle.stats.completedPairs.includes(pairKey)) {
      this.bundle.stats.completedPairs.push(pairKey);
    }
    if (snap.mode === 'blind' && snap.blindSeat === 'B') {
      this.bundle.stats.blindMatches += 1;
    }
    this.sound.play(view.finalResult.ok && view.finalResult.hit !== false ? 'win' : 'lock');
  }

          openModal(title        , bodyHtml        , onMount                                                         )       {
    const dialog = document.getElementById('modal-dialog')                            ;
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');
    if (!dialog || !titleEl || !bodyEl) return;
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    if (!dialog.open) dialog.showModal();
    onMount?.(bodyEl, dialog);
  }

  // =========================================================================
  // 互动番外急救单（夜游船 120 席可视化舱位 + 另外 3 个快速急救单）
  // =========================================================================
          openMiniCaseModal()       {
    const renderBoatHtml = () => {
      const boat = simulateNightBoat({
        groupAction: this.boatAction,
        walkInDemand: 104,
        boatSeats: 120,
        busLimit: this.boatBusConstraint ? 110 : 120,
        addExtraBus: this.boatBusConstraint && this.boatExtraBus,
      });

      const seats           = [];
      for (let i = 0; i < 120; i++) {
        if (i >= boat.effectiveCap) {
          seats.push('<div class="boat-seat seat-blocked" title="回程班车受限不可售">×</div>');
        } else if (i < boat.groupAccepted) {
          seats.push('<div class="boat-seat seat-group" title="低价团客 45 元/席">团</div>');
        } else if (i < boat.groupAccepted + boat.walkInServed) {
          seats.push('<div class="boat-seat seat-walkin" title="原价散客 100 元/席">散</div>');
        } else if (i < boat.groupAccepted + boat.walkInServed + boat.walkInDisplaced) {
          seats.push('<div class="boat-seat seat-displaced" title="被挤走的散客">挤</div>');
        } else {
          seats.push('<div class="boat-seat seat-empty" title="空余席位">·</div>');
        }
      }

      return `
        <div class="eyebrow">番外一 · 可操作微模拟（源自第二幕《最后一班船》）</div>
        <h2 style="margin-block-end:6px">夜游船 120 席：30 人低价团接不接？</h2>
        <p class="inline-note">今晚原价散客预计 <strong>104 人（净留 100 元/席）</strong>，旅行社要求包下 <strong>30 席（净留 45 元/席）</strong>。点击下方决策，观察船舱里哪些原价散客被挤出！</p>

        <div class="btn-row" style="margin-block:8px">
          <button type="button" class="btn-secondary" style="flex:1;background:${this.boatAction === 'reject' ? 'var(--ok-bg)' : ''}" data-boat-act="reject">拒接团队（只接散客）</button>
          <button type="button" class="btn-secondary" style="flex:1;background:${this.boatAction === 'split16' ? 'var(--ok-bg)' : ''}" data-boat-act="split16">拆单只接 16 席尾位</button>
          <button type="button" class="btn-secondary" style="flex:1;background:${this.boatAction === 'full30' ? 'var(--brand-seal-soft)' : ''}" data-boat-act="full30">整接 30 席（拉满船舱）</button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-block:6px;font-size:0.84rem">
          <label><input type="checkbox" id="chk-bus-cap" ${this.boatBusConstraint ? 'checked' : ''}> 开启进阶约束：码头回程大巴限 110 人（船不满但车先满）</label>
          ${this.boatBusConstraint ? `<label><input type="checkbox" id="chk-extra-bus" ${this.boatExtraBus ? 'checked' : ''}> 花 700 元加开一趟返程班车（+10 席）</label>` : ''}
        </div>

        <div class="boat-grid" aria-label="夜游船 120 席占用示意图">${seats.join('')}</div>
        <div class="map-legend" style="padding:4px 0">
          <span><i class="legend-dot" style="background:#5bc0a5"></i>原价散客（${boat.walkInServed} 席）</span>
          <span><i class="legend-dot" style="background:#f0b34c"></i>低价团客（${boat.groupAccepted} 席）</span>
          <span><i class="legend-dot" style="background:#d94e3b"></i>被挤走散客（${boat.walkInDisplaced} 位）</span>
          <span><i class="legend-dot" style="background:#8ea3a6"></i>空席（${boat.emptySeats} 席）</span>
        </div>

        <div class="speech-callout ${boat.deltaVsReject > 0 ? 'is-good' : boat.deltaVsReject < 0 ? 'is-warn' : ''}">
          ${renderAvatarSvg('chen', 42)}
          <div>
            <div class="speech-meta">${esc(boat.verdictTitle)} ｜ 今晚总净留 ${formatYuan(boat.totalNet)}（对比拒团 ${boat.deltaVsReject >= 0 ? '+' : ''}${formatYuan(boat.deltaVsReject)}）</div>
            <p class="speech-text">${esc(boat.insight)}</p>
          </div>
        </div>

        <hr style="border:none;border-top:1px solid var(--border-soft);margin-block:18px">
        <div class="eyebrow">更多 60 秒文旅决策急救单（随时可玩，可跳过）</div>
        ${EXTRA_MINI_CASES.map((mc) => {
          const pickedId = this.extraCasePicks[mc.id];
          const pickedOpt = mc.options.find((o) => o.id === pickedId);
          return `
            <div class="sunk-desk" style="margin-block:10px">
              <div style="display:flex;justify-content:space-between;gap:8px"><strong>${esc(mc.title)}</strong><span class="badge-pill">${esc(mc.tag)}</span></div>
              <p class="inline-note">${esc(mc.prompt)}</p>
              <div class="btn-row" style="margin-block:6px">
                ${mc.options
                  .map(
                    (o) => `<button type="button" class="btn-secondary" style="flex:1;background:${pickedId === o.id ? (o.correct ? 'var(--ok-bg)' : 'var(--danger-bg)') : ''}" data-extra-case="${mc.id}" data-extra-opt="${o.id}">${esc(o.label)}</button>`
                  )
                  .join('')}
              </div>
              ${
                pickedOpt
                  ? `<div class="inline-note" style="padding:8px 10px;border-radius:6px;background:${pickedOpt.correct ? 'var(--ok-bg)' : 'var(--danger-bg)'}">
                      <strong>${pickedOpt.correct ? '✓ 顿悟达标' : '✕ 落入常见误区'}（${esc(pickedOpt.netDeltaText)}）：</strong>${esc(pickedOpt.explanation)}<br>
                      <span style="color:var(--ink-secondary)">${esc(mc.assumptionToCheck)}</span>
                    </div>`
                  : ''
              }
            </div>
          `;
        }).join('')}
      `;
    };

    const mount = (body             ) => {
      body.innerHTML = renderBoatHtml();
      body.querySelectorAll                   ('[data-boat-act]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.boatAction = btn.dataset.boatAct                                   ;
          if (!this.bundle.stats.completedMiniCases.includes('night_boat')) {
            this.bundle.stats.completedMiniCases.push('night_boat');
            this.savePersist();
          }
          this.sound.play('tick');
          mount(body);
        });
      });
      body.querySelector('#chk-bus-cap')?.addEventListener('change', (e) => {
        this.boatBusConstraint = (e.target                    ).checked;
        if (!this.boatBusConstraint) this.boatExtraBus = false;
        mount(body);
      });
      body.querySelector('#chk-extra-bus')?.addEventListener('change', (e) => {
        this.boatExtraBus = (e.target                    ).checked;
        mount(body);
      });
      body.querySelectorAll                   ('[data-extra-case]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.extraCase ;
          const oid = btn.dataset.extraOpt ;
          this.extraCasePicks[cid] = oid;
          if (!this.bundle.stats.completedMiniCases.includes(cid)) {
            this.bundle.stats.completedMiniCases.push(cid);
            this.savePersist();
          }
          this.sound.play('tap');
          mount(body);
        });
      });
    };

    this.openModal('60 秒景区突发急救单（玩中学迁移体验）', '', (body) => mount(body));
  }

  // =========================================================================
  // 存档导出与严格校验导入弹窗（U03 / N08）
  // =========================================================================
          openSaveModal()       {
    const snapJson = this.snap ? JSON.stringify(this.snap, null, 2) : '';
    const html = `
      <div class="eyebrow">离线存档与校验保护（单文件 ≤ 128 KB）</div>
      <p class="inline-note">本游戏无需云端账号。你可以导出当前局 JSON 发给同伴或备份；导入时会严格校验版本、编号合法性、时间顺序与问话权限，异常文件将被拒绝且不破坏现有存档。</p>

      <label for="save-export-box" style="display:block;font-weight:700;font-size:0.86rem;margin-block:8px 4px">当前存档 JSON（只读导出）</label>
      <textarea id="save-export-box" class="field-textarea" readonly>${esc(snapJson || '当前在首页，开局后可导出实时进度。')}</textarea>
      <div class="btn-row" style="margin-block:8px 16px">
        <button type="button" class="btn-secondary" id="btn-copy-save" ${snapJson ? '' : 'disabled'}>复制存档文本</button>
        <button type="button" class="btn-secondary" id="btn-dl-save" ${snapJson ? '' : 'disabled'}>下载 .json 存档文件</button>
      </div>

      <label for="save-import-box" style="display:block;font-weight:700;font-size:0.86rem;margin-block:8px 4px">粘贴存档 JSON 以恢复进度</label>
      <textarea id="save-import-box" class="field-textarea" placeholder='在此粘贴 {"v":1,"rules":"1.0.0",...}'></textarea>
      <div id="save-import-msg" class="inline-note" role="status"></div>
      <div class="btn-row">
        <button type="button" class="btn-primary" id="btn-do-import">校验并导入存档</button>
      </div>
    `;

    this.openModal('存档导出与安全导入', html, (body, dialog) => {
      const msgEl = body.querySelector('#save-import-msg')               ;
      body.querySelector('#btn-copy-save')?.addEventListener('click', () => {
        if (!snapJson) return;
        navigator.clipboard?.writeText(snapJson).then(
          () => (msgEl.textContent = '已复制到剪贴板。'),
          () => (msgEl.textContent = '请手动全选上方文本框复制。')
        );
      });
      body.querySelector('#btn-dl-save')?.addEventListener('click', () => {
        if (!snapJson) return;
        const blob = new Blob([snapJson], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `wuling_save_${this.snap?.run ?? 'run'}.json`;
        a.click();
        URL.revokeObjectURL(url);
      });
      body.querySelector('#btn-do-import')?.addEventListener('click', () => {
        const raw = (body.querySelector('#save-import-box')                       ).value.trim();
        try {
          const validated = validateImportedSnapshot(raw, this.rules);
          this.snap = validated;
          this.selectedOption = null;
          this.savePersist();
          dialog.close('');
          this.render();
          this.announce('存档导入成功，已恢复进度');
        } catch (err) {
          msgEl.innerHTML = `<span class="num-neg">导入已拒绝（原存档未受影响）：${esc((err         ).message)}</span>`;
        }
      });
    });
  }

  // =========================================================================
  // 经理人决策风格名片 PNG 生成弹窗（免费钩子裂变）
  // =========================================================================
          openShareModal()       {
    if (!this.snap) return;
    const view = getPublicView(this.snap, this.rules);
    const d = snapshotToDecision(this.snap, 0);
    if (!d || !view.finalResult) return;
    const dataUrl = renderShareCardDataUrl(d, view.finalResult, this.rules, this.snap.edition);

    const html = `
      <p class="inline-note">已本地生成高清决策风格名片（无服务器上传）。可保存 PNG 发至微信群、朋友圈或课堂讨论区，邀请同伴同题盲玩比拼！</p>
      <img src="${dataUrl}" alt="雾岭谷经理人决策风格名片" class="share-preview-img" />
      <div class="btn-row" style="justify-content:center">
        <a class="btn-primary" href="${dataUrl}" download="雾岭谷_决策名片_${view.finalResult.id}.png" style="text-decoration:none">下载高清 PNG 名片</a>
      </div>
    `;
    this.openModal('我的景区总经理决策名片', html);
  }

  // =========================================================================
  // B 端高校课堂 / 行业经理人复盘与假设审视台
  // =========================================================================
          openDebriefModal()       {
    const html = `
      <div class="eyebrow">B 端实训 / 经理人复盘视角（首局默认隐藏，按需展开）</div>
      <p class="inline-note">所有行业数字均为虚构教学推演模型，欢迎从业者与课堂学员主动质疑其中假设（例如“为什么直播一定增 800 人意向？”“现实中如何区分过街人次与进店成交？”）。</p>

      <h2 style="font-size:1.15rem;margin-block:12px 6px">一、六个旅游规划空间判断</h2>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="六个规划判断">
        <table class="data-table">
          <thead><tr><th scope="col">专业判断</th><th scope="col">游戏内动作</th><th scope="col">复盘关键证据</th></tr></thead>
          <tbody>
            ${this.learning.planning.map((row) => `<tr><th scope="row">${esc(row[0])}</th><td style="white-space:normal;text-align:left">${esc(row[1])}</td><td style="white-space:normal;text-align:left">${esc(row[2])}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>

      <h2 style="font-size:1.15rem;margin-block:14px 6px">二、八个经营管理与财务判断</h2>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="八个管理判断">
        <table class="data-table">
          <thead><tr><th scope="col">专业判断</th><th scope="col">游戏内动作</th><th scope="col">可验证复盘句</th></tr></thead>
          <tbody>
            ${this.learning.management.map((row) => `<tr><th scope="row">${esc(row[0])}</th><td style="white-space:normal;text-align:left">${esc(row[1])}</td><td style="white-space:normal;text-align:left">${esc(row[2])}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>

      <div class="sunk-desk" style="margin-block-start:14px">
        <strong>课堂 / 团队工作坊主持三问（适用 30–60 分钟实训）：</strong>
        <ol style="margin:6px 0 0;padding-inline-start:20px;font-size:0.88rem">
          <li>哪一笔签字最让你后悔？如果当时把两千万旧账从桌上抹掉，你会改变决定吗？</li>
          <li>在同机双人盲玩中，你问到的哪条线索对方没问到？如果把对方最关键的一笔套进你的局，差额来自客量、人均还是合同？</li>
          <li>模型里的哪一条假设在你熟悉的真实景区里不成立？如果要上真实决策，你需要先调哪张历史报表？</li>
        </ol>
      </div>
    `;
    this.openModal('经理人复盘与课堂讲评台', html);
  }
}

function bootApp()       {
  if (typeof window !== 'undefined' && window.__WULING_DATA__) {
    window.__WULING_APP__ = new WulingApp(window.__WULING_DATA__);
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootApp);
  } else {
    bootApp();
  }
}


})();
