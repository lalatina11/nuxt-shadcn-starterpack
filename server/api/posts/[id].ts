import {db} from "~~/server/db";
import {postsTable} from "~~/server/db/schema";
import {eq} from "drizzle-orm";

export default defineEventHandler(async (event) => {
    const method = event.method;
    const id = getRouterParam(event, 'id')

    if (method === "GET") {
        try {
            if (!id || !+id) {
                throw new Error(`Invalid id!`)
            }
            const [posts] = await db.select().from(postsTable).where(eq(postsTable.id, +id));
            if(!posts){
                throw new Error(`Post Not Found!`)
            }
            event.node.res.statusCode = 200;
            return {error: false, data: posts, message: "OK"}
        } catch (error) {
            return {error: true, data: null, message: (error as Error).message}
        }
    }
})