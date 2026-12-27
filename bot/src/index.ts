import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("reaction_added", async ({ event }) => {
        if (
            event.reaction === "air_quotes" &&
            event.item.channel === process.env.CHANNEL_ID &&
            event.item.type === "message"
        ) {
            app.logger.info(`${event.item.ts}`);
        }
    });

    await app.start(process.env.PORT || 3000);
    app.logger.info("Quotebot service running");
})();
