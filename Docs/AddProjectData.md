# Add a New Project

To add a new project, follow these four simple steps: copy an existing project, add your project data, import it into the main index, and add its ID to the `workIndex` file.

### 1. Copy Project

Duplicate an existing project file from the appropriate category and place it in the correct folder:

- `/projects/personal`
- `/projects/company`
- `/projects/research`

### 2. Add Data

Open the copied project file and update the following details:

- **title:** Project title
- **description:** A brief summary
- **technologies:** Key technologies used (e.g., React, Node.js)
- **link:** A URL to the live project or repository
- **challengesFaced:** Difficulties encountered during development
- **lessonsLearned:** Key takeaways from the project

Set the **project type** to `personal`, `company`, or `research`.

Next, assign a **unique ID** based on the project type:

- **Personal:** `p-001`, `p-002`, ...
- **Company:** `cp-001`, `cp-002`, ...
- **Research:** `r-001`, `r-002`, ...

### 3. Import Project

Import the new project file into your main index file to ensure it's included in the application.

### 4. Add to Work Index

Finally, manually add the new project's unique ID to the `workIndex` file. This controls the display order of your projects.

**Important:** If a project ID is missing from `workIndex.tsx` projectIds variable, the project will not be displayed.
