# AI Use Declaration
Member 1

- Tool: Lovable (AI-powered platform).
- Purpose: Used to generate the initial Swap Shelf website, including the frontend structure, user interface, React components, and CSS styling. It also helped implement the main website pages and features based on my prompts and requirements.
- My contribution: I provided prompts, reviewed the generated code, tested the website, and made adjustments when needed.
  
## Member 2 – Home Page & Books
**Tool used:** Claude (Anthropic), Claude Sonnet 5.5
**Purpose:**
- Generated the first version of the Member 2 code: the mock books data, the BookCard and BookList components, and the Home page (React state, props, responsive grid CSS).
-  I reviewed these files, tested them in the browser, and I can explain and modify them.
  **Affected files:**
- src/data/books.js ,src/components/BookCard.jsx, src/components/BookCard.css,src/components/BookList.jsx,src/components/BookList.css, src/pages/Home.jsx, src/pages/Home.css
-  Authentication & Security
- Tool: Claude (Anthropic)
- Purpose: step-by-step code and explanations for authentication, sessions and authorization. I applied and tested the code.
- Files: server/models/user.js, server/routes/auth.js, server/middleware/requireAuth.js, server/server.js, src/services/authService.js, src/context/AuthContext.jsx, src/main.jsx, src/pages/Login.jsx, src/pages/Register.jsx, src/components/layout/Navbar.jsx
- 
## Deployment and Documentation
- Tool: Claude (Anthropic), Claude Sonnet 5.6
- Purpose: Checked the Books Management frontend against a task list, gave step-by-step guidance for deploying the API on Render and the React app on Vercel, provided the vercel.json rewrite, and drafted README.md and this section.
- My contribution: I performed the deployment, configured the environment variables, tested the deployed website, and reviewed the documentation.
- Files: vercel.json, .vercelignore, README.md, AI-USE.md
## Member 3
- Tool: Claude (Anthropic)
- Purpose: explanation and help writing the search, filter and sort feature, and the responsive CSS for the controls. I reviewed, tested and can explain all of it.
- Files: src/components/SearchBar.jsx, Filter.jsx, Sort.jsx, Controls.css, and the filter/sort logic in src/pages/Home.jsx

## Kawther – Books Management Frontend (Milestone 2)
- Tool: Lovable (AI agent).
- Purpose: Help writing the React Books Management frontend: loading books from the API instead of mock data, the Add Book and Edit Book pages, owner-only Edit/Delete buttons with a delete confirmation, and the books API service. The backend, authentication and sessions were not changed.
- My contribution: I gave the requirements, reviewed the generated code, tested it and can explain and modify it.
- Files created: src/services/bookService.js, src/utils/bookUtils.js, src/components/BookForm.jsx, src/components/BookForm.css, src/pages/AddBook.jsx, src/pages/EditBook.jsx
- Files modified: src/App.jsx (two new routes), src/pages/Home.jsx and Home.css (API data, loading/error/empty states, delete), src/components/BookList.jsx, BookCard.jsx and BookCard.css (`_id` keys, owner actions), src/components/layout/Navbar.jsx ("Add Book" link for logged-in users)

- Claude: reviewed the code and helped me run the project and upload my work to GitHub.
