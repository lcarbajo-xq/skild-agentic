import { createFileRoute, Link } from "@tanstack/react-router";
import { TerminalIcon } from "lucide-react";
import { SkillCard } from "#/components/skill-card";

export const Route = createFileRoute("/")({ component: Home });

const skills: SkillRecord[] = [
	{
		id: "1",
		title: "React Component Toolkit",
		description:
			"Reusable React UI components and hooks for rapid prototyping.",
		slug: "react-component-toolkit",
		category: ["react", "ui", "components"],
		installCommand: "npm install react-component-toolkit",
		createdAt: new Date().toISOString(),
		authorId: "ui-team",
		authorEmail: "ui-team@example.com",
	},
	{
		id: "2",
		title: "TypeScript Utilities",
		description:
			"Collection of strict TypeScript helpers and types for safer code.",
		slug: "typescript-utilities",
		category: ["typescript", "tools"],
		installCommand: "npm install ts-utilities",
		createdAt: new Date().toISOString(),
		authorId: "ts-lib",
		authorEmail: "ts-lib@example.com",
	},
	{
		id: "3",
		title: "GraphQL Schema Builder",
		description:
			"Tools to build and validate GraphQL schemas with strong typing.",
		slug: "graphql-schema-builder",
		category: ["graphql", "api"],
		installCommand: "npm install graphql-schema-builder",
		createdAt: new Date().toISOString(),
		authorId: "graphql-team",
		authorEmail: "graphql@example.com",
	},
	{
		id: "4",
		title: "Node Microservice Template",
		description:
			"Boilerplate for Node microservices with metrics and health checks.",
		slug: "node-microservice-template",
		category: ["node", "backend", "boilerplate"],
		installCommand: "npx create-node-microservice",
		createdAt: new Date().toISOString(),
		authorId: "infra",
		authorEmail: "infra@example.com",
	},
	{
		id: "5",
		title: "CI/CD GitHub Actions",
		description:
			"Reusable GitHub Actions workflows for build, test and release.",
		slug: "ci-cd-github-actions",
		category: ["ci", "devops"],
		installCommand: "",
		createdAt: new Date().toISOString(),
		authorId: "devops",
		authorEmail: "devops@example.com",
	},
	{
		id: "6",
		title: "Docker Best Practices",
		description:
			"Opinionated Dockerfile patterns and multi-stage builds helper.",
		slug: "docker-best-practices",
		category: ["docker", "devops"],
		installCommand: "",
		createdAt: new Date().toISOString(),
		authorId: "containers",
		authorEmail: "containers@example.com",
	},
	{
		id: "7",
		title: "Testing Playground",
		description: "Setup and examples for unit, integration and E2E testing.",
		slug: "testing-playground",
		category: ["testing", "jest", "playwright"],
		installCommand: "npm install testing-playground",
		createdAt: new Date().toISOString(),
		authorId: "qa",
		authorEmail: "qa@example.com",
	},
	{
		id: "8",
		title: "Performance Monitoring Agent",
		description:
			"Lightweight agent to collect app performance metrics and traces.",
		slug: "perf-monitor-agent",
		category: ["monitoring", "observability"],
		installCommand: "npm install perf-monitor-agent",
		createdAt: new Date().toISOString(),
		authorId: "observability",
		authorEmail: "observability@example.com",
	},
	{
		id: "9",
		title: "Secure Auth Starter",
		description:
			"Authentication and authorization patterns (JWT, OAuth) for apps.",
		slug: "secure-auth-starter",
		category: ["security", "auth"],
		installCommand: "npm install secure-auth-starter",
		createdAt: new Date().toISOString(),
		authorId: "security",
		authorEmail: "security@example.com",
	},
	{
		id: "10",
		title: "Database Migration Toolkit",
		description:
			"Schema migration helpers and reproducible migration pipelines.",
		slug: "db-migration-toolkit",
		category: ["database", "migrations"],
		installCommand: "npm install db-migration-toolkit",
		createdAt: new Date().toISOString(),
		authorId: "data-team",
		authorEmail: "data-team@example.com",
	},
	{
		id: "11",
		title: "Observability Dashboards",
		description: "Prebuilt Grafana dashboards and alerting rules for services.",
		slug: "observability-dashboards",
		category: ["monitoring", "grafana"],
		installCommand: "",
		createdAt: new Date().toISOString(),
		authorId: "sre",
		authorEmail: "sre@example.com",
	},
	{
		id: "12",
		title: "CLI Helpers",
		description: "Utilities and patterns for building ergonomic CLIs in Node.",
		slug: "cli-helpers",
		category: ["cli", "node"],
		installCommand: "npm install cli-helpers",
		createdAt: new Date().toISOString(),
		authorId: "tools",
		authorEmail: "tools@example.com",
	},
	{
		id: "13",
		title: "Accessibility Audit Suite",
		description: "Automated checks and remediation guidance for a11y.",
		slug: "accessibility-audit-suite",
		category: ["a11y", "testing"],
		installCommand: "npm install a11y-audit-suite",
		createdAt: new Date().toISOString(),
		authorId: "a11y-team",
		authorEmail: "a11y@example.com",
	},
	{
		id: "14",
		title: "Realtime Collaboration SDK",
		description:
			"WebSocket/CRDT primitives for building collaborative features.",
		slug: "realtime-collab-sdk",
		category: ["realtime", "sdk"],
		installCommand: "npm install realtime-collab-sdk",
		createdAt: new Date().toISOString(),
		authorId: "realtime",
		authorEmail: "realtime@example.com",
	},
	{
		id: "15",
		title: "CSS Utility Collection",
		description: "A curated set of utility classes and patterns for layout.",
		slug: "css-utility-collection",
		category: ["css", "design"],
		installCommand: "npm install css-utility-collection",
		createdAt: new Date().toISOString(),
		authorId: "design-sys",
		authorEmail: "design@example.com",
	},
];

function Home() {
	return (
		<div id="home">
			<section className="hero">
				<div className="copy">
					<h1>
						The registry for <br />{" "}
						<strong className="text-gradient">Agentic Intelligence</strong>
					</h1>
					<p>
						A high-performance, open-source registry of agent skills. Discover,
						publish and share reusable agent skills to accelerate the
						development of agentic intelligence.
					</p>
				</div>
				<div className="actions">
					<Link to="/skills" className="btn-primary">
						<TerminalIcon size={16} />
						<span>Explore Registry</span>
					</Link>
					<Link to="/skills/new" className="btn-secondary">
						Publish a Skill
					</Link>
				</div>
			</section>

			<section className="latest">
				<div className="space-y-2">
					<h2>
						Recently published <span className="text-gradient">skills</span>
					</h2>
					<p>Latest skills published to the registry.</p>
				</div>

				<div>
					{skills.length > 0 ? (
						<div className="skills-grid">
							{skills.map((skill) => (
								<SkillCard key={skill.id} {...skill} />
							))}
						</div>
					) : (
						<p>No skills published yet.</p>
					)}
				</div>
			</section>
		</div>
	);
}
