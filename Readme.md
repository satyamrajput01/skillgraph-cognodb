# SkillGraph — Career Knowledge Graph

SkillGraph is a graph-powered career exploration and skill-gap analysis application built for the Wexa AI CognoDB take-home assignment.

The application models students, skills, technologies, projects, job roles, and companies as interconnected graph entities. Instead of treating career information as isolated records, SkillGraph uses relationships between these entities to answer questions such as:

- Which careers best match a student's existing skills?
- Which skills is a student missing for a particular role?
- Which companies hire for roles matching a student's skill profile?
- Which technologies are used in a project?
- Which skills can be developed through those technologies?
- Which students have worked on a particular project?
- How are students, projects, technologies, skills, roles, and companies connected?

The application is backed by **CognoDB Cloud** and communicates with it using the official **Neo4j JavaScript driver over the Bolt protocol**.

---

## Table of Contents

- [Overview](#overview)
- [Why a Graph Database?](#why-a-graph-database)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Graph Data Model](#graph-data-model)
- [Node Types](#node-types)
- [Relationship Types](#relationship-types)
- [Graph Traversals](#graph-traversals)
- [Example Graph Questions](#example-graph-questions)
- [Application Pages](#application-pages)
- [Cypher Laboratory](#cypher-laboratory)
- [Project Structure](#project-structure)
- [CognoDB Setup](#cognodb-setup)
- [Environment Variables](#environment-variables)
- [Database Seeding](#database-seeding)
- [Running the Application](#running-the-application)
- [Important Cypher Queries](#important-cypher-queries)
- [API Architecture](#api-architecture)
- [Error Handling](#error-handling)
- [Security](#security)
- [Testing and Verification](#testing-and-verification)
- [Seed Dataset](#seed-dataset)
- [Screenshots](#screenshots)
- [Deployment](#deployment)
- [Assignment Requirements](#assignment-requirements)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

# Overview

SkillGraph is a career knowledge graph designed to demonstrate how a graph database can represent and traverse relationships that naturally exist in career data.

The system contains six primary entity types:

```text
Student
Skill
Technology
Project
JobRole
Company


Why a Graph Database?

Career recommendation and skill-gap analysis are fundamentally relationship-heavy problems.

A traditional relational database could store the same information using tables such as:

students
skills
student_skills
projects
project_technologies
technologies
technology_skills
job_roles
role_skills
companies
company_roles

However, answering relationship-heavy questions would require repeatedly joining many tables.

For example:

Student
   ↓
HAS_SKILL
   ↓
Skill
   ↓
REQUIRED_FOR
   ↓
JobRole
   ↓
HIRES_FOR
   ↓
Company

In a relational design, this becomes a chain of multiple JOIN operations.

In a graph database, the relationship is represented directly:

MATCH (s:Student {id: $studentId})
      -[:HAS_SKILL]->(sk:Skill)
      <-[:REQUIRED_FOR]-(role:JobRole)
      <-[:HIRES_FOR]-(company:Company)
RETURN ...

This makes graph traversal natural and expressive.

What SkillGraph gains from CognoDB
1. Natural relationship modeling

Relationships such as:

Student → HAS_SKILL → Skill
Student → WORKED_ON → Project
Project → USES → Technology
Technology → DEVELOPS → Skill
Skill → REQUIRED_FOR → JobRole
Company → HIRES_FOR → JobRole

are first-class graph relationships.

2. Multi-hop traversal

SkillGraph can traverse several relationships in a single Cypher query.

For example:

Student
   ↓ HAS_SKILL
Skill
   ↓ REQUIRED_FOR
JobRole
   ↓ HIRES_FOR
Company

This provides a direct way to discover companies relevant to a student's skill profile.

3. Relationship properties

Relationships themselves contain useful information.

For example:

HAS_SKILL
- level
- years
- verified

and:

REQUIRED_FOR
- importance
- minimumLevel

This allows SkillGraph to reason about the quality and importance of relationships instead of only knowing that a relationship exists.

4. Easier graph exploration

The graph can be visualized as a network of connected entities.

This is especially useful for exploring:

Students → Projects → Technologies → Skills

or:

Students → Skills → Job Roles → Companies

These questions are exactly where graph databases provide a strong conceptual advantage.

Key Features
Career Explorer

Explore job roles and determine how well they match a student's existing skill set.

The system calculates:

Required skills
Matching skills
Missing skills
Match percentage
Open positions
Hiring companies
Skill Gap Analyzer

The Skill Gap Analyzer compares a student's current skills against the requirements of a selected job role.

It displays:

Current skill
Skill level
Years of experience
Verification status
Required level
Importance
Related skills
Missing skills
Project Explorer

Explore projects stored in CognoDB and inspect their graph relationships.

A project can be connected to:

Technology
Skill
Student

The Project Details page performs graph traversal to retrieve:

Project information
Technologies used
Skills developed
Student contributors
Contributor roles
Contributor contributions
Company Explorer

Explore companies connected to job roles that match the student's skills.

Company information includes:

Industry
Location
Company size
Hiring status
Matching roles
Matched skills
Candidate pool information
Interactive Graph Explorer

The Graph Explorer provides a visual representation of the graph.

Users can inspect connected:

Students
Skills
Projects
Technologies
Job Roles
Companies

The graph neighborhood is retrieved directly from CognoDB.

Cypher Laboratory

The Cypher Laboratory allows users to execute graph queries against CognoDB through the backend.

This demonstrates that the application is using real graph queries rather than hardcoded responses.

Technology Stack
Frontend
React
TypeScript
Vite
React Router
Tailwind CSS
Lucide React
Backend
Node.js
Express
TypeScript
Official Neo4j JavaScript Driver
Database
CognoDB Cloud
openCypher
Neo4j Bolt protocol
Development
Git
GitHub
npm
TypeScript
Vite
Architecture

SkillGraph uses a clear frontend/backend/database separation.

                    ┌──────────────────────┐
                    │      User / Browser  │
                    └──────────┬───────────┘
                               │
                               │ HTTP / JSON
                               ▼
                    ┌──────────────────────┐
                    │   React Frontend     │
                    │       /src           │
                    └──────────┬───────────┘
                               │
                               │ REST API
                               ▼
                    ┌──────────────────────┐
                    │   Express Backend    │
                    │      /server         │
                    └──────────┬───────────┘
                               │
                               │ Parameterized Cypher
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Official Neo4j Driver│
                    │    neo4j-driver     │
                    └──────────┬───────────┘
                               │
                               │ Bolt 5.x
                               ▼
                    ┌──────────────────────┐
                    │      CognoDB Cloud   │
                    │    Graph Database    │
                    └──────────────────────┘

The frontend never connects directly to CognoDB.

The Neo4j driver is restricted to the backend.

Graph Data Model

The core graph model is:

┌───────────┐
│  Student  │
└─────┬─────┘
      │
      │ HAS_SKILL
      ▼
┌───────────┐
│   Skill   │
└─────┬─────┘
      │
      │ REQUIRED_FOR
      ▼
┌───────────┐
│  JobRole  │
└─────┬─────┘
      │
      │ HIRES_FOR
      ▼
┌───────────┐
│  Company  │
└───────────┘


┌───────────┐
│  Student  │
└─────┬─────┘
      │
      │ WORKED_ON
      ▼
┌───────────┐
│  Project  │
└─────┬─────┘
      │
      │ USES
      ▼
┌──────────────┐
│ Technology   │
└──────┬───────┘
       │
       │ DEVELOPS
       ▼
┌───────────┐
│   Skill   │
└───────────┘

Additional connections are represented using:

RELATED_TO
Node Types
Student

Represents a student or candidate.

Example properties:

id
name
university
branch
year
bio
avatarUrl
Skill

Represents a career skill.

Example properties:

id
name
category
description

Skill categories include:

Frontend
Backend
Database
DevOps
Programming
Design
Tools
Technology

Represents a technology used in projects or associated with skills.

Example properties:

id
name
category
description
Project

Represents a student or portfolio project.

Example properties:

id
name
description
difficulty
JobRole

Represents a career/job role.

Example properties:

id
title
level
description
averageSalary
openPositions
Company

Represents an organization that hires for job roles.

Example properties:

id
name
industry
location
size
hiringStatus
Relationship Types
HAS_SKILL

Connects a student to a skill.

(Student)-[:HAS_SKILL]->(Skill)

Properties:

level
years
verified
WORKED_ON

Connects a student to a project.

(Student)-[:WORKED_ON]->(Project)

Properties:

role
contribution
USES

Connects a project to a technology.

(Project)-[:USES]->(Technology)

Properties:

importance
DEVELOPS

Connects a technology to skills developed through that technology.

(Technology)-[:DEVELOPS]->(Skill)
REQUIRED_FOR

Connects a skill to a job role.

(Skill)-[:REQUIRED_FOR]->(JobRole)

Properties:

importance
minimumLevel
HIRES_FOR

Connects a company to a job role.

(Company)-[:HIRES_FOR]->(JobRole)

Properties:

demand
RELATED_TO

Connects related skills or other graph entities where applicable.

Properties include:

strength
type
Graph Traversals

SkillGraph contains multiple-hop traversals.

2-Hop Traversal

The Graph Explorer retrieves neighboring graph entities through multiple relationship hops.

Example:

Project
   ↓ USES
Technology
   ↓ DEVELOPS
Skill
3-Hop Traversal

A project-related traversal can follow:

Student
   ↓ WORKED_ON
Project
   ↓ USES
Technology
   ↓ DEVELOPS
Skill

This allows the system to identify skills associated with technologies used by projects worked on by a student.

4-Hop Career Traversal

One of the main career recommendation traversals is:

Student
   ↓ HAS_SKILL
Skill
   ↓ REQUIRED_FOR
JobRole
   ↓ HIRES_FOR
Company

This connects a student's skills to job roles and ultimately to companies hiring for those roles.

Example Graph Questions

SkillGraph is designed to answer questions such as:

What careers match this student?
Student
→ Skills
→ Required Job Roles
Which companies could hire this student?
Student
→ Skills
→ Job Roles
→ Companies
What skills can a project help develop?
Project
→ Technologies
→ Skills
Who worked on a project?
Project
← WORKED_ON
Student
What skills are missing for a career?
Student Skills
vs.
Job Role Required Skills

These questions involve connected entities and multiple relationship paths, making graph traversal a natural fit.

Application Pages
Dashboard

Provides an overview of the selected student's:

Profile
Skills
Career recommendations
Graph-related information
Career Explorer

Displays:

Job roles
Match percentage
Matching skills
Missing skills
Salary information
Open positions
Hiring companies
Skill Gap Analyzer

Provides detailed analysis of:

Required skills
Current skills
Skill levels
Skill importance
Missing skills
Related skills
Projects

Displays the project directory.

Users can select a project to open its detailed graph-backed view.

Project Details

The Project Details page retrieves the selected project from CognoDB and displays:

Project name
Description
Difficulty
Technologies used
Skills developed
Student contributors
Contributor roles
Contributor contributions

The data is generated from graph relationships rather than hardcoded frontend data.

Companies

Displays companies connected to matching job roles and skills.

Graph Explorer

Provides an interactive visual graph representation of entities and relationships.

Cypher Laboratory

Provides a UI for executing Cypher queries against the backend graph API.

Cypher Laboratory

The Cypher Laboratory demonstrates direct interaction with the graph database.

The frontend sends the query to the backend using HTTP.

React
  ↓
POST /api/graph/cypher/execute
  ↓
Express
  ↓
Neo4j Driver
  ↓
CognoDB

The frontend never imports or directly uses neo4j-driver.

Project Structure
skillgraph/
│
├── database/
│   └── seed/
│       ├── seed.ts
│       └── seedData.ts
│
├── server/
│   ├── config/
│   │   └── env.ts
│   │
│   ├── controllers/
│   │
│   ├── db/
│   │   └── driver.ts
│   │
│   ├── middleware/
│   │   └── errorHandler.ts
│   │
│   ├── queries/
│   │   ├── projects.cypher.ts
│   │   ├── students.cypher.ts
│   │   ├── career.cypher.ts
│   │   ├── companies.cypher.ts
│   │   └── graph.cypher.ts
│   │
│   ├── routes/
│   │
│   ├── services/
│   │   ├── project.service.ts
│   │   ├── student.service.ts
│   │   ├── career.service.ts
│   │   ├── company.service.ts
│   │   └── graph.service.ts
│   │
│   └── app.ts
│
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── types/
│   └── ...
│
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
CognoDB Setup

SkillGraph requires a CognoDB Cloud instance.

1. Create a CognoDB Account

Create an account through the CognoDB Cloud console.

CognoDB provides a managed graph database that supports openCypher through the Bolt protocol.

2. Create a Free Instance

Create a free c0 instance.

Select an appropriate region and wait for the instance to provision.

3. Save the Connection Details

CognoDB provides a Bolt URI similar to:

bolt+s://<instance-id>.databases.cognodb.cloud

or the corresponding CognoDB Cloud hostname provided by the console.

You will also receive credentials for the database user.

Save the generated password immediately because it may only be displayed once.

Environment Variables

Create a .env file in the project root.

Example:

COGNODB_URI=bolt+s://your-instance.databases.cognodb.com
COGNODB_USER=cognodb
COGNODB_PASSWORD=your-password
PORT=3000

Never commit the real .env file.

The repository contains .env.example with placeholder values.

Example:

COGNODB_URI=
COGNODB_USER=cognodb
COGNODB_PASSWORD=
PORT=3000
Database Seeding

The repository contains a complete seed script.

Seed files:

database/seed/seed.ts
database/seed/seedData.ts

The seed process:

Connects to CognoDB.
Creates uniqueness constraints.
Cleans the demonstration graph.
Creates students.
Creates skills.
Creates technologies.
Creates projects.
Creates job roles.
Creates companies.
Creates graph relationships.
Populates relationship properties.

Run the seed script using:

npm run seed

The exact command is defined in package.json.

Running the Application
Install Dependencies
npm install
Configure Environment

Create:

.env

and provide:

COGNODB_URI=...
COGNODB_USER=cognodb
COGNODB_PASSWORD=...
PORT=3000
Seed the Database
npm run seed
Start Development Server
npm run dev

The application runs on:

http://localhost:3000
Important Cypher Queries
Get All Projects

The project explorer retrieves projects from CognoDB:

MATCH (p:Project)
OPTIONAL MATCH (p)-[u:USES]->(t:Technology)
OPTIONAL MATCH (t)-[:DEVELOPS]->(sk:Skill)
OPTIONAL MATCH (s:Student)-[w:WORKED_ON]->(p)

RETURN
    p.id AS id,
    p.name AS name,
    p.description AS description,
    p.difficulty AS difficulty,
    collect(DISTINCT t.name) AS technologies,
    collect(DISTINCT sk.name) AS skillsDeveloped,
    collect(DISTINCT {
      studentId: s.id,
      name: s.name,
      role: w.role
    }) AS contributors
ORDER BY p.name ASC

This query traverses:

Project
→ Technology
→ Skill

and:

Student
→ Project
Project Deep Traversal

The Project Details query uses a parameterized project ID:

MATCH (p:Project {id: $projectId})
OPTIONAL MATCH (p)-[u:USES]->(t:Technology)
OPTIONAL MATCH (t)-[:DEVELOPS]->(sk:Skill)

WITH p, t, u, collect(DISTINCT sk.name) AS techSkills

OPTIONAL MATCH (s:Student)-[w:WORKED_ON]->(p)

RETURN
    p.id AS id,
    p.name AS name,
    p.description AS description,
    p.difficulty AS difficulty,
    collect(DISTINCT {
      id: t.id,
      name: t.name,
      category: t.category,
      importance: u.importance,
      skills: techSkills
    }) AS techStack,
    collect(DISTINCT {
      studentId: s.id,
      name: s.name,
      university: s.university,
      role: w.role,
      contribution: w.contribution
    }) AS studentContributors

The query demonstrates graph traversal across:

Project
→ USES
→ Technology
→ DEVELOPS
→ Skill

and:

Student
→ WORKED_ON
→ Project
Career Recommendation Traversal

Career recommendations use graph relationships to connect a student's skills to job roles and companies.

Conceptually:

MATCH (s:Student {id: $studentId})
      -[:HAS_SKILL]->(skill:Skill)
      <-[:REQUIRED_FOR]-(role:JobRole)
      <-[:HIRES_FOR]-(company:Company)
RETURN ...

This is a four-hop relationship path:

Student
→ Skill
→ JobRole
→ Company

The application uses the resulting graph information to calculate:

Matching skills
Missing skills
Match percentage
Hiring companies
Parameterized Queries

All application queries use parameters instead of string-concatenated Cypher.

Example:

MATCH (p:Project {id: $projectId})
RETURN p

The parameter is supplied separately by the backend:

runCypherQuery(query, {
  projectId
});

This keeps database queries structured and avoids constructing Cypher using user-provided string interpolation.

API Architecture

The frontend communicates with Express using REST APIs.

Examples include:

GET /api/health
GET /api/students
GET /api/careers
GET /api/projects
GET /api/projects/:id
GET /api/companies
GET /api/graph

Graph query execution is exposed through the graph API.

The frontend uses:

src/services/

for API communication.

The backend uses:

server/controllers/
server/services/
server/queries/
server/db/

to process requests.

Error Handling

The application is designed to handle CognoDB failures gracefully.

The health endpoint performs an actual database connectivity check.

GET /api/health

When CognoDB is available:

{
  "status": "ok",
  "database": "connected"
}

When CognoDB cannot be reached, the backend returns:

HTTP 503

with a database-unavailable response.

The frontend displays a dedicated error state rather than crashing or showing an empty application.

Users are provided with a retry/reconnection action.

Database Availability Flow
Frontend Request
       │
       ▼
Express API
       │
       ▼
CognoDB Connection
       │
   ┌───┴────┐
   │        │
Connected  Failed
   │        │
   ▼        ▼
Data     HTTP 503
          │
          ▼
       ErrorState
          │
          ▼
        Retry
Security
Credentials

Database credentials are loaded from environment variables:

COGNODB_URI
COGNODB_USER
COGNODB_PASSWORD

They are never hardcoded into the application source.

Git Ignore

The repository ignores:

.env
.env.local
node_modules/
dist/

Only .env.example is committed.

Frontend Database Isolation

The frontend does not import:

neo4j-driver

The Neo4j driver exists only in the backend database layer.

This ensures database credentials and Bolt communication remain server-side.

Testing and Verification

The application was tested against a live CognoDB Cloud instance.

Database Health

The health endpoint returned:

{
  "status": "ok",
  "database": "connected",
  "engine": "CognoDB / Neo4j Bolt"
}
Project Retrieval

The following endpoint was verified:

GET /api/projects/PROJ001

The response returned populated graph-derived data including:

CampusPass

with:

Technology Stack
Skills Developed
Student Contributors

The verified project relationships include:

Project → USES → Technology
Technology → DEVELOPS → Skill
Student → WORKED_ON → Project
Build Verification

The project has been verified using the TypeScript compiler and production build process.

npm run build

TypeScript validation:

tsc --noEmit

Both are expected to complete without TypeScript/build errors.

Seed Dataset

The demonstration dataset contains:

5 Students
20 Skills
14 Technologies
8 Projects
8 Job Roles
9 Companies

The graph contains approximately:

260 Relationships

The dataset is intentionally small enough to operate within the CognoDB free-tier constraints while being sufficiently connected to demonstrate meaningful graph traversal.

Example Seed Entities
Students

The seed dataset includes example students such as:

Satyam Rajput
Priya Sharma
Aarav Patel
Ananya Iyer
Rohan Verma
Companies

Example companies include:

Microsoft
Google
Razorpay
Swiggy
Zomato
Deloitte
TCS
Infosys
Wexa AI
Technologies

Example technologies include:

React
TypeScript
Node.js
Express
Docker
Supabase
Tailwind CSS
Screenshots

Add screenshots of the running application to this section before submission.

Recommended screenshots:

Dashboard
docs/screenshots/dashboard.png

Career Explorer
docs/screenshots/career-explorer.png

Skill Gap Analyzer
docs/screenshots/skill-gap.png

Project Details
docs/screenshots/project-details.png

Graph Explorer
docs/screenshots/graph-explorer.png

Cypher Laboratory
docs/screenshots/cypher-lab.png

Replace the screenshot paths above with actual screenshots committed to the repository.

Deployment

SkillGraph is designed to run as a Node.js/Express application with the React frontend.

The production build consists of:

React/Vite frontend
+
Node/Express backend
+
CognoDB Cloud

The deployment environment must provide:

COGNODB_URI
COGNODB_USER
COGNODB_PASSWORD
PORT

The server binds to:

0.0.0.0

using the deployment-provided PORT.

Hosted Demo

Add the final hosted SkillGraph application URL here:

https://YOUR-SKILLGRAPH-DEMO-URL

The hosted application connects to the live CognoDB instance through the backend.

GitHub Repository

Add the final repository URL here:

https://github.com/YOUR-USERNAME/YOUR-REPOSITORY
Assignment Requirements

This project was built to satisfy the Wexa AI CognoDB take-home assignment.

Data & Queries
 CognoDB used as the graph database
 Official Neo4j driver
 openCypher queries
 Parameterized Cypher
 Realistic seed data
 Seed script included
 Labeled graph nodes
 Typed relationships
 Meaningful node properties
 Relationship properties
 Multi-hop traversal
 Graph-oriented query that benefits from relationship traversal
Application & UI/UX
 Functional web application
 Dashboard
 Career Explorer
 Skill Gap Analyzer
 Project Explorer
 Company Explorer
 Interactive Graph Explorer
 Cypher Laboratory
 Loading states
 Empty states
 Database error states
 Retry functionality
Engineering
 Environment-based database credentials
 .env excluded from Git
 .env.example provided
 Frontend/backend separation
 Official Neo4j driver restricted to backend
 Graceful database failure handling
 HTTP 503 for database unavailability
 Production build
 TypeScript validation
 CognoDB as the production graph data source
Documentation
 Project overview
 Use case explanation
 Why a graph database
 Architecture
 Graph data model
 CognoDB setup
 Environment configuration
 Seed instructions
 Cypher query explanations
 Final screenshots
 Final hosted demo URL
 Final GitHub repository URL
Future Improvements

Potential future extensions include:

Authentication for multiple student accounts
More sophisticated weighted career recommendations
Skill-learning resource recommendations
Job listing integration
Resume-to-graph extraction
AI-assisted career explanations
Historical skill progression
Personalized project recommendations
Graph-based similarity between students
More advanced graph analytics
Real-time job-market data

These are outside the scope of the current assignment.

Author

Satyam Rajput

B.Tech — Computer Science / ARVR

SkillGraph was developed as part of the Wexa AI CognoDB take-home assignment.