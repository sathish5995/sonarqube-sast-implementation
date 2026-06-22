# SonarQube SAST Implementation with Node.js

## Overview

This project demonstrates how to implement **Static Application Security Testing (SAST)** for a Node.js application using **SonarQube Community Edition**.

The objective is to understand:

- How SonarQube analyzes source code
- How SAST works in a CI/CD pipeline
- Security Hotspots vs Vulnerabilities
- Quality Gates
- Integration with GitHub Actions

---

## Architecture

```text
NodeJS Application
        ↓
Sonar Scanner
        ↓
SonarQube Server
        ↓
Quality Gate Evaluation
        ↓
Security Report
```

---

## Project Structure

```text
sonarqube-sast-implementation/
│
├── app.js
├── package.json
├── sonar-project.properties
├── docker-compose.yml
└── README.md
```

### File Description

| File | Description |
|--------|--------|
| app.js | Sample Node.js application used for security scanning |
| package.json | Node.js project configuration and dependencies |
| sonar-project.properties | SonarQube scanner configuration |
| docker-compose.yml | Starts SonarQube locally using Docker |
| README.md | Project documentation |

---

## Prerequisites

Install the following:

- Node.js (18+ recommended)
- Docker Desktop
- Sonar Scanner CLI
- SonarQube Community Edition

Verify installation:

```bash
node -v
docker -v
sonar-scanner -v
```

---

## Running SonarQube Locally

Start SonarQube using Docker:

```bash
docker compose up -d
```

Verify container status:

```bash
docker ps
```

Access SonarQube:

```text
http://localhost:9000
```

Default credentials:

```text
Username: admin
Password: admin
```

Change the password after first login.

---

## Creating a SonarQube Project

1. Login to SonarQube.
2. Click **Create Project**.
3. Enter:

```text
Project Name: sonarqube-sast-implementation
Project Key: sonarqube-sast-implementation
```

4. Generate a User Token.
5. Save the token securely.

---

## Sonar Scanner Configuration

Create `sonar-project.properties`.

```properties
sonar.projectKey=sonarqube-sast-implementation
sonar.projectName=sonarqube-sast-implementation
sonar.sources=.
sonar.sourceEncoding=UTF-8
sonar.host.url=http://localhost:9000
sonar.token=<your-token>
```

---

## Sample Application

Example Express application:

```javascript
const express = require("express");

const app = express();

app.get("/users", (req, res) => {

    const query =
      `SELECT * FROM users WHERE id=${req.query.id}`;

    res.send(query);
});

app.listen(3000, () => {
    console.log("Server started");
});
```

Note:

The code intentionally contains patterns that can be used to demonstrate SonarQube security analysis.

---

## Running a SonarQube Scan

Execute:

```bash
sonar-scanner
```

Expected output:

```text
EXECUTION SUCCESS
```

Open SonarQube dashboard:

```text
http://localhost:9000
```

Navigate to your project to view analysis results.

---

## Understanding SonarQube Findings

### Bugs

Issues that may cause incorrect application behavior.

Example:

```javascript
if (value = true) {
}
```

---

### Vulnerabilities

Confirmed security weaknesses.

Example:

```javascript
exec(req.query.command);
```

Potential Impact:

- Remote Code Execution
- Command Injection

---

### Security Hotspots

Security-sensitive code requiring manual review.

Example:

```javascript
const query =
  `SELECT * FROM users WHERE id=${req.query.id}`;
```

Potential Impact:

- SQL Injection
- Unsafe Query Construction

---

### Code Smells

Maintainability issues that should be improved.

Examples:

- Duplicate code
- Large methods
- Unused variables

---

## Quality Gates

Quality Gates help enforce code quality standards.

Example Rules:

- No Critical Vulnerabilities
- No Blocker Issues
- Security Rating A
- Maintainability Rating A

If Quality Gate fails:

```text
Build Failed
Deployment Blocked
```

---

## CI/CD Integration

Typical workflow:

```text
Developer Push
       ↓
GitHub Actions
       ↓
Install Dependencies
       ↓
Run Tests
       ↓
SonarQube Scan
       ↓
Quality Gate
       ↓
Pass / Fail
```

---

## Learning Outcomes

By completing this project you will learn:

- Static Application Security Testing (SAST)
- SonarQube setup and configuration
- Security Hotspots and Vulnerabilities
- Sonar Scanner usage
- Quality Gates
- CI/CD security integration

---

## Future Enhancements

- GitHub Actions Integration
- Pull Request Analysis
- Code Coverage Reports
- OWASP ZAP (DAST) Integration
- Automated Quality Gate Enforcement

---

## References

- SonarQube Documentation
- OWASP Top 10
- Node.js Security Best Practices
- Secure Coding Guidelines