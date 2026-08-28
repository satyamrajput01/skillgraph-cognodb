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