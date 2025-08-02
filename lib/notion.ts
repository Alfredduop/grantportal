import { Client } from '@notionhq/client';

// Initialize Notion client
const notion = new Client({
  auth: 'YOUR_NOTION_INTEGRATION_TOKEN_HERE',
});

// Notion database ID from the URL provided
const PRIVATE_DATABASE_ID = '1e873010a4e98079a686fa143c465ae5';

export interface NotionGrantOpportunity {
  id: string;
  title: string;
  description: string;
  amount: string;
  deadline: string;
  eligibility: string;
  category: string;
  status: string;
  applicationLink?: string;
  requirements?: string[];
  contact?: string;
}

// Fetch grant opportunities from private Notion database
export async function getGrantOpportunities(hasAccess: boolean = false): Promise<NotionGrantOpportunity[]> {
  if (!hasAccess) {
    // Return limited/sample data for free tier users
    return [
      {
        id: 'sample-1',
        title: 'Community Development Grant (Sample)',
        description: 'Upgrade to Premium to see full grant details and access our complete database.',
        amount: 'Upgrade to see amount',
        deadline: 'Premium Access Required',
        eligibility: 'Full details available with Premium subscription',
        category: 'Community',
        status: 'Limited Preview',
      },
      {
        id: 'sample-2',
        title: 'Innovation Fund (Sample)',
        description: 'This is a sample listing. Premium members get access to 200+ active grants.',
        amount: 'Upgrade to see amount',
        deadline: 'Premium Access Required',
        eligibility: 'Full details available with Premium subscription',
        category: 'Innovation',
        status: 'Limited Preview',
      },
    ];
  }

  try {
    const response = await notion.databases.query({
      database_id: PRIVATE_DATABASE_ID,
      filter: {
        property: 'Status',
        select: {
          equals: 'Active',
        },
      },
      sorts: [
        {
          property: 'Deadline',
          direction: 'ascending',
        },
      ],
    });

    return response.results.map((page: any) => ({
      id: page.id,
      title: page.properties.Title?.title?.[0]?.plain_text || 'Untitled',
      description: page.properties.Description?.rich_text?.[0]?.plain_text || '',
      amount: page.properties.Amount?.rich_text?.[0]?.plain_text || 'Not specified',
      deadline: page.properties.Deadline?.date?.start || 'Not specified',
      eligibility: page.properties.Eligibility?.rich_text?.[0]?.plain_text || '',
      category: page.properties.Category?.select?.name || 'General',
      status: page.properties.Status?.select?.name || 'Unknown',
      applicationLink: page.properties['Application Link']?.url || '',
      requirements: page.properties.Requirements?.multi_select?.map((req: any) => req.name) || [],
      contact: page.properties.Contact?.email || '',
    }));
  } catch (error) {
    console.error('Error fetching Notion database:', error);
    return [];
  }
}

// Search grants by category or keywords
export async function searchGrantOpportunities(query: string, hasAccess: boolean = false): Promise<NotionGrantOpportunity[]> {
  if (!hasAccess) {
    return getGrantOpportunities(false);
  }

  try {
    const response = await notion.databases.query({
      database_id: PRIVATE_DATABASE_ID,
      filter: {
        and: [
          {
            property: 'Status',
            select: {
              equals: 'Active',
            },
          },
          {
            or: [
              {
                property: 'Title',
                title: {
                  contains: query,
                },
              },
              {
                property: 'Category',
                select: {
                  equals: query,
                },
              },
              {
                property: 'Description',
                rich_text: {
                  contains: query,
                },
              },
            ],
          },
        ],
      },
    });

    return response.results.map((page: any) => ({
      id: page.id,
      title: page.properties.Title?.title?.[0]?.plain_text || 'Untitled',
      description: page.properties.Description?.rich_text?.[0]?.plain_text || '',
      amount: page.properties.Amount?.rich_text?.[0]?.plain_text || 'Not specified',
      deadline: page.properties.Deadline?.date?.start || 'Not specified',
      eligibility: page.properties.Eligibility?.rich_text?.[0]?.plain_text || '',
      category: page.properties.Category?.select?.name || 'General',
      status: page.properties.Status?.select?.name || 'Unknown',
      applicationLink: page.properties['Application Link']?.url || '',
      requirements: page.properties.Requirements?.multi_select?.map((req: any) => req.name) || [],
      contact: page.properties.Contact?.email || '',
    }));
  } catch (error) {
    console.error('Error searching Notion database:', error);
    return [];
  }
}

// Get grant categories for filtering
export async function getGrantCategories(hasAccess: boolean = false): Promise<string[]> {
  if (!hasAccess) {
    return ['Community', 'Innovation', 'Education', 'Environment'];
  }

  try {
    const response = await notion.databases.retrieve({
      database_id: PRIVATE_DATABASE_ID,
    });

    const categoryProperty = response.properties.Category as any;
    return categoryProperty?.select?.options?.map((option: any) => option.name) || [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}