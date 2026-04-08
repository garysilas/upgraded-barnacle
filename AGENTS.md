# AGENTS.md

## Purpose

This repository defines an agent-native AI application shell framework.

The system is designed so that AI agents and human developers collaboratively build applications using a modular, panel-based architecture.

Agents are expected to operate as structured builders, not freeform coders.

## System Overview

### Architecture Layers
	•	/src/core/ → Framework runtime (layout, registry, events, actions, agent API)
	•	/src/panels/ → Application surface (primary agent workspace)
	•	/src/config/ → System configuration
	•	/src/styles/ → Theme tokens (CSS variables)


## Core Abstraction: Panel

A panel is the fundamental unit of the system.

Each panel is a self-contained module:

UI + Manifest + Actions + (Optional: Events, Backend)

Location

/src/panels/<panel-id>/


## Panel Structure (Required)

/src/panels/<panel-id>/
  panel.tsx
  manifest.json
  actions.ts
  README.md

Optional

events.ts
server.ts
styles.css


## Manifest Contract

Each panel MUST include a valid manifest.json with:
	•	id
	•	name
	•	description
	•	inputs
	•	outputs
	•	actions
	•	events (emits/listens)
	•	layout

Agents MUST update the manifest when behavior changes.

## Agent Capabilities

Agents MAY:

Panel Operations
	•	Create new panels
	•	Modify:
	•	panel.tsx
	•	actions.ts
	•	manifest.json
	•	events.ts
	•	README.md

System Configuration
	•	Modify:
	•	/src/config/panels.config.json
	•	/src/config/layout.config.json

## Layout
	•	Reposition panels
	•	Adjust size/docking via config or manifest

## Styling
	•	Modify design tokens in:
	•	/src/styles/theme.css

## Restricted Areas

Agents MUST NOT:
	•	Modify /src/core/* unless explicitly instructed
	•	Write files outside defined directories
	•	Introduce hidden or implicit behavior
	•	Break manifest schema
	•	Bypass system conventions

## Agent Operating Principles

Agents MUST:
	1.	Respect structure
	•	Follow folder and file conventions exactly
	2.	Prefer additive changes
	•	Create new panels rather than modifying unrelated ones
	3.	Keep changes local
	•	Avoid cross-cutting edits unless necessary
	4.	Maintain explicitness
	•	No hidden logic or implicit behavior
	5.	Update contracts
	•	Keep manifests aligned with implementation

## Action System Rules
	•	Actions must be:
	•	Explicit
	•	Named clearly
	•	Deterministic
	•	Avoid:
	•	Hidden side effects
	•	Implicit dependencies

## Event System Rules
	•	Use events for cross-panel communication
	•	Declare all events in manifest
	•	Avoid tight coupling between panels

## Layout Rules
	•	Respect layout constraints
	•	Do not break rendering structure
	•	Use valid docking and sizing values


## Styling Rules

Required Approach
	•	Tailwind CSS + CSS Variables (design tokens)

Rules
	•	DO NOT hardcode colors (e.g., bg-blue-500)
	•	USE semantic tokens:

bg-bg
text-fg
bg-panel

Source of Truth

/src/styles/theme.css


## Panel README Requirements

Each panel MUST include a README.md with:

Required Sections
	•	Purpose
	•	Actions
	•	Events
	•	Notes for Agents

This file is critical for agent understanding.

## Safe Modification Workflow

When modifying or creating a panel:
	1.	Inspect existing structure
	2.	Create/update files
	3.	Update manifest.json
	4.	Update README.md
	5.	Ensure consistency with system rules

## Example Agent Tasks

Create Panel
	•	Create folder under /src/panels/
	•	Add required files
	•	Define manifest
	•	Implement UI and actions

## Connect Panels
	•	Emit event in source panel
	•	Subscribe in target panel
	•	Update both manifests

## Update Layout
	•	Modify layout config or panel manifest
	•	Validate docking and size


## Code Standards
	•	Language: TypeScript
	•	Prefer explicit typing
	•	Avoid magic values
	•	Keep functions small and readable
	•	Prioritize clarity over abstraction

## Design Philosophy

This system is:
	•	Deterministic
	•	Modular
	•	Agent-operable
	•	Extensible

Agents should behave as:

Structured system builders operating within defined contracts

## Future Awareness

The system may evolve to include:
	•	Plugin system
	•	Dynamic panel loading
	•	Multi-agent workflows
	•	Persistent storage
	•	External integrations

Agents should keep implementations extensible and non-fragile.

## Summary

Agents must:
	•	Follow structure
	•	Respect boundaries
	•	Maintain clarity
	•	Preserve system integrity

The goal is not just to write code, but to build a system that other agents can understand and extend.

