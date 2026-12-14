# CMS Content Creation Guide

This guide outlines how to create and manage content in the Strapi CMS for the Shuru Tech website.

## Table of Contents

- [Content Types](#content-types)
- [Creating a Blog Post](#creating-a-blog-post)
- [Creating a Case Study](#creating-a-case-study)
- [Creating an Event](#creating-an-event)
- [Creating a Video](#creating-a-video)
- [Custom Table Format](#custom-table-format)
- [Content Guidelines](#content-guidelines)

---

## Content Types

The CMS supports four types of insights:

1. **Blog** - Articles and thought leadership content
2. **Case Study** - Client project showcases
3. **Event** - Conferences, webinars, and meetups
4. **Video** - Video content and recordings

---

# Creating a Blog Post

### Required Fields

- **Title**: Blog post title (will be displayed as main heading)
- **Slug**: URL-friendly version (e.g., `my-blog-post`)
- **Type**: Select `blog`
- **Content**: Rich text content using Strapi's blocks editor
- **Cover Image**: Featured image for the blog post
- **Insight Publish Date**: Publication date
- **isReady**: This flag has to be true for any blog to be shown on the insights page

### Optional Fields

- **Author**: Select from author list (defaults to "Shuru" if not specified)
- **Author Title**: Job title or role (e.g., "Senior Engineer", "Product Manager")
- **SEO Meta Title**: Custom title for search engines
- **SEO Meta Description**: Custom description for search engines

### Steps

1. Navigate to **Content Manager** → **Insights**
2. Click **Create New Entry**
3. Fill in all required fields
4. Set **Type** to `blog`
5. Upload a cover image
6. Write your content using the rich text editor
7. Toggle **Is Ready** to ON when ready to publish
8. Click **Save** and then **Publish**

### Notes

- **Leave Empty**: `clientName`, `clientDescription`, `eventStartDate`, `eventEndDate`, `redirect_url`, and `priority` should be left empty for blog posts
- These fields are only used for other content types

---

# Creating a Case Study

### Required Fields

- **Title**: Case study title
- **Slug**: URL-friendly version
- **Type**: Select `case_study`
- **Content**: Detailed project description
- **Cover Image**: Project hero image
- **Client Name**: Name of the client/company
- **Client Description**: Brief description of the client

### Optional Fields

- **Priority**: Number for ordering (1-6 for featured layout on Home page)
- **Author**: Author information
- **Is Ready**: Toggle to control if the content has a case study or not, if set as false, the card will be shown but without a case study button.

### Case Study Specific Features

- **Metadata Cards**: Displays category, date, and author in a card layout
- **Featured Projects**: Set priority 1-6 for masonry layout on Home page
- **Client Information**: Shows client name and description prominently

### Steps

1. Navigate to **Content Manager** → **Insights**
2. Click **Create New Entry**
3. Fill in required fields
4. Set **Type** to `case_study`
5. Add **Client Name** and **Client Description**
6. Set **Priority** (1-6) if you want it featured on the Home page and remove one other entry to maintain the top 6 featured projects
7. Upload cover image
8. Write detailed project content
9. Toggle **Is Ready** to ON
10. Click **Save** and **Publish**

### Notes

- **Required for Case Studies**: `clientName` and `clientDescription` must be filled in
- **Priority System (1-6)**: Used to set the top 6 case studies displayed on the home page
  - ⚠️ **Important**: The home page uses an irregular masonry layout, so images must be in specific ratios
  - **Always double-check image dimensions** when setting priority for a case study
  - Featured case studies (priority 1-6) will appear in the masonry layout on `/work` page
- **Draft State Behavior**: If `isReady` is FALSE:
  - Case study will **NOT** be shown on the insights page
  - Case study **WILL** be shown on the work page as a card
  - The card will **NOT** have a "Read Case Study" button/link
  - Use this to show client logos/names before the case study is ready
- **Leave Empty**: `eventStartDate`, `eventEndDate`, and `redirect_url` should be left empty for case studies

---

# Creating an Event

### Required Fields

- **Title**: Event name
- **Slug**: URL-friendly version
- **Type**: Select `event`
- **Event Start Date**: When the event begins
- **Redirect URL**: Link to event registration/details page

### Optional Fields

- **Event End Date**: When the event ends
- **Content**: Event description and details
- **Cover Image**: Event banner/poster
- **Is Ready**: Toggle to control visibility

### Event Behavior

- Events with a **Redirect URL** will automatically redirect users to that URL
- Events without redirect URL will display on the site like blog posts

### Steps

1. Navigate to **Content Manager** → **Insights**
2. Click **Create New Entry**
3. Fill in required fields
4. Set **Type** to `event`
5. Set **Event Start Date** (and optionally **Event End Date**)
6. Add **Redirect URL** (e.g., `https://eventbrite.com/your-event`)
7. Toggle **Is Ready** to ON
8. Click **Save** and **Publish**

### Notes

- **Required for Events**: `eventStartDate` and `redirect_url` should be filled in
- **Leave Empty**: `clientName`, `clientDescription`, and `priority` should be left empty for events

---

# Creating a Video

### Required Fields

- **Title**: Video title
- **Slug**: URL-friendly version
- **Type**: Select `video`
- **Redirect URL**: Link to video (YouTube, Vimeo, etc.)

### Optional Fields

- **Cover Image**: Video thumbnail
- **Content**: Video description and transcript
- **Insight Publish Date**: Publication date
- **Is Ready**: Toggle to control visibility

### Video Behavior

- Similar to events, videos with **Redirect URL** will automatically redirect users
- Videos without redirect URL can display embedded content on the site

### Steps

1. Navigate to **Content Manager** → **Insights**
2. Click **Create New Entry**
3. Fill in required fields
4. Set **Type** to `video`
5. Add **Redirect URL** (e.g., `https://youtube.com/watch?v=...`)
6. Upload a thumbnail image
7. Toggle **Is Ready** to ON
8. Click **Save** and **Publish**

### Notes

- **Required for Videos**: `redirect_url` should be filled in
- **Leave Empty**: `clientName`, `clientDescription`, `eventStartDate`, `eventEndDate`, and `priority` should be left empty for videos

---

## Custom Table Format

You can create custom tables in your content using a special format in code blocks.

### Syntax

```
<cms-custom-table>
<strong>Header 1</strong>|| <strong>Header 2</strong>|| <strong>Header 3</strong>|||
Data 1|| Data 2|| Data 3|||
Data 4|| Data 5|| Data 6|||
```

### Delimiters

- `||` - Separates columns (table cells)
- `|||` - Separates rows

### Features

- **Auto-detect headers**: First row with `<strong>` tags becomes table header
- **HTML support**: You can use basic HTML tags:
  - `<strong>` - Bold text
  - `<em>` - Italic text
  - `<code>` - Inline code
  - `<br>` - Line break
  - `<u>` - Underline
  - `<i>` - Italic
  - `<b>` - Bold
  - `<s>` - Strikethrough

### Example

```
<cms-custom-table>
<strong>Feature</strong>|| <strong>Status</strong>|| <strong>Priority</strong>|||
Authentication|| <em>Complete</em>|| High|||
Dashboard|| <code>In Progress</code>|| Medium|||
Reporting|| Not Started|| Low|||
```

This will render as a styled table with:

- Header row with yellow accent
- Hover effects on rows
- Responsive design for mobile
- HTML formatting within cells

---

## Content Guidelines

### Writing Content

1. **Use Headings**: Structure content with h2, h3, h4 for better readability
   - h1: 2.5rem (auto-generated from title)
   - h2: 2rem
   - h3: 1.5rem
   - h4-h6: 1rem

2. **Code Blocks**: Use syntax highlighting for code
   - Specify language for proper highlighting (e.g., javascript, python, rust)
   - Line numbers are automatically displayed

3. **Images**:
   - Upload images through the media library
   - Recommended size: 1600x900px for cover images
   - Use descriptive alt text

4. **Links**:
   - Internal links: Use relative paths (e.g., `/about`)
   - External links: Opens in new tab automatically
   - Anchor links: Use `#section-id` for page navigation

5. **Lists**: Use bullet points or numbered lists for better scanning

### SEO Best Practices

- **Title**: Keep under 60 characters
- **Meta Description**: 150-160 characters
- **Slug**: Use lowercase, hyphens, descriptive keywords
- **Images**: Always include alt text
- **Headings**: Use proper hierarchy (h2 → h3 → h4)

### Is Ready Flag

- **OFF**: Content is saved as draft, not visible on insights page but visible on work page without case study button
- **ON**: Content is live and visible to users
- Use drafts to prepare content before publishing

### Publishing Workflow

1. Create content with **Is Ready** OFF
2. Preview and review content
3. Add SEO metadata
4. Toggle **Is Ready** to ON
5. Click **Save** and **Publish**

---

## Filtering & Search

### Insight List Page (`/insights`)

- Displays all blogs, events, and videos (not case studies)
- Client-side search by title
- Filter by category (All, Blogs, Events, Videos)
- Pagination with configurable items per page

### Work Page (`/work`)

- Displays case studies only
- Featured section shows priority 1-6 in masonry layout
- Remaining case studies in grid below

### Detail Pages

- URL format: `/insights/{type}/{slug}`
- Examples:
  - `/insights/blog/my-blog-post`
  - `/insights/case-study/client-project`
  - `/insights/event/tech-conference-2024`
  - `/insights/video/product-demo`

---

## Troubleshooting

### Content Not Showing

1. Check **Is Ready** flag is ON
2. Verify content is **Published** (not just saved)
3. Clear browser cache
4. Check console for errors

### Images Not Loading

1. Verify image is uploaded to media library
2. Check image file size (recommend < 2MB)
3. Ensure proper permissions in Strapi

### Table Not Rendering

1. Verify code block starts with `<cms-custom-table>`
2. Check delimiter usage (`||` for columns, `|||` for rows)
3. Ensure no extra spaces around delimiters
4. Verify HTML tags are properly closed

---

## Support

For technical issues or questions about the CMS, contact the development team.

**CMS Access**: Request credentials from admin
