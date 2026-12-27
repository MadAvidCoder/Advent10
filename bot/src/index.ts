import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("reaction_added", async ({ event, client }) => {
        if (
            event.reaction === "air_quotes" &&
            event.item.channel === process.env.CHANNEL_ID &&
            event.item.type === "message"
        ) {
            const result = await client.conversations.history({
                channel: event.item.channel,
                latest: event.item.ts,
                inclusive: true,
                limit: 1,
            });
            app.logger.info(result.messages?.[0]?.text ?? "No message found");
        }
    });

    await app.start(process.env.PORT || 3000);
    app.logger.info("Quotebot service running");
})();
