# Support assistant (Cloudflare Worker)

An AI chat widget for max-rebate.com. Visitors ask about TMGM rebates, account types and how to apply, and
An OpenAI model (OPENAI_MODEL in wrangler.toml, default gpt-6.1-terra) answers using only what the site says, and declines questions unrelated to Max Rebate. Anything it can't answer, or anything that needs a person,
gets Telegram and Discord buttons.

```
browser ── /api/chat ──▶ this Worker ──▶ OpenAI API (OPENAI_MODEL)
                              │
                              ├─ reads https://max-rebate.com/assets/chat-knowledge.json (cached 10 min)
                              └─ stores anonymous topics of unanswered questions in KV (90 days)
```

## What updates itself

- **Knowledge.** CI runs `scripts/build-chat-knowledge.mjs` on every push to `main`. It rebuilds
  `assets/chat-knowledge.json` from the pages (rates table, homepage FAQ, each page's answer card and FAQ). The
  Worker picks up the new file within 10 minutes. You never redeploy the Worker for content changes.
- **Unanswered questions → content.** When the assistant can't answer, it stores a short anonymous topic (no names,
  numbers or account details). Every Monday the weekly SEO workflow fetches these topics, and Claude turns recurring
  ones into FAQ entries or backlog articles in its PR. The assistant can answer them after the PR merges.

## One-time setup (about 10 minutes)

You need a Cloudflare login for the account that holds max-rebate.com, and an OpenAI API key from
platform.openai.com (API keys; separate from a ChatGPT subscription).

```bash
cd chat-worker
npm install
npx wrangler login
npx wrangler secret put OPENAI_API_KEY      # paste your OpenAI API key when asked
npx wrangler secret put GAPS_TOKEN          # paste any long random string; save it for step 3
npx wrangler deploy
```

1. **Set a spending limit.** In the OpenAI platform, under Settings → Limits, set a monthly budget (for example
   $20). That limit is the hard cost ceiling. The Worker also limits each visitor to 8 messages a minute.
2. **Preview.** Open https://max-rebate.com/?chat=on and ask a few questions in different languages. The widget is
   still hidden from everyone else.
3. **Weekly loop.** In GitHub → Settings → Secrets → Actions, add `CHAT_GAPS_TOKEN` with the same value as
   `GAPS_TOKEN`.
4. **Go live.** In `wrangler.toml`, set `CHAT_ENABLED = "true"` and run `npx wrangler deploy` again. Turn it off the
   same way.

## Answer visitors from Telegram

When a visitor needs a person, the conversation arrives in Telegram. **Reply to that message (swipe left)** and your
answer appears in the visitor's chat window on the site, usually within a minute. For the next 30 minutes the visitor's
messages come straight to your Telegram instead of the AI. Each one is a message you can reply to. After 30 minutes
without a reply from you, the AI takes over again.

One-time setup:

1. In Telegram, open **@BotFather**, send `/newbot`, and choose a name and a username, e.g. `maxrebate_alerts_bot`.
   BotFather replies with a token. Copy it.
2. Open your new bot (BotFather links to it) and press **Start**. Use the account set in `TELEGRAM_OWNER` in
   `wrangler.toml` (`LiangFreddy`).
3. `npx wrangler secret put TELEGRAM_BOT_TOKEN` and paste the token.

Within 5 minutes the bot sends you "✅ Connected". Messages from anyone except `TELEGRAM_OWNER` are ignored. A
visitor triggers at most 5 alerts per conversation.

## Cost

- **Cloudflare Workers and KV:** the free plan covers this traffic.
- **OpenAI model:** each request sends about 10k tokens of knowledge. OpenAI caches that repeated prefix
  automatically, so follow-up messages cost less. Prices are per model at platform.openai.com/pricing; the monthly
  budget set in step 1 is the hard ceiling.

## Develop and test

```bash
(cd .. && node scripts/build-chat-knowledge.mjs)   # refresh the knowledge file from the pages
npm test                                           # runs the Worker locally against a stand-in OpenAI API (no key, no cost)
```

To change the assistant's behaviour, edit `RULES` in `src/index.js`. To change what it knows, edit the site pages.

## Chat records (archive)

Every conversation (visitor messages, automatic replies, team replies, "talk to a person" and any
contact a visitor leaves) is saved in the `CHAT_GAPS` KV namespace under `log:<conversation>` for
12 months. Read them at **https://max-rebate.com/api/chat/admin** (list, search, filters, JSON/CSV export).

The page asks for the admin password. Set it once from `chat-worker/` (type it at the prompt; it is
never stored in the repo):

    npx wrangler secret put CHAT_ADMIN_PASSWORD

API (Bearer password): `GET /api/chat/conversations`, `GET /api/chat/conversations/<id>`, `GET /api/chat/export`.

## Testing a change before visitors see it

Upload the version with a higher rate limit, attach it at 0% of traffic, then ask it the real client questions:

    sed 's/namespace_id = "7301"/namespace_id = "7399"/; s/limit = 8/limit = 200/' wrangler.toml > wrangler.eval.toml
    npx wrangler versions upload -c wrangler.eval.toml --var KNOWLEDGE_URL:<raw GitHub URL of the branch's assets/chat-knowledge.json>
    npx wrangler versions deploy <live version>@100% <new version>@0% -y
    node test/client-eval.mjs --version <new version>
    node test/live-eval.mjs --version <new version>

Conversation ids starting with `evalq` send no Telegram alert and are not archived. Go live with
`npx wrangler deploy` from `main`, never with the eval version.

Answers come from `data/chat-core-facts.json` (`facts` and `clientAnswers`) first, then the guides.
