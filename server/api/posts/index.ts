import {db} from "~~/server/db";
import {postsTable} from "~~/server/db/schema";
import {eq} from "drizzle-orm";

export default defineEventHandler(async (event) => {
    const method = event.method;
    if (method === "GET") {
        const posts = await db.select().from(postsTable);
        event.node.res.statusCode = 200;
        return {error: false, data: posts, message: "OK"}
    }
})