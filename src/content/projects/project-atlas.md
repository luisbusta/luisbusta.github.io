---
title: Project Atlas
summary: A personal AI engineering lab for exploring local inference, infrastructure automation, and incident diagnostics.
status: Planning and hardware validation
featured: true
order: 2
---

## Starting with existing hardware

I’m evaluating whether an AMD Threadripper workstation from my previous gaming setup can support a personal engineering lab. The first decision is what workloads make sense on that machine. Hardware validation is still underway.

## First planned application

During an infrastructure incident, collecting evidence can take time away from investigating the cause. I want to build an assistant that can help with that work while leaving control with the operator.

The proposed workflow has three steps.

1. Collect diagnostic evidence within the permissions granted for an investigation.
2. Compare possible causes and identify what evidence is missing.
3. Recommend a remediation for a person to review. A recommendation alone would grant no permission to change a system.

## Proposed architecture

Virtual machines and containers would provide isolated environments for experiments. Custom APIs and Model Context Protocol (MCP) integrations could connect an agent to monitoring and diagnostic tools. I plan to evaluate local inference before deciding which tasks might benefit from cloud models.

## What remains open

The hardware configuration, software stack, and benchmarks are still to be determined. The operations assistant and private cloud are planned work. There are no implementation results to report yet.
