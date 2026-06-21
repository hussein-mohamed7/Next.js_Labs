import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export default NextAuth({
    providers: [
        CredentialsProvider({
        credentials: {},

        async authorize(credentials) {
            if (
            credentials.email === "admin@test.com" &&
            credentials.password === "123456"
            ) {
            return {
                id: 1,
                name: "Admin",
            };
            }

            return null;
        },
        }),
    ],
});