import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import {prisma} from "./prisma.ts";


export const auth = betterAuth({
    emailAndPassword:{
        enabled:true,
    },
    trustedOrigins:["http://localhost:3000"],
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
});