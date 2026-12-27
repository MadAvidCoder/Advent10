import { App } from "@slack/bolt";
import { config } from "dotenv";

import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, set } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyDSmsCjPbr-DQle7w7tHgJ7zFljv-DkqFY",
    authDomain: "advent10-67b5d.firebaseapp.com",
    databaseURL:
        "https://advent10-67b5d-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "advent10-67b5d",
    storageBucket: "advent10-67b5d.firebasestorage.app",
    messagingSenderId: "521337455357",
    appId: "1:521337455357:web:58a32b315a280196df7494",
};

const fire_app = initializeApp(firebaseConfig);

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("reaction_added", async ({ event, client }) => {
        if (
            event.reaction === "quoted" &&
            event.item.channel === process.env.CHANNEL_ID &&
            event.item.type === "message"
        ) {
            const result = await client.conversations.history({
                channel: event.item.channel,
                latest: event.item.ts,
                inclusive: true,
                limit: 1,
            });

            if (
                result.messages?.[0]?.text !== undefined &&
                result.messages?.[0]?.user !== undefined
            ) {
                await client.reactions.add({
                    channel: event.item.channel,
                    timestamp: event.item.ts,
                    name: "quoted-check",
                });
                
                const username = await client.users.info({
                    user: result.messages[0].user,
                });
                const db = getDatabase(fire_app);
                const q_ref = push(ref(db, "quotes"));
                set(q_ref, {
                    sender: username.user?.profile?.display_name ?? "Unknown",
                    message: result.messages?.[0]?.text,
                });
            }
        }
    });

    await app.start(process.env.PORT || 3000);
    app.logger.info("Quotebot service running");
})();
