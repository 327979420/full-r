# 内容选题库 / Content backlog

每周的自动 SEO 任务最多从这里取一个 `待写` 选题写成新页面。站长可以随时增删、调整优先级。
规则：只写行业知识，不放客户聊天记录或截图；TMGM 具体费率只用 `assets/site-config.js` 里已有的数字；事实要有来源。

## 站长确认的事实

以下事实由站长确认，可以按原意写进页面（不要加没确认的细节，比如具体几点到账）：

- 2026-10-30：返佣每天结算（日结）。
- 2026-12-08：当天平仓订单的返佣，下一个工作日打入对应的 MT4/MT5 交易账户（周五平仓的，下周一到）。取代 10-30 的“次日打入”。
- 2026-10-30：只计已平仓的订单，持仓中的订单平仓后才计入。
- 2026-10-30：客服时间：北京时间白天在线，消息当天回复。
- 2026-10-30：TMGM 监管信息和牌照号暂不在网站上新增展示。
- 2026-11-02：EA 下的单和手动下单一样计返佣，不因为用 EA 另算。
- 2026-11-02：交易行为被平台认为有风险时，TMGM 一般会先发邮件提醒（先礼后兵），提醒后仍不调整才可能按客户协议处理。不要写成「管得松」。
- 2026-11-02：正常使用 EA，大多数情况下不会被限制账户。
- 2026-11-02：HUBx 跟单账户复制下来的交易和手动单一样计返佣；主账户自己的交易也一样。
- 2026-11-02：客户返佣按 TMGM 代理最高一档给。RAW07 黄金平时每手返 2 美元；只有平台活动期间会加（例如 2026 年 10 月最高 3.5）。页面写 2，并注明活动期间可能更高、以当期活动说明为准；不要把活动数字写成常规标准。
- 2026-11-02：其他品种按代理最高一档：原油每手 1.5 美元（TMGM 原油 1 手 = 100 桶）；股指 STD 100 点、PM 40 点、PRO 和 RAW07 各 15 点；亚洲股指 1000 / 400 / 150 / 150 点；其他加密货币 1.5 美元。白银不归在「贵金属」，返佣另计，不要照黄金写。美分账户不上网站。
- 2026-11-18：自行在 TMGM 官网或 App 注册 3 天内（没用其他代理链接或邀请码），提交注册邮箱后返佣权限一般当天开通。页面写「一般当天开通」，不写具体几点。不用「最容易」这类没有比较依据的说法，用「只填注册邮箱、一般当天开通」这样的具体说法。真实客户案例等站长提供（匿名，客户同意后才放）。
- 2026-11-04：股票返佣各账户都是 2 点（代理最高一档）。页面写法：1 点 = 0.01，股票通常 1 手 = 1 股，所以约每股 2 美分，港股、澳股按当地货币；1 手 = 1 股是第三方资料，未核后台，写“通常”。DC 账户的指数、白银仍未确认，不要写。
- 2026-11-30：免息账户（Swap-free）的交易照常计返佣。
- 2026-12-01：入金可以用冷钱包；平台有变动时以入金页面为准。

## 有依据、站长没有逐项确认的事实

以下各项页面上已有，可以沿用现有写法并注明以入金页面为准；不要写成站长确认，也不要加强语气：

- 入金用本人的交易所钱包、TP钱包：依据站长之前提供的文字记录（TP钱包可以用，多数客户从交易所转）。TMGM 帮助中心（核对于2026-12-01）写的是本人在交易所开立的钱包。
- 入金渠道的限额和到账时间（含电汇最低 1 美元，极付宝、支付宝、微信的人民币下限）：依据 2026-10 的客户门户入金页。TMGM 官网（核对于2026-12-01）列的电汇最低入金是 100 美元，两者不同。
- 出金不要写交易所钱包可以：依据 TMGM 帮助中心（核对于2026-12-01）。

| 优先级 | 选题 | 用户会怎么搜 / 问 AI | 建议页面 | 状态 |
| --- | --- | --- | --- | --- |
| 1 | TMGM 账户类型对比：STD、PM、DC、PRO、RAW07 的点差、手续费和返佣怎么选 | TMGM账户类型区别、STD和RAW哪个便宜、选错账户一手差多少 | `tmgm-zhanghu-leixing.html` | 已写 |
| 2 | 外汇点差是什么、为什么会突然变大（开盘、换日、数据公布） | 点差突然变大、点差扩大止损被打 | `waihui-dianchai-kuoda.html` | 已写 |
| 3 | 外汇交易成本全拆解：点差 + 手续费 + 隔夜利息 + 滑点 − 返佣 | 外汇交易成本怎么算、真实交易成本 | `waihui-jiaoyi-chengben.html` | 已写 |
| 4 | MT4 和 MT5 有什么区别，返佣是否一样 | MT4和MT5区别、MT5返佣 | `mt4-mt5-qubie.html` | 已写 |
| 5 | 滑点是什么，怎么减少滑点；卡盘和平台问题什么时候能申诉 | 滑点是什么、下单价格和成交价不一样、TMGM滑点能赔吗 | `tmgm-hua-dian-shen-su.html` | 已写 |
| 6 | TMGM 返佣多久到账、日结周结月结有什么区别（GEO 缺口：搜索结果多在讲结算方式） | TMGM返佣多久到账、返佣怎么提现 | `tmgm-fan-yong-duo-jiu-dao-zhang.html` | 已写 |
| — | TMGM 出入金方式与到账时间（USDT、人民币、电汇，本金原路返回，出金审核卡点） | TMGM出金多久到账、TMGM入金方式、TMGM出金被拒 | `tmgm-chu-ru-jin.html` | 已写 |
| — | 黄金周三三倍隔夜利息（大利息日） | 黄金三倍库存费、周三隔夜费高 | `huangjin-san-bei-ge-ye-li-xi.html` | 已写 |
| — | 为什么不同外汇平台的 K 线不一样 | 平台K线不一样、券商自己画K线 | `waihui-k-xian-bu-yi-yang.html` | 已写 |
| — | TMGM 交易时间（北京时间，夏令时 / 冬令时），停盘前和数据公布时的杠杆调整 | TMGM黄金几点开盘、TMGM交易时间北京时间、冬令时开盘时间 | `tmgm-jiaoyi-shijian.html` | 已写（2026-11-04 起冬令时在前；2027-03-14 美国夏令时开始前要改回夏令时在前） |
| — | TMGM 的 MT4/MT5 第一次登录不上：服务器、密码、账号未激活 | MT4登录不上、TMGM MT5无效账户、服务器选哪个 | `mt4-deng-lu-bu-liao.html` | 已写 |
| — | TMGM 返佣网站对比（按公开页面，只比标准账户；带核对日期） | TMGM返佣哪家高、TMGM返佣网站推荐 | `tmgm-fan-yong-dui-bi.html` | 已写，竞品数字需定期复核 |
| — | TMGM 官网 / 客户门户打不开：换备用地址、辨别真假网址、交易不受影响（页面不列地址，引导联系获取） | TMGM官网打不开、TMGM最新网址、TMGM备用域名 | `tmgm-guanwang-da-bu-kai.html` | 已写，地址清单只私发，不上网页 |
| 暂缓 | 客户经理 / IB 能帮客户做什么（客诉、赔付申请） | 平台故障能赔吗、出问题找谁 | 关于我们 / FAQ | 等站长确认身份表述 |
| — | 外汇交易成本英文版，与中文指南互链 | forex trading costs, spread commission swap rebates | `forex-trading-costs-en.html` | 已写 |
| — | 英文返佣指南：每手返佣（rebate per lot）定义、例子，亏损单是否返佣、是否加点差、何时到账 | trading rebates, lot rebate, trade rebate meaning | `rebate-ib-guide-en.html` | 已写 |
| — | TMGM指南目录：开户、返佣、出入金、交易问题、代理 | TMGM指南、TMGM教程目录 | `zhinan.html` | 已写 |
| — | TMGM能不能用EA、剥头皮、对冲，免费VPS条件（来自站长的客户问题；按官网核对于2026-11-02） | TMGM能用EA吗、TMGM剥头皮、TMGM VPS免费吗 | `tmgm-ea-vps.html` | 已写 |
| — | TMGM跟单怎么用：HUBx申请、主账户和跟单子账户设置、风控选项（站长提供的 HUBX 教程；站长称跟单社区是平台竞争优势） | TMGM跟单、TMGM HUBx、TMGM跟单社区 | `tmgm-gen-dan.html` | 已写 |
| — | 返佣数字的单位怎么看：每手、按品种、按账户类型，以及怎样核对返佣网站的报价（GEO 缺口：搜索结果里的返佣数字多不写单位、来源不一） | TMGM返佣多少、返佣每手多少、返佣数字怎么看 | 不另开页：已由 `tmgm-zhanghu-leixing.html`（单位为美元/标准手、点差数字不能直接相减）和 `tmgm-fan-yong-zenme-suan.html` 覆盖 | 已覆盖 |
| — | 网上真实用户问题（第一批，A组6个）：返佣是否自动、出金一直审核中、冒充TMGM客服、英文版返佣是否靠谱/要不要密码/老账户 | TMGM返佣自动到账、TMGM出金审核中、TMGM客服加微信、forex rebate legit | 放进现有页面常见问题：`tmgm-fan-yong-duo-jiu-dao-zhang.html`、`tmgm-chu-ru-jin.html`、`tmgm-guanwang-da-bu-kai.html`、`rebate-ib-guide-en.html`、`tmgm-new-account-rebate-en.html` | 已写；B组17个中，周末出金、只出本人账户、USDT三条链已按出入金页正文写成FAQ（2026-11-04），其余14个等站长确认事实 |
| — | 黄金大涨大跌时要注意什么：点差、滑点、保证金比例、临时调杠杆、1手黄金盈亏（借 2026-10 底急跌、11 月初反弹的行情；时间线带日期和来源，以后不改数字） | 黄金暴涨暴跌注意什么、黄金爆仓、黄金1手波动1美元多少钱 | `huangjin-da-bo-dong.html` | 已写 |
| — | MT4/MT5交易记录怎么查、怎么导出，按平仓日核对返佣手数（MT5用“持仓”方式数，避免成交方式算两倍；服务器时间与北京时间差） | 返佣金额对不上、MT4交易记录导出、MT5历史记录怎么看 | `jiaoyi-jilu-he-dui-fan-yong.html` | 已写 |
| — | 1手、1点、点值怎么换算：外汇、黄金、原油、股指（按TMGM官网品种页，核对于2026-11-06；白银不写） | 黄金1手多少盎司、外汇1手多少钱、点值怎么算、0.01手黄金1美元 | `yi-shou-dian-zhi.html` | 已写 |
| — | 爆仓是什么：追加保证金、强平、穿仓的区别，保证金比例怎么算、在MT4/MT5哪里看，锁仓为什么也会爆仓，新手怎样避免（竞品选题缺口；TMGM强平线未公开，只写「以客户协议为准」） | 爆仓是什么、保证金比例多少会爆仓、预付款比例、锁仓会爆仓吗 | `waihui-bao-cang.html` | 已写 |
| — | 喊单群、带单、资金盘怎么识别：三种套路、7个危险信号、怎样查牌照和网址、被骗后先做什么（竞品选题缺口 #5；不评价具体平台或个人） | 喊单群是骗局吗、带单老师靠谱吗、资金盘怎么识别、外汇平台提现要交费 | `han-dan-zi-jin-pan.html` | 已写 |
| — | MT4/MT5怎么下单：市价单、四种挂单（挂在现价哪边、按Bid/Ask触发）、手机版下单改单删单、止损止盈（竞品选题缺口 #6；按MetaQuotes官方帮助，按钮名称以App为准） | MT4怎么挂单、buy limit和buy stop区别、MT5手机怎么下单、止损止盈怎么设 | `mt4-mt5-gua-dan.html` | 已写 |
| — | 英文版：TMGM 1手多大、pip 值（外汇、黄金、原油、US30），0.1/0.01手、保证金、按手算返佣（与 `yi-shou-dian-zhi.html` 互为 hreflang；按 TMGM 英文品种页核对于2026-11-19，黄金 pip 按 TMGM 写 0.01） | tmgm gold lot size, tmgm pip value, how much is 1 lot of gold, 0.01 lot gold | `tmgm-lot-size-pip-value-en.html` | 已写 |
| — | 英文版：TMGM MT4/MT5 第一次登录不上（Invalid Account、服务器在客户门户首页看、交易密码和门户密码不同、观摩密码只读、账号未激活）（与 `mt4-deng-lu-bu-liao.html` 互为 hreflang；按 TMGM 英文帮助中心、FAQ、MT4 教程核对于2026-11-23） | tmgm mt4 invalid account, tmgm mt5 login, tmgm server name, tmgm mt4 password | `tmgm-mt4-mt5-login-en.html` | 已写 |
| — | 英文版：TMGM 能不能用 EA、剥头皮、对冲，免费 VPS 条件，EA 单的返佣（与 `tmgm-ea-vps.html` 互为 hreflang；按 TMGM 英文 MT4 页、账户类型页、Forex VPS 页核对于2026-11-24） | does tmgm allow ea, tmgm scalping, tmgm free vps, tmgm hedging | `tmgm-ea-scalping-vps-en.html` | 已写 |
| — | 英文版：TMGM 交易时间（服务器时间换成 UTC 和 UTC+8：黄金、白银、原油、EURUSD；夏令时切换）（与 `tmgm-jiaoyi-shijian.html` 互为 hreflang；按 TMGM 英文交易时间页核对于2026-11-25；同日发现白银周五改为 23:55 收盘，中文页已改） | tmgm trading hours, tmgm gold market hours, tmgm server time | `tmgm-trading-hours-en.html` | 已写（现写冬令时；2027-03-14 美国夏令时开始前要和中文页一起改） |
| — | TMGM 免息账户（伊斯兰 / Swap-free）：谁能申请、申请后名下账户一起转换、5 天宽限期、各品种每手每天融资费（黄金 20、EURUSD 2）、和返佣的关系（竞品缺口 2026-11-26：Fintrexo 等列了 Swap-free；按 TMGM 官网免息账户页和 VFSC 条款 PDF 核对于2026-11-26；免息账户返佣照常，站长 2026-11-30 确认） | TMGM免息账户、TMGM伊斯兰账户、外汇免隔夜利息账户、TMGM swap free | `tmgm-mian-xi-zhanghu.html` | 已写 |
| — | 按 TMGM 帮助中心（核对于2026-12-01）更新出入金和登录页：最低入金、最低出金100美元、有持仓出金的保证金比例（平日高于200%，周末高于1000%）、出金不支持交易所钱包、USDC只支持ERC20；手机搜索服务器输入 TradeMaxGlobal、授权失败、只读密码、账户归档 | TMGM最低入金、TMGM最低出金、TMGM出金到币安、TMGM授权失败 | `tmgm-chu-ru-jin.html`、`tmgm-deposit-withdrawal-en.html`、`mt4-deng-lu-bu-liao.html`、`tmgm-mt4-mt5-login-en.html` | 已写 |
| — | Exness 账户类型怎么选：标准、标准美分、Pro、Raw Spread、Zero 的入金、点差、手续费、爆仓线和返佣（按 Exness 官网和帮助中心核对于 2026-12-18；美分、Raw、Zero 返佣写「联系确认」） | Exness账户类型、Exness标准账户和专业账户区别、Exness美分账户、Exness Raw和Zero区别 | `exness-zhanghu-leixing.html` | 已写 |
| — | Exness 出入金：出金多久到账、本人账户、同币种、最多出可用保证金、出金失败原因和查进度（按帮助中心核对于 2026-12-18；「通常 1–3 小时」是站长经验，同视频） | Exness出金多久到账、Exness出金失败、Exness出金到别人账户 | `exness-chu-ru-jin.html` | 已写 |
| — | 已有 Exness 账户怎么拿返佣：换合作伙伴三步、旧账户资金转到新账户、设不了返佣的账户 | Exness换代理、Exness更换合作伙伴、Exness老账户返佣 | `exness-lao-zhanghu-fan-yong.html` | 已写 |
| — | Exness MT4/MT5 登录不上：报错对照、账号和服务器在个人中心看、三种密码（按帮助中心核对于 2026-12-18） | Exness MT5登录不上、Exness invalid account、Exness服务器选哪个 | `exness-mt5-deng-lu.html` | 已写 |
| — | Exness 隔夜利息和交易时间：收取时间换成北京时间、三倍日、默认免隔夜费品种和资格、XAUUSD247（按帮助中心核对于 2026-12-18；具体开收盘时间不写，引导查官方交易时间表） | Exness隔夜利息几点收、Exness三倍隔夜费、Exness免隔夜费、Exness交易时间北京时间 | `exness-ge-ye-li-xi.html` | 已写 |
| — | Exness 开户和身份认证：注册 4 步、身份证明和地址证明要求、常见被拒原因、没认证时的入金限制（按 Exness 帮助中心核对于 2026-12-21） | Exness开户、Exness身份认证、Exness地址证明被拒、Exness邀请码填哪里 | `exness-kai-hu.html` | 已写 |
| — | Exness 杠杆：净值分档上限、无限杠杆条件和品种、高保证金时段、固定杠杆品种、黄金保证金例子（按帮助中心核对于 2026-12-21） | Exness杠杆最高多少、Exness无限杠杆条件、Exness杠杆变低 | `exness-gang-gan.html` | 已写 |
| — | TMGM 和 Exness 怎么选：返佣算法和到账、账户、出入金、跟单、隔夜费对比，按用途选（数字只用本站已有页面） | TMGM和Exness哪个好、TMGM Exness对比、Exness返佣和TMGM返佣 | `tmgm-exness-dui-bi.html` | 已写 |
| — | 网传 TMGM 退出中国大陆市场的伪造公告：TMGM 集团 2026-12-18 严正声明要点、识别假公告、收到后怎么做（站长提供声明图片；不写牌照、不引用声明里的交易量数字） | TMGM退出中国、TMGM退出中国大陆市场公告、TMGM强制平仓公告真假 | `tmgm-wei-zao-gong-gao.html` | 已写 |
| — | 英文版：Exness 返佣（标准 20%、Pro 14%、Raw/Zero 每手固定，邀请码、新老账户、例子）（与 `exness-fan-yong.html` 互为 hreflang；Search Console 有英文 exness rebate 搜索落到中文页） | exness rebate, exness cashback, exness partner code | `exness-rebate-en.html` | 已写 |
| 1 | 英文版：TMGM 返佣网站对比（与 `tmgm-fan-yong-dui-bi.html` 互为 hreflang；GEO 2026-12-22：英文「best TMGM rebate」只引用 tradingfinder、tradingbeasts 等，本站没有英文对比页；按对方公开页面写，带核对日期） | best tmgm rebate, tmgm rebate comparison, tmgm cashback | `tmgm-rebate-comparison-en.html` | 已写（待合并）；按对方公开页面核对于 2026-12-23，竞品数字需定期复核 |
| 2 | 马来语、泰语版 TMGM 返佣申请（新账户 3 天内提交邮箱、返多少、何时到账）（Search Console：rebat tmgm、pulangan tunai tmgm、เงินคืน tmgm 只有首页在第二、三页；翻译要站长或母语者看过再上线） | rebat tmgm, pulangan tunai tmgm, เงินคืน tmgm | `tmgm-rebat-ms.html`、`tmgm-rebate-th.html` | 待写 |
| 3 | TMGM 官方 Cashback 活动、Rewards 积分和代理返佣有什么区别（GEO 2026-12-22：搜索结果把 TMGM 官方 Cashback 活动、积分商城和第三方返佣混在一起；按 TMGM 官网活动页核对，活动有时间限制要写日期） | TMGM cashback活动、TMGM积分、TMGM rewards和返佣区别 | `tmgm-cashback-rewards.html` | 已写（待合并）；积分规则按 TMGM 官网核对于 2026-12-23，Cashback 例子来自 2026-04 第三方报道 |
| — | 外国护照能不能在中国境内开户（聊天助手有访客问过；需先按 TMGM、Exness 官网或帮助中心核实，不确定就写「以平台为准」） | 外国护照开户、非中国籍能开TMGM吗 | 待定：先看 `tmgm-kai-hu` 类页面能否加 FAQ | 待写 |
