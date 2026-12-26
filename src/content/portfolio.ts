import dataModelFactSales from "@/assets/projects/data-model-fact-sales.png";
import dataModelSource from "@/assets/projects/data-model-source-tables.png";
import dataModelUnpivot from "@/assets/projects/data-model-unpivot.png";
import esgDashboard from "@/assets/projects/esg-dashboard.png";
import motorLocation from "@/assets/projects/motor-theft-location.png";
import motorOverview from "@/assets/projects/motor-theft-overview.png";
import motorVehicles from "@/assets/projects/motor-theft-vehicles.png";

// All copy for the sections below the hero lives here.
// Anything in [square brackets] is a placeholder: replace it with real details or delete it.
// Don't add projects, employers, numbers or testimonials that aren't real.

export const about = {
  heading: "About me",
  tagline: "The pattern under the noise",
  paragraphs: [
    "My interest in data started in my father's pharmaceutical business, where I kept stock records and invoices during school holidays. Those records could show what was selling, what needed restocking and where things were off.",
    "Wanting those answers took me from Business Management into data analytics. Today I use Excel, SQL and Power BI to find what matters in the data and what to do about it.",
  ],
  facts: [
    { term: "Based in", detail: "Nigeria" },
    { term: "Works with", detail: "Excel, SQL (MySQL), Power BI" },
    { term: "Studied", detail: "Business Management" },
  ],
  sceneHint: "Move across the grid to find the trend",
};

// Order matches the 3D stack from the bottom up: 0 data, 1 analysis, 2 storytelling.
// Taken from Esther's technical skills list.
export const skills = {
  heading: "Skills",
  tagline: "Three layers of the job",
  intro: "Get the data right, find what it says, then make it easy to act on.",
  groups: [
    {
      name: "Data",
      summary:
        "Query, clean and model data so the numbers hold up: extraction, validation and quality checks, then star schemas built from fact and dimension tables.",
      tools: ["SQL", "MySQL Workbench", "Power Query", "Excel", "Dimensional modelling"],
    },
    {
      name: "Analysis",
      summary:
        "Explore the data for trends and patterns and find what's driving performance, from customer churn to sales.",
      tools: ["Exploratory data analysis", "Multi-table SQL", "Excel PivotTables", "Churn analysis", "Sales analysis"],
    },
    {
      name: "Storytelling",
      summary: "Turn findings into interactive dashboards, KPIs and reports that people can act on.",
      tools: ["Power BI", "DAX", "KPI development", "Excel charts"],
    },
  ],
  sceneHint: "Hover or tap a layer",
};

// Each project names its 3D panel: "Bar chart", "Trend line", "Donut chart" or "Heatmap" (one project per panel).
// Every figure below is taken from Esther's own project decks. Don't add numbers that aren't in them.
export const projects = {
  heading: "Projects",
  tagline: "Selected work",
  intro: "Pick a project to see the question, how I answered it and what came of it.",
  items: [
    {
      panel: "Bar chart",
      title: "Motor theft in New Zealand",
      tab: "Motor theft", // shorter label for the tab button
      problem:
        "4,553 vehicle thefts in six months, with no clear view of where they cluster or which vehicles are targeted.",
      approach:
        "Cleaned the records in Power Query, then built a three-page Power BI report on the trend, location risk and vehicle types.",
      result:
        "Auckland had the most thefts (1,638), but Gisborne the highest risk for its size: 33.8 per 10,000 people.",
      tools: ["Power BI", "Power Query"],
      dashboards: [
        { label: "Overview", image: motorOverview, alt: "Power BI overview page: monthly theft trend peaking in March 2022, thefts by day and month, and share of thefts by region" },
        { label: "Location risk", image: motorLocation, alt: "Power BI location page: thefts by region, theft rate per 10,000 people and theft density" },
        { label: "Vehicles", image: motorVehicles, alt: "Power BI vehicle page: most stolen makes and types, and standard versus luxury vehicles" },
      ],
      // Original files in /public/projects. To offer a PDF instead, add it there and change href and format.
      files: [
        { label: "Slides", format: "PowerPoint, 3.1 MB", href: "/projects/esther-nnakire-motor-theft-slides.pptx" },
      ],
    },
    {
      panel: "Trend line",
      title: "ESG and financial performance",
      tab: "ESG scores",
      problem:
        "Do companies with better ESG (environmental, social and governance) scores perform better financially?",
      approach:
        "Cleaned company ESG and financial data from 2015 to 2025, then built an Excel dashboard with PivotCharts and slicers.",
      result:
        "Not in growth: ESG scores rose from about 51 to 58 over the decade, while revenue growth stayed flat at around 5%.",
      tools: ["Excel", "PivotTables", "PivotCharts", "Slicers"],
      dashboards: [
        { label: "Dashboard", image: esgDashboard, alt: "Excel dashboard: KPI cards, slicers for year, region and industry, and seven charts comparing ESG scores with financial results" },
      ],
      files: [
        { label: "Slides", format: "PowerPoint, 0.4 MB", href: "/projects/esther-nnakire-esg-slides.pptx" },
        { label: "Workbook", format: "Excel, 8 MB", href: "/projects/esther-nnakire-esg-workbook.xlsx" },
      ],
    },
    {
      // The grid panel suits a model built from many tables; the donut panel stays unused
      panel: "Heatmap",
      title: "Sales data model in Power BI",
      tab: "Data model",
      problem:
        "23 raw tables covering customers, orders, payments, inventory and campaigns, with no structure that could give safe totals.",
      approach:
        "In a guided project by Data with Baraa, built a star schema with a DAX date table, measures and regional row-level security.",
      result:
        "6 dimension and 6 fact tables. Checking totals caught a lookup that inflated sales by about 27,500; removing duplicates fixed it.",
      tools: ["Power BI", "Power Query", "DAX", "Row-level security"],
      dashboards: [
        { label: "Source tables", image: dataModelSource, alt: "Power BI model view of the 23 raw source tables before modelling, including orders, invoices, payments and customers" },
        { label: "Sales fact", image: dataModelFactSales, alt: "Power Query fact_sales table with customer, product, flag and shipping and billing city keys, and the merge steps used to build it" },
        { label: "Unpivot", image: dataModelUnpivot, alt: "Power Query fact_inventory table after unpivoting monthly columns into product, month and value rows" },
      ],
      files: [
        { label: "Write-up", format: "Word, 7.2 MB", href: "/projects/esther-nnakire-data-model-write-up.docx" },
        { label: "Power BI file", format: "PBIX, 0.4 MB", href: "/projects/esther-nnakire-data-model.pbix" },
      ],
    },
  ],
  sceneHint: "Hover or tap a panel",
};

// A real sequence, so it's shown numbered. Edit each step to describe how you actually work.
export const processFlow = {
  heading: "Process",
  tagline: "From question to answer",
  intro: "Messy data goes in at the top. Something a team can use comes out the other end.",
  steps: [
    {
      name: "Collect",
      detail: "Find data that answers the question.",
    },
    {
      name: "Clean",
      detail: "Fix types, gaps and duplicates.",
    },
    {
      name: "Analyse",
      detail: "Test until the pattern is clear.",
    },
    {
      name: "Present",
      detail: "Shape the dashboard to the decision.",
    },
  ],
  sceneHint: "Hover to speed it up, tap for a surge",
};

// Used by the hero, the Contact section and the footer.
export const contactLinks = [
  { label: "Email", value: "ennakire@gmail.com", href: "mailto:ennakire@gmail.com" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/esther-nnakire-007839274",
    href: "https://www.linkedin.com/in/esther-nnakire-007839274",
  },
  { label: "Phone", value: "+234 708 188 5073", href: "tel:+2347081885073" },
  { label: "WhatsApp", value: "+234 708 188 5073", href: "https://wa.me/2347081885073" },
  // Add GitHub and a CV download here once they're ready, e.g.
  // { label: "GitHub", value: "github.com/username", href: "https://github.com/username" },
  // { label: "CV", value: "Download as PDF", href: "/esther-nnakire-cv.pdf" }, // file in /public
];

export const contact = {
  heading: "Contact",
  tagline: "Hiring a data analyst?",
  intro:
    "Happy to talk about a role, a project or a dataset that needs a second look.",
  sceneHint: "Hover a link or tap the envelope",
};
