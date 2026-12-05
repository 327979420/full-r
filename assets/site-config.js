(() => {
  "use strict";

  // Open-account links, one per platform. Keys match data/platforms.json and data-referral="…".
  const referrals = Object.freeze({
    tmgm: "https://portal.tminvgain.com/register?sales=NjAwM19GcmVkZHlMaWFuZw==&language=zh-Hans",
    exness: "https://one.toexness.com/a/j86d2caquu"
  });

  window.MAX_REBATE_CONFIG = Object.freeze({
    referralUrl: referrals.tmgm,
    referrals,
    applicationEndpoint: "https://formsubmit.co/ajax/f774839241@gmail.com",
    contacts: Object.freeze({
      qq: "https://qm.qq.com/q/MsolHlVCMu",
      discord: "https://discord.gg/7zYmxR42KY",
      telegram: "https://t.me/+uAgp3QwxisMyOWE9"
    }),
    rebateAccounts: Object.freeze({
      STD: Object.freeze({ min: 20, max: 20, fee: null }),
      PM: Object.freeze({ min: 15, max: 15, fee: null }),
      DC: Object.freeze({ min: 10, max: 10, fee: null }),
      PRO: Object.freeze({ min: 10, max: 10, fee: null }),
      RAW07: Object.freeze({ min: 2, max: 2, fee: 5 })
    })
  });
})();
