# 新增返佣平台

1. 在 `assets/site-config.js` 的 `referrals` 里加开户链接，键名用平台 id（例如 `icmarkets`）。开户链接只放这里。
2. 在 `data/platforms.json` 里加一条：`status` 写 `live`，并填写 `page`、`logo`、`rate`、`facts`（平台页用），以及 `home`（首页卡片用，五种语言 zh-CN / zh-TW / en / ms / th 都要写）：
   - `tag` 一句话标签（如「澳洲老牌 · 稳健」），`intro` 一两句介绍，只写能查到出处的事实；
   - `rate`：`value`（大字，如 `$20`、`20%`）、`unit`、`note`；
   - `payout` 到账、`existing` 已有账户怎么办；`code` 邀请码（可选，会带复制按钮）；
   - `regs` 牌照标签，`more` 详情链接文字（链接自动指向 `page`）。
   排列顺序 = 网站上的顺序。`planned` 状态的平台不会显示。缺字段或缺语言时 `node scripts/build-locales.mjs` 会报错。
   首页卡片会自动排版：2 个平台两列，3 个及以上三列；手机上 3 个及以上变成左右滑动。悬浮按钮上的平台名也自动更新。
3. 复制 `exness-fan-yong.html` 新建平台页（例如 `icmarkets-fan-yong.html`），内容按平台改：一句话答案、新开户 / 已有账户两个标签、返多少、怎么到账、常见问题、参考资料。开户按钮写 `data-referral="平台id"`。
4. 依次运行：`node scripts/build-platforms.mjs`、`node scripts/build-locales.mjs`、`node scripts/seo-sync.mjs`、`npm run check`。
5. 在 `zhinan.html` 的返佣分类加一行链接。

返佣数字只用平台后台或站长确认过的数字。
