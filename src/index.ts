import express from 'express'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()

app.use(express.json())

// buscar todas as tarefas
app.get('/tasks', async (req, res) => {
  const tasks = await prisma.task.findMany()
  res.json(tasks)
})

// criar tarefa
app.post('/tasks', async (req, res) => {
  const { title } = req.body
  const task = await prisma.task.create({
    data: { title }
  })
  res.json(task)
})

// atualizar tarefa
app.patch('/tasks/:id', async (req, res) => {
  const { id } = req.params
  const { done } = req.body
  const task = await prisma.task.update({
    where: { id: Number(id) },
    data: { done }
  })
  res.json(task)
})

// deletar tarefa
app.delete('/tasks/:id', async (req, res) => {
  const { id } = req.params
  await prisma.task.delete({
    where: { id: Number(id) }
  })
  res.json({ message: 'Tarefa deletada!' })
})

app.listen(3333, () => {
  console.log('Servidor rodando na porta 3333')
})