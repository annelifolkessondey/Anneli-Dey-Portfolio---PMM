

import { Project, Skill, ProjectContentType } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Product Feature Content',
    thumbnail: `https://i.imgur.com/kWolDDl.png`,
    description: "Content for Spring 2025 Feature Launch Initiative designed to translate technical features into user-centric value propositions that improved product engagement, adoption, and activation across all user segments.",
    detailedDescription: "Content for Spring 2025 Feature Launch Initiative designed to translate technical features into user-centric value propositions that improved product engagement, adoption, and activation across all user segments.",
    tags: ['Product Marketing', 'Value Messaging', 'Product Storytelling'],
    content: [
      {
        category: 'Product Education Videos',
        type: ProjectContentType.VIDEO,
        title: "Organization Workspaces",
        url: "https://vimeo.com/1073741754",
        thumbnail: "https://picsum.photos/seed/vid-org-workspaces/800/600"
      },
      {
        category: 'Product Education Videos',
        type: ProjectContentType.VIDEO,
        title: "Graphing Data Import",
        url: "https://vimeo.com/1073949346",
        thumbnail: "https://picsum.photos/seed/vid-graphing/800/600"
      },
      {
        category: 'Product Education Videos',
        type: ProjectContentType.VIDEO,
        title: "New Editor UI Experience",
        url: "https://vimeo.com/1072269851",
        thumbnail: "https://i.imgur.com/FwpLCAV.png"
      },
       {
        category: 'Product Education Videos',
        type: ProjectContentType.VIDEO,
        title: "Exporting to PowerPoint",
        url: "https://vimeo.com/1135115319",
        thumbnail: "https://picsum.photos/seed/vid-powerpoint/800/600"
      },
      {
        category: 'Written Product Feature Guides',
        type: ProjectContentType.IMAGE,
        title: "New Editor UI Experience",
        url: "https://i.imgur.com/FwpLCAV.png",
        thumbnail: "https://i.imgur.com/FwpLCAV.png"
      },
      {
        category: 'Written Product Feature Guides',
        type: ProjectContentType.IMAGE,
        title: "Graphing & Analysis Tool",
        url: "https://i.imgur.com/gNABwkN.png",
        thumbnail: "https://i.imgur.com/gNABwkN.png"
      },
      {
        category: 'Written Product Feature Guides',
        type: ProjectContentType.IMAGE,
        title: "Organizational Workspaces",
        url: "https://i.imgur.com/Ecm7lKR.png",
        thumbnail: "https://i.imgur.com/Ecm7lKR.png"
      },
      {
        category: 'Written Product Feature Guides',
        type: ProjectContentType.IMAGE,
        title: "Graphing Data Import",
        url: "https://i.imgur.com/70YkbFa.png",
        thumbnail: "https://i.imgur.com/70YkbFa.png"
      },
    ]
  },
  {
    id: 3,
    title: 'Go-to-Market Enablement Content',
    thumbnail: `https://i.imgur.com/tuOwZBU.png`,
    description: "GTM enablement materials including customer-facing slide decks and feature demo GIFs designed to equip Sales and Customer Success teams with user-centric messaging and visual assets that accelerate product adoption.",
    detailedDescription: "GTM enablement materials including customer-facing slide decks and feature demo GIFs designed to equip Sales and Customer Success teams with user-centric messaging and visual assets that accelerate product adoption.",
    tags: ['GTM Strategy', 'Sales Enablement', 'Go-to-Market Strategy'],
    content: [
      {
        category: 'Customer Facing Collateral',
        type: ProjectContentType.IMAGE,
        title: "New Editor UI Experience",
        url: "https://i.imgur.com/VumKQag.png",
        thumbnail: "https://i.imgur.com/VumKQag.png"
      },
      {
        category: 'Customer Facing Collateral',
        type: ProjectContentType.IMAGE,
        title: "Organization Workspaces",
        url: "https://i.imgur.com/9Xn1kyd.png",
        thumbnail: "https://i.imgur.com/9Xn1kyd.png"
      },
      {
        category: 'Customer Facing Collateral',
        type: ProjectContentType.IMAGE,
        title: "Graphing Data Import",
        url: "https://i.imgur.com/QzhgMZZ.png",
        thumbnail: "https://i.imgur.com/QzhgMZZ.png"
      },
      {
        category: 'Educational Product GIFs',
        type: ProjectContentType.VIDEO,
        title: "Graphing Data Import Workflow",
        url: "https://vimeo.com/1135183742",
        thumbnail: "https://picsum.photos/seed/vid-graphing-workflow/800/600"
      },
      {
        category: 'Educational Product GIFs',
        type: ProjectContentType.VIDEO,
        title: "PowerPoint Integration Workflow",
        url: "https://vimeo.com/1135184919",
        thumbnail: "https://picsum.photos/seed/vid-powerpoint-workflow/800/600"
      }
    ]
  }
];

export const SKILLS: { category: string; tools: Skill[] }[] = [
  {
    category: 'Design',
    tools: [
      { name: 'Figma' },
      { name: 'BioRender' },
      { name: 'Adobe Suite' },
      { name: 'Canva' },
      { name: 'Miro' },
      { name: 'Youtube' },
    ],
  },
  {
    category: 'AI',
    tools: [
      { name: 'Claude' },
      { name: 'OpenAI' },
      { name: 'Gemini' },
      { name: 'Descript AI' },
    ],
  },
  {
    category: 'Technical',
    tools: [
      { name: 'R Studio' },
      { name: 'CMS Tools' },
      { name: 'Webflow' },
    ],
  },
];