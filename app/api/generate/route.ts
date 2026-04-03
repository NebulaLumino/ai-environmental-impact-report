import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { projectType, location, projectScale, environmentalMedia, regulatoryFramework } = body;

  if (!projectType) {
    return NextResponse.json({ error: 'Project type is required' }, { status: 400 });
  }

  const apiKey = process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  const prompt = `You are a senior environmental scientist and regulatory compliance expert. Generate a comprehensive environmental impact assessment:

**Project Type:** ${projectType}
**Location/State:** ${location || 'Not specified'}
**Project Scale:** ${projectScale || 'Medium-scale'}
**Environmental Media Affected:** ${environmentalMedia || 'Air, Water, Land'}
**Regulatory Framework:** ${regulatoryFramework || 'NEPA and standard federal/state environmental laws'}

Please generate:

1. **ENVIRONMENTAL IMPACT SUMMARY** — A comprehensive summary of the project's environmental impacts covering:
   - Air quality impacts (emissions, dust, greenhouse gases)
   - Water quality and hydrology (runoff, discharge, groundwater)
   - Soil and geology (disturbance, erosion, contamination risk)
   - Wildlife and biodiversity (habitat disruption, protected species)
   - Noise and visual impacts
   - Cumulative impacts with existing conditions

2. **MITIGATION MEASURES** — A detailed mitigation plan including:
   - Air quality mitigation measures
   - Water quality protection measures
   - Erosion and sediment control plan
   - Wildlife protection protocols
   - Noise reduction measures
   - Restoration and rehabilitation plans

3. **REGULATORY COMPLIANCE CHECKLIST** — A compliance checklist covering:
   - NEPA (National Environmental Policy Act) requirements
   - Clean Air Act / Clean Water Act compliance
   - Endangered Species Act (Section 7 consultation)
   - State environmental policy act requirements
   - State-specific permits required
   - Local zoning and land use approvals

4. **STAKEHOLDER CONCERNS** — An analysis of likely stakeholder concerns including:
   - Community concerns and how to address them
   - Agency review considerations
   - Environmental group opposition risks
   - Public comment period strategies

5. **RECOMMENDED MONITORING PLAN** — An environmental monitoring plan including:
   - Pre-construction baseline monitoring requirements
   - Construction-phase monitoring
   - Post-construction operational monitoring
   - Monitoring parameters and frequency
   - Reporting requirements and schedules

Format with clear headers, tables, and structured sections suitable for regulatory submission.`;

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 4500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `API error: ${response.status}` }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || 'No output generated.';

    return NextResponse.json({ result: content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: `Request failed: ${message}` }, { status: 500 });
  }
}
