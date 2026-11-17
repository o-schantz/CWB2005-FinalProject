Updated: 12 October 2026
# Project Title
Midterm project for CWB2005X00 Client-Side Scripting <br>
Bibber: Chicago Manual of Style citation generator

# Project Description
Bibber is intended to be a citation generator for Chicago Manual of Style author-date and notes and bibliography style. For its current functionality, see [Refinement section](#Refinement).

# Technologies
+ Hypertext Markup Language (HTML)
+ Cascading Style Sheets (CSS)
+ JavaScript
+ jQuery: Utilized through Content Delivery Network link in HTML body

# Requirements and Usage
Bibber requires a server that supports the HTTP request method. <br>
Bibber has been tested on a localhost server using the [Simple Web Server](https://simplewebserver.org/). <br>

# Refinement
Bibber is currently not fully functional. The necessary additions are:
+ Format conditions: The selected format (author-date or notes and bibliography) is stored from buttons, but no action is taken based on stored value. The notes and bibliography selection needs to trigger an additional formatting process for the notes citations.
+ Validation: Current checkForm function in script.js is not functional. Validation and error handling needs a different approach
+ Formatting: User input is not processed for formatting
+ Display: user input is currently stored but not relayed to the user
+ Styling: Add to CSS for more pleasant user interface
+ Hosting and version control: Bibber's versions are currently stored as folders duplicated at various stages of work due to a Github access issue. When the issue is resolved, version history will be represented in Git and Github.

# Documentation
+ Task board: [Jira board](https://schantz-cwb2005-2026.atlassian.net/jira/software/projects/KAN/boards/2?filter=&groupBy=none&atlOrigin=eyJpIjoiYWRhOTBmMWMyNjhmNGJhMTkyNWY2OTE0ZWE4ZDE0NzQiLCJwIjoiaiJ9)
+ Development notes: [Miro board](https://miro.com/app/live-embed/uXjVEcLIueY=/?embedMode=view_only_without_ui&moveToViewport=-13935%2C-10383%2C23202%2C13418&embedId=488688253188)
+ Project spec: [Google Doc - Project spec](https://docs.google.com/document/d/1RMM4-qb4JgzYpeRk31vehkIzj3413jHF-AtPoEQI9U8/edit?usp=sharing)
+ See References page linked on index.html for referenced guides and forums