import { Request, Response } from 'express'
import { ClientService } from '../services/client.service'
import { AuthRequest } from '../middleware/auth.middleware'

export class ClientController {
  private service = new ClientService()

  async getAll(req: AuthRequest, res: Response) {
    try {
      const { search, statut, exercice } = req.query
      const clients = await this.service.getAll(
        req.user!.id,
        search as string,
        statut as string,
        exercice as string
      )
      res.json(clients)
    } catch (error: any) {
      res.status(400).json({ message: error.message })
    }
  }

  async getById(req: AuthRequest, res: Response) {
    try {
      const client = await this.service.getById(req.params.id)
      res.json(client)
    } catch (error: any) {
      res.status(404).json({ message: error.message })
    }
  }

  async create(req: AuthRequest, res: Response) {
    try {
      const client = await this.service.create(req.body)
      res.status(201).json(client)
    } catch (error: any) {
      res.status(400).json({ message: error.message })
    }
  }

  async update(req: AuthRequest, res: Response) {
    try {
      const client = await this.service.update(req.params.id, req.body)
      res.json(client)
    } catch (error: any) {
      res.status(400).json({ message: error.message })
    }
  }

  async delete(req: AuthRequest, res: Response) {
    try {
      await this.service.delete(req.params.id)
      res.json({ message: 'Client supprimé avec succès' })
    } catch (error: any) {
      res.status(400).json({ message: error.message })
    }
  }

  async importCSV(req: AuthRequest, res: Response) {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'Fichier requis' })
      }
      const result = await this.service.importCSV(req.file.buffer)
      res.json(result)
    } catch (error: any) {
      res.status(400).json({ message: error.message })
    }
  }
}
