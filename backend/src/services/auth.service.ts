import bcrypt from 'bcrypt'
import jwt, { SignOptions } from 'jsonwebtoken'
import { Role } from '@prisma/client'
import prisma from '../lib/prisma'
import { logger } from '../utils/logger'

export class AuthService {
  async login(email: string, password: string) {
    const user = await prisma.utilisateur.findUnique({ where: { email } })
    
    if (!user) {
      throw new Error('Email ou mot de passe incorrect')
    }

    const isValidPassword = await bcrypt.compare(password, user.password)
    
    if (!isValidPassword) {
      throw new Error('Email ou mot de passe incorrect')
    }

    const signOptions: SignOptions = {
      expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as any
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET!,
      signOptions
    )

    logger.info(`User logged in: ${email}`)

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        nom: user.nom,
        prenom: user.prenom,
        role: user.role,
      },
    }
  }

  async register(userData: {
    email: string
    password: string
    nom: string
    prenom: string
    role?: string
    cabinetId?: string
  }) {
    const existingUser = await prisma.utilisateur.findUnique({
      where: { email: userData.email },
    })

    if (existingUser) {
      throw new Error('Un utilisateur avec cet email existe déjà')
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10)

    const user = await prisma.utilisateur.create({
      data: {
        email: userData.email,
        password: hashedPassword,
        nom: userData.nom,
        prenom: userData.prenom,
        role: (userData.role as Role) || Role.COMPTABLE,
        cabinetId: userData.cabinetId,
      },
    })

    logger.info(`New user registered: ${userData.email}`)

    return {
      id: user.id,
      email: user.email,
      nom: user.nom,
      prenom: user.prenom,
      role: user.role,
    }
  }

  async getUserById(id: string) {
    const user = await prisma.utilisateur.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        nom: true,
        prenom: true,
        role: true,
        cabinetId: true,
        dateCreation: true,
      },
    })

    if (!user) {
      throw new Error('Utilisateur non trouvé')
    }

    return user
  }
}
