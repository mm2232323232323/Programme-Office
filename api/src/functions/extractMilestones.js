import { app } from '@azure/functions'

const { OpenAIClient, AzureKeyCredential } = await import('@azure/openai')

function getOpenAIClient() {
  const endpoint = process.env.AZURE_OPENAI_ENDPOINT
  const apiKey = process.env.AZURE_OPENAI_KEY
  const deploymentId = process.env.AZURE_OPENAI_DEPLOYMENT_ID

  if (!endpoint || !apiKey || !deploymentId) {
    throw new Error('Azure OpenAI environment variables are not configured.')
  }

  return new OpenAIClient(endpoint, new AzureKeyCredential(apiKey))
}

app.http('extractMilestones', {
  methods: ['POST'],
  authLevel: 'anonymous',
  route: 'extract-milestones',
  handler: async (req, context) => {
    try {
      const body = await req.json()
      const { fileContent, fileName, fileType } = body

      if (!fileContent) {
        return {
          status: 400,
          jsonBody: { error: 'File content is required' },
        }
      }

      // Decode base64 if needed
      let textContent = fileContent
      if (fileContent.includes('base64')) {
        const [, base64] = fileContent.split(',')
        textContent = Buffer.from(base64, 'base64').toString('utf-8')
      }

      // Truncate to reasonable length for processing
      const truncatedContent = textContent.substring(0, 8000)

      const client = getOpenAIClient()
      const deploymentId = process.env.AZURE_OPENAI_DEPLOYMENT_ID

      const response = await client.getChatCompletions(deploymentId, [
        {
          role: 'system',
          content: `You are an expert at extracting milestone information from documents. 
Extract all milestones from the provided document content and return them as a JSON array.
Each milestone should have: title, programmeName, dueDate (ISO format), status (upcoming/overdue/completed), priority (low/medium/high).
If any field is missing, use reasonable defaults. Return ONLY valid JSON array, no additional text.`,
        },
        {
          role: 'user',
          content: `Extract milestones from this document (${fileName}):\n\n${truncatedContent}`,
        },
      ])

      const content = response.choices[0]?.message?.content || '[]'

      // Parse the response
      let milestones = []
      try {
        const jsonMatch = content.match(/\[[\s\S]*\]/)
        if (jsonMatch) {
          milestones = JSON.parse(jsonMatch[0])
        }
      } catch (e) {
        context.log(`Failed to parse AI response: ${e.message}`)
        milestones = []
      }

      // Validate and normalize milestones
      const validMilestones = milestones
        .filter((m) => m.title)
        .map((m) => ({
          title: String(m.title).substring(0, 200),
          programmeName: String(m.programmeName || m.programme || 'Unknown').substring(0, 100),
          dueDate: m.dueDate || new Date().toISOString(),
          status: ['upcoming', 'overdue', 'completed'].includes(m.status) ? m.status : 'upcoming',
          priority: ['low', 'medium', 'high'].includes(m.priority) ? m.priority : 'medium',
        }))
        .slice(0, 20) // Limit to 20 milestones per upload

      return {
        status: 200,
        jsonBody: {
          success: true,
          fileName,
          milestonesExtracted: validMilestones.length,
          milestones: validMilestones,
        },
      }
    } catch (error) {
      context.log(`Error extracting milestones: ${error.message}`)
      return {
        status: 500,
        jsonBody: {
          error: 'Failed to extract milestones from document',
          details: error.message,
        },
      }
    }
  },
})
