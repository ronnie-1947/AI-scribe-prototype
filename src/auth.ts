import Credentials from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import { PrismaAdapter } from '@auth/prisma-adapter'
import NextAuth, { CredentialsSignin } from 'next-auth'
import { db } from './db'
import { comparePassword } from '@/lib/bcrypt'
import z from 'zod'
import { getUserByEmail } from '@/actions/user'
import { authConfig } from '@/auth-config'

class InvalidLoginError extends CredentialsSignin {
  code = 'Invalid email or password'
}

//===== ZOD user schema for validation =====//
export const credentialSchema = z.object({
  name: z.string().min(2, { message: 'Try a longer name' }).optional(),
  email: z.string().email(),
  password: z
    .string()
    .min(11)
    .regex(/^([A-Za-z0-9!@#$%^&*()\-_=+{};:,<.>]{12,100}$)/, {
      message: 'Must be at least 12 characters, a mix of uppercase and lowercase letters, and symbols'
    }),
  confirmPassword: z
    .string()
    .min(11)
    .regex(/^([A-Za-z0-9!@#$%^&*()\-_=+{};:,<.>]{12,100}$)/, {
      message: 'Must be at least 12 characters, a mix of uppercase and lowercase letters, and symbols'
    })
    .optional()
})
// ===== ===== ===== ===== ===== =====

export const {
  auth,
  signIn,
  signOut,
  handlers: { GET, POST }
} = NextAuth({
  ...authConfig,
  session: { strategy: 'jwt'},
  adapter: PrismaAdapter(db),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      // Google verifies emails, so linking a Google sign-in to an existing
      // credentials account with the same address is safe here
      allowDangerousEmailAccountLinking: true,
      authorization: {
        params: {
          prompt: 'consent',
          access_type: 'offline',
          response_type: 'code'
        }
      }
    }),

    Credentials({
      type: 'credentials',
      credentials: {
        email: {},
        password: {}
      },

      authorize: async (credentials) => {

        if (!credentials || !credentials.password) return null

        const parsedCredentials = credentialSchema.safeParse(credentials)

        if (parsedCredentials.error || !parsedCredentials.success) {
          throw new InvalidLoginError()
        }

        const { email, password } = parsedCredentials.data

        // logic to verify if user exists
        const user = await getUserByEmail(email)
        if (!user || !user?.password) {
          throw new InvalidLoginError()
        }

        const verifyPassword = comparePassword(password, user.password)
        if (verifyPassword) return user
        else {
          throw new InvalidLoginError()
        }
      }
    })
  ]
})
