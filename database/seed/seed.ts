// database/seed/seed.ts
import neo4j, { Driver, Session } from 'neo4j-driver';
import dotenv from 'dotenv';
import {
  students,
  skills,
  projects,
  technologies,
  jobRoles,
  companies,
  studentSkills,
  studentProjects,
  projectTechs,
  techDevelopsSkill,
  skillRequiredForRole,
  companyHiresForRole,
  relatedSkills
} from './seedData';

dotenv.config();

export async function seedCognoDB(): Promise<{ success: boolean; stats: any }> {
  const uri = process.env.COGNODB_URI;
  const username = process.env.COGNODB_USERNAME || 'cognodb';
  const password = process.env.COGNODB_PASSWORD;

  if (!uri || !password) {
    throw new Error('COGNODB_URI and COGNODB_PASSWORD must be configured to seed the CognoDB database.');
  }

  console.log(`[Seed] Connecting to CognoDB at ${uri}...`);
  const driver: Driver = neo4j.driver(uri, neo4j.auth.basic(username, password), {
    disableLosslessIntegers: true
  });

  await driver.verifyConnectivity();
  console.log('[Seed] Connection verified. Commencing schema & data seeding...');

  const session: Session = driver.session();

  try {
    // 1. Create Constraints (Safe execution for openCypher)
    console.log('[Seed] 1/7 Applying database uniqueness constraints...');
    const constraintQueries = [
      `CREATE CONSTRAINT student_id_unique IF NOT EXISTS FOR (s:Student) REQUIRE s.id IS UNIQUE`,
      `CREATE CONSTRAINT skill_id_unique IF NOT EXISTS FOR (sk:Skill) REQUIRE sk.id IS UNIQUE`,
      `CREATE CONSTRAINT project_id_unique IF NOT EXISTS FOR (p:Project) REQUIRE p.id IS UNIQUE`,
      `CREATE CONSTRAINT tech_id_unique IF NOT EXISTS FOR (t:Technology) REQUIRE t.id IS UNIQUE`,
      `CREATE CONSTRAINT role_id_unique IF NOT EXISTS FOR (r:JobRole) REQUIRE r.id IS UNIQUE`,
      `CREATE CONSTRAINT company_id_unique IF NOT EXISTS FOR (c:Company) REQUIRE c.id IS UNIQUE`
    ];

    for (const query of constraintQueries) {
      try {
        await session.run(query);
      } catch (err: any) {
        console.warn(`[Seed] Constraint notice (may be pre-existing): ${err.message}`);
      }
    }

    // 2. Clear Demo Nodes Safely
    console.log('[Seed] 2/7 Cleaning previous demo graph dataset...');
    await session.run(`
      MATCH (n)
      WHERE n:Student OR n:Skill OR n:Project OR n:Technology OR n:JobRole OR n:Company
      DETACH DELETE n
    `);

    // 3. Seed Students
    console.log(`[Seed] 3/7 Seeding ${students.length} Students...`);
    for (const s of students) {
      await session.run(
        `
        CREATE (s:Student {
          id: $id,
          name: $name,
          university: $university,
          branch: $branch,
          year: $year,
          bio: $bio,
          avatarUrl: $avatarUrl
        })
        `,
        s
      );
    }

    // 4. Seed Skills, Projects, Technologies, Roles, Companies
    console.log(`[Seed] 4/7 Seeding ${skills.length} Skills & ${technologies.length} Technologies...`);
    for (const sk of skills) {
      await session.run(
        `CREATE (sk:Skill {id: $id, name: $name, category: $category, description: $description})`,
        sk
      );
    }

    for (const t of technologies) {
      await session.run(
        `CREATE (t:Technology {id: $id, name: $name, category: $category, description: $description})`,
        t
      );
    }

    for (const p of projects) {
      await session.run(
        `CREATE (p:Project {
          id: $id,
          name: $name,
          description: $description,
          difficulty: $difficulty,
          liveUrl: $liveUrl,
          githubUrl: $githubUrl
        })`,
        {
          ...p,
          liveUrl: p.liveUrl || '',
          githubUrl: p.githubUrl || ''
        }
      );
    }

    for (const r of jobRoles) {
      await session.run(
        `CREATE (r:JobRole {
          id: $id,
          title: $title,
          level: $level,
          description: $description,
          averageSalary: $averageSalary,
          openPositions: $openPositions
        })`,
        r
      );
    }

    for (const c of companies) {
      await session.run(
        `CREATE (c:Company {
          id: $id,
          name: $name,
          industry: $industry,
          location: $location,
          size: $size,
          hiringStatus: $hiringStatus
        })`,
        c
      );
    }

    // 5. Seed Relationships
    console.log('[Seed] 5/7 Seeding Typed Graph Relationships...');

    // Student -> HAS_SKILL -> Skill
    for (const rel of studentSkills) {
      await session.run(
        `
        MATCH (s:Student {id: $studentId}), (sk:Skill {id: $skillId})
        CREATE (s)-[:HAS_SKILL {level: $level, years: $years, verified: $verified}]->(sk)
        `,
        rel
      );
    }

    // Student -> WORKED_ON -> Project
    for (const rel of studentProjects) {
      await session.run(
        `
        MATCH (s:Student {id: $studentId}), (p:Project {id: $projectId})
        CREATE (s)-[:WORKED_ON {role: $role, contribution: $contribution}]->(p)
        `,
        rel
      );
    }

    // Project -> USES -> Technology
    for (const rel of projectTechs) {
      await session.run(
        `
        MATCH (p:Project {id: $projectId}), (t:Technology {id: $techId})
        CREATE (p)-[:USES {importance: $importance}]->(t)
        `,
        rel
      );
    }

    // Technology -> DEVELOPS -> Skill
    for (const rel of techDevelopsSkill) {
      await session.run(
        `
        MATCH (t:Technology {id: $techId}), (sk:Skill {id: $skillId})
        CREATE (t)-[:DEVELOPS]->(sk)
        `,
        rel
      );
    }

    // Skill -> REQUIRED_FOR -> JobRole
    for (const rel of skillRequiredForRole) {
      await session.run(
        `
        MATCH (sk:Skill {id: $skillId}), (r:JobRole {id: $roleId})
        CREATE (sk)-[:REQUIRED_FOR {importance: $importance, minimumLevel: $minimumLevel}]->(r)
        `,
        rel
      );
    }

    // JobRole -> HIRES_FOR -> Company
    for (const rel of companyHiresForRole) {
      await session.run(
        `
        MATCH (r:JobRole {id: $roleId}), (c:Company {id: $companyId})
        CREATE (r)-[:HIRES_FOR {demand: $demand, openCount: $openCount}]->(c)
        `,
        rel
      );
    }

    // Skill -> RELATED_TO -> Skill (Bidirectional neighborhood)
    for (const rel of relatedSkills) {
      await session.run(
        `
        MATCH (sk1:Skill {id: $skillId1}), (sk2:Skill {id: $skillId2})
        CREATE (sk1)-[:RELATED_TO {strength: $strength, type: $type}]->(sk2)
        CREATE (sk2)-[:RELATED_TO {strength: $strength, type: $type}]->(sk1)
        `,
        rel
      );
    }

    console.log('[Seed] 6/7 Verifying seeded graph totals...');
    const result = await session.run(`
      MATCH (s:Student) WITH count(s) as students
      MATCH (sk:Skill) WITH students, count(sk) as skills
      MATCH (p:Project) WITH students, skills, count(p) as projects
      MATCH (t:Technology) WITH students, skills, projects, count(t) as technologies
      MATCH (r:JobRole) WITH students, skills, projects, technologies, count(r) as roles
      MATCH (c:Company) WITH students, skills, projects, technologies, roles, count(c) as companies
      MATCH ()-[rel]->() WITH students, skills, projects, technologies, roles, companies, count(rel) as relationships
      RETURN students, skills, projects, technologies, roles, companies, relationships
    `);

    const stats = result.records[0] ? {
      students: result.records[0].get('students'),
      skills: result.records[0].get('skills'),
      projects: result.records[0].get('projects'),
      technologies: result.records[0].get('technologies'),
      roles: result.records[0].get('roles'),
      companies: result.records[0].get('companies'),
      relationships: result.records[0].get('relationships')
    } : {};

    console.log('[Seed] 7/7 Seeding completed successfully! Graph statistics:');
    console.table(stats);

    return { success: true, stats };
  } finally {
    await session.close();
    await driver.close();
  }
}

// Support CLI direct run via tsx database/seed/seed.ts
if (import.meta.url === `file://${process.argv[1]}`) {
  seedCognoDB()
    .then(() => {
      console.log('Seed execution finished.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed execution failed:', err);
      process.exit(1);
    });
}
