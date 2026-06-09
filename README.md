# @n8n-dev/n8n-nodes-amazonaws-docdb

![amazonaws-docdb Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-docdb.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-docdb)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-docdb API integrations by hand.**

Every time you connect n8n to amazonaws-docdb, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-docdb took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-docdb
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-docdb`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-docdb API** → paste your API key
3. Drag the **amazonaws-docdb** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (106 operations)</summary>

- Get Add Source Identifier To Subscription
- Post Add Source Identifier To Subscription
- Get Add Tags To Resource
- Post Add Tags To Resource
- Get Apply Pending Maintenance Action
- Post Apply Pending Maintenance Action
- Get Copy DB Cluster Parameter Group
- Post Copy DB Cluster Parameter Group
- Get Copy DB Cluster Snapshot
- Post Copy DB Cluster Snapshot
- Get Create DB Cluster
- Post Create DB Cluster
- Get Create DB Cluster Parameter Group
- Post Create DB Cluster Parameter Group
- Get Create DB Cluster Snapshot
- Post Create DB Cluster Snapshot
- Get Create DB Instance
- Post Create DB Instance
- Get Create DB Subnet Group
- Post Create DB Subnet Group
- Get Create Event Subscription
- Post Create Event Subscription
- Get Create Global Cluster
- Post Create Global Cluster
- Get Delete DB Cluster
- Post Delete DB Cluster
- Get Delete DB Cluster Parameter Group
- Post Delete DB Cluster Parameter Group
- Get Delete DB Cluster Snapshot
- Post Delete DB Cluster Snapshot
- Get Delete DB Instance
- Post Delete DB Instance
- Get Delete DB Subnet Group
- Post Delete DB Subnet Group
- Get Delete Event Subscription
- Post Delete Event Subscription
- Get Delete Global Cluster
- Post Delete Global Cluster
- Get Describe Certificates
- Post Describe Certificates
- Get Describe DB Cluster Parameter Groups
- Post Describe DB Cluster Parameter Groups
- Get Describe DB Cluster Parameters
- Post Describe DB Cluster Parameters
- Get Describe DB Cluster Snapshot Attributes
- Post Describe DB Cluster Snapshot Attributes
- Get Describe DB Cluster Snapshots
- Post Describe DB Cluster Snapshots
- Get Describe DB Clusters
- Post Describe DB Clusters
- Get Describe DB Engine Versions
- Post Describe DB Engine Versions
- Get Describe DB Instances
- Post Describe DB Instances
- Get Describe DB Subnet Groups
- Post Describe DB Subnet Groups
- Get Describe Engine Default Cluster Parameters
- Post Describe Engine Default Cluster Parameters
- Get Describe Event Categories
- Post Describe Event Categories
- Get Describe Event Subscriptions
- Post Describe Event Subscriptions
- Get Describe Events
- Post Describe Events
- Get Describe Global Clusters
- Post Describe Global Clusters
- Get Describe Orderable DB Instance Options
- Post Describe Orderable DB Instance Options
- Get Describe Pending Maintenance Actions
- Post Describe Pending Maintenance Actions
- Get Failover DB Cluster
- Post Failover DB Cluster
- Get List Tags For Resource
- Post List Tags For Resource
- Get Modify DB Cluster
- Post Modify DB Cluster
- Get Modify DB Cluster Parameter Group
- Post Modify DB Cluster Parameter Group
- Get Modify DB Cluster Snapshot Attribute
- Post Modify DB Cluster Snapshot Attribute
- Get Modify DB Instance
- Post Modify DB Instance
- Get Modify DB Subnet Group
- Post Modify DB Subnet Group
- Get Modify Event Subscription
- Post Modify Event Subscription
- Get Modify Global Cluster
- Post Modify Global Cluster
- Get Reboot DB Instance
- Post Reboot DB Instance
- Get Remove From Global Cluster
- Post Remove From Global Cluster
- Get Remove Source Identifier From Subscription
- Post Remove Source Identifier From Subscription
- Get Remove Tags From Resource
- Post Remove Tags From Resource
- Get Reset DB Cluster Parameter Group
- Post Reset DB Cluster Parameter Group
- Get Restore DB Cluster From Snapshot
- Post Restore DB Cluster From Snapshot
- Get Restore DB Cluster To Point In Time
- Post Restore DB Cluster To Point In Time
- Get Start DB Cluster
- Post Start DB Cluster
- Get Stop DB Cluster
- Post Stop DB Cluster

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-docdb docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-docdb OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-docdb** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-docdb API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
