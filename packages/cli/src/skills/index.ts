import { AgentType } from '../agents';

export interface Skill {
    name: string;
    filename: string;
    content: string;
}

const LIGHTDASH_SEMANTIC_LAYER_SKILL: Skill = {
    name: 'Lightdash Semantic Layer',
    filename: 'lightdash-semantic-layer.md',
    content: `# Lightdash Semantic Layer

Build and manage your Lightdash semantic layer with dbt.

## Overview

This skill helps you define dimensions, metrics, and explores in your dbt project for Lightdash.

## Usage

Use this skill when you need to:
- Add dimensions to your dbt models
- Create metrics in your dbt YAML files
- Configure Lightdash explores
- Set up joins between models

## Dimensions

Add dimensions to your dbt model YAML files:

\`\`\`yaml
models:
  - name: orders
    columns:
      - name: order_id
        description: Unique order identifier
        meta:
          dimension:
            type: string
      - name: order_date
        description: Date the order was placed
        meta:
          dimension:
            type: date
\`\`\`

## Metrics

Define metrics in your dbt model YAML:

\`\`\`yaml
models:
  - name: orders
    meta:
      metrics:
        total_orders:
          type: count
          description: Total number of orders
        total_revenue:
          type: sum
          sql: amount
          description: Total revenue from orders
\`\`\`

## Explores

Configure explores in your lightdash.yml or model meta:

\`\`\`yaml
models:
  - name: orders
    meta:
      joins:
        - join: customers
          sql_on: "\${orders.customer_id} = \${customers.customer_id}"
\`\`\`

## Best Practices

1. Always add descriptions to your dimensions and metrics
2. Use meaningful names that business users will understand
3. Group related metrics together
4. Define base metrics before derived metrics
5. Keep joins simple and well-documented
`,
};

const LIGHTDASH_CHARTS_SKILL: Skill = {
    name: 'Lightdash Charts',
    filename: 'lightdash-charts.md',
    content: `# Lightdash Charts

Create and manage Lightdash charts and visualizations.

## Overview

This skill helps you create effective data visualizations in Lightdash.

## Chart Types

Lightdash supports various chart types:

- **Bar charts**: Compare categories
- **Line charts**: Show trends over time
- **Area charts**: Show volume over time
- **Pie charts**: Show proportions
- **Table**: Display raw data
- **Big number**: Highlight key metrics
- **Scatter plots**: Show relationships

## Creating Charts

Charts are created from saved queries that combine:
1. Selected dimensions (X-axis, grouping)
2. Selected metrics (Y-axis values)
3. Filters to narrow data
4. Sort order

## Chart Configuration

Each chart type has specific configuration options:

### Bar Chart
- Horizontal or vertical orientation
- Stacked or grouped bars
- Custom colors

### Line Chart
- Multiple series support
- Area fill option
- Markers on/off

### Table
- Column ordering
- Conditional formatting
- Totals and subtotals

## Best Practices

1. Choose the right chart type for your data
2. Use clear, descriptive titles
3. Add axis labels and legends
4. Keep visualizations simple and focused
5. Use consistent colors across dashboards
`,
};

const LIGHTDASH_DASHBOARDS_SKILL: Skill = {
    name: 'Lightdash Dashboards',
    filename: 'lightdash-dashboards.md',
    content: `# Lightdash Dashboards

Build and organize Lightdash dashboards.

## Overview

This skill helps you create effective dashboards in Lightdash.

## Dashboard Structure

A good dashboard includes:
- **Title**: Clear, descriptive name
- **Charts**: 4-8 visualizations max
- **Filters**: Interactive date/dimension filters
- **Layout**: Logical grouping of related metrics

## Creating Dashboards

1. Start with your key question or goal
2. Identify the metrics needed to answer it
3. Create individual charts for each metric
4. Combine charts into a dashboard
5. Add filters for interactivity

## Dashboard as Code

Export dashboards to YAML for version control:

\`\`\`yaml
dashboards:
  - name: sales-overview
    title: Sales Overview
    tiles:
      - type: saved_chart
        name: revenue-by-region
        x: 0
        y: 0
        width: 6
        height: 4
\`\`\`

## Best Practices

1. Tell a story with your dashboard
2. Put most important metrics at the top
3. Use consistent styling
4. Add descriptive text tiles for context
5. Test with different filter values
6. Keep loading times reasonable
`,
};

const LIGHTDASH_CLI_SKILL: Skill = {
    name: 'Lightdash CLI',
    filename: 'lightdash-cli.md',
    content: `# Lightdash CLI

Use the Lightdash CLI to manage your project.

## Overview

The Lightdash CLI provides commands to sync, preview, and deploy your Lightdash project.

## Commands

### Authentication

\`\`\`bash
# Login to Lightdash
lightdash login https://app.lightdash.cloud

# Check current user
lightdash whoami
\`\`\`

### Project Sync

\`\`\`bash
# Compile and sync your dbt project
lightdash dbt run

# Preview changes before syncing
lightdash preview

# Deploy to production
lightdash deploy
\`\`\`

### Development

\`\`\`bash
# Start local development server
lightdash start-preview

# Validate your project
lightdash validate
\`\`\`

## CI/CD Integration

Add to your GitHub Actions workflow:

\`\`\`yaml
- name: Deploy Lightdash
  run: |
    lightdash login \${{ secrets.LIGHTDASH_API_KEY }}
    lightdash deploy --project \${{ vars.LIGHTDASH_PROJECT }}
\`\`\`

## Best Practices

1. Use preview for testing changes
2. Set up CI/CD for automated deployments
3. Use project-specific API keys
4. Review changes before deploying
`,
};

export function getSkillsForAgent(agent: AgentType): Skill[] {
    return [
        LIGHTDASH_SEMANTIC_LAYER_SKILL,
        LIGHTDASH_CHARTS_SKILL,
        LIGHTDASH_DASHBOARDS_SKILL,
        LIGHTDASH_CLI_SKILL,
    ];
}
