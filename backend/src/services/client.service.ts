import prisma from '../lib/prisma'
import { logger } from '../utils/logger'

export class ClientService {
  async getAll(comptableId: string, search?: string, statut?: string, exercice?: string) {
    const where: any = { comptableId }

    if (search) {
      where.OR = [
        { raisonSociale: { contains: search, mode: 'insensitive' } },
        { ice: { contains: search } },
        { ville: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (statut && statut !== 'all') {
      where.statut = statut
    }

    if (exercice) {
      where.exerciceEnCours = exercice
    }

    return prisma.client.findMany({
      where,
      include: {
        _count: {
          select: {
            ecritures: true,
            factures: true,
            declarations: true,
          },
        },
      },
      orderBy: { dateModification: 'desc' },
    })
  }

  async getById(id: string) {
    const client = await prisma.client.findUnique({
      where: { id },
      include: {
        ecritures: {
          orderBy: { date: 'desc' },
          take: 50,
        },
        factures: {
          orderBy: { date: 'desc' },
          take: 20,
        },
        declarations: {
          orderBy: { dateEcheance: 'desc' },
          take: 20,
        },
      },
    })

    if (!client) {
      throw new Error('Client non trouvé')
    }

    return client
  }

  async create(data: any) {
    // Validate required fields
    const required = ['raisonSociale', 'ice', 'if', 'rc', 'cnss', 'patente', 'comptableId']
    for (const field of required) {
      if (!data[field]) {
        throw new Error(`Champ requis manquant: ${field}`)
      }
    }

    // Check if ICE already exists
    const existing = await prisma.client.findUnique({
      where: { ice: data.ice },
    })

    if (existing) {
      throw new Error('Un client avec cet ICE existe déjà')
    }

    const client = await prisma.client.create({
      data: {
        raisonSociale: data.raisonSociale,
        formeJuridique: data.formeJuridique,
        secteurActivite: data.secteurActivite,
        codeNAF: data.codeNAF || '',
        ice: data.ice,
        if: data.if,
        rc: data.rc,
        cnss: data.cnss,
        patente: data.patente,
        adresse: data.adresse || '',
        ville: data.ville || '',
        telephone: data.telephone || '',
        email: data.email || '',
        comptableId: data.comptableId,
        exerciceEnCours: data.exerciceEnCours || '2024',
      },
    })

    logger.info(`New client created: ${client.raisonSociale}`)
    return client
  }

  async update(id: string, data: any) {
    const client = await prisma.client.findUnique({ where: { id } })
    
    if (!client) {
      throw new Error('Client non trouvé')
    }

    return prisma.client.update({
      where: { id },
      data,
    })
  }

  async delete(id: string) {
    const client = await prisma.client.findUnique({ where: { id } })
    
    if (!client) {
      throw new Error('Client non trouvé')
    }

    // Cascade delete will handle related records
    await prisma.client.delete({ where: { id } })
    logger.info(`Client deleted: ${client.raisonSociale}`)
  }

  async importCSV(buffer: Buffer) {
    // TODO: Implement CSV parsing with xlsx library
    // This is a placeholder for CSV import functionality
    return { message: 'Import CSV - fonctionnalité à implémenter', count: 0 }
  }
}
