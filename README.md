# Programme-Office

## SharePoint live updates

Yes, this dashboard can be linked to SharePoint for live updates.

1. Expose a JSON endpoint from SharePoint (or Power Automate) that returns:

```json
{
	"programmes": [],
	"milestones": [],
	"calendarEvents": []
}
```

2. Set these values in your `.env` file:

```bash
VITE_SHAREPOINT_DATA_URL=<your-sharepoint-json-endpoint>
VITE_SHAREPOINT_REFRESH_MS=60000
```

3. Start the app. It will poll SharePoint and refresh automatically.

If the SharePoint endpoint is unavailable, the app falls back to mock data so the UI still works.