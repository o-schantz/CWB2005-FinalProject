Updated: 12/6/2026
# Project Title
Course project for CWB2005X00 Client-Side Scripting <br>
Bibber: Chicago Manual of Style citation generator

# Project Description
Bibber is intended to be a citation generator for Chicago Manual of Style author-date and notes and bibliography style. For its current functionality, see [Refinement section](#Refinement).

# Technologies
+ Hypertext Markup Language (HTML)
+ Cascading Style Sheets (CSS)
+ JavaScript
+ jQuery: Utilized through Content Delivery Network link in HTML body
+ Node.js: JavaScript runtime environment with Node Package Manager
+ TypeScript: superset of JavaScript that add static typing and additional type annotations to JavaScript
+ Scholar Sidekick: Citation formatter API that converts resource identifers to a citation. No key required

# Requirements and Usage
Bibber requires a server that supports the HTTP request method. <br>
Bibber has been tested on a localhost server using the [Simple Web Server](https://simplewebserver.org/) and GitHub Pages. <br>

# Refinement
Bibber is currently not fully functional. The necessary additions are:
+ Format conditions: Buttons to store the selected format (author-date or notes and bibliography) is currently removed for project scope. In previous implementations, no action is taken based on stored value from buttons. The notes and bibliography selection needs to trigger an additional formatting process for the notes citations.
+ Validation: Current checkForm function in script.js is not functional. Validation and error handling needs a different approach
+ Formatting: User input is not processed for formatting
+ Display: user input is currently stored but not relayed to the user
+ Styling: Add to more CSS for more pleasant user interface


# Documentation
+ Task board: [Jira board](https://schantz-cwb2005-2026.atlassian.net/jira/software/projects/KAN/list?jql=project+%3D+KAN+ORDER+BY+cf%5B10019%5D+ASC&atlOrigin=eyJpIjoiYjc0MDEzMTVjMWFkNDljMDk5YzRhMGNjNWM1Yjc3NzUiLCJwIjoiaiJ9)
+ Development notes: [Miro board](https://miro.com/app/live-embed/uXjVEcLIueY=/?embedMode=view_only_without_ui&moveToViewport=-13935%2C-10383%2C23202%2C13418&embedId=488688253188)
+ Project spec: [Google Doc - Project spec](https://docs.google.com/document/d/1N4BiSJx2FjaqrBXfBjgtERUqyIEaUX9P7c75YA77gjY/edit?usp=sharing)
+ See References page linked in the footer for referenced guides and forums. apiScript.js contains comments with referenced guides and forums. 