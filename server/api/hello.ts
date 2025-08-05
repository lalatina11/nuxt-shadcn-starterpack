export  default defineEventHandler(async (event) => {
    const method=event.method;
    if(method === 'GET'){
        event.node.res.statusCode=202;
        return {error:false,data:"you did it!",message:"OK"}
    }
})