import { prismaAdapter } from "@better-auth/prisma-adapter";
import { betterAuth } from "better-auth";
import { prisma } from "./prisma";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: 'postgresql'
    }),
    user: {
        additionalFields: {
            organizationOid: {
                type: "number",
                required: false,
                input: false
            },

        }
    },
    emailAndPassword: { enabled: true, autoSignIn: false },
    plugins: [nextCookies()],
    databaseHooks: {
        user: {
            create: {
                after: async (user) => {

                    // TODO: fix this, make a table for invitation to generate a invite link for users in an organization
                    if (user.organizationOid) {
                        const addToExistingOrg = await prisma.$transaction(async (ctx) => {
                            const existingOrg = await ctx.organization.findFirst({ where: { oid: user.organizationOid as number } });
                            const newUser = await ctx.user.update({ where: { id: user.id }, data: { organizationOid: existingOrg?.oid } })
                        })
                        return
                    }
                    const newOrgOwner = await prisma.$transaction(async (ctx) => {
                        const newOrg = await ctx.organization.create({ data: { org_name: `${user.name}'s organization` } });
                        // attach user's d
                        const attachOrg = await ctx.user.update({
                            where: { id: user.id },
                            data: {
                                organizationOid: newOrg.oid
                            }
                        })
                    })
                }
            },

        }
    }
})  