'use strict';

const siteConfig = window.MAX_REBATE_CONFIG;
if (!siteConfig) throw new Error('Missing MAX_REBATE_CONFIG');
const FORM_ENDPOINT = siteConfig.applicationEndpoint;
const T = {
  "zh-CN": {
    "brand": "外汇满返网",
    "back": "返回首页",
    "title": "提交申请",
    "intro": "零接触办理：在网上就能办完，不用联系任何人。",
    "rebateTitle": "申请返佣",
    "rebateDesc": "自己交易，拿回返佣",
    "ibTitle": "申请 IB 合作",
    "ibDesc": "介绍客户，拿佣金",
    "note": "不要提交交易密码、验证码、银行卡资料或证件图片。",
    "consent": "同意满返网使用以上资料处理本次申请并联系申请人。",
    "submit": "提交申请",
    "submitting": "正在提交…",
    "mini": "提交后会显示申请编号和下一步怎么做。",
    "error": "尚未确认提交成功。可以重试，或提供下方编号联系满返网查询。",
    "choiceLabel": "2. 申请什么",
    "errorRef": "查询编号：",
    "errorContact": "咨询客服",
    "required": "请选择或填写此项。",
    "invalidEmail": "请填写完整的邮箱地址，例如 name@example.com。",
    "consentRequired": "请先同意资料用途后再提交。",
    "languageLabel": "选择语言",
    "footerAbout": "关于我们",
    "footerPrivacy": "隐私政策",
    "footerTerms": "使用条款",
    "footerRisk": "风险声明",
    "footerContact": "联系我们",
    "waysTitle": "选择办理方式",
    "askTitle": "咨询客服",
    "askText": "有问题想先问清楚。人工客服一般 1–3 小时内回复。",
    "askChat": "在线客服",
    "selfTitle": "零接触办理",
    "selfText": "TMGM 填一项资料，Exness 用链接开户就行。",
    "selfGo": "开始办理",
    "flow1": "填一项资料，自动提交",
    "flow2": "满返网向 TMGM 申请，递上去后约 30 分钟",
    "flow3": "你登录 TMGM 后台，确认一份协议",
    "statusLabel": "3. 你的 TMGM 账户",
    "stLink": "用满返网链接开的",
    "stOfficial": "官网自己注册，3 天内",
    "stOld": "官网自己注册，超过 3 天",
    "stNone": "还没有账户",
    "noneTitle": "先开户，几步就好",
    "noneText": "用满返网的链接开户，账户自动归到满返网名下，不用填邀请码。开好后回到这一页，选「用满返网链接开的」再提交。",
    "oldTitle": "换一个新邮箱重新开户",
    "oldText": "超过 3 天的账户不能转到满返网。用满返网的链接、换一个新邮箱重新注册，身份信息和手机号可以和旧账户相同，旧账户也能继续用。开好后回到这一页，选「用满返网链接开的」再提交。",
    "openBtn": "打开 TMGM 开户链接 ↗",
    "openGuide": "看开户步骤",
    "idTypeLabel": "4. 提交哪一项？三选一",
    "idEmail": "注册邮箱",
    "idAccount": "交易账号",
    "idClient": "Client ID",
    "hintEmail": "注册 TMGM 时用的邮箱。",
    "hintAccount": "登录 MT4/MT5 用的那串数字。不要填密码。",
    "hintClient": "你在 TMGM 的客户编号。不要填密码。",
    "invalidId": "请检查号码，不要有空格。",
    "platformLabel": "1. 选择平台",
    "tmgmDesc": "提交一项资料",
    "exnessDesc": "用链接开户，不用填表",
    "exnessTitle": "用链接开户就行",
    "exnessText": "不用填表，也不用联系客服。返佣由 Exness 系统每天自动发到你的 Exness 账户。",
    "exnessOld": "已经有 Exness 账户：找 Exness 客服把合作伙伴换成 j86d2caquu，再新开一个交易账户，新账户的交易才有返佣。",
    "openExness": "打开 Exness 开户链接 ↗"
  },
  "zh-TW": {
    "brand": "外匯滿返網",
    "back": "返回首頁",
    "title": "提交申請",
    "intro": "零接觸辦理：在網上就能辦完，不用聯絡任何人。",
    "rebateTitle": "申請返佣",
    "rebateDesc": "自己交易，拿回返佣",
    "ibTitle": "申請 IB 合作",
    "ibDesc": "介紹客戶，拿佣金",
    "note": "不要提交交易密碼、驗證碼、銀行卡資料或證件圖片。",
    "consent": "同意滿返網使用以上資料處理本次申請並聯絡申請人。",
    "submit": "提交申請",
    "submitting": "正在提交…",
    "mini": "提交後會顯示申請編號和下一步怎麼做。",
    "error": "尚未確認提交成功。可以重試，或提供下方編號聯絡滿返網查詢。",
    "choiceLabel": "2. 申請什麼",
    "errorRef": "查詢編號：",
    "errorContact": "諮詢客服",
    "required": "請選擇或填寫此項。",
    "invalidEmail": "請填寫完整的電郵地址，例如 name@example.com。",
    "consentRequired": "請先同意資料用途後再提交。",
    "languageLabel": "選擇語言",
    "footerAbout": "關於我們",
    "footerPrivacy": "隱私政策",
    "footerTerms": "使用條款",
    "footerRisk": "風險聲明",
    "footerContact": "聯絡我們",
    "waysTitle": "選擇辦理方式",
    "askTitle": "諮詢客服",
    "askText": "有問題想先問清楚。真人客服一般 1–3 小時內回覆。",
    "askChat": "線上客服",
    "selfTitle": "零接觸辦理",
    "selfText": "TMGM 填一項資料，Exness 用連結開戶就行。",
    "selfGo": "開始辦理",
    "flow1": "填一項資料，自動提交",
    "flow2": "滿返網向 TMGM 申請，遞交後約 30 分鐘",
    "flow3": "你登入 TMGM 後台，確認一份協議",
    "statusLabel": "3. 你的 TMGM 帳戶",
    "stLink": "用滿返網連結開的",
    "stOfficial": "官網自己註冊，3 天內",
    "stOld": "官網自己註冊，超過 3 天",
    "stNone": "還沒有帳戶",
    "noneTitle": "先開戶，幾步就好",
    "noneText": "用滿返網的連結開戶，帳戶自動歸到滿返網名下，不用填邀請碼。開好後回到這一頁，選「用滿返網連結開的」再提交。",
    "oldTitle": "換一個新電郵重新開戶",
    "oldText": "超過 3 天的帳戶不能轉到滿返網。用滿返網的連結、換一個新電郵重新註冊，身份資料和手機號可以和舊帳戶相同，舊帳戶也能繼續用。開好後回到這一頁，選「用滿返網連結開的」再提交。",
    "openBtn": "打開 TMGM 開戶連結 ↗",
    "openGuide": "看開戶步驟",
    "idTypeLabel": "4. 提交哪一項？三選一",
    "idEmail": "註冊電郵",
    "idAccount": "交易帳號",
    "idClient": "Client ID",
    "hintEmail": "註冊 TMGM 時用的電郵。",
    "hintAccount": "登入 MT4/MT5 用的那串數字。不要填密碼。",
    "hintClient": "你在 TMGM 的客戶編號。不要填密碼。",
    "invalidId": "請檢查號碼，不要有空格。",
    "platformLabel": "1. 選擇平台",
    "tmgmDesc": "提交一項資料",
    "exnessDesc": "用連結開戶，不用填表",
    "exnessTitle": "用連結開戶就行",
    "exnessText": "不用填表，也不用聯絡客服。返佣由 Exness 系統每天自動發到你的 Exness 帳戶。",
    "exnessOld": "已經有 Exness 帳戶：找 Exness 客服把合作夥伴換成 j86d2caquu，再新開一個交易帳戶，新帳戶的交易才有返佣。",
    "openExness": "打開 Exness 開戶連結 ↗"
  },
  "en": {
    "brand": "Max Rebate",
    "back": "Back home",
    "title": "Submit an application",
    "intro": "Zero contact: do it all online without talking to anyone.",
    "rebateTitle": "Rebate application",
    "rebateDesc": "For your own trading",
    "ibTitle": "IB partnership",
    "ibDesc": "Refer clients and earn commission",
    "note": "Do not submit trading passwords, verification codes, card details or identity-document images.",
    "consent": "Allow Max Rebate to use these details to process this application and contact the applicant.",
    "submit": "Submit application",
    "submitting": "Submitting…",
    "mini": "You will then see your reference and what to do next.",
    "error": "Submission could not be confirmed. Retry, or contact Max Rebate with the reference below to check.",
    "choiceLabel": "2. What are you applying for?",
    "errorRef": "Enquiry reference:",
    "errorContact": "Ask support",
    "required": "Complete or select this field.",
    "invalidEmail": "Enter a complete email address, such as name@example.com.",
    "consentRequired": "Agree to the use of these details before submitting.",
    "languageLabel": "Choose language",
    "footerAbout": "About Us",
    "footerPrivacy": "Privacy Policy",
    "footerTerms": "Terms of Use",
    "footerRisk": "Risk Disclaimer",
    "footerContact": "Contact",
    "waysTitle": "Choose how to apply",
    "askTitle": "Ask support",
    "askText": "Have a question first? Our team usually replies within 1–3 hours.",
    "askChat": "Live support",
    "selfTitle": "Zero contact",
    "selfText": "TMGM: submit one detail. Exness: just open through the link.",
    "selfGo": "Start",
    "flow1": "Fill in one detail; it is sent automatically",
    "flow2": "Max Rebate applies to TMGM; about 30 minutes from then",
    "flow3": "You log in to TMGM and confirm one agreement",
    "statusLabel": "3. Your TMGM account",
    "stLink": "Opened through the Max Rebate link",
    "stOfficial": "Registered on the TMGM site within 3 days",
    "stOld": "Registered on the TMGM site over 3 days ago",
    "stNone": "No account yet",
    "noneTitle": "Open an account first",
    "noneText": "Use the Max Rebate link; the account is attributed automatically and no invite code is needed. Then come back here, choose “Opened through the Max Rebate link” and submit.",
    "oldTitle": "Register again with a new email",
    "oldText": "Accounts older than 3 days cannot be moved. Register again through the Max Rebate link with a new email; your identity details and phone number can stay the same, and the old account still works. Then come back here, choose “Opened through the Max Rebate link” and submit.",
    "openBtn": "Open a TMGM account ↗",
    "openGuide": "See the steps",
    "idTypeLabel": "4. Which detail will you send? Choose one",
    "idEmail": "Registered email",
    "idAccount": "Trading account number",
    "idClient": "Client ID",
    "hintEmail": "The email you registered with TMGM.",
    "hintAccount": "The number you use to log in to MT4/MT5. Never enter your password.",
    "hintClient": "Your TMGM client number. Never enter your password.",
    "invalidId": "Check the number and remove any spaces.",
    "platformLabel": "1. Choose a platform",
    "tmgmDesc": "Submit one detail",
    "exnessDesc": "Open through the link, no form",
    "exnessTitle": "Just open through the link",
    "exnessText": "No form and no need to contact support. Exness pays the rebate to your Exness account automatically every day.",
    "exnessOld": "Already with Exness? Ask Exness support to change your partner to j86d2caquu, then open a new trading account. Only trades on the new account earn rebates.",
    "openExness": "Open an Exness account ↗"
  },
  "ms": {
    "brand": "Max Rebate",
    "back": "Kembali",
    "title": "Hantar permohonan",
    "intro": "Tanpa hubungan: urus semuanya dalam talian tanpa bercakap dengan sesiapa.",
    "rebateTitle": "Permohonan rebat",
    "rebateDesc": "Untuk dagangan anda sendiri",
    "ibTitle": "Kerjasama IB",
    "ibDesc": "Rujuk pelanggan dan terima komisen",
    "note": "Jangan hantar kata laluan dagangan, kod pengesahan, butiran kad atau imej dokumen identiti.",
    "consent": "Benarkan Max Rebate menggunakan maklumat ini untuk memproses permohonan dan menghubungi pemohon.",
    "submit": "Hantar",
    "submitting": "Menghantar…",
    "mini": "Selepas itu anda akan melihat nombor rujukan dan langkah seterusnya.",
    "error": "Penghantaran belum dapat disahkan. Cuba lagi atau hubungi Max Rebate dengan rujukan di bawah untuk semakan.",
    "choiceLabel": "2. Apakah yang anda mohon?",
    "errorRef": "Rujukan pertanyaan:",
    "errorContact": "Tanya sokongan",
    "required": "Lengkapkan atau pilih medan ini.",
    "invalidEmail": "Masukkan alamat e-mel lengkap, seperti name@example.com.",
    "consentRequired": "Setujui penggunaan maklumat ini sebelum menghantar.",
    "languageLabel": "Pilih bahasa",
    "footerAbout": "Tentang Max Rebate",
    "footerPrivacy": "Dasar Privasi",
    "footerTerms": "Syarat Penggunaan",
    "footerRisk": "Penafian Risiko",
    "footerContact": "Hubungi",
    "waysTitle": "Pilih cara memohon",
    "askTitle": "Tanya sokongan",
    "askText": "Ada soalan dahulu? Pasukan kami biasanya membalas dalam 1–3 jam.",
    "askChat": "Sokongan langsung",
    "selfTitle": "Tanpa hubungan",
    "selfText": "TMGM: hantar satu maklumat. Exness: buka akaun melalui pautan sahaja.",
    "selfGo": "Mula",
    "flow1": "Isi satu maklumat; ia dihantar secara automatik",
    "flow2": "Max Rebate memohon kepada TMGM; kira-kira 30 minit selepas itu",
    "flow3": "Anda log masuk ke TMGM dan sahkan satu perjanjian",
    "statusLabel": "3. Akaun TMGM anda",
    "stLink": "Dibuka melalui pautan Max Rebate",
    "stOfficial": "Didaftar di laman TMGM dalam 3 hari",
    "stOld": "Didaftar di laman TMGM lebih 3 hari lalu",
    "stNone": "Belum ada akaun",
    "noneTitle": "Buka akaun dahulu",
    "noneText": "Gunakan pautan Max Rebate; akaun dikaitkan secara automatik dan tiada kod jemputan diperlukan. Kemudian kembali ke sini, pilih “Dibuka melalui pautan Max Rebate” dan hantar.",
    "oldTitle": "Daftar semula dengan e-mel baharu",
    "oldText": "Akaun lebih 3 hari tidak boleh dipindahkan. Daftar semula melalui pautan Max Rebate dengan e-mel baharu; maklumat identiti dan nombor telefon boleh sama, dan akaun lama masih boleh digunakan. Kemudian kembali ke sini, pilih “Dibuka melalui pautan Max Rebate” dan hantar.",
    "openBtn": "Buka akaun TMGM ↗",
    "openGuide": "Lihat langkah",
    "idTypeLabel": "4. Maklumat mana yang anda hantar? Pilih satu",
    "idEmail": "E-mel berdaftar",
    "idAccount": "Nombor akaun dagangan",
    "idClient": "Client ID",
    "hintEmail": "E-mel yang anda daftarkan dengan TMGM.",
    "hintAccount": "Nombor untuk log masuk MT4/MT5. Jangan masukkan kata laluan.",
    "hintClient": "Nombor pelanggan TMGM anda. Jangan masukkan kata laluan.",
    "invalidId": "Semak nombor dan buang ruang kosong.",
    "platformLabel": "1. Pilih platform",
    "tmgmDesc": "Hantar satu maklumat",
    "exnessDesc": "Buka melalui pautan, tiada borang",
    "exnessTitle": "Buka sahaja melalui pautan",
    "exnessText": "Tiada borang dan tidak perlu menghubungi sokongan. Exness membayar rebat ke akaun Exness anda secara automatik setiap hari.",
    "exnessOld": "Sudah ada akaun Exness? Minta sokongan Exness menukar rakan kongsi kepada j86d2caquu, kemudian buka akaun dagangan baharu. Hanya dagangan pada akaun baharu mendapat rebat.",
    "openExness": "Buka akaun Exness ↗"
  },
  "th": {
    "brand": "Max Rebate",
    "back": "กลับหน้าแรก",
    "title": "ส่งใบสมัคร",
    "intro": "ไม่ต้องติดต่อใคร ทำทุกอย่างออนไลน์ได้เอง",
    "rebateTitle": "สมัครรีเบต",
    "rebateDesc": "สำหรับการเทรดของคุณเอง",
    "ibTitle": "ความร่วมมือ IB",
    "ibDesc": "แนะนำลูกค้าและรับค่าคอมมิชชัน",
    "note": "ห้ามส่งรหัสผ่านเทรด รหัสยืนยัน ข้อมูลบัตร หรือภาพเอกสารยืนยันตัวตน",
    "consent": "ยินยอมให้ Max Rebate ใช้ข้อมูลนี้เพื่อดำเนินการใบสมัครและติดต่อผู้สมัคร",
    "submit": "ส่งใบสมัคร",
    "submitting": "กำลังส่ง…",
    "mini": "หลังส่งจะเห็นหมายเลขอ้างอิงและขั้นตอนถัดไป",
    "error": "ยังยืนยันการส่งไม่สำเร็จ ลองอีกครั้งหรือติดต่อ Max Rebate พร้อมหมายเลขอ้างอิงด้านล่างเพื่อตรวจสอบ",
    "choiceLabel": "2. ต้องการสมัครอะไร",
    "errorRef": "หมายเลขอ้างอิงสำหรับสอบถาม:",
    "errorContact": "สอบถามฝ่ายบริการ",
    "required": "กรอกหรือเลือกช่องนี้",
    "invalidEmail": "กรอกอีเมลให้ครบถ้วน เช่น name@example.com",
    "consentRequired": "โปรดยินยอมให้ใช้ข้อมูลก่อนส่งใบสมัคร",
    "languageLabel": "เลือกภาษา",
    "footerAbout": "เกี่ยวกับ Max Rebate",
    "footerPrivacy": "นโยบายความเป็นส่วนตัว",
    "footerTerms": "ข้อกำหนดการใช้งาน",
    "footerRisk": "คำชี้แจงความเสี่ยง",
    "footerContact": "ติดต่อ",
    "waysTitle": "เลือกวิธีสมัคร",
    "askTitle": "สอบถามฝ่ายบริการ",
    "askText": "มีคำถามก่อนสมัคร? ทีมงานมักตอบภายใน 1–3 ชั่วโมง",
    "askChat": "แชตฝ่ายบริการ",
    "selfTitle": "ไม่ต้องติดต่อใคร",
    "selfText": "TMGM: ส่งข้อมูลหนึ่งอย่าง Exness: เปิดบัญชีผ่านลิงก์ก็พอ",
    "selfGo": "เริ่ม",
    "flow1": "กรอกข้อมูลหนึ่งอย่าง ระบบส่งให้อัตโนมัติ",
    "flow2": "Max Rebate ยื่นเรื่องกับ TMGM ใช้เวลาราว 30 นาทีหลังยื่น",
    "flow3": "คุณเข้าสู่ระบบ TMGM แล้วยืนยันข้อตกลงหนึ่งฉบับ",
    "statusLabel": "3. บัญชี TMGM ของคุณ",
    "stLink": "เปิดผ่านลิงก์ของ Max Rebate",
    "stOfficial": "สมัครเองที่เว็บ TMGM ไม่เกิน 3 วัน",
    "stOld": "สมัครเองที่เว็บ TMGM เกิน 3 วัน",
    "stNone": "ยังไม่มีบัญชี",
    "noneTitle": "เปิดบัญชีก่อน",
    "noneText": "ใช้ลิงก์ของ Max Rebate บัญชีจะเชื่อมโยงอัตโนมัติ ไม่ต้องใส่รหัสเชิญ จากนั้นกลับมาหน้านี้ เลือก “เปิดผ่านลิงก์ของ Max Rebate” แล้วส่ง",
    "oldTitle": "สมัครใหม่ด้วยอีเมลใหม่",
    "oldText": "บัญชีที่เกิน 3 วันย้ายไม่ได้ ให้สมัครใหม่ผ่านลิงก์ของ Max Rebate ด้วยอีเมลใหม่ ใช้ข้อมูลตัวตนและเบอร์โทรเดิมได้ และบัญชีเก่ายังใช้ได้ จากนั้นกลับมาหน้านี้ เลือก “เปิดผ่านลิงก์ของ Max Rebate” แล้วส่ง",
    "openBtn": "เปิดบัญชี TMGM ↗",
    "openGuide": "ดูขั้นตอน",
    "idTypeLabel": "4. จะส่งข้อมูลใด เลือกหนึ่งอย่าง",
    "idEmail": "อีเมลที่ลงทะเบียน",
    "idAccount": "หมายเลขบัญชีเทรด",
    "idClient": "Client ID",
    "hintEmail": "อีเมลที่ใช้สมัคร TMGM",
    "hintAccount": "ตัวเลขที่ใช้เข้าสู่ระบบ MT4/MT5 ห้ามกรอกรหัสผ่าน",
    "hintClient": "หมายเลขลูกค้า TMGM ของคุณ ห้ามกรอกรหัสผ่าน",
    "invalidId": "ตรวจสอบหมายเลขและลบช่องว่าง",
    "platformLabel": "1. เลือกแพลตฟอร์ม",
    "tmgmDesc": "ส่งข้อมูลหนึ่งอย่าง",
    "exnessDesc": "เปิดผ่านลิงก์ ไม่ต้องกรอกฟอร์ม",
    "exnessTitle": "เปิดบัญชีผ่านลิงก์ก็พอ",
    "exnessText": "ไม่ต้องกรอกฟอร์มและไม่ต้องติดต่อฝ่ายบริการ Exness จ่ายรีเบตเข้าบัญชี Exness ของคุณอัตโนมัติทุกวัน",
    "exnessOld": "มีบัญชี Exness แล้ว? ขอให้ฝ่ายบริการ Exness เปลี่ยนพาร์ทเนอร์เป็น j86d2caquu แล้วเปิดบัญชีเทรดใหม่ เฉพาะการเทรดในบัญชีใหม่เท่านั้นที่ได้รีเบต",
    "openExness": "เปิดบัญชี Exness ↗"
  }
};

const get = id => document.getElementById(id);
const form = get('appForm');
const language = get('lang');
const submit = get('submitBtn');
const result = get('result');
const params = new URLSearchParams(location.search);
const homePages = {'zh-CN': 'index.html', 'zh-TW': 'zh-hant.html', en: 'en.html', ms: 'ms.html', th: 'th.html'};
let pending = false;
let applicationId;
const textTargets = {brand: 'brand', back: 'back', title: 'title', privacyNote: 'note', intro: 'intro', waysTitle: 'waysTitle', askTitle: 'askTitle', askText: 'askText', askChat: 'askChat', selfTitle: 'selfTitle', selfText: 'selfText', selfGo: 'selfGo', flow1: 'flow1', flow2: 'flow2', flow3: 'flow3', choiceLabel: 'choiceLabel', rebateTitle: 'rebateTitle', rebateDesc: 'rebateDesc', ibTitle: 'ibTitle', ibDesc: 'ibDesc', statusLabel: 'statusLabel', stLink: 'stLink', stOfficial: 'stOfficial', stOld: 'stOld', stNone: 'stNone', noneTitle: 'noneTitle', noneText: 'noneText', oldTitle: 'oldTitle', oldText: 'oldText', platformLabel: 'platformLabel', tmgmDesc: 'tmgmDesc', exnessDesc: 'exnessDesc', exnessTitle: 'exnessTitle', exnessText: 'exnessText', exnessOld: 'exnessOld', openExness: 'openExness', guideExness: 'openGuide', idTypeLabel: 'idTypeLabel', idEmail: 'idEmail', idAccount: 'idAccount', idClient: 'idClient', consent: 'consent', mini: 'mini', footerAbout: 'footerAbout', footerPrivacy: 'footerPrivacy', footerTerms: 'footerTerms', footerRisk: 'footerRisk', footerContact: 'footerContact', errorRef: 'errorRef', errorContact: 'errorContact', errorMessage: 'error', openNone: 'openBtn', openOld: 'openBtn', guideNone: 'openGuide', guideOld: 'openGuide'};
function validateField(control) {
  const t = T[document.documentElement.lang];
  const errorId = control.name === 'application_type' ? 'applicationTypeError' : control.name === 'account_status' ? 'accountStatusError' : control.id === 'consentInput' ? 'consentError' : control.id + 'Error';
  const error = get(errorId);
  if (!error) return;
  const valid = control.validity.valid;
  control.setAttribute('aria-invalid', String(!valid));
  error.hidden = valid;
  error.textContent = valid ? '' : control.type === 'checkbox' ? t.consentRequired : control.validity.typeMismatch ? t.invalidEmail : control.validity.patternMismatch ? t.invalidId : t.required;
}
// One identifier is enough. The label, hint and keyboard follow the chosen kind.
function showIdentifier() {
  const t = T[document.documentElement.lang];
  const kind = form.elements.identifier_type.value;
  const input = get('identifier');
  get('identifierLabel').textContent = {email: t.idEmail, account: t.idAccount, client: t.idClient}[kind];
  get('identifierHint').textContent = {email: t.hintEmail, account: t.hintAccount, client: t.hintClient}[kind];
  input.type = kind === 'email' ? 'email' : 'text';
  input.inputMode = {email: 'email', account: 'numeric', client: 'text'}[kind];
  input.autocomplete = kind === 'email' ? 'email' : 'off';
  if (kind === 'account') input.pattern = '[0-9]{4,15}';
  else if (kind === 'client') input.pattern = '[A-Za-z0-9\\-]{3,20}';
  else input.removeAttribute('pattern');
}
// Only accounts that can be processed see the last step; the others get the open-account link instead.
function showPlatform() {
  const exness = form.elements.platform.value === 'Exness';
  get('panelExness').hidden = !exness;
  get('tmgmPart').hidden = exness;
  get('tmgmPart').disabled = exness;
}
function showStatus() {
  const status = form.elements.account_status.value;
  const ready = status === 'link' || status === 'official';
  get('panelNone').hidden = status !== 'none';
  get('panelOld').hidden = status !== 'old';
  get('details').hidden = !ready;
  get('details').disabled = !ready;
}
function setLang(locale) {
  if (!Object.hasOwn(T, locale)) locale = 'en';
  try { localStorage.setItem('tmgm-lang', locale); } catch (_) {}
  document.documentElement.lang = locale;
  language.value = locale;
  const t = T[locale];
  Object.entries(textTargets).forEach(([id, key]) => { get(id).textContent = t[key]; });
  language.setAttribute('aria-label', t.languageLabel);
  submit.textContent = pending ? t.submitting : t.submit;
  document.title = t.title + ' | ' + t.brand;
  get('back').href = get('brand').href = homePages[locale];
  get('errorContact').href = 'contact.html?lang=' + locale;
  get('guideNone').href = 'tutorial-open.html?lang=' + locale;
  get('guideOld').href = 'tutorial-existing.html?lang=' + locale;
  get('guideExness').href = locale.startsWith('zh') ? 'exness-kai-hu.html' : 'exness-rebate-en.html';
  showIdentifier();
  form.querySelectorAll('[aria-invalid="true"]').forEach(validateField);
}
language.addEventListener('change', event => setLang(event.target.value));
let saved;
try { saved = localStorage.getItem('tmgm-lang'); } catch (_) {}
setLang(params.get('lang') || saved || 'zh-CN');
// Preserve entry-point preselection. Visitors can still correct both answers.
if (params.get('new') === '1') {
  form.querySelector('input[name="application_type"][value="REBATE"]').checked = true;
  // These two pages send people who have just used the Max Rebate link; the rest registered on the TMGM site.
  form.elements.account_status.value = ['tmgm-kai-hu', 'tutorial-existing'].includes(params.get('from')) ? 'link' : 'official';
}
if (params.get('type') === 'ib') {
  form.querySelector('input[name="application_type"][value="IB"]').checked = true;
}
if (params.get('platform') === 'exness') form.elements.platform.value = 'Exness';
showPlatform();
showStatus();
form.addEventListener('change', event => {
  if (event.target.name === 'platform') showPlatform();
  if (event.target.name === 'account_status') showStatus();
  if (event.target.name === 'identifier_type') {
    const input = get('identifier');
    input.value = '';
    input.removeAttribute('aria-invalid');
    get('identifierError').hidden = true;
    showIdentifier();
  }
});
get('identifier').addEventListener('blur', event => { event.target.value = event.target.value.trim(); });
form.addEventListener('invalid', event => validateField(event.target), true);
form.addEventListener('input', event => {
  if (['application_type', 'account_status'].includes(event.target.name)) {
    form.querySelectorAll('[name="' + event.target.name + '"]').forEach(validateField);
  } else if (event.target.hasAttribute('aria-invalid')) validateField(event.target);
});
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (pending || get('tmgmPart').disabled || get('details').disabled || !form.reportValidity()) return;
  const locale = document.documentElement.lang;
  const t = T[locale];
  const data = Object.fromEntries(new FormData(form).entries());
  const kind = data.application_type || 'APP';
  // Reuse the reference on retries, so an uncertain network response can be traced.
  if (!applicationId || !applicationId.startsWith(kind + '-')) {
    applicationId = kind + '-' + new Date().toISOString().slice(0, 10).replaceAll('-', '') + '-' + Math.random().toString(36).slice(2, 7).toUpperCase();
  }
  const id = applicationId;
  data.application_id = id;
  data.site_language = locale;
  data.submitted_at = new Date().toISOString();
  if (data.identifier_type === 'email') data.email = data._replyto = data.identifier;
  data._subject = 'Max Rebate application ' + id;
  data._template = 'table';
  data._captcha = 'false';
  data._url = window.location.href;
  data.source_page = params.get('from') || '';
  try { localStorage.setItem('last-' + kind, JSON.stringify({id, data, time: data.submitted_at})); } catch (_) {}
  pending = true;
  result.hidden = true;
  submit.disabled = language.disabled = true;
  form.setAttribute('aria-busy', 'true');
  submit.textContent = t.submitting;
  let failure = 'network';
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(data)
    });
    failure = response.ok ? 'rejected' : 'http_' + response.status;
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || payload.success === false || payload.success === 'false') throw new Error('submit failed');
    try { sessionStorage.setItem('lastApplication', JSON.stringify({id, type: kind, lang: locale})); } catch (_) {}
    window.location.href = 'success.html?ref=' + encodeURIComponent(id) + '&type=' + encodeURIComponent(kind) + '&lang=' + encodeURIComponent(locale);
  } catch (_) {
    // Reason category and page language only; nothing the visitor typed or chose is sent.
    try { window.posthog?.capture?.('application_submit_failed', {reason: failure, site_language: locale}); } catch (_) {}
    get('failedRef').textContent = id;
    result.hidden = false;
    result.focus();
  } finally {
    pending = false;
    submit.disabled = language.disabled = false;
    submit.textContent = T[document.documentElement.lang].submit;
    form.removeAttribute('aria-busy');
  }
});
