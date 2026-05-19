import { app } from '@azure/functions'
import { CosmosClient } from '@azure/cosmos'

function getPrincipal(req) {
  const encoded = req.headers.get('x-ms-client-principal')
  if (!encoded) return null

  try {
    const decoded = Buffer.from(encoded, 'base64').toString('utf8')
    return JSON.parse(decoded)
  } catch {
    return null
  }
}

function getCosmosContainer() {
  const connectionString = process.env.COSMOS_DB_CONNECTION_STRING
  const databaseId = process.env.COSMOS_DB_DATABASE
  const containerId = process.env.COSMOS_DB_CONTAINER

  if (!connectionString || !databaseId || !containerId) {
    throw new Error('Cosmos DB environment variables are not configured.')
  }

  const client = new CosmosClient(connectionString)
  return client.database(databaseId).container(containerId)
}

app.http('programmes', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  route: 'programmes',
  handler: async (req, context) => {
    const principal = getPrincipal(req)
    if (!principal) {
      return {
        status: 401,
        jsonBody: { message: 'Not authenticated. Sign in via Entra ID first.' },
      }
    }

    const container = getCosmosContainer()

    if (req.method === 'GET') {
      const query = {
        query: 'SELECT * FROM c ORDER BY c.name',
      }
      const { resources } = await container.items.query(query).fetchAll()
      return {
        status: 200,
        jsonBody: resources,
      }
    }

    const body = await req.json()
    const item = {
      id: body.id || crypto.randomUUID(),
      name: body.name,
      owner: body.owner,
      status: body.status,
      estimatedSavings: body.estimatedSavings ?? null,
      createdBy: principal.userDetails,
      createdAt: new Date().toISOString(),
    }

    const { resource } = await container.items.create(item)
    return {
      status: 201,
      jsonBody: resource,
    }
  },
})
